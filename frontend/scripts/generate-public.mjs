// Runs after the existing CRA production build; no additional dependencies.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const build = path.join(root,"build");
const load = async name => import("data:text/javascript;base64,"+Buffer.from(await fs.readFile(path.join(root,"src/data",name),"utf8")).toString("base64"));
const [content,articles,site] = await Promise.all([load("content.js"),load("articles.js"),load("site-pages.js")]);
const {pages,catalogue,frame,esc} = site.createSite(content,articles.ARTICLE_BODIES);
const template = await fs.readFile(path.join(build,"index.html"),"utf8");
if(!/<div id=["']root["']><\/div>/.test(template)) throw Error("Expected empty CRA root not found");
const write = async (file,body)=>{const dest=path.join(build,file);await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,body);};
const json = value=>JSON.stringify(value).replace(/</g,"\\u003c");
for(const page of pages){
  const canonical=site.ORIGIN+page.path;
  const meta='<link id="site-canonical" rel="canonical" href="'+esc(canonical)+'"><meta property="og:title" content="'+esc(page.title)+'"><meta property="og:description" content="'+esc(page.description)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:type" content="website"><meta name="robots" content="'+(page.index?"index,follow":"noindex,follow")+'"><script id="site-schema" type="application/ld+json">'+json(page.schema)+'</script>';
  const html=template.replace(/<title>.*?<\/title>/s,()=>'<title>'+esc(page.title)+'</title>').replace(/<meta\s+name=["']description["'][^>]*>/i,()=>'<meta name="description" content="'+esc(page.description)+'">').replace("</head>",()=>meta+"</head>").replace(/<noscript>.*?<\/noscript>/s,"").replace(/<div id=["']root["']><\/div>/,()=>'<div id="root">'+frame(page)+'</div>');
  await write(page.path==="/"?"index.html":page.path.slice(1)+"/index.html",html);
}
await write("robots.txt","User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: "+site.ORIGIN+"/sitemap.xml\n");
await write("sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.filter(p=>p.index).map(p=>"<url><loc>"+esc(site.ORIGIN+p.path)+"</loc></url>").join("\n")+"\n</urlset>\n");
await write("services.json",JSON.stringify(catalogue,null,2)+"\n");
const llms=await fs.readFile(path.join(root,"public/llms.txt"),"utf8");
await write("llms.txt",llms+"\n## Canonical public pages\n\n"+pages.filter(p=>p.index).map(p=>"- ["+p.heading+"]("+site.ORIGIN+p.path+"): "+p.description).join("\n")+"\n- [Machine-readable service catalogue]("+site.ORIGIN+"/services.json)\n");
await write("404.html",'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | CFOSutra</title></head><body><main><h1>Page not found</h1><p><a href="/">Return to CFOSutra</a></p></main></body></html>');
console.log("Generated "+pages.length+" public HTML routes plus crawler files and catalogue.");
