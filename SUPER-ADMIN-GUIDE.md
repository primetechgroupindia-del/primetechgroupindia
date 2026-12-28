# Super Admin Panel – Quick Guide

Open **http://localhost:3000/admin** (or `https://your-domain/admin`).

## Login
- Password = `SUPER_ADMIN_PASSWORD` from `.env`.
- In development, if it is empty, a temporary password is printed in the terminal when you run `npm run dev`.
- Google login works for the e-mails listed in `SUPER_ADMIN_EMAILS` (default: primeiot.innovation@gmail.com).

## What the Super Admin can do (no code)
| Area | What you can do |
|---|---|
| **Live Editor** (Dashboard → Open Live Editor) | Click any text / image / card / button on the real website → Edit text, change colors & size, replace image, change link, or Delete (hide). |
| **Website Content** | Add / edit / duplicate / reorder / delete books, journal papers, editorial board, projects, services, patents, contacts, statistics, etc. |
| **Visual Edits** | See every change made with the Live Editor; edit or restore the original. |
| **Pages & Titles** | Turn a page on/off, change browser-tab titles. |
| **Announcement** | Show a banner message on all pages. |
| **Inquiries** | See contact / appointment requests and change their status. |
| **Custom CSS** | Advanced global styling. |
| **Backups** | Restore any of the last 30 published versions, export/import all edits. |

Changes are a **draft** until you press **Publish changes**. The original source files are never modified.

## Where data is stored
Everything is saved in Supabase (run `supabase-setup.sql` once; it is safe to run again):
- `cms_content`: website edits and backups
- `submissions`: inquiries, appointments, manuscripts, book proposals, reviewer applications, newsletter
- `manuscripts` storage bucket (private): files sent by authors

Needs `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` on the server. The website does not send e-mail
notifications: check **Inquiries** in the admin panel. Changing `SUPER_ADMIN_PASSWORD` logs everyone out.
