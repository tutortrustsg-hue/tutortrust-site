# Tutor Trust SG website: setup & editing guide

Your website now has a private editor at **https://tutortrust.sg/admin/**. You can change the wording, publish blog posts, add tutors and post the Tutor of the Month there. Only your GitHub account can sign in.

## How it protects your Google "digital footprint"

- **Same domain, same addresses.** Every page keeps the URL Google already knows, such as `/tutors/deepa/` and `/tuition-rates/`. Edits update those pages; they never create a new website.
- **Real HTML pages.** When you save, the build turns your content into normal HTML pages, the same kind Google already reads. New blog posts and tutors get their own permanent addresses (`/resources/<post>/`, `/tutors/<name>/`).
- **Article feed.** New articles are also listed in `tutortrust.sg/resources/feed.xml`. Submit it in Google Search Console under *Sitemaps*, next to `sitemap.xml`, so Google finds new posts faster.
- **Automatic sitemap.** `sitemap.xml` is rebuilt every time you save, so Google is told which pages are new or updated.
- **Redirects.** If you ever delete or rename a page, add a redirect under *Tutor of the Month, FAQ & settings → Redirects* so its Google ranking moves to the new address.
- **The editor is hidden from Google.** `/admin/` is blocked in `robots.txt` and marked "noindex".

Rules of thumb:

1. Never change a tutor's **Web address name** or rename a published blog post's file. Edit the content instead.
2. Don't delete pages. If you must, add a redirect.
3. Keep using the **same Netlify site** connected to tutortrust.sg. Don't create a new site.

---

## One-time setup (about 20–30 minutes)

At the moment Netlify serves uploaded files. The editor needs the website to live in a **GitHub repository** that Netlify builds from, because every save in the editor is stored there.

### Step 1: Put the website files on GitHub

1. Create a free account at github.com, if you don't have one.
2. Create a **new private repository** named `tutortrust-site`. Leave "Add a README" unticked.
3. Upload every file in this folder (everything in the zip **except** the `dist` folder, if present). The easiest way is **GitHub Desktop**: clone the empty repository, copy all the files in, then "Commit to main" and "Push origin".
   - If you use the website's upload button instead, it accepts 100 files at a time, so upload in two batches (for example, the `subjects` folder first, then everything else).
4. Open `admin/config.yml` on GitHub, click the pencil to edit, and change this line:
   ```
   repo: YOUR-GITHUB-USERNAME/tutortrust-site
   ```
   to your real GitHub username, e.g. `repo: tutortrustsg/tutortrust-site`. Commit the change.

### Step 2: Connect your existing Netlify site to the repository

1. Log in to Netlify and open the **existing tutortrust.sg site**. Don't click "Add new site".
2. Go to **Site configuration → Build & deploy → Continuous deployment → Link repository**, choose GitHub and select `tutortrust-site`.
3. The build settings are read from `netlify.toml` automatically. If Netlify asks, use:
   - Build command: `node build.js`
   - Publish directory: `dist`
4. Click **Deploy**. After about a minute, check that https://tutortrust.sg looks right. The address and domain stay exactly the same.

### Step 3: Let the editor sign in with GitHub

1. On GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Application name: `Tutor Trust SG editor`
   - Homepage URL: `https://tutortrust.sg`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
2. Click **Register**, copy the **Client ID**, then click **Generate a new client secret** and copy that too.
3. In Netlify: **Site configuration → Access & security → OAuth → Install provider → GitHub**. Paste the Client ID and Client secret, then save.

### Step 4: Sign in

Go to **https://tutortrust.sg/admin/** and click **Login with GitHub**. Only people with write access to your GitHub repository can log in, so keep it private and don't add collaborators unless you want them editing.

Once you're signed in, a yellow **✎ Edit this page** button appears at the bottom-left of every page, **only in your browser**. Click it to jump straight to that page's content in the editor.

---

## Everyday editing

Every time you click **Publish** in the editor, the change is saved to GitHub, Netlify rebuilds the site, and it's live in about 1–2 minutes.

### Change the wording on a page
*Website wording → choose the page.* Each box is one heading, paragraph or button, labelled with its current text. Change the **English** text; the Chinese, Malay and Tamil boxes are optional, and an empty box falls back to English. Some boxes contain small bits of code like `<a href="...">` (links) or `<small>/hr</small>`. Change the words around them and leave the code as it is.
You can also change each page's **Google title** and **Google description** here.

### Publish a blog post (Resources)
*Blog posts → New Blog post.* Write a title that matches what parents search for, a 1–2 sentence Google description, choose a category, add a cover image and write the article. Use *Heading 2* for main sections and link to the relevant subject or rates pages. Untick **Draft** and click **Publish**. The post appears at `tutortrust.sg/resources/<title-words>/` and on the Resources page.

A starter article, *"How to Choose the Right Home Tutor in Singapore: A Parent's Checklist"*, is already included. Read it and change anything you'd like before going live.

### Add a new tutor
*Tutor profiles → New Tutor.* Fill in the details from the onboarding form. The **Web address name** (e.g. `andrea-lee`) becomes `tutortrust.sg/tutors/andrea-lee/`, so don't change it later. Tick the subjects they teach: they'll then automatically appear in the tutor directory, on the Tutors page and on each matching subject page. Use a square, bright headshot.

