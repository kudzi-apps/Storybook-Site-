const configs={
 Photography:{intro:"Photography for weddings, portraits, events and commercial stories.",tiers:[["Lite","$30","15 edited photographs"],["Plus","$50","30 edited photographs"],["Director's","$80","50 edited photographs"],["Custom","Quote required","A tailored photography brief"]]},
 Videography:{intro:"Films, event coverage, reels and visual stories.",tiers:[["Lite","Quote required","1 hour coverage · 3–5 minute highlight"],["Plus","Quote required","2 hours coverage"],["Director's","Quote required","Extended coverage · confirm brief"],["Custom","Quote required","A tailored video production"]]},
 Storybook:{intro:"A digital home for an occasion, with invitations, programme and memories.",tiers:[["Lite","$30","Home / RSVP, programme and memories"],["Plus","Quote required","Dashboard control and venue information"],["Director's","Quote required","Advanced guest features and notifications"],["Custom","Quote required","A tailored digital experience"]]},
 Drone:{intro:"Aerial footage for properties, events and locations.",tiers:[["Lite","$40","Drone video service"],["Plus","Quote required","Extended aerial coverage"],["Director's","Quote required","Aerial production package"],["Custom","Quote required","Custom flight and production brief"]]},
 Reels:{intro:"Short-form social and promotional video.",tiers:[["Lite","$40","30-second reel"],["Plus","$50","30-second product advert"],["Director's","$70","2-minute short documentary"],["Custom","Quote required","Bespoke short-form production"]]},
 "Event Package":{intro:"Combined wedding photography and videography packages.",tiers:[["Lite","Price to confirm","4 hours · 120 photos · Reel · Online gallery"],["Plus","Price to confirm","8 hours · 250 photos · 3-minute video · Online gallery + USB"],["Director's","Price to confirm","450 photos · 12-minute video · Gallery + USB · Storybook site · 3 A0 canvases · coverage hours to confirm"],["Custom","Quote required","Build a package around your event"]]}
};
const panel=document.querySelector("#info-panel"),backdrop=document.querySelector("#panel-backdrop"),content=document.querySelector("#panel-content"),panelTitle=document.querySelector("#panel-title"),dock=document.querySelector("#quote-dock");
const termsVersion="2026-11-04.1";
const basket=[];let currentService="Photography",currentTier=0,dirty=false,toastTimer;
const money=v=>v==null?"Quote required":v;
function notify(msg){const t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function priceNumber(s){const m=String(s).match(/\$(\d+(?:\.\d+)?)/);return m?Number(m[1]):null}
function total(){return basket.reduce((n,x)=>n+(x.amount||0),0)}
function updateBasket(){const count=basket.length;document.querySelector("#basket-count").textContent=count;document.querySelector("#floating-count").textContent=count;document.querySelector("#quote-total").textContent=count?"$"+total().toFixed(2).replace(/\.00$/,""):"$0";document.querySelector("#basket-preview").textContent=count?basket.map(x=>x.summary).join("  ·  "):"Your quote is empty";document.querySelector("#floating-quote").hidden=!count;dock.hidden=!["Photography","Videography","Storybook","Drone","Reels","Event Package","Get a Quote"].includes(panelTitle.textContent)}
function openPanel(name){if(panel.classList.contains("open")&&dirty&&!confirm("You have enquiry details in progress. Switch panels and discard them?"))return;dirty=false;currentService=name;panelTitle.textContent=name;content.innerHTML="";dock.hidden=true;
 if(["Photography","Videography","Storybook"].includes(name))renderPortfolio(name);else if(configs[name])renderService(name);else if(name==="Get a Quote")renderQuoteBuilder();else if(name==="About Us")renderAbout();else if(name==="Social Media")renderSocial();else if(name==="FAQ")renderFAQ();else if(name==="Terms & Conditions")renderTerms();
 panel.classList.add("open");backdrop.classList.add("open");panel.setAttribute("aria-hidden","false");backdrop.setAttribute("aria-hidden","false");document.body.classList.add("panel-open");}
function closePanel(){panel.classList.remove("open");backdrop.classList.remove("open");panel.setAttribute("aria-hidden","true");backdrop.setAttribute("aria-hidden","true");document.body.classList.remove("panel-open");dirty=false}

let quoteService="Photography";
let quoteDraft={date:"",name:"",phone:"",location:""};
const quoteQuantities={Photography:15,Videography:1,Storybook:3,Drone:15,Reels:30,"Event Package":4};
const quoteServices=[
 ["Photography","▧","Portraits, weddings, events and commercial shoots"],
 ["Videography","▶","Event films, promotional videos and coverage"],
 ["Storybook","▤","Digital event pages and guest experiences"],
 ["Drone","⌁","Aerial footage and location coverage"],
 ["Reels","▣","Short-form social and promotional videos"],
 ["Event Package","◇","Combined event photography and video"]
];
function quoteSliderMeta(service){
 const value=quoteQuantities[service];
 if(service==="Photography")return {label:"Edited photographs",min:15,max:100,step:5,unit:"photos",note:"15 edited photographs included. Additional photographs are $2 each.",price:30};
 if(service==="Videography")return {label:"Coverage hours",min:1,max:10,step:1,unit:"hours",note:"One hour starts at $50. Extended coverage is quoted to suit the brief.",price:null};
 if(service==="Storybook")return {label:"Storybook pages",min:3,max:12,step:1,unit:"pages",note:"3 pages start at $30. Each additional page is $20.",price:30};
 if(service==="Drone")return {label:"Estimated flight time",min:5,max:60,step:5,unit:"minutes",note:"Drone production starts at $40; final pricing depends on location and requirements.",price:null};
 if(service==="Reels")return {label:"Video duration",min:30,max:120,step:15,unit:"seconds",note:"A 30-second reel starts at $40. Longer edits are quoted separately.",price:null};
 return {label:"Coverage hours",min:2,max:12,step:1,unit:"hours",note:"Tell us the coverage you need. Event packages are priced after reviewing the event brief.",price:null};
}
function quoteServicePrice(service,value){
 if(service==="Photography")return 30+Math.max(0,value-15)*2;
 if(service==="Storybook")return 30+Math.max(0,value-3)*20;
 if(service==="Drone"&&value===15)return 40;
 if(service==="Reels"&&value===30)return 40;
 if(service==="Videography"&&value===1)return 50;
 return null;
}
function renderQuoteBuilder(){
 panelTitle.textContent="Get a Quote";dock.hidden=false;
 const meta=quoteSliderMeta(quoteService),value=quoteQuantities[quoteService],price=quoteServicePrice(quoteService,value);
 const tiles=quoteServices.map(function(item){const name=item[0],icon=item[1],desc=item[2];return '<button type="button" class="quote-service-tile '+(quoteService===name?'active':'')+'" data-quote-service="'+name+'"><span class="quote-service-icon">'+icon+'</span><b>'+name+'</b><small>'+desc+'</small></button>';}).join("");
 const isEvent=quoteService==="Event Package";
 const eventTiers=[
  ["Lite","120 edited photos · short highlight reel · online gallery"],
  ["Plus","250 edited photos · 3-minute video · online gallery + USB"],
  ["Director's","450 edited photos · 12-minute video · Storybook + USB"],
  ["Custom","Tailor the photo count, film deliverables, Storybook and USB to your event"]
 ];
 const eventSlider='<label class="quote-slider-label" for="event-package-range"><span>Choose your event package</span><b id="event-package-value">'+eventTiers[currentTier][0]+'</b></label><input class="quote-range event-package-range" id="event-package-range" type="range" min="0" max="3" step="1" value="'+currentTier+'"><div class="event-package-stops">'+eventTiers.map((t,i)=>'<button type="button" data-event-tier="'+i+'" class="'+(i===currentTier?'active':'')+'">'+t[0]+'</button>').join("")+'</div><p class="quote-slider-note" id="event-package-description">'+eventTiers[currentTier][1]+'</p>';
 const regularSlider='<label class="quote-slider-label" for="quote-quantity"><span>'+meta.label+'</span><b id="quote-quantity-value">'+value+" "+meta.unit+'</b></label><input class="quote-range" id="quote-quantity" type="range" min="'+meta.min+'" max="'+meta.max+'" step="'+meta.step+'" value="'+value+'"><div class="quote-range-bounds"><span>'+meta.min+'</span><span>'+meta.max+" "+meta.unit+'</span></div><p class="quote-slider-note">'+meta.note+'</p>';
 const dateMin=new Date(Date.now()+24*60*60*1000);dateMin.setDate(dateMin.getDate()+1);
 const minDate=dateMin.getFullYear()+"-"+String(dateMin.getMonth()+1).padStart(2,"0")+"-"+String(dateMin.getDate()).padStart(2,"0");
 content.innerHTML='<p class="panel-intro">Select your service, package and preferred date. Add your contact details to prepare the enquiry.</p><div class="quote-builder-layout"><section class="quote-builder-left"><div class="quote-service-grid">'+tiles+'</div><section class="quote-config"><div class="quote-config-head"><div><span class="eyebrow">CONFIGURE SERVICE</span><h3>'+quoteService+'</h3></div><strong>'+(price==null?"Custom quote":"$"+price)+'</strong></div>'+(isEvent?eventSlider:regularSlider)+'<button class="add-quote" id="add-configured-service">＋ Add to quote</button></section></section><section class="quote-booking-side"><div class="quote-booking-card"><span class="eyebrow">PREFERRED EVENT DATE</span><label class="quote-date-label">Choose a date<input id="quote-date" name="quoteDate" type="date" min="'+minDate+'" value="'+escapePortfolio(quoteDraft.date)+'" required></label><small>Dates within the next 24 hours are unavailable. Final availability is confirmed by the studio.</small></div><div class="quote-booking-card"><span class="eyebrow">YOUR DETAILS</span><label>Name<input id="quote-name" autocomplete="given-name" value="'+escapePortfolio(quoteDraft.name)+'" required></label><label>WhatsApp number<input id="quote-phone" type="tel" autocomplete="tel" placeholder="+263 …" value="'+escapePortfolio(quoteDraft.phone)+'" required></label><label>Location<input id="quote-location" autocomplete="address-level2" placeholder="Town / suburb" value="'+escapePortfolio(quoteDraft.location)+'" required></label></div></section></div><button class="quote-continue" id="quote-continue">Continue to enquiry →</button>';
 content.querySelectorAll("[data-quote-service]").forEach(function(btn){btn.onclick=function(){saveQuoteDraft();quoteService=btn.dataset.quoteService;renderQuoteBuilder();};});
 function saveQuoteDraft(){quoteDraft.date=document.querySelector("#quote-date")?.value||quoteDraft.date;quoteDraft.name=document.querySelector("#quote-name")?.value||"";quoteDraft.phone=document.querySelector("#quote-phone")?.value||"";quoteDraft.location=document.querySelector("#quote-location")?.value||"";}
 ["quote-date","quote-name","quote-phone","quote-location"].forEach(id=>document.querySelector("#"+id).addEventListener("input",saveQuoteDraft));
 if(isEvent){
  const descriptions=eventTiers;
  const range=document.querySelector("#event-package-range");
  function setEventTier(n){currentTier=n;range.value=n;document.querySelector("#event-package-value").textContent=descriptions[n][0];document.querySelector("#event-package-description").textContent=descriptions[n][1];content.querySelectorAll("[data-event-tier]").forEach(b=>b.classList.toggle("active",Number(b.dataset.eventTier)===n));}
  range.oninput=()=>setEventTier(Number(range.value));
  content.querySelectorAll("[data-event-tier]").forEach(b=>b.onclick=()=>setEventTier(Number(b.dataset.eventTier)));
 }else{
  const slider=document.querySelector("#quote-quantity");
  slider.oninput=function(){const n=Number(slider.value);quoteQuantities[quoteService]=n;const m=quoteSliderMeta(quoteService),p=quoteServicePrice(quoteService,n);document.querySelector("#quote-quantity-value").textContent=n+" "+m.unit;document.querySelector(".quote-config-head strong").textContent=p==null?"Custom quote":"$"+p;};
 }
 document.querySelector("#add-configured-service").onclick=function(){
  saveQuoteDraft();
  if(isEvent){const tier=eventTiers[currentTier],detail=tier[1];basket.push({service:quoteService,tier:tier[0],amount:null,summary:tier[0]+" Event Package — "+detail,details:detail,quantity:currentTier});}
  else{const n=quoteQuantities[quoteService],p=quoteServicePrice(quoteService,n),m=quoteSliderMeta(quoteService),detail=m.label+": "+n+" "+m.unit;basket.push({service:quoteService,tier:"Selected",amount:p,summary:quoteService+" · "+detail,details:detail,quantity:n});}
  updateBasket();notify("Added to your quote");
 };
 document.querySelector("#quote-continue").onclick=function(){saveQuoteDraft();if(!quoteDraft.name.trim()||!quoteDraft.phone.trim()||!quoteDraft.location.trim()||!quoteDraft.date){notify("Add your name, WhatsApp, location and event date");return;}renderQuoteForm();};
 updateBasket();
}
async function renderPortfolio(category){
 dock.hidden=true;
 content.innerHTML='<p class="panel-intro">Selected '+category.toLowerCase()+' projects by Visual Storyteller.</p><div class="portfolio-loading">Loading selected projects…</div>';
 try{
  const res=await fetch("https://visual-storyteller-media-api.kudzaimagigi99.workers.dev/api/public/projects");
  if(!res.ok)throw new Error("Portfolio is temporarily unavailable.");
  const data=await res.json(),items=(data.projects||[]).filter(p=>p.category===category);
  if(!items.length){content.innerHTML='<p class="panel-intro">Selected '+category.toLowerCase()+' projects by Visual Storyteller.</p><div class="portfolio-empty"><h3>New work is being prepared.</h3><p>Check back soon for selected projects.</p></div>';return;}
  content.innerHTML='<p class="panel-intro">Selected '+category.toLowerCase()+' projects by Visual Storyteller.</p><div class="portfolio-grid">'+items.map((p,i)=>'<button class="portfolio-card size-'+(i%5)+'" data-project="'+i+'">'+(p.cover_key?'<img loading="lazy" src="https://visual-storyteller-media-api.kudzaimagigi99.workers.dev/api/public/media/'+encodeURIComponent(p.cover_key)+'" alt="'+escapePortfolio(p.title)+'">':'<span class="portfolio-placeholder">VS / '+category.toUpperCase()+'</span>')+'<span class="portfolio-caption"><b>'+escapePortfolio(p.title)+'</b><small>'+escapePortfolio(p.location||category)+'</small></span></button>').join("")+'</div>';
  content.querySelectorAll("[data-project]").forEach(b=>b.onclick=()=>renderPortfolioDetail(items[Number(b.dataset.project)],category));
 }catch(e){content.innerHTML='<p class="panel-intro">Selected '+category.toLowerCase()+' projects by Visual Storyteller.</p><div class="portfolio-empty"><h3>Portfolio connection pending.</h3><p>'+escapePortfolio(e.message)+'</p></div>';}
}
function escapePortfolio(value){return String(value||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderPortfolioDetail(project,category){
 const apiBase="https://visual-storyteller-media-api.kudzaimagigi99.workers.dev";
 const gallery=(project.media||[]).map(item=>{const src=apiBase+item.url;return item.media_type==="video"?'<video class="portfolio-detail-image" controls playsinline preload="metadata" src="'+src+'"></video>':'<img class="portfolio-detail-image" loading="lazy" src="'+src+'" alt="'+escapePortfolio(item.alt_text||project.title)+'">';}).join("");
 const cover=project.cover_key?'<img class="portfolio-detail-image" src="'+apiBase+'/api/public/media/'+project.cover_key.split("/").map(encodeURIComponent).join("/")+'" alt="'+escapePortfolio(project.title)+'">':"";
 content.innerHTML='<button class="portfolio-back" id="portfolio-back">← All '+category+' projects</button><div class="portfolio-detail-copy"><span class="eyebrow">'+escapePortfolio(category)+'</span><h2>'+escapePortfolio(project.title)+'</h2><p>'+escapePortfolio(project.description||"")+'</p><small>'+escapePortfolio(project.location||"")+'</small></div><div class="portfolio-detail-gallery">'+(gallery||cover)+'</div>';
 $("#portfolio-back").onclick=()=>renderPortfolio(category);
}
function renderService(name){
 const cfg=configs[name];currentTier=0;
 content.innerHTML='<p class="panel-intro">'+cfg.intro+'</p><div class="service-choices">'+[['Photography','▧'],['Videography','▶'],['Storybook','▤'],['Drone','⌁'],['Reels','▣'],['Event Package','◇']].map(([n,i])=>'<button class="service-choice '+(n===name?'active':'')+'" data-choose-service="'+n+'"><span class="choice-icon">'+i+'</span>'+n+'</button>').join("")+'</div><div class="package-area"><div class="package-head"><b>Choose your package</b><span>PACKAGE SELECTOR</span></div><div class="package-track">'+cfg.tiers.map((t,i)=>'<button class="package-stop '+(!i?'active':'')+'" data-tier="'+i+'">'+t[0]+'</button>').join("")+'</div><div class="package-detail" id="package-detail"></div><button class="add-quote" id="add-quote">＋ Add to quote</button></div>';
 content.querySelectorAll("[data-choose-service]").forEach(function(btn){btn.onclick=function(){if(dirty&&!confirm("Switch service and discard unsaved details?"))return;openPanel(btn.dataset.chooseService);};});
 content.querySelectorAll("[data-tier]").forEach(function(btn){btn.onclick=function(){currentTier=Number(btn.dataset.tier);content.querySelectorAll("[data-tier]").forEach(function(x){x.classList.toggle("active",x===btn);});renderTier();};});
 renderTier();document.querySelector("#add-quote").onclick=addCurrent;dock.hidden=false;updateBasket();
}
function renderTier(){const t=configs[currentService].tiers[currentTier];document.querySelector("#package-detail").innerHTML='<h3>'+t[0]+'</h3><div class="package-price">'+t[1]+'</div><p>'+t[2]+'</p>'}
function addCurrent(){const t=configs[currentService].tiers[currentTier],event=currentService==="Event Package";const amount=priceNumber(t[1]);let summary=currentService+" · "+t[0]+" · "+(amount==null?"Quote required":t[1]);if(event)summary=t[0]+" Wedding Package — "+t[2];basket.push({service:currentService,tier:t[0],amount,summary,details:t[2]});updateBasket();notify("Added to your quote");}
function renderBasket(){content.innerHTML='<p class="panel-intro">Review the services you have selected. You can remove an item before sending your enquiry.</p><div class="basket-list">'+(basket.length?basket.map((x,i)=>'<div class="basket-item"><span><b>'+x.service+' · '+x.tier+'</b><br>'+x.details+'<br>'+(x.amount==null?"Price on request":"$"+x.amount)+'</span><button data-remove="'+i+'">Remove</button></div>').join(""):"Your quote is empty.")+'</div><p><b>Estimated total: $'+total()+'</b> '+(basket.some(x=>x.amount==null)?' + items requiring a quote':'')+'</p><button class="add-quote" id="back-to-form">Continue to enquiry details</button>';content.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{basket.splice(Number(b.dataset.remove),1);updateBasket();renderBasket()});document.querySelector("#back-to-form").onclick=renderQuoteForm;dock.hidden=false}
function renderQuoteForm(){
 panelTitle.textContent="Your enquiry";dock.hidden=false;
 const eventJob=basket.some(x=>x.service==="Event Package");
 const custom=basket.some(x=>["Videography","Drone","Reels"].includes(x.service));
 const common='<label>Name *<input name="name" required value="'+escapePortfolio(quoteDraft.name)+'"></label><label>WhatsApp number *<input name="phone" required value="'+escapePortfolio(quoteDraft.phone)+'" placeholder="+263 …"></label><label>Location *<input name="location" required value="'+escapePortfolio(quoteDraft.location)+'"></label><label>Preferred event date *<input name="date" type="date" min="'+(function(){const d=new Date(Date.now()+48*60*60*1000);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")})()+'" required value="'+escapePortfolio(quoteDraft.date)+'"></label>';
 const eventFields='<label>Event type<select name="eventType"><option value="">Choose event type</option><option>Wedding</option><option>Birthday</option><option>Corporate event</option><option>Graduation</option><option>Other celebration</option></select></label><label>Start time<input name="startTime" type="time"></label><label>Estimated guests<input name="guests" type="number" min="1" placeholder="e.g. 120"></label>';
 const customFields='<label>Email address<input name="email" type="email"></label><label>Budget (optional)<input name="budget" placeholder="USD"></label><label class="wide">Project brief *<textarea name="brief" required placeholder="Describe what you need"></textarea></label>';
 const basicDetails='<label class="wide">Additional details (optional)<textarea name="brief" placeholder="Anything else we should know?"></textarea></label>';
 const fields=common+(eventJob?eventFields:"")+(custom?customFields:basicDetails);
 const intro=eventJob?"Add any useful event details.":custom?"Tell us a little more about the production.":"Review your details and send your enquiry.";
 const items=basket.length?basket.map(x=>'<div class="basket-item"><span><b>'+x.service+' · '+x.tier+'</b><br>'+x.details+'</span><b>'+(x.amount==null?"Quote required":"$"+x.amount)+'</b></div>').join(""):"No service selected yet. You can still send a general enquiry.";
 content.innerHTML='<p class="panel-intro">'+intro+'</p><div class="basket-list">'+items+'</div><form class="quote-form" id="enquiry-form">'+fields+'<label class="terms-accept wide"><input type="checkbox" name="termsAccepted" required><span>I have read and agree to the <a href="./terms.html" target="_blank" rel="noopener">Terms &amp; Conditions</a> (version '+termsVersion+').</span></label></form><p class="panel-note">Your contact details are used to respond to this enquiry and coordinate the service you request. They are not displayed publicly. Your acceptance and its timestamp will be included with the enquiry. WhatsApp opens a prepared message for you to review and send. An enquiry does not confirm a booking.</p><div class="submit-options"><button id="send-whatsapp" disabled>Send via WhatsApp</button><button class="email-submit" id="send-email" disabled>Send via email</button></div><button class="quote-back" id="back-to-services">← Back to quote builder</button>';
 const form=document.querySelector("#enquiry-form"),wa=document.querySelector("#send-whatsapp"),email=document.querySelector("#send-email"),terms=form.elements.termsAccepted;
 form.oninput=function(){dirty=true;wa.disabled=email.disabled=!terms.checked;};form.onchange=function(){dirty=true;wa.disabled=email.disabled=!terms.checked;};
 const message=function(){if(!form.reportValidity())return null;const f=new FormData(form),acceptedAt=new Date().toISOString();return ["VISUAL STORYTELLER — QUOTE ENQUIRY","Terms version: "+termsVersion,"Terms accepted: Yes","Accepted at: "+acceptedAt,"Name: "+f.get("name"),"WhatsApp: "+f.get("phone"),"Email: "+(f.get("email")||"Not provided"),"Company: Not provided","Event type: "+(f.get("eventType")||"Not specified"),"Date: "+(f.get("date")||"Not specified"),"Start time: "+(f.get("startTime")||"Not specified"),"Guests: "+(f.get("guests")||"Not specified"),"Location: "+(f.get("location")||"Not specified"),"Budget: "+(f.get("budget")||"Not provided"),"Selected items:"].concat(basket.map(x=>"- "+x.service+" / "+x.tier+" / "+x.details+" / "+(x.amount==null?"Quote required":"$"+x.amount))).concat(["Estimated total: $"+total(),"Brief: "+(f.get("brief")||"Not provided")]).join("\n");};
 wa.onclick=function(){const m=message();if(m)window.open("https://wa.me/263783641716?text="+encodeURIComponent(m),"_blank","noopener");};
 email.onclick=function(){const m=message();if(m)location.href="mailto:emailvstoryteller@gmail.com?subject="+encodeURIComponent("Visual Storyteller quote enquiry")+"&body="+encodeURIComponent(m);};
 document.querySelector("#back-to-services").onclick=renderQuoteBuilder;
}
function renderAbout(){content.innerHTML='<div class="about-copy"><p class="about-tagline">Life is meant to be lived, not staged.</p><p>Visual Storyteller started in January 2024 in Harare, with a simple idea: let people enjoy their moments while we capture the story.</p><p>We\'re into photography, films, drone footage and sound design. Weddings, portraits, events, brands — if there\'s a story worth telling, we\'re here for it.</p><p>But we don\'t stop at the camera. We create custom music too: original songs inspired by your story, your people or your big moment.</p><p>And then there\'s <strong>Storybook</strong> — an event companion site for weddings and celebrations. Invite your guests, share the programme, manage RSVPs and keep all the memories in one place.</p><p class="about-signoff">Let us tell your story, with visuals.</p></div><section class="about-map-section"><h3>Find us in Harare</h3><div class="about-map"><iframe title="Map of Visual Storyteller at 58 Biddulph Road, Cranborne, Harare, Zimbabwe" src="https://www.google.com/maps?q=58%20Biddulph%20Rd%2C%20Cranborne%2C%20Harare%2C%20Zimbabwe&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div><p class="panel-note"><span aria-hidden="true">📍</span> 58 Biddulph Rd, Cranborne, Harare</p></section><section class="about-contact"><h3>Contact & location</h3><p><span>Location</span><strong>58 Biddulph Rd, Cranborne, Harare</strong></p><p><span>WhatsApp</span><a href="https://wa.me/263783641716" target="_blank" rel="noopener">+263 783 641 716</a></p><p><span>Email</span><a href="mailto:emailvstoryteller@gmail.com">emailvstoryteller@gmail.com</a></p></section><section class="about-social"><h3>See what we are creating</h3><a class="about-social-link" href="https://www.youtube.com/@storytellervs" target="_blank" rel="noopener">YouTube <span>↗</span></a></section><div class="about-actions"><a class="about-action about-email" href="mailto:emailvstoryteller@gmail.com">Email</a><a class="about-action about-whatsapp" href="https://wa.me/263783641716" target="_blank" rel="noopener">WhatsApp</a></div>'}
function renderSocial(){content.innerHTML='<p class="panel-intro">Find Visual Storyteller online. Choose a channel to connect with the studio.</p><div class="social-links"><a href="https://www.youtube.com/@storytellervs" target="_blank" rel="noopener">YouTube ↗</a><a href="https://www.instagram.com/storyteller.vs/" target="_blank" rel="noopener">Instagram ↗</a><a href="https://www.tiktok.com/@storyteller.vs" target="_blank" rel="noopener">TikTok ↗</a><a href="https://wa.me/263783641716" target="_blank" rel="noopener">WhatsApp ↗</a><a href="mailto:emailvstoryteller@gmail.com">Email ↗</a></div>'}
// One delegated handler for all persistent page-shell controls.
document.addEventListener("click",function(event){
 const target=event.target instanceof Element?event.target:null;
 if(!target)return;
 const menu=target.closest(".menu-toggle");
 if(menu){const topbar=menu.closest(".topbar");if(topbar)topbar.classList.toggle("menu-open");return;}
 const panelButton=target.closest("[data-panel]");
 if(panelButton){event.preventDefault();if(panelButton.dataset.panel==="Storybook"){window.open("https://storybook-site.pages.dev/","_blank","noopener,noreferrer");return;}openPanel(panelButton.dataset.panel);return;}
 const tile=target.closest(".spatial-tile");
 if(tile){
  const service=tile.dataset.service||"Photography";
  if(service==="Storybook"){window.open("https://storybook-site.pages.dev/","_blank","noopener,noreferrer");return;}
  const mapped=service==="Digital Experiences"?"Storybook":service==="Events & Brands"?"Event Package":service==="Selected Work"||service==="Portraits & People"?"Photography":service;
  if(configs[mapped])openPanel(mapped);
  return;
 }
 if(target.closest(".panel-close")||target.id==="panel-backdrop"){closePanel();return;}
 if(target.closest("#basket-open")||target.closest("#total-open")){panelTitle.textContent="Your quote";renderBasket();return;}
 if(target.closest("#quote-submit")){
  if(!basket.length){notify("Add a service to your quote first");return;}
  if(panelTitle.textContent==="Get a Quote"){const ids=["quote-date","quote-name","quote-phone","quote-location"];let valid=true;ids.forEach(id=>{const el=document.querySelector("#"+id);if(el&&!el.value.trim()){el.reportValidity?.();valid=false;}});if(!valid){notify("Complete the date and contact details first");return;}quoteDraft={date:document.querySelector("#quote-date").value,name:document.querySelector("#quote-name").value,phone:document.querySelector("#quote-phone").value,location:document.querySelector("#quote-location").value};}
  renderQuoteForm();return;
 }
 if(target.closest("#floating-quote-open")){openPanel("Get a Quote");renderBasket();panelTitle.textContent="Your quote";return;}
});
document.addEventListener("keydown",function(event){if(event.key==="Escape"&&panel.classList.contains("open"))closePanel();});
const world=document.querySelector("#spatial-world");
const gallerySource=document.querySelector("#spatial-source");
async function loadProjectGallery(){
 if(!gallerySource)return;
 gallerySource.replaceChildren();
 try{
  const apiBase="https://visual-storyteller-media-api.kudzaimagigi99.workers.dev";
  const responses=await Promise.all([fetch(apiBase+"/api/public/gallery"),fetch(apiBase+"/api/public/projects")]);
  const seen=new Set(),items=[];
  if(responses[0].ok){
   const uploaded=await responses[0].json();
   (uploaded.images||[]).forEach(image=>{
    if(image.key&&!seen.has(image.key)){seen.add(image.key);items.push({url:apiBase+image.url,title:"Visual Storyteller",service:"Photography"});}
   });
  }
  if(responses[1].ok){
   const data=await responses[1].json();
   (data.projects||[]).forEach(project=>{
    const service=project.category==="Videography"?"Videography":project.category==="Storybook"?"Storybook":"Photography";
    (project.media||[]).filter(item=>item.media_type!=="video").forEach(item=>{
     if(item.object_key&&!seen.has(item.object_key)){seen.add(item.object_key);items.push({url:apiBase+item.url,title:project.title,service});}
    });
    if(project.cover_key&&!seen.has(project.cover_key)){
     seen.add(project.cover_key);
     items.push({url:apiBase+"/api/public/media/"+project.cover_key.split("/").map(encodeURIComponent).join("/"),title:project.title,service});
    }
   });
  }
  if(!items.length)return;
  gallerySource.replaceChildren();
  items.forEach((item,index)=>{
   const tile=document.createElement("button");
   tile.type="button";tile.className="spatial-tile "+["tile-photo","tile-film","tile-drone","tile-photo","tile-film"][index%5];
   tile.dataset.service=item.service;tile.setAttribute("aria-label","Explore "+item.service+" — "+item.title);
   const img=document.createElement("img");img.loading=index<3?"eager":"lazy";img.decoding="async";img.src=item.url;img.alt=item.title;
   tile.appendChild(img);gallerySource.appendChild(tile);
  });
 }catch(error){console.warn("Could not load homepage gallery images:",error);}
}
function setupSpatialGallery(){
 if(!world||!gallerySource)return;
 const originals=Array.from(gallerySource.querySelectorAll(":scope > .spatial-tile"));
 const media=window.matchMedia("(max-width:700px)");
 function makeDriftingColumns(){
  gallerySource.innerHTML="";
  const count=media.matches?3:5;
  const tracks=Array.from({length:count},(_,i)=>{
   const column=document.createElement("div");
   column.className="spatial-column depth-"+(i%3);
   const track=document.createElement("div");track.className="spatial-track";
   column.appendChild(track);gallerySource.appendChild(column);return track;
  });
  originals.forEach((tile,index)=>{
   tile.classList.add("drift-tile");tile.removeAttribute("style");
   tile.style.setProperty("--tilt",((index%5)-2)*.55+"deg");
   tracks[index%count].appendChild(tile);
  });
  tracks.forEach((track,index)=>{
   const firstSet=Array.from(track.children);
   firstSet.forEach(tile=>{
    const clone=tile.cloneNode(true);clone.setAttribute("aria-hidden","true");clone.tabIndex=-1;
    clone.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));track.appendChild(clone);
   });
   track.style.setProperty("--drift-duration",(media.matches?36:32)+index*4+"s");
   track.style.setProperty("--drift-delay",(-index*8)+"s");
  });
 }
 makeDriftingColumns();
 let resizeTimer;
 window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(makeDriftingColumns,220);},{passive:true});
 world.addEventListener("pointerdown",()=>{world.classList.add("gallery-paused");setTimeout(()=>world.classList.remove("gallery-paused"),1600);});
 world.addEventListener("focusin",()=>world.classList.add("gallery-paused"));
 world.addEventListener("focusout",event=>{if(!world.contains(event.relatedTarget))world.classList.remove("gallery-paused");});
 world.addEventListener("touchstart",()=>world.classList.add("gallery-paused"),{passive:true});
 world.addEventListener("touchend",()=>setTimeout(()=>world.classList.remove("gallery-paused"),1300),{passive:true});
}
if(world&&gallerySource){
 loadProjectGallery().finally(setupSpatialGallery);
}
updateBasket();

