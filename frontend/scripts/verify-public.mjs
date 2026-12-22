import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
const build = new URL("../build/", import.meta.url);
const read = name => fs.readFile(new URL(name,build),"utf8");
const sitemap=await read("sitemap.xml");
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]));
assert(urls.length>=18,"Expected indexed site routes");
const titles=new Set();
for(const url of urls){
  const route=url.pathname.replace(/^\//,"");
  const html=await read(route?path.join(route,"index.html"):"index.html");
  assert(html.includes("<h1>"),url.href+" lacks initial HTML content");
  assert(html.includes('rel="canonical" href="'+url.href+'"'),url.href+" canonical missing");
  assert(html.includes('id="site-schema"'),url.href+" structured data missing");
  const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert(title&&!titles.has(title),"Non-unique title: "+title);
  titles.add(title);
}
assert((await read("robots.txt")).startsWith("User-agent:"));
assert((await read("llms.txt")).includes("/services.json"));
const catalogue=JSON.parse(await read("services.json"));
assert.equal(catalogue.services.length,4);
assert.equal(catalogue.pricing.tiers.length,3);
const price=await read("pricing/index.html");
assert(price.includes("₹25,000/month") && price.includes("₹65,000/month"));
assert(price.includes("Book a free 30-minute call</a>"));
assert((await read("404.html")).includes('content="noindex"'));
console.log("Verified "+urls.length+" indexable routes, crawl files and catalogue.");
