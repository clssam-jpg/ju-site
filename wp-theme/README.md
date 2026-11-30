# Jaya Uni'ang - WordPress theme (v2)

A classic PHP theme generated from the v2 static site. Pages, design and content are the same as the
static site; the two forms are handled by **Contact Form 7** and email is sent through an **SMTP plugin**.

> Built without a WordPress install to test against. Do the first install on a staging copy and walk
> through the checklist at the bottom before pointing the real domain at it.

## 1. Install (self-hosted WordPress from wordpress.org)

1. Zip the `jaya-uniang` folder (this repo's `wp-theme/jaya-uniang`) - or use `dist/jaya-uniang-theme.zip`
   if you built it with the helper command below.
2. WordPress admin -> **Appearance -> Themes -> Add New -> Upload Theme**, upload the zip, **Activate**.
3. On activation the theme automatically:
   - creates all 33 pages, filled with block content, with the right slugs and parent pages (`/about/heritage/`, `/products/fn/`, ...)
   - sets **Home** as the static front page
   - switches permalinks to `/%postname%/` if they were still "Plain"

## 2. Email: Contact Form 7 + SMTP plugin

1. **Plugins -> Add New**, install and activate:
   - **Contact Form 7**
   - **WP Mail SMTP** (or FluentSMTP / Post SMTP - any SMTP plugin works)
2. Opening any admin screen after Contact Form 7 is active creates two forms, **JU Contact** and
   **JU Partner**, already laid out and styled. (Their text is in `forms/contact.txt` and
   `forms/partner.txt` if you ever need to recreate them by hand.)
3. Configure SMTP (WP Mail SMTP -> Settings):
   - **From Email**: a real mailbox on your own domain, e.g. `website@yourdomain.com`
   - tick **Force From Email**
   - Mailer: your company mail host (**Other SMTP**), Google Workspace or Microsoft 365, or a transactional
     service (Brevo, Mailgun, SendGrid). Use an app password / API key, never the mailbox password.
   - Send the plugin's **test email** and confirm it arrives (check Spam).
4. Add SPF and DKIM records for your domain (your mail provider shows the exact values) so the mail
   isn't flagged as spam.

Credentials are entered in the WordPress admin only. Never commit them to this repository.

### Where each message goes

The **Topic** dropdown in *JU Contact* routes the email (the text after the `|` is the recipient):

| Topic | Delivered to |
|---|---|
| Product enquiries | ashleylai@uniang.com, paulang@uniang.com |
| Distribution partnership | davidlee@uniang.com, paulang@uniang.com |
| Career opportunities | josephinechin@uniang.com, rosetinepun@uniang.com |
| Other | ashleylai@uniang.com, paulang@uniang.com |

To change a recipient: **Contact -> Contact Forms -> JU Contact**, edit the address after the `|` in the
Topic line. *JU Partner* always goes to davidlee@uniang.com and paulang@uniang.com (Mail tab -> To).

Spam protection: Contact Form 7 -> **Integration** lets you add reCAPTCHA v3 or Cloudflare Turnstile
(plugin) - recommended before go-live.

## 3. Things to know

- **Editing content (block editor).** Every page's content is stored as WordPress blocks, so you edit it under
  **Pages** like any other page. Headings, paragraphs, lists and images are normal editable blocks, grouped in
  Group blocks that carry the site's CSS classes (select a Group -> Advanced -> *Additional CSS class(es)*).
  Decorative parts - hero artwork, icons, the Sabah map and branch locator, buttons, the FAQ questions, the
  carousel - are **Custom HTML** blocks: click one to edit its HTML. Add new text blocks inside the existing
  Groups so they pick up the right styling.
- **Don't delete the class names** on Group blocks: the layout (grids, cards, spacing) depends on them.
- **Per-page SEO title/description and the highlighted nav item** are stored as page meta
  (`_ju_seo_title`, `_ju_seo_desc`, `_ju_nav`). An SEO plugin (Yoast / Rank Math) will override the title.
- **Links and images inside the content are root-relative** (`/contact/`, `/wp-content/themes/jaya-uniang/...`),
  so the site must live at the domain root (not in a sub-folder) and the theme folder must stay named `jaya-uniang`.
- **Re-importing a page.** Content is only written into pages that are empty, so your edits are never
  overwritten. To restore a page to the original, clear its content (or delete the page) and switch the theme
  off and on again; the source for each page is `content/<page>.html`.
- **Regenerating from the static site.** The `content/*.html` files are generated from the v2 static HTML.
  If the static pages change, the generator needs re-running (ask me to do it).
- **Block editor look.** The editor loads the site CSS so pages look roughly right while editing; the front
  end is the source of truth.
- **Contact Form 7 autop is turned off** for the whole site (`wpcf7_autop_or_not` in `functions.php`) because
  the extra `<p>`/`<br>` tags break the form layout.
- The "Partner With Us" form has one combined *Business email / phone* field (as designed), so the reply-to
  header isn't set on those emails - copy the contact details from the message.
- Updating the theme: re-activating it never overwrites pages that already exist.

## 4. Go-live checklist (staging first)

- [ ] Home page loads at `/`, nav dropdowns work, current section is highlighted
- [ ] Open every nav link and a product page and an events page (no 404s)
- [ ] Images load on Home, Network, product pages
- [ ] Send each **Topic** from the Contact page; confirm it lands in the right inbox (and not in spam)
- [ ] Submit the Partner With Us form; confirm both davidlee@uniang.com and paulang@uniang.com receive it
- [ ] Mobile layout: menu button opens, forms usable
- [ ] Site Title and Admin Email set in **Settings -> General** (used as the From name)

## Build the upload zip

From the repo root (PowerShell):

```powershell
New-Item -ItemType Directory -Force dist | Out-Null
Compress-Archive -Path wp-theme\jaya-uniang -DestinationPath dist\jaya-uniang-theme.zip -Force
```