function renderTerms(){const sections=[["1. Bookings and quotations",["All bookings are subject to availability.","A booking is confirmed once the client accepts the quotation and pays the required 50% deposit.","Standard bookings require at least 48 hours' notice, subject to availability. Shorter-notice bookings may be accepted by arrangement.","Quotations remain valid for seven (7) days from the date of issue unless otherwise stated.","The quotation will specify the selected package, coverage, deliverables, fees, applicable additional charges and special arrangements."]],["2. Payments",["A 50% deposit is required to secure a booking.","The outstanding balance is payable immediately after the agreed coverage ends, unless another arrangement has been agreed in writing.","Accepted payment methods include EcoCash and cash.","Additional services, extended coverage, creative changes and requests outside the agreed package may attract additional charges.","Final deliverables may be withheld until outstanding payments have been settled, subject to applicable law and agreed arrangements."]],["3. Cancellation and rescheduling",["If the client cancels at least 48 hours before the scheduled commencement of the event, 35% of the deposit paid will be refundable. The remaining 15% of the deposit is retained by Visual Storyteller as the cancellation fee.","The refundable amount may be reduced by additional reasonable, documented costs already incurred specifically for the booking. If no such additional costs have been incurred, the client receives the full 35% refund.","For cancellations made less than 48 hours before the scheduled commencement, the applicable cancellation fee and any deductions will be determined in accordance with the accepted quotation and applicable Zimbabwean law.","Cancellation charges and deductions remain subject to statutory consumer rights, protections and exceptions.","The client is entitled to one free rescheduling request, subject to availability and reasonable notice. Further rescheduling requests may attract additional charges.","If Visual Storyteller cannot fulfil a confirmed booking, the client will be offered a full refund of payments made or an alternative date agreed by both parties."]],["4. Client responsibilities and locations",["The client must provide accurate event information, including dates, times, venue and contact details, and communicate special requirements or schedule changes in advance.","The client is responsible for obtaining necessary permissions or approvals for photography and videography at the chosen venue.","Where services are provided outside Visual Storyteller's studio or its two designated standard locations, the client is responsible for applicable transport, accommodation, permits and venue costs.","External location costs are payable directly by the client to the relevant venue, provider or service operator."]],["5. Coverage, overtime and delivery",["Coverage is limited to the hours and deliverables specified in the accepted quotation.","A grace period of 45 minutes applies when an event runs beyond the agreed coverage period.","After the grace period, each additional 45-minute period is charged at 15% of the original package price.","Additional coverage is subject to availability and operational constraints.","Standard delivery targets are three (3) days for photographs and three (3) days for video, unless otherwise stated in the quotation or agreed in writing.","Only edited deliverables specified in the selected package are included. RAW photographs and unedited footage are excluded unless expressly agreed.","Visual Storyteller retains reasonable creative discretion over composition, editing, colour grading and final selection, within the agreed brief and package."]],["6. Copyright and permitted use",["Copyright ownership is intended to be shared between Visual Storyteller and the client to the extent permitted by applicable copyright law and the written agreement between the parties.","This shared arrangement does not override statutory rights of the actual author or other copyright owner. Where necessary, the parties will document their specific ownership interests and permissions in writing.","The client may use, share, print and make personal-use edits to delivered photographs and videos.","Commercial exploitation by the client, including resale, commercial advertising, sublicensing or licensing to third parties, requires separate written permission from Visual Storyteller.","Visual Storyteller may use and commercially license work for legitimate commercial purposes without prior notification to the client, subject to the rights of relevant rights holders, applicable law, privacy rights and any specific restrictions agreed with the client.","Nothing in this clause authorises a use prohibited by law or overrides the rights of identifiable individuals where consent or another legal basis is required."]],["7. Portfolio and promotional use",["Visual Storyteller may use event photographs and videos for its portfolio, website, social media and other promotional activities, subject to applicable law and consent requirements.","Clients may select an opt-out of promotional use when booking.","Where a client opts out, Visual Storyteller will not publish identifiable event material for its own promotional purposes.","Use of private or domestic commissioned photographs and audiovisual material remains subject to applicable statutory rights and consent requirements.","The promotional-use opt-out applies to Visual Storyteller's own promotional publication. It does not automatically restrict separate commercial licensing, which remains subject to copyright ownership, privacy rights, legally required consent and applicable law."]],["8. Revisions and additional creative work",["One reasonable revision round is included for corrections to the delivered work.","Corrections may include reasonable adjustments to editing, colour, presentation or errors in the agreed deliverables.","Additional creative changes beyond the included correction round are charged at 15% of the total original package fee per round.","Additional creative work will be undertaken after the client has been informed of and accepted the applicable charge."]],["9. Storybook and digital services",["Storybook features, access periods and functionality depend on the package purchased and the accepted quotation.","The client is responsible for checking the accuracy of information supplied for the Storybook, including names, dates, programmes and other event details.","Access remains available for the period specified in the selected package.","At the end of the access period, Visual Storyteller will automatically provide the client with a ZIP archive containing all content uploaded to the Storybook during the event.","Any renewal or extension beyond the included access period is subject to the applicable renewal fee and agreement."]],["10. Unforeseen circumstances",["Severe weather, power outages, equipment failure, illness, venue restrictions and other circumstances beyond reasonable control may affect service delivery.","Where such circumstances arise, Visual Storyteller will propose a reasonable remedy for the client's approval. This may include rescheduling, alternative arrangements or a proportionate refund for services not delivered.","Any agreed remedy will be documented between the parties.","Nothing in this clause excludes statutory consumer rights or remedies."]],["11. Privacy and personal information",["Client information will be used for booking administration, communication, service delivery and other legitimate purposes connected with the engagement.","Personal information will be handled in accordance with applicable Zimbabwean data-protection and privacy legislation.","Clients should inform Visual Storyteller of privacy restrictions or special requirements relating to identifiable individuals at an event."]],["12. General provisions",["Additional arrangements or variations to a quotation should be agreed in writing.","If a provision of these Terms is found to be invalid or unenforceable, the remaining provisions continue to apply to the extent permitted by law.","These Terms are governed by the laws of Zimbabwe.","Nothing in these Terms is intended to exclude, restrict or waive a consumer right that cannot lawfully be excluded, restricted or waived.","Submitting a quote enquiry and accepting these Terms does not itself confirm a booking. A booking is confirmed in accordance with the booking and deposit requirements in section 1."]]];content.innerHTML='<p class="panel-intro">Clear booking terms, payment arrangements and client rights. Version '+termsVersion+'.</p><div class="terms-actions"><a class="terms-download" href="./assets/Visual-Storyteller-Terms-and-Conditions.pdf" download>Download PDF <span>↓</span></a><a class="terms-online" href="./terms.html" target="_blank" rel="noopener">Open full document ↗</a></div><div class="terms-preview">'+sections.map(([h,ps])=>'<section class="terms-section"><h3>'+h+'</h3>'+ps.map(p=>'<p>'+p+'</p>').join("")+'</section>').join("")+'</div><p class="panel-note">These terms are governed by Zimbabwean law. Please read the full document before accepting a quotation.</p>'}
function renderFAQ(){
 const items=[["How do I book?","Choose a service and package, add it to your quote, then submit your enquiry. We will confirm availability and the final price."],["What is required to secure a booking?","A 50% deposit secures a booking. The remaining balance and delivery details are confirmed with you before the project."],["How far in advance should I book?","Please enquire at least 48 hours ahead. Earlier booking is recommended for weddings and larger productions."],["Where do you operate?","Visual Storyteller is based in Harare. Travel outside Harare can be arranged and quoted according to distance."],["When will I receive my photographs or video?","The standard delivery target is three days after the shoot, subject to the agreed scope and project requirements."],["Can I request a custom package?","Yes. Select Custom in the service package options and include your brief so we can prepare a suitable quote."]];
 content.innerHTML='<p class="panel-intro">Quick answers about booking, coverage and delivery. If you need something more specific, send us an enquiry.</p>'+items.map(function(item){return '<details class="faq-item"><summary>'+item[0]+'</summary><p>'+item[1]+'</p></details>';}).join("")+'<details class="faq-item"><summary>Where can I read the Terms &amp; Conditions?</summary><p>Review the full terms before accepting a quotation. <a href="./terms.html" target="_blank" rel="noopener">Open Terms &amp; Conditions</a>.</p></details><button class="add-quote" id="faq-enquire">Ask us a question →</button>';
 document.querySelector("#faq-enquire").onclick=function(){openPanel("Get a Quote");};
}
function renderTerms(){const sections=[["1. Bookings and quotations",["All bookings are subject to availability.","A booking is confirmed once the client accepts the quotation and pays the required 50% deposit.","Standard bookings require at least 48 hours' notice, subject to availability. Shorter-notice bookings may be accepted by arrangement.","Quotations remain valid for seven (7) days from the date of issue unless otherwise stated.","The quotation will specify the selected package, coverage, deliverables, fees, applicable additional charges and special arrangements."]],["2. Payments",["A 50% deposit is required to secure a booking.","The outstanding balance is payable immediately after the agreed coverage ends, unless another arrangement has been agreed in writing.","Accepted payment methods include EcoCash and cash.","Additional services, extended coverage, creative changes and requests outside the agreed package may attract additional charges.","Final deliverables may be withheld until outstanding payments have been settled, subject to applicable law and agreed arrangements."]],["3. Cancellation and rescheduling",["If the client cancels at least 48 hours before the scheduled commencement of the event, 35% of the deposit paid will be refundable. The remaining 15% of the deposit is retained by Visual Storyteller as the cancellation fee.","The refundable amount may be reduced by additional reasonable, documented costs already incurred specifically for the booking. If no such additional costs have been incurred, the client receives the full 35% refund.","For cancellations made less than 48 hours before the scheduled commencement, the applicable cancellation fee and any deductions will be determined in accordance with the accepted quotation and applicable Zimbabwean law.","Cancellation charges and deductions remain subject to statutory consumer rights, protections and exceptions.","The client is entitled to one free rescheduling request, subject to availability and reasonable notice. Further rescheduling requests may attract additional charges.","If Visual Storyteller cannot fulfil a confirmed booking, the client will be offered a full refund of payments made or an alternative date agreed by both parties."]],["4. Client responsibilities and locations",["The client must provide accurate event information, including dates, times, venue and contact details, and communicate special requirements or schedule changes in advance.","The client is responsible for obtaining necessary permissions or approvals for photography and videography at the chosen venue.","Where services are provided outside Visual Storyteller's studio or its two designated standard locations, the client is responsible for applicable transport, accommodation, permits and venue costs.","External location costs are payable directly by the client to the relevant venue, provider or service operator."]],["5. Coverage, overtime and delivery",["Coverage is limited to the hours and deliverables specified in the accepted quotation.","A grace period of 45 minutes applies when an event runs beyond the agreed coverage period.","After the grace period, each additional 45-minute period is charged at 15% of the original package price.","Additional coverage is subject to availability and operational constraints.","Standard delivery targets are three (3) days for photographs and three (3) days for video, unless otherwise stated in the quotation or agreed in writing.","Only edited deliverables specified in the selected package are included. RAW photographs and unedited footage are excluded unless expressly agreed.","Visual Storyteller retains reasonable creative discretion over composition, editing, colour grading and final selection, within the agreed brief and package."]],["6. Copyright and permitted use",["Copyright ownership is intended to be shared between Visual Storyteller and the client to the extent permitted by applicable copyright law and the written agreement between the parties.","This shared arrangement does not override statutory rights of the actual author or other copyright owner. Where necessary, the parties will document their specific ownership interests and permissions in writing.","The client may use, share, print and make personal-use edits to delivered photographs and videos.","Commercial exploitation by the client, including resale, commercial advertising, sublicensing or licensing to third parties, requires separate written permission from Visual Storyteller.","Visual Storyteller may use and commercially license work for legitimate commercial purposes without prior notification to the client, subject to the rights of relevant rights holders, applicable law, privacy rights and any specific restrictions agreed with the client.","Nothing in this clause authorises a use prohibited by law or overrides the rights of identifiable individuals where consent or another legal basis is required."]],["7. Portfolio and promotional use",["Visual Storyteller may use event photographs and videos for its portfolio, website, social media and other promotional activities, subject to applicable law and consent requirements.","Clients may select an opt-out of promotional use when booking.","Where a client opts out, Visual Storyteller will not publish identifiable event material for its own promotional purposes.","Use of private or domestic commissioned photographs and audiovisual material remains subject to applicable statutory rights and consent requirements.","The promotional-use opt-out applies to Visual Storyteller's own promotional publication. It does not automatically restrict separate commercial licensing, which remains subject to copyright ownership, privacy rights, legally required consent and applicable law."]],["8. Revisions and additional creative work",["One reasonable revision round is included for corrections to the delivered work.","Corrections may include reasonable adjustments to editing, colour, presentation or errors in the agreed deliverables.","Additional creative changes beyond the included correction round are charged at 15% of the total original package fee per round.","Additional creative work will be undertaken after the client has been informed of and accepted the applicable charge."]],["9. Storybook and digital services",["Storybook features, access periods and functionality depend on the package purchased and the accepted quotation.","The client is responsible for checking the accuracy of information supplied for the Storybook, including names, dates, programmes and other event details.","Access remains available for the period specified in the selected package.","At the end of the access period, Visual Storyteller will automatically provide the client with a ZIP archive containing all content uploaded to the Storybook during the event.","Any renewal or extension beyond the included access period is subject to the applicable renewal fee and agreement."]],["10. Unforeseen circumstances",["Severe weather, power outages, equipment failure, illness, venue restrictions and other circumstances beyond reasonable control may affect service delivery.","Where such circumstances arise, Visual Storyteller will propose a reasonable remedy for the client's approval. This may include rescheduling, alternative arrangements or a proportionate refund for services not delivered.","Any agreed remedy will be documented between the parties.","Nothing in this clause excludes statutory consumer rights or remedies."]],["11. Privacy and personal information",["Client information will be used for booking administration, communication, service delivery and other legitimate purposes connected with the engagement.","Personal information will be handled in accordance with applicable Zimbabwean data-protection and privacy legislation.","Clients should inform Visual Storyteller of privacy restrictions or special requirements relating to identifiable individuals at an event."]],["12. General provisions",["Additional arrangements or variations to a quotation should be agreed in writing.","If a provision of these Terms is found to be invalid or unenforceable, the remaining provisions continue to apply to the extent permitted by law.","These Terms are governed by the laws of Zimbabwe.","Nothing in these Terms is intended to exclude, restrict or waive a consumer right that cannot lawfully be excluded, restricted or waived.","Submitting a quote enquiry and accepting these Terms does not itself confirm a booking. A booking is confirmed in accordance with the booking and deposit requirements in section 1."]]];content.innerHTML='<p class="panel-intro">Clear booking terms, payment arrangements and client rights. Version '+termsVersion+'.</p><div class="terms-actions"><a class="terms-download" href="./assets/Visual-Storyteller-Terms-and-Conditions.pdf" download>Download PDF <span>↓</span></a><a class="terms-online" href="./terms.html" target="_blank" rel="noopener">Open full document ↗</a></div><div class="terms-preview">'+sections.map(([h,ps])=>'<section class="terms-section"><h3>'+h+'</h3>'+ps.map(p=>'<p>'+p+'</p>').join("")+'</section>').join("")+'</div><p class="panel-note">These terms are governed by Zimbabwean law. Please read the full document before accepting a quotation.</p>'}
function renderFAQ(){const items=[["How do I book?","Choose a service and package, add it to your quote, then submit your enquiry. We will confirm availability and the final price."],["What is required to secure a booking?","A 50% deposit secures a booking. The remaining balance and delivery details are confirmed with you before the project."],["How far in advance should I book?","Please enquire at least 48 hours ahead. Earlier booking is recommended for weddings and larger productions."],["Where do you operate?","Visual Storyteller is based in Harare. Travel outside Harare can be arranged and quoted according to distance."],["When will I receive my photographs or video?","The standard delivery target is three days after the shoot, subject to the agreed scope and project requirements."],["Can I request a custom package?","Yes. Select Custom in the service package options and include your brief so we can prepare a suitable quote."],["Where can I read the Terms & Conditions?","Please review our <a href=\"./terms.html\" target=\"_blank\" rel=\"noopener\">Terms & Conditions</a> before accepting a quotation."]];content.innerHTML='<p class="panel-intro">Quick answers about booking, coverage and delivery. If you need something more specific, send us an enquiry.</p>'+items.map(([q,a])=>'<details class="faq-item"><summary>'+q+'</summary><p>'+a+'</p></details>').join("")+'<button class="add-quote" id="faq-enquire">Ask us a question →</button>';document.querySelector("#faq-enquire").onclick=()=>openPanel("Get a Quote")}


