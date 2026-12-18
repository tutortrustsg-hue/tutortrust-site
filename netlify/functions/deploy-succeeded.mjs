// Runs automatically after every successful Netlify deploy (event-triggered function).
// Tells Bing, Yandex, Seznam and other IndexNow engines which pages changed, using the
// sitemap's <lastmod> dates, so updated pages get recrawled without anyone pinging by hand.
const HOST = "tutortrust.sg";
const KEY = "5b176ad665b24bef91822b2362e53202";

export const handler = async () => {
  try {
    const xml = await (await fetch(`https://${HOST}/sitemap.xml`, { headers: { "cache-control": "no-cache" } })).text();
    const since = Date.now() - 3 * 24 * 3600 * 1000; // pages changed in the last 3 days
    const urls = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
      .filter(([, , d]) => Date.parse(d) >= since).map(([, u]) => u).slice(0, 10000);
    if (!urls.length) return { statusCode: 200, body: "no recent changes" };
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
    });
    console.log(`IndexNow: ${urls.length} URLs, status ${r.status}`);
    return { statusCode: 200, body: `ok ${r.status} ${urls.length}` };
  } catch (e) {
    console.log("IndexNow failed", e);
    return { statusCode: 200, body: "error" };
  }
};
