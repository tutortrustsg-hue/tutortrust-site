// Every published blog article, and the /blog/ index once, must show the Free Notes & Papers community links.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const community = JSON.parse(fs.readFileSync(path.join(root, "content/settings/community.json"), "utf8"));
const LINKS = [community.facebook, community.whatsapp, community.telegram];
const HEADING = "Get free notes and practice papers";
const TEXT = "Join our Tutor Trust SG Free Notes &amp; Papers community for P1 to JC.";

execFileSync(process.execPath, ["build.js"], { cwd: root, stdio: "inherit" });

assert.equal(community.instagram || "", "", "Instagram must stay blank until a link is provided");
for (const href of LINKS) assert.match(href, /^https:\/\//);

const posts = fs.readdirSync(path.join(root, "content/posts"))
  .filter(f => f.endsWith(".md"))
  .map(f => {
    const raw = fs.readFileSync(path.join(root, "content/posts", f), "utf8");
    const draft = /^draft:\s*true\s*$/m.test(raw);
    const title = (raw.match(/^title:\s*"?(.*?)"?\s*$/m) || [])[1];
    return { slug: path.basename(f, ".md"), draft, title };
  })
  .filter(p => !p.draft && p.title);

assert.ok(posts.length > 0, "expected published blog posts");

function communityBlock(html) {
  const m = html.match(/<aside class="community-cta[^"]*"[\s\S]*?<\/aside>/);
  return m ? m[0] : "";
}

function assertCommunityBlock(html, file) {
  const block = communityBlock(html);
  assert.ok(block, `${file} missing community CTA`);
  assert.match(block, new RegExp(HEADING.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(block, new RegExp(TEXT.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  for (const href of LINKS) {
    assert.ok(block.includes(`href="${href}"`), `${file} missing ${href}`);
  }
  assert.doesNotMatch(block, /instagram\.com/i, `${file} should not include an Instagram link yet`);
  assert.doesNotMatch(block, />Instagram</);
  assert.doesNotMatch(block, /every week|weekly/i, `${file} community block should not mention weekly posting`);
  assert.match(html, /Need a home tutor\?/);
  assert.match(html, /data-cta="article-form"|data-cta="blog-form"/);
}

for (const p of posts) {
  const file = `resources/${p.slug}/index.html`;
  const html = fs.readFileSync(path.join(dist, file), "utf8");
  assertCommunityBlock(html, file);
  assert.equal((html.match(/<aside class="community-cta/g) || []).length, 1, `${file} should show the community CTA once`);
  const bodyAt = html.indexOf('class="article-body"');
  const tutorAt = html.indexOf("Need a home tutor?");
  const communityAt = html.indexOf('<aside class="community-cta');
  assert.ok(bodyAt >= 0 && tutorAt > bodyAt, `${file} should keep the get-a-tutor callout after the article`);
  assert.ok(communityAt > tutorAt, `${file} community CTA should sit after the get-a-tutor callout`);
}

const blog = fs.readFileSync(path.join(dist, "blog/index.html"), "utf8");
assertCommunityBlock(blog, "blog/index.html");
assert.equal((blog.match(/<aside class="community-cta/g) || []).length, 1, "/blog/ should show the community CTA once");
assert.match(blog, /Need a home tutor\?/);
assert.match(blog, /data-cta="blog"/);

const notesIndex = fs.readFileSync(path.join(dist, "resources/index.html"), "utf8");
assert.doesNotMatch(notesIndex, /<aside class="community-cta/, "Free Notes index should not get the blog community CTA");

console.log(`✓ community CTA on ${posts.length} blog articles and once on /blog/`);