### Post the Tutor of the Month
*Tutor of the Month, FAQ & settings → Tutor of the Month.* Click **Add**, then **drag the new entry to the top**. Set the month, name, poster, small round photo, subjects and quote, and link their profile if they have one. Untick "Show on homepage" for past winners. They stay on the archive page at `/tutor-of-the-month/`, which keeps building SEO value over time.

### Edit the FAQ
*Tutor of the Month, FAQ & settings → FAQ.* Write each question the way a parent would type it into Google ("How much does home tuition cost per month?"). Answers can include links. Each question gets its own link (e.g. `/faq/#q-how-much-does-home-tuition-cost-per-month`) and is added to Google's FAQ data automatically.

### Edit the shop (worksheets & notes)
*Tutor of the Month, FAQ & settings → Shop.* Add or edit products: name, subject group, price, cover image and description. Each product gets its own page at `tutortrust.sg/shop/<web address>/`, which Google can index, and it appears in the cart and checkout automatically. Don't change a product's web address after publishing. Untick "Show in shop" to hide a product instead of deleting it.
Upload each worksheet's PDF under **Paid download file**. It is stored in the private `private-downloads` folder, which is never published on the website. Once Stripe is set up (below), customers pay and receive their download automatically.

### University logos
*Tutor of the Month, FAQ & settings → Universities (logos).* Upload each university's official logo (PNG or SVG with a transparent background), but only logos you have permission to use, since universities have brand rules. Until a logo is uploaded, a coloured badge with the short name (e.g. **NUS**) is shown beside the university's full name. To add a new university, add it here first, then tick it on the tutor's profile.

---

## Automatic worksheet delivery (Stripe): one-time setup, about 30 minutes

**How it works once set up:**
1. A parent adds worksheets to the cart and clicks **Continue to payment**.
2. They pay on Stripe's secure checkout page with PayNow or a card.
3. Stripe confirms the payment instantly. The thank-you page shows **Download** buttons, and an email with the same links is sent to the parent, with a copy to you.
4. The links work for 7 days. The files themselves stay private.

**Until this is set up,** the shop keeps working exactly as before (the PayNow QR, then you email the file yourself). The same happens if any worksheet in the cart has no file uploaded yet.

### 1. Stripe (payments)
1. Sign up at **stripe.com** as a Singapore business and complete the activation (business details and bank account for payouts).
2. **Settings → Payment methods:** make sure **PayNow** and **Cards** are turned on.
3. **Developers → API keys:** copy the **Secret key** (starts with `sk_live_`).
4. **Developers → Webhooks → Add endpoint:**
   - Endpoint URL: `https://tutortrust.sg/api/stripe-webhook`
   - Events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`
   - After saving, copy the **Signing secret** (starts with `whsec_`).

Stripe charges a fee per payment. With PayNow, customers' bank apps show the payee as Stripe Payments Singapore.

### 2. Resend (sends the download email)
1. Sign up at **resend.com**.
2. **Domains → Add domain → `tutortrust.sg`.** Add the DNS records it shows, wherever your domain's DNS is managed (Netlify DNS or your domain registrar), then click **Verify**.
3. **API Keys → Create API key** and copy it (starts with `re_`).

### 3. Add the settings to Netlify
In Netlify: **Site configuration → Environment variables → Add a variable**, and add each of these:

| Key | Value |
| --- | --- |
| `STRIPE_SECRET_KEY` | your Stripe secret key (`sk_live_…`) |
| `STRIPE_WEBHOOK_SECRET` | your webhook signing secret (`whsec_…`) |
| `RESEND_API_KEY` | your Resend API key (`re_…`) |
| `EMAIL_FROM` | `Tutor Trust SG <orders@tutortrust.sg>` |
| `ORDER_NOTIFY_EMAIL` | `tutortrustsg@gmail.com` (you get a copy of every order) |
| `DOWNLOAD_SECRET` | any long random text, at least 40 characters (e.g. from a password generator). Keep it secret. |

Then go to **Deploys → Trigger deploy → Deploy site** so the settings take effect.

### 4. Upload the files and test
1. In the editor: **Shop → each product → Paid download file** → upload the PDF (under about 4 MB) → Publish.
   - Backup method: upload the PDF on GitHub into the `private-downloads` folder, then type `/private-downloads/your-file.pdf` in that product's field.
2. **Test first:** use Stripe's *test mode* keys (`sk_test_…`, plus a test-mode webhook). Buy a worksheet with the test card `4242 4242 4242 4242`, any future date and any CVC. Check that the email arrives and the download works.
3. Then switch the two Stripe variables to your **live** keys and live webhook, and trigger a deploy again.

---

## For a web developer

- `build.js`: a dependency-free Node build (`node build.js` writes the site to `dist/`). Netlify runs it on every commit.
- `content/`: everything the editor changes (JSON and Markdown).
- `templates/`: the shared header/footer shell and the layouts for generated pages (tutors, FAQ, resources, Tutor of the Month).
- Hand-written pages (homepage, about, contact, rates, subjects) contain `data-cms="…"` markers. The build replaces those elements' text with `content/pages/<page>.json`. If you add new text to a hand-written page, add a matching `data-cms` key, a JSON entry and a field in `admin/config.yml`.
- `netlify/functions/`: shop payment functions (`/api/checkout`, `/api/stripe-webhook`, `/api/order`, `/api/download`), with shared code in `netlify/lib/shop.mjs`. Paid files live in `private-downloads/`, which is bundled with the functions and never copied to `dist/`.
- `admin/config.yml`: the editor's configuration (Decap CMS 3.17.3, GitHub backend).
