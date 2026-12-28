import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { BoardMember, ROLES, initials, nameKey } from "../lib/board";

let cache: Promise<BoardMember[]> | null = null;
const loadBoard = () => {
  cache ??= fetch("/api/board")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => d.members as BoardMember[])
    .catch((e) => {
      cache = null; // try again on the next page
      console.error("Could not load the editorial board:", e);
      return [];
    });
  return cache;
};
export const useBoard = () => {
  const [members, setMembers] = useState<BoardMember[]>([]);
  useEffect(() => {
    let gone = false;
    loadBoard().then((m) => !gone && setMembers(m));
    return () => {
      gone = true;
    };
  }, []);
  return members;
};

export const Avatar: React.FC<{ name: string; photo: string | null; className?: string }> = ({ name, photo, className = "w-20 h-20 text-2xl" }) => {
  const [broken, setBroken] = useState(false);
  return photo && !broken ? (
    <img src={photo} alt="" loading="lazy" onError={() => setBroken(true)} className={`${className} rounded-full object-cover bg-slate-200 shrink-0`} />
  ) : (
    <span aria-hidden="true" className={`${className} rounded-full shrink-0 inline-flex items-center justify-center font-bold bg-[#0B1E3B] text-amber-300 dark:bg-[#13305C]`}>
      {initials(name)}
    </span>
  );
};

const heading = (role: string, n: number) => (role === "Editor-in-Chief" || role === "Advisory Board" || n === 1 ? role : `${role}s`);

/** Members of one area, grouped by role. Nothing is shown while the list is empty. */
export const EditorialBoard: React.FC<{ area: "journal" | "books"; title: string }> = ({ area, title }) => {
  const members = useBoard().filter((m) => m.area === area || m.area === "both");
  const [open, setOpen] = useState<BoardMember | null>(null);
  if (!members.length) return null;
  const roles = [...ROLES, ...new Set(members.map((m) => m.role).filter((r) => !ROLES.includes(r)))];
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-[#0B1E3B] dark:text-white">{title}</h2>
      {roles.map((role) => {
        const list = members.filter((m) => m.role === role);
        if (!list.length) return null;
        return (
          <section key={role} aria-label={heading(role, list.length)}>
            <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300">{heading(role, list.length)}</h3>
            <ul className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {list.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => setOpen(m)} className="book-card w-full h-full flex items-center gap-4 text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                    <Avatar name={m.name} photo={m.photo} />
                    <span className="min-w-0">
                      <span className="block font-bold text-[#0B1E3B] dark:text-white">{m.name}</span>
                      {m.designation && <span className="block text-sm text-slate-600 dark:text-slate-400">{m.designation}</span>}
                      {m.institution && <span className="block text-sm text-slate-600 dark:text-slate-400">{m.institution}</span>}
                      <span className="mt-1.5 block text-sm font-semibold text-blue-700 dark:text-blue-300">View profile</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {open && <Profile member={open} onClose={() => setOpen(null)} />}
    </div>
  );
};

const Profile: React.FC<{ member: BoardMember; onClose: () => void }> = ({ member: m, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const link = "inline-flex items-center gap-1.5 font-semibold text-blue-700 dark:text-blue-300 underline underline-offset-4";
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      aria-labelledby="profile-name"
      className="chat-window m-auto w-[min(40rem,calc(100vw-2rem))] max-h-[90dvh] overflow-y-auto rounded-2xl p-0 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 backdrop:bg-[#071326]/75"
    >
      <div className="p-6 sm:p-8">
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="float-right p-2 -m-2"><X className="w-6 h-6" /></button>
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <Avatar name={m.name} photo={m.photo} className="w-32 h-32 text-4xl" />
          <div>
            <h2 id="profile-name" className="text-2xl font-bold text-[#0B1E3B] dark:text-white">{m.name}</h2>
            <p className="font-semibold text-blue-700 dark:text-blue-300">{m.role}</p>
            <p className="mt-1">{[m.designation, m.institution, m.country].filter(Boolean).join(", ")}</p>
          </div>
        </div>
        {m.expertise && <p className="mt-6"><b>Areas of work:</b> {m.expertise}</p>}
        {m.bio && <p className="mt-4 leading-relaxed whitespace-pre-line">{m.bio}</p>}
        {(m.orcid || m.profile_url) && (
          <p className="mt-6 flex flex-wrap gap-6">
            {m.orcid && <a href={`https://orcid.org/${m.orcid}`} target="_blank" rel="noopener noreferrer" className={link}>ORCID <ExternalLink className="w-4 h-4" /></a>}
            {m.profile_url && <a href={m.profile_url} target="_blank" rel="noopener noreferrer" className={link}>Web profile <ExternalLink className="w-4 h-4" /></a>}
          </p>
        )}
      </div>
    </dialog>
  );
};

/** Editor and reviewer names of one book or paper; board members get their photo and profile. */
export const Credits: React.FC<{ editor?: string; reviewer?: string }> = ({ editor, reviewer }) => {
  const board = useBoard();
  const [open, setOpen] = useState<BoardMember | null>(null);
  const people = [
    { label: "Editor", names: editor },
    { label: "Reviewer", names: reviewer },
  ].flatMap(({ label, names }) => (names || "").split(/[,;\n]+/).map((n) => n.trim()).filter(Boolean).map((name) => ({ label, name, member: board.find((m) => nameKey(m.name) === nameKey(name)) })));
  if (!people.length) return null;
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-4">
      {people.map(({ label, name, member }) => {
        const body = (
          <>
            <Avatar name={name} photo={member?.photo || null} className="w-11 h-11 text-sm" />
            <span>
              <span className="block text-sm opacity-75">{label}</span>
              <span className={`block font-bold ${member ? "underline underline-offset-4" : ""}`}>{name}</span>
            </span>
          </>
        );
        return member ? (
          <button key={label + name} type="button" onClick={() => setOpen(member)} className="flex items-center gap-3 text-left">{body}</button>
        ) : (
          <div key={label + name} className="flex items-center gap-3">{body}</div>
        );
      })}
      {open && <Profile member={open} onClose={() => setOpen(null)} />}
    </div>
  );
};
