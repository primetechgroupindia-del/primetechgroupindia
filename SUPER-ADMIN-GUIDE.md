# Super Admin Panel – Quick Guide

Open **http://localhost:3000/admin** (or `https://your-domain/admin`).

## Login
- Password = `SUPER_ADMIN_PASSWORD` from `.env`.
- In development, if it is empty, a temporary password is printed in the terminal when you run `npm run dev`.
- Google login works for the e-mails listed in `SUPER_ADMIN_EMAILS` (default: primeiot.innovation@gmail.com).

## What the Super Admin can do (no code)
| Area | What you can do |
|---|---|
| **Home** | See who is waiting for an answer, coming appointments, and mistakes found on the website (missing or wrong ISBN, duplicates). |
| **Inbox** | Read and answer inquiries, appointments, manuscripts and proposals by WhatsApp, email or phone; change status; export for Excel. |
| **Publications** | Upload a PDF: pages, ISBN and year are read from it. Edit, hide or delete. |
| **Editorial Board** | Add editors and reviewers of the journal and the books, with photo and profile. Reviewer applications in the Inbox can be added with one press. |
| **Website text** | Add / edit / reorder / delete projects, services, journal papers, contacts, statistics. |
| **Settings** | Announcement banner, pages on/off, Live Editor changes, backups. |
| **Edit the website** (button on Home) | Click any text, image or button on the real website to change it. |

Changes are a **draft** until you press **Publish changes**. The original source files are never modified.

## Where data is stored
Everything is saved in Supabase (run `supabase-setup.sql` once; it is safe to run again):
- `cms_content`: website edits and backups
- `submissions`: inquiries, appointments, manuscripts, book proposals, reviewer applications, newsletter
- `board_members` and the public `profiles` bucket: editorial board and photos
- `manuscripts` storage bucket (private): files sent by authors

Needs `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` on the server. The website does not send e-mail
notifications: check **Inquiries** in the admin panel. Changing `SUPER_ADMIN_PASSWORD` logs everyone out.
