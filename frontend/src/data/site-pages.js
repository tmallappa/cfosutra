// A shared route manifest, using the same published content as the React pages.
export const ORIGIN = "https://cfosutra.com";
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const p = value => "<p>" + esc(value) + "</p>";
const h2 = value => "<h2>" + esc(value) + "</h2>";
const link = (url, label) => '<a href="' + esc(url) + '">' + esc(label) + "</a>";
const ul = items => "<ul>" + items.map(x => "<li>" + x + "</li>").join("") + "</ul>";
export function createSite(c, bodies) {
  const org = {"@type":"AccountingService","@id":ORIGIN+"/#firm",name:"CFOSutra",url:ORIGIN+"/",email:c.EMAIL,telephone:"+91 78292 37137",address:{"@type":"PostalAddress",addressLocality:"Bengaluru",addressRegion:"Karnataka",addressCountry:"IN"},areaServed:["India","United States","United Kingdom","Singapore","United Arab Emirates"],founder:["Ranjini Karthik","Madhurya Shankar"].map(name=>({"@type":"Person",name}))};
  const ref = {"@id":org["@id"]};
  const pages = [];
  const add = (path,title,description,heading,body,entities=[],index=true) => pages.push({path,title:title+" | CFOSutra",description,heading,body,index,schema:{"@context":"https://schema.org","@graph":[org,...entities]}});
  const serviceLinks = ul(c.SERVICES.map(s=>link("/services/"+s.slug,s.title)+" — "+esc(s.desc)));
  const articles = ul(c.ARTICLES.map(a=>link("/insights/"+a.slug,a.title)+" — "+esc(a.excerpt)));
  const resources = ul(c.RESOURCES.map(r=>link(r.slug,r.title)+" — "+esc(r.desc)));
  const pricingText = c.TIERS.map(t=>h2(t.name)+p(t.price)+p("Best for: "+t.bestFor)+ul(t.features.map(esc))).join("");
  const faq = c.PRICING_FAQS.map(f=>h2(f.q)+p(f.a)).join("");
  const offers = c.TIERS.map(t=>({"@type":"Offer",name:t.name,url:ORIGIN+"/pricing",description:t.bestFor+"; "+t.features.join("; "), ...(t.price==="Custom"?{}:{priceSpecification:{"@type":"UnitPriceSpecification",price:Number(t.price.replace(/[^0-9]/g,"")),priceCurrency:"INR",unitText:"month",description:"Starting price; final scope and fee confirmed after consultation."}})}));
  const services = c.SERVICES.map(s=>({"@type":"Service",name:s.title,description:s.sub,url:ORIGIN+"/services/"+s.slug,provider:ref,serviceType:s.title,areaServed:org.areaServed}));
  add("/", "Part-time CFO & Accounting Services for Growing Businesses in Bengaluru", "Outsourced accounting, GST, payroll, monthly close and fractional CFO services for founder-run businesses in Bengaluru and internationally.", "Part-time CFO & Accounting Services for Growing Businesses", p("CFOSutra works with founder-run and owner-governed businesses. Our team uses modern accounting tools and structured workflows to deliver reliable financial information.")+'<section id="services">'+h2("Our services")+serviceLinks+"</section>"+h2("Pricing")+p("Starter Pack ₹25,000/month; Scale-Up Pack ₹65,000/month; Part-Time CFO custom. Starting points; scope determines final fees.")+"<p>"+link("/pricing","Compare pricing and service tiers")+"</p>"+h2("The team")+p("Founders: Ranjini Karthik and Madhurya Shankar. Built in Bengaluru, serving India, US, UK, Singapore and UAE.")+'<section id="insights">'+h2("Insights")+articles+"</section>"+'<section id="resources">'+h2("Free finance tools")+resources+"</section>",services);
  for (const [i,s] of c.SERVICES.entries()) add("/services/"+s.slug,s.title+" for growing businesses in Bengaluru",s.desc,s.headline.join(" "),p(s.sub)+s.services.map(d=>h2(d.name)+p(d.desc)).join("")+h2("Other services")+serviceLinks,[services[i]]);
  add("/pricing","Accounting & Fractional CFO Pricing","Compare monthly accounting and CFO retainers, starting prices, scope and frequently asked questions.","Simple tiers. Right for your stage.",p("Starting points, not fixed quotes. Monthly retainer, no lock-in.")+pricingText+h2("Frequently asked questions")+faq,[{"@type":"OfferCatalog",name:"Monthly retainers",itemListElement:offers},{"@type":"FAQPage",mainEntity:c.PRICING_FAQS.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}]);
  for (const a of c.ARTICLES) {
    if (!bodies[a.slug]) throw Error("Missing article body: "+a.slug);
    add("/insights/"+a.slug,a.title,a.excerpt,a.title,p("By "+a.author+" · "+a.readTime+" read")+p(a.excerpt)+bodies[a.slug].map(s=>h2(s.h)+p(s.p)).join(""),[{"@type":"Article",headline:a.title,description:a.excerpt,author:{"@type":"Person",name:a.author},publisher:ref,mainEntityOfPage:ORIGIN+"/insights/"+a.slug}]);
  }
  for (const r of c.RESOURCES) add(r.slug,r.title,r.desc,r.title,p(r.desc)+ul(r.features.map(esc))+(r.slug.endsWith("health-check")?h2("Assessment questions")+ul(c.HEALTH_QUESTIONS.map(q=>esc(q.q))):"")+p("The interactive tool requires JavaScript."));
  for (const lp of Object.values(c.LANDING_PAGES)) add("/lp/"+lp.slug,lp.eyebrow,lp.sub,lp.headline.join(" "),p(lp.sub)+ul(["Books closed by the 5th, every month","GST, TDS & statutory compliance handled end-to-end","One point of contact, same-day response","Monthly retainer, no lock-in"].map(esc)),[],false);
  const catalogue = {company:{name:"CFOSutra",website:ORIGIN,location:"Bengaluru, India",markets:org.areaServed,founders:org.founder.map(x=>x.name),email:c.EMAIL,bookingUrl:c.CALENDLY_URL},services:c.SERVICES.map(s=>({name:s.title,url:ORIGIN+"/services/"+s.slug,description:s.desc,deliverables:s.services})),pricing:{currency:"INR",billing:"monthly",indicative:true,tiers:c.TIERS.map(t=>({name:t.name,displayPrice:t.price,bestFor:t.bestFor,deliverables:t.features})),faq:c.PRICING_FAQS,url:ORIGIN+"/pricing"},resources:c.RESOURCES.map(r=>({name:r.title,url:ORIGIN+r.slug,description:r.desc}))};
  const frame = page=>'<div style="max-width:70ch;margin:auto;padding:2rem;line-height:1.65"><nav aria-label="Main navigation">'+link("/","CFOSutra")+" · "+link("/pricing","Pricing")+" · "+link("/#services","Services")+"</nav><main><h1>"+esc(page.heading)+"</h1>"+page.body+'</main><footer><h2>Contact CFOSutra</h2>'+"<p>"+link(c.CALENDLY_URL,"Book a free 30-minute call")+"</p><p>"+link("mailto:"+c.EMAIL,c.EMAIL)+"</p>"+"</footer></div>";
  return {pages,catalogue,frame,esc};
}
