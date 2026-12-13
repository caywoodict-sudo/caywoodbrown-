# Caywood Brown Foundation website: editor guide

This guide is for staff and volunteers who update the website. You don't need to write code.

- **Admin address:** https://caywoodbrownfoundation.org/admin
- **Who to ask for an account:** a System Administrator (see [Roles](#1-roles-what-you-can-do)).
- **When something breaks:** see [Getting help](#9-getting-help).

---

## Contents

1. [Roles: what you can do](#1-roles-what-you-can-do)
2. [Signing in and finding your way](#2-signing-in-and-finding-your-way)
3. [Drafts, preview and publishing](#3-drafts-preview-and-publishing)
4. [Site & Organization Settings](#4-site--organization-settings)
5. [Website content](#5-website-content)
6. [Images and the media library](#6-images-and-the-media-library)
7. [The inbox: volunteers, inquiries and comments](#7-the-inbox-volunteers-inquiries-and-comments)
8. [What the admin can't change yet](#8-what-the-admin-cant-change-yet)
9. [Getting help](#9-getting-help)
10. [Practice exercises](#10-practice-exercises)

---

## 1. Roles: what you can do

Every account has one role, set by an administrator under **Settings → Users**.

| Task | Content Editor | Volunteer Coordinator | System Administrator |
|---|:-:|:-:|:-:|
| Edit programmes, events, blog posts, testimonials, team | ✅ | | ✅ |
| Edit Site & Organization Settings | ✅ | | ✅ |
| Upload images | ✅ | ✅ | ✅ |
| Review volunteer applications, export the register | | ✅ | ✅ |
| Handle inquiries from the contact and partner forms | | ✅ | ✅ |
| Moderate comments | ✅ | ✅ | ✅ |
| Delete content, volunteers or images | | | ✅ |
| Create accounts and change roles | | | ✅ |

Ask for the smallest role that covers your work. Most people should be a Content Editor or a Volunteer Coordinator, not an administrator.

---

## 2. Signing in and finding your way

1. Go to https://caywoodbrownfoundation.org/admin and sign in with your email and password.
2. After 5 wrong passwords the account locks for 10 minutes. Sign-ins last 8 hours.
3. **Forgot your password?** The "Forgot password" link doesn't send emails yet. Ask an administrator to set a new password for you.
4. To change your own password: your profile icon (top right) → **Account** → **Change password**.

### The dashboard

The home screen shows cards for the parts of the site your role can use, with counts such as "volunteers waiting for review" or "comments pending". Click a card to open that list, already filtered.

### The menu (left side)

| Group | What's in it |
|---|---|
| **Website Content** | Programs & Initiatives, Events & Outreaches, Blog Posts & News, Beneficiary Testimonials, Leadership & Team |
| **Inbox** | Volunteer Applications, General Submissions & Inquiries, User Comments & Moderation |
| **Media** | Media Library & Assets (all uploaded images and PDFs) |
| **Settings** | Site & Organization Settings, Users |

### Lists

Every section opens as a list. You can:
- search with the box at the top,
- click a column heading to sort,
- use **Filters** to narrow the list (for example, only "Pending" comments),
- click a row to open it.

---

## 3. Drafts, preview and publishing

**Programmes, events and blog posts** have drafts. Nothing you type appears on the public site until you publish it.

| Button | What it does |
|---|---|
| (autosave) | Your changes save as a draft every few seconds. Safe to close the tab. |
| **Preview** / live preview pane | Shows the page exactly as it will look, with a dark "preview" bar at the bottom of the screen. Only signed-in staff can see a preview. |
| **Publish changes** | Makes the current version public. The site updates within a few seconds. |
| **Unpublish** (in the ⋯ menu) | Hides a published page again. |
| **Versions** tab | Lists every earlier version. You can open one and **Restore** it if a mistake was published. |

**Testimonials, team members and Site Settings** have no drafts: clicking **Save** publishes immediately. Double-check before you save.

### Leave preview mode

While you're previewing, the preview bar stays at the bottom of every page you visit. Click the yellow **Exit preview** button in it to see the site as the public sees it.

---

## 4. Site & Organization Settings

**Settings → Site & Organization Settings.** Change a detail here once and it updates everywhere it appears: the header, footer, contact, partner, donate, events and FAQ pages.

| Tab | Fields used on the site |
|---|---|
| **General Information** | Organization Name, CAC Registration Number, Official Documents & Secretariat Email, General Enquiries Email, Primary Contact Phone, Abuja Office Address, Port Harcourt HQ Address |
| **Banking & Donations** | Primary Bank Name, Account Name, NUBAN Account Number, Donation Remittance Instructions |
| **Social Media & Links** | Facebook, X (Twitter), Instagram, LinkedIn and YouTube links in the footer. Leave a field empty to hide that icon. |
| **Mission, Vision & Core Values** | Stored here, but **not shown on the site yet**: the About page text is in the code. See [section 8](#8-what-the-admin-cant-change-yet). |

**Bank details matter.** Donors send money to whatever account is shown. A second person should check the account number after any change.

Phone numbers: type them the normal way (for example `0803 123 4567` or `+234 803 123 4567`). The site formats them.

---

## 5. Website content

All of these are under **Website Content**.

### Blog Posts & News

The blog appears at `/blog` once at least one post is published. While there are no posts, visiting `/blog` sends people to `/events`.

1. **Create new**.
2. Fill in **Article Title**. The **URL Slug** fills itself in from the title (for example `my-first-post` → `/blog/my-first-post`). Change it only before you first publish: changing it later breaks links people have shared.
3. Pick a **Category**, write a **Short Excerpt / Teaser** (shown on the blog list) and choose a **Header Photograph**.
4. Write the **Full Article Content**. The toolbar has headings, bold, lists, links, quotes and images. Type `/` on an empty line to see all block types.
5. Untick **Allow public comments on this article** if you don't want comments.
6. Preview, then **Publish changes**. The **Publish Date** and **Author** fill themselves in.

### Programs & Initiatives

These are the programme cards on `/programs` and on the home page.

| Field | What it controls |
|---|---|
| Program Title, Executive Summary | The card's heading and text |
| Thematic Intervention Pillar | The icon and grouping |
| Card Badge Label | The small label on the card, for example "Digital Skills" |
| Card Highlights | Bullet points on the card. Add one row per point. |
| Cohort Status | Enrollment Open, Upcoming Cohort, In Progress / Ongoing, or Archived / Completed |
| Institutional Partner | Partner name shown with the programme |
| Display Order | Lower numbers appear first |
| Featured Hero Photograph | The card and page photo |
| Curriculum Modules / Syllabus | The module list on a new programme's page |

**A new programme** you create here gets its own page automatically at `/programs/<slug>`.
**The existing programmes** (computer appreciation, music training and so on) also have hand-designed detail pages. Editing them here changes their cards, but not the text on those detail pages. See [section 8](#8-what-the-admin-cant-change-yet).

### Events & Outreaches

These appear on the home page, `/events` and each event's own page.

| Field | What it controls |
|---|---|
| Event Title, Subtitle, Badge Text | Heading area |
| Event Category, Event Date, Location | Details shown on the card and page |
| Executive Summary | Card text |
| Full Recap | The main text on the event page |
| Key Activities / Highlights | Bulleted list on the event page; hidden if empty |
| Collaborators & Partners | Partner list on the event page; hidden if empty |
| Primary Cover Photograph | The card and page header photo |
| Event Photo Gallery | Photos on the event page, each with an optional caption |
| Feature on Homepage | Tick to show the event on the home page |

As with programmes: **new events** are fully controlled from here. The six older events have hand-written detail pages, so editing their Full Recap here won't change their page.

### Beneficiary Testimonials

Shown on the home page.

- **Name as shown:** use first name and initial only (for example "Blessing E., 22") to protect people's privacy. Get the person's consent first.
- **Show on the home page:** untick to hide a testimonial without deleting it.
- **Use as the large featured story:** tick on **one** testimonial only. It becomes the big story at the top of the section and uses the **Featured Story Headline**.
- **Display Order:** lower numbers appear first. The home page shows up to 6 cards plus the featured story.

### Leadership & Team

Shown on `/team`.

- **Show on the team page:** untick to hide someone, for example when they leave.
- **Contact Email:** shown publicly. Only add an address the person agreed to publish. Never add a placeholder.
- **Display Order:** lower numbers first.

---

## 6. Images and the media library

- Upload from any image field, or from **Media → Media Library & Assets → Create new**.
- Images are stored on Cloudinary, which resizes them for phones and computers automatically. Upload the best-quality original you have (JPG or PNG; PDFs also work).
- **Always fill in Alt Text.** Describe what's in the picture in one sentence (for example "Students at computers during the digital literacy class in Port Harcourt"). Screen readers for blind visitors read it, and it helps Google.
- **Photo Caption / Credit:** add the photographer's name if they asked for credit.
- Only administrators can delete images. Before deleting, check the image isn't used on a page.
- Only upload photos of children with the parent's or guardian's permission, and never show a child's full name.

---

## 7. The inbox: volunteers, inquiries and comments

### Volunteer Applications

New applications from the `/volunteer` form arrive here with status **Pending Review**. Each gets an **Official Volunteer ID** (for example `CBF-VOL-2026-4821`) when it's submitted; the applicant sees it on screen, and staff can search by it.

1. Open an application. Section A onwards holds what the applicant wrote. The sidebar fields are for staff.
2. Move the **Application Status** along: Pending Review → Under Review → Interview Scheduled → Accepted & Enrolled (or Not Accepted / Waitlisted) → Completed Service.
3. Fill in **Assigned Department**, **Assigned Supervisor**, **Interview Date / Time**, **Authorized Reviewing Officer** and **Official Remarks / Internal Notes**.

**Export the register.** Above the list:
- **Download CSV** opens in Excel or Google Sheets. It uses the status filter you have chosen.
- **Open printable register** gives a print-friendly page. Use your browser's Print → Save as PDF.

Applications hold personal data (phone numbers, addresses, dates of birth). Don't forward exports by email or leave printouts lying around. Delete old exports from your Downloads folder.

### General Submissions & Inquiries

Messages from the contact, partner and enrolment forms. The **Submission Category** says which form it came from. Move the **Processing Status** along (New Submission → Under Review → Contacted / Responded → Enrolled / Accepted, or Archived), and use **Staff Internal Notes** to record what was done. These notes are never shown publicly.

### User Comments & Moderation

Comments on blog posts arrive as **Pending Moderation** and aren't public until approved.

1. Open the comment and read it.
2. Set **Moderation Status** to **Approved (Visible Publicly)** to show it, **Spam / Hidden** for spam or abuse, or **Trash** for anything else you don't want shown.
3. Optionally write an **Official Foundation Response**. It appears under the comment on the site.
4. Save.

The commenter's email is never shown on the site. Don't approve spam, abuse or anything that shares someone's personal details.

---

## 8. What the admin can't change yet

These parts of the site are written in code. Ask a developer to change them (see `docs/DEVELOPER-HANDBOOK.md`):

- The **navigation menu** in the header and footer links.
- The **About** and **Founder's letter** pages, and the mission, vision and core values text.
- The **detail pages of the original programmes** (cards are editable; the page text isn't).
- The **detail pages of the six original events** (same).
- Page layouts, colours and fonts.
- Password-reset emails (no email service is connected yet).

---

## 9. Getting help

| Problem | What to do |
|---|---|
| Can't sign in / locked out | Wait 10 minutes, then ask an administrator to reset your password |
| Published something by mistake | Open it → **Versions** → restore the earlier version, or **Unpublish** |
| A change isn't showing on the site | Check it's published (not just saved as a draft), then refresh the page after a minute. Exit preview mode if the preview bar is showing. |
| The site or admin is down | Tell the developer on duty (see the contacts in the developer handbook) |
| Something looks wrong on a phone | Send a screenshot and the page address to the developer |

---

## 10. Practice exercises

Do these on a practice copy of the site if a developer has set one up for you, or with a test item you delete afterwards.

1. **Settings:** change the General Enquiries Email, check the contact page shows it, then change it back.
2. **Blog:** write a short post with a header photo and one heading, preview it, publish it, and open it on the live site.
3. **Comment:** leave a comment on your post from the public page, then approve it in the admin and add an official response.
4. **Testimonial:** add a testimonial, untick "Show on the home page", save, and confirm it's gone from the home page.
5. **Volunteers:** filter the list to "Pending" and download the CSV.
6. **Undo:** edit a programme's summary, publish, then restore the previous version from the Versions tab.
7. **Tidy up:** unpublish or delete (administrators) everything you created.
