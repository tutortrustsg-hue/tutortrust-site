# Tutor Trust SG website: setup & editing guide

Your website now has a private editor at **https://tutortrust.sg/admin/**. You can change the wording, publish blog posts, add tutors and post the Star Tutors (Tutor of the Month) there. Only your GitHub account can sign in.

## How it protects your Google "digital footprint"

- **Same domain, same addresses.** Every page keeps the URL Google already knows, such as `/tutors/deepa/` and `/tuition-rates/`. Edits update those pages; they never create a new website.
- **Real HTML pages.** When you save, the build turns your content into normal HTML pages, the same kind Google already reads. New blog posts and tutors get their own permanent addresses (`/resources/<post>/`, `/tutors/<name>/`).
- **Article feed.** New blog articles are also listed in `tutortrust.sg/resources/feed.xml`. Submit it in Google Search Console under *Sitemaps*, next to `sitemap.xml`, so Google finds new posts faster.
- **Automatic sitemap.** `sitemap.xml` is rebuilt every time you save, so Google is told which pages are new or updated.
- **Redirects.** If you ever delete or rename a page, add a redirect under *Star Tutors, FAQ & settings → Redirects* so its Google ranking moves to the new address. The old Shop and Tutor of the Month pages already redirect automatically (to Free Notes and Tutors).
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

### Publish a blog post
*Blog posts → New Blog post.* Write a title that matches what parents search for, a 1–2 sentence Google description, choose a category, add a cover image and write the article. Use *Heading 2* for main sections and link to the relevant subject or rates pages. Untick **Draft** and click **Publish**. The post appears at `tutortrust.sg/resources/<title-words>/` and on the Blog page (`tutortrust.sg/blog/`). Articles keep their `/resources/` addresses so Google's history for them isn't lost.

A starter article, *"How to Choose the Right Home Tutor in Singapore: A Parent's Checklist"*, is already included. Read it and change anything you'd like before going live.

### Add a new tutor
*Tutor profiles → New Tutor.* Fill in the details from the onboarding form. The **Web address name** (e.g. `andrea-lee`) becomes `tutortrust.sg/tutors/andrea-lee/`, so don't change it later. Tick the subjects they teach: they'll then automatically appear in the tutor directory, on the Tutors page and on each matching subject page. Use a square, bright headshot.

### Post the Star Tutors (Tutor of the Month)
*Star Tutors, FAQ & settings → Star Tutors.* Click **Add**, then **drag the new entry to the top**. Set the month, name, poster, small round photo, subjects and quote, and link their profile if they have one. Untick "Show on homepage" for past winners. Current winners appear in the **Star Tutors** section at the top of the Tutors page; past winners are listed underneath it.

### Edit the FAQ
*Star Tutors, FAQ & settings → FAQ.* Write each question the way a parent would type it into Google ("How much does home tuition cost per month?"). Answers can include links. Each question gets its own link (e.g. `/faq/#q-how-much-does-home-tuition-cost-per-month`) and is added to Google's FAQ data automatically.

### University logos
*Star Tutors, FAQ & settings → Universities (logos).* Each university has a **small crest** (shown beside the university name on tutor profiles) and a **full logo** (shown in the "Tutors from leading universities" strip on the Home and Tutors pages). Tick **Show in the logo strip** to include it there. To add a new university, add it here first, then tick it on the tutor's profile.

---

## For a web developer

- `build.js`: a dependency-free Node build (`node build.js` writes the site to `dist/`). Netlify runs it on every commit.
- `content/`: everything the editor changes (JSON and Markdown).
- `templates/`: the shared header/footer shell and the layouts for generated pages (tutors, FAQ, blog, free notes).
- Hand-written pages (homepage, about, contact, rates, subjects) contain `data-cms="…"` markers. The build replaces those elements' text with `content/pages/<page>.json`. If you add new text to a hand-written page, add a matching `data-cms` key, a JSON entry and a field in `admin/config.yml`.
- `admin/config.yml`: the editor's configuration (Decap CMS 3.17.3, GitHub backend).

## Free Notes: topical notes and PDFs

- Topic pages live in `content/notes/sec-1-e-maths/` and `content/notes/general-paper/` (editable in the editor under "Free Notes – …").
- Each set has a downloadable PDF in `downloads/`. After editing notes, rebuild the PDFs with `tools/make-notes-pdf.py` (see the comments at the top of that file) and commit them, so the download matches the web pages.