/* Apply published Site Studio appearance settings */
(async function loadStudioAppearance(){
 try{
  const response=await fetch("https://visual-storyteller-media-api.kudzaimagigi99.workers.dev/api/public/settings");
  if(!response.ok)return;
  const data=await response.json(),a=data.settings?.appearance;if(!a)return;
  const stops=["#17191c","#e9b7b5","#d9363e","#f1f1f1","#bfd6c4","#4b8b62"];
  const color=v=>stops[Math.max(0,Math.min(5,Math.round(Number(v||0)/20)))];
  const rgba=(hex,opacity)=>{const n=parseInt(hex.slice(1),16);return "rgba("+((n>>16)&255)+","+((n>>8)&255)+","+(n&255)+","+Math.max(0,Math.min(100,Number(opacity??100)))/100+")";};
  const c=a.colors||{},o=a.alpha||{},types=a.typography||{},root=document.documentElement.style;
  const global=types.global||types;
  const fontName=t=>(t?.family==="Brittany Signature"?"Allura":(t?.family||"Ubuntu"));
  const apply=(selector,key)=>{const t=types[key];if(!t)return;const family=fontName(t),weight=t.bold?"700":(t.weight||"400"),size=t.size||global.size||16,mobile=t.mobileSize||size;const styleId="vs-type-"+key;let style=document.getElementById(styleId);if(!style){style=document.createElement("style");style.id=styleId;document.head.appendChild(style);}const rule=selector+"{font-family:'"+family+"',sans-serif!important;font-weight:"+weight+"!important;font-style:"+(t.italic?"italic":"normal")+"!important;font-size:"+size+"px!important}@media(max-width:700px){"+selector+"{font-size:"+mobile+"px!important}}";style.textContent=rule;};
  if(global){const family=fontName(global);root.setProperty("--vs-font-size",(global.size||16)+"px");document.body.style.fontFamily="'"+family+"',sans-serif";document.body.style.fontWeight=global.bold?"700":(global.weight||"400");document.body.style.fontStyle=global.italic?"italic":"normal";}
  apply(".topbar nav button","navigation");
  apply(".spatial-tile .tile-copy b","tileTitle");
  apply(".spatial-tile .tile-copy small, .spatial-tile .tile-copy i","tileDescription");
  apply("h1","headings");
  apply("h2,h3,.section-heading","subheadings");
  apply("p,.panel-intro,.panel-note","body");
  apply("button,.button,.add-quote,.terms-download,.terms-online","buttons");
  apply("footer,footer *","footer");
  root.setProperty("--vs-bg",rgba(color(c.background),o.background));
  root.setProperty("--vs-tile",rgba(color(c.tiles),o.tiles));
  root.setProperty("--vs-topbar",rgba(color(c.topbar),o["top-bar"]));
  root.setProperty("--vs-footer",rgba(color(c.footer),o["bottom-bar"]));
  root.setProperty("--vs-panel",rgba(color(c.tiles),o.panels));
  root.setProperty("--vs-text",color(c.font));
  const bg=a.backgroundImage||{},key=bg.key||"";
  if(key){const publicUrl="https://visual-storyteller-media-api.kudzaimagigi99.workers.dev/api/public/media/"+key.split("/").map(encodeURIComponent).join("/");root.setProperty("--vs-bg-image",'url("'+publicUrl+'")');}else if(a.backgroundImage){root.setProperty("--vs-bg-image","none");}
  root.setProperty("--vs-bg-image-opacity",String(Math.max(0,Math.min(100,Number(bg.opacity??100)))/100));
  root.setProperty("--vs-bg-image-blur",Math.max(0,Math.min(20,Number(bg.blur??0)))+"px");
  root.setProperty("--vs-bg-image-overlay",String(Math.max(0,Math.min(90,Number(bg.overlay??35)))/100));
  root.setProperty("--vs-bg-desktop-tilt",Math.max(0,Math.min(60,Number(bg.desktopTilt??50)))+"deg");
  document.body.style.color=color(c.font);
 }catch(error){/* Retain the default design if settings are unavailable. */}

 if(new URLSearchParams(window.location.search).get("quote")==="1"){openPanel("Get a Quote");}
})();
