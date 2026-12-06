/* Curtainia Trade portal — arayuz. Sunucu: www.perdenial.com/curtainia-trade/api.php */
(()=>{
const API=location.hostname==="127.0.0.1"?"http://127.0.0.1:8091/curtainia-trade/api.php":"https://www.perdenial.com/curtainia-trade/api.php";
const FAB=[["DIAMOND","Drape",300],["DIMOUT","Drape",300],["ESEN","Drape",300],["LINEN","Drape",300],["EVEREST","Drape",300],["BOHEM","Drape",300],["HASIR KETEN","Drape",300],["SLATE","Sheer",310],["MARBLE","Sheer",310],["ONYX","Sheer",340],["PUMICE","Sheer",340],["CHALK","Sheer",335],["QUARTZ","Sheer",315],["BASALT","Sheer",320],["AGATE","Sheer",320],["CALCITE","Sheer",320],["SHALE","Sheer",320],["CARBON","Sheer",305],["PRISM","Sheer",320],["LATTICE","Sheer",320],["ORBIT","Drape",305],["VEGA","Sheer",310],["ORION","Sheer",310],["ATLAS","Drape",310],["POLAR","Drape",305],["COMET","Sheer",310],["METEOR","Sheer",310],["OAK","Drape",310],["PINE","Drape",320],["ELM","Drape",310],["BIRCH","Drape",310],["CEDAR","Drape",320],["ASH","Drape",315],["ALDER","Drape",315],["WALNUT","Drape",320],["BEECH","Drape",315],["SPRUCE","Drape",310],["POPLAR","Drape",315],["FELINA","Drape",310],["LINVORA","Drape",300],["ZUI","Sheer",300],["LILY","Sheer",300],["PING","Sheer",300],["LIGHT","Sheer",300],["NOVA","Sheer",300],["JOO","Sheer",300],["STILL","Drape",300],["CRAFT","Drape",300],["PON PON","Drape",300],["HARUNA","Drape",300],["SAGE","Drape",300],["TEAK","Drape",290],["MAPLE","Drape",290],["WILLOW","Drape",290],["EBONY","Drape",290],["HAZEL","Drape",290],["KEEP","Sheer",320],["FLAME","Sheer",320],["TOR","Sheer",320],["JOK","Sheer",300],["POLY","Sheer",320],["SOFIA","Sheer",300],["SUN","Sheer",300],["ROSE","Sheer",300],["SAND","Sheer",320],["KİPİ","Sheer",320],["MESA","Sheer",300],["CHERRY","Sheer",330],["NORE","Sheer",300],["FOLDED 360","Sheer",360],["FOLDED 320","Sheer",300],["CHROME","Sheer",315],["BRONZE","Sheer",290],["COPPER","Sheer",300],["BELLA","Drape",310],["STEEL","Sheer",310],["CAPRİ","Drape",310],["CAVALLO","Drape",310],["İBİZA","Drape",310],["KEMER","Drape",300],["LEXUS","Drape",300],["MİRAY","Drape",300],["NOBEL","Drape",300],["SOSA","Drape",310],["ŞİMAL","Drape",310],["TABLO","Drape",300],["WALE","Drape",310],["MOONSTONE","Sheer",310],["ALABASTER","Drape",310],["OPAL","Drape",310],["SELENITE","Drape",310],["MICA","Sheer",310],["TRAVERTINE","Sheer",310],["LIMESTONE","Drape",310],["DOLOMITE","Drape",310],["FLINT","Drape",310],["DOUBLE BLACKOUT","Drape",320],["ZIG-ZAG","Drape",310],["SPIDER","Sheer",320],["CYPRESS","Drape",300],["FIR","Drape",300],["HICKORY","Drape",300],["JUNIPER","Drape",305],["LARCH","Drape",305],["LINDEN","Drape",300],["MYRTLE","Drape",300],["OLIVE","Drape",300],["ROWAN","Drape",295],["SEQUOIA","Drape",300],["DUSK","Drape",297],["SYCAMORE","Drape",300],["PRAIRIE","Drape",300],["YEW","Drape",300],["HAWTHORN","Drape",305],["ECLIPSE","Drape",320],["MAGNOLIA","Drape",325],["BARLEY","Drape",300],["REDWOOD","Drape",305],["SAFFRON","Drape",305],["CLOVE","Drape",320],["CORK","Drape",300],["LAUREL","Drape",300],["HORNBEAM","Drape",305],["CANYON","Drape",305],["DUNE","Drape",305],["DELTA","Drape",300],["FJORD","Drape",300],["RYE","Drape",300],["GLEN","Drape",300],["HARBOR","Drape",300],["ISLE","Drape",300],["MILLET","Drape",305],["SPELT","Drape",300],["WHEAT","Drape",300],["MEADOW","Drape",305],["MOOR","Drape",300],["PLATEAU","Drape",320],["RIDGE","Drape",315],["SUMMIT","Drape",300],["TUNDRA","Drape",330],["VALLEY","Drape",330],["BLUFF","Drape",320],["CAPE","Drape",300],["COVE","Drape",300],["CREST","Drape",300],["GROVE","Drape",300],["HEATH","Drape",330],["KNOLL","Drape",300],["NUTMEG","Drape",300],["BASIN","Drape",320],["CRAG","Drape",300],["DALE","Drape",300],["ESTUARY","Drape",300],["GORGE","Drape",300],["HOLLOW","Drape",320],["INLET","Drape",300],["LEDGE","Drape",305],["HARVEST","Drape",290],["MARSH","Drape",300],["OASIS","Drape",300],["SAVANNA","Drape",300],["STEPPE","Drape",300],["CLIFF","Drape",300],["ANISE","Drape",320],["MIDNIGHT","Drape",320],["NOCTURNE","Drape",295],["BASIL","Drape",305],["FIELD","Drape",320],["CUMIN","Drape",305],["FENNEL","Drape",305],["GINGER","Drape",305],["PAPRIKA","Drape",300],["SUMAC","Drape",305],["THYME","Drape",305],["CHICORY","Drape",305],["TARRAGON","Drape",300],["CINNAMON","Drape",300],["CARDAMOM","Drape",300],["UMBRA","Drape",320],["CLOUD","Sheer",330],["FROST","Sheer",325],["VAPOR","Sheer",325],["WREN","Sheer",290],["FINCH","Sheer",320],["RIPPLE","Sheer",330],["LARK","Sheer",320],["AURA","Sheer",300],["HALO","Sheer",340],["GLOW","Sheer",300],["GLEAM","Sheer",330],["SHIMMER","Sheer",330],["PETAL","Sheer",320],["FEATHER","Sheer",320],["PLUME","Sheer",330],["GOSSAMER","Sheer",330],["WHISPER","Sheer",310],["ZEPHYR","Sheer",320],["DOVE","Sheer",320],["CIRRUS","Sheer",330],["SWAN","Sheer",290],["NIMBUS","Sheer",320],["STRATUS","Sheer",320],["CUMULUS","Sheer",320],["HERON","Sheer",320],["FLURRY","Sheer",320],["EGRET","Sheer",320],["MOONBEAM","Sheer",320],["DAWN","Sheer",320],["DAYBREAK","Sheer",320],["MORNING","Sheer",320],["BROOK","Sheer",320],["ROBIN","Sheer",315],["CREEK","Sheer",320],["SPARROW","Sheer",330],["STREAM","Sheer",320],["CASCADE","Sheer",320],["KESTREL","Sheer",320],["FOAM","Sheer",320],["PEARL","Sheer",320],["SNOWDROP","Sheer",330],["BLOSSOM","Sheer",340],["DRIFT","Sheer",305],["SPRAY","Sheer",330],["LUMEN","Sheer",305],["TWILIGHT","Sheer",305],["SUNRISE","Sheer",330],["HORIZON","Sheer",340],["MIRAGE","Sheer",320],["ECHO","Sheer",330],["HAVEN","Sheer",320]];
const RINGS=[["Polished Gold","polished-gold.jpg"],["Matte Gold","matte-gold.jpg"],["Chrome Silver","chrome-silver.jpg"],["Champagne","champagne.jpg"],["Antique Brass","antique-brass.jpg"],["Polished Copper","polished-copper.jpg"],["Matte Copper","matte-copper.jpg"],["Satin Nickel","satin-nickel.jpg"],["Satin White","satin-white.jpg"],["Black","black.jpg"],["Cream Ivory","cream-ivory.jpg"],["Satin Chrome","satin-chrome.jpg"],["Brown Wenge","brown-wenge.jpg"],["White","white.jpg"],["Anthracite","anthracite.jpg"]];
const HEADS=["Grommet","Rod pocket","Tab top","Pencil pleat","Double pinch pleat","Triple pinch pleat","Box pleat","Ripple fold"];
const FULL=["1.5×","2×","2.5×","3×"];
const STEPS=["Draft","Submitted","Quoted","Approved","Paid","In production","Shipped"];
const EU=[["AT","Austria"],["BE","Belgium"],["BG","Bulgaria"],["HR","Croatia"],["CY","Cyprus"],["CZ","Czechia"],["DK","Denmark"],["EE","Estonia"],["FI","Finland"],["FR","France"],["DE","Germany"],["GR","Greece"],["HU","Hungary"],["IE","Ireland"],["IT","Italy"],["LV","Latvia"],["LT","Lithuania"],["LU","Luxembourg"],["MT","Malta"],["NL","Netherlands"],["PL","Poland"],["PT","Portugal"],["RO","Romania"],["SK","Slovakia"],["SI","Slovenia"],["ES","Spain"],["SE","Sweden"]];
const COUNTRIES=[["US","United States"],["GB","United Kingdom"],...EU,["OTHER","Other country"]];
const LOCK_H=12;
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>{const x=parseFloat(String(v).replace(",","."));return isFinite(x)?x:0};
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>iso(new Date());
const edT=v=>/^\d{9,}$/.test(String(v))?fmtT(+v):String(v);
const fmtT=t=>new Date(t*1000).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
const nice=s=>{if(!s)return"—";const [y,m,d]=String(s).split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};
const fab=n=>FAB.find(f=>f[0]===String(n||"").trim().toUpperCase());
const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(4)),b=>b.toString(16).padStart(2,"0")).join("");
const toast=(m,ms=3200)=>{const t=$("#toast");t.textContent=m;t.classList.remove("hide");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.add("hide"),ms)};
const ERR={auth:"Please sign in again.",rate:"Too many attempts — please wait a few minutes.",code_wrong:"That code is not right.",code_expired:"That code has expired — send a new one.",locked:"This order is locked — the 12-hour change window has closed.",incomplete:"Every ticket needs a fabric, a width and a drop.",no_lines:"Add at least one window.",unpriced:"Add a unit price to every ticket and the shipping cost.",sign:"Tick the approval box and type your full name.",tracking:"Add the carrier and tracking number.",not_allowed:"That step is not available right now.",exists:"A user with this email already exists.",email:"Please enter a valid email address.",client:"Choose a client first.",cancelled:"This order is cancelled.",reason:"Please give a short reason.",file_big:"That file is larger than 10 MB.",file_type:"Only photos (JPG, PNG, WEBP, HEIC) and PDF files can be uploaded.",file_count:"This order already has the maximum number of files.",file_missing:"Choose a file first.",self:"You cannot remove your own Curtainia access.",tg_token:"That bot token was not accepted by Telegram — copy it again from BotFather.",tg_no_chat:"No message found — open your bot in Telegram, press Start, send any message, then try again."};

let TOK=null,USER=null,ORDER=null,D=null,VIEW="orders";
try{TOK=localStorage.getItem("ct-token")}catch(e){}
async function api(action,body={}){
  let r;try{r=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json",...(TOK?{Authorization:"Bearer "+TOK}:{})},body:JSON.stringify({action,...body})})}
  catch(e){throw Object.assign(new Error("Connection problem — please try again."),{code:"net"})}
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok){if(j.error==="auth"&&action!=="auth.verify"){signOut(true)}const e=new Error(ERR[j.error]||"Something went wrong ("+(j.error||r.status)+").");e.code=j.error;e.data=j;throw e}
  return j}
const house=()=>USER&&USER.role==="house";

/* ================= sign-in ================= */
$("#code").innerHTML=Array.from({length:6},(_,i)=>`<input inputmode="numeric" autocomplete="${i?"off":"one-time-code"}" maxlength="1" aria-label="Digit ${i+1}">`).join("");
const boxes=[...document.querySelectorAll("#code input")];
$("#f1").addEventListener("submit",async e=>{e.preventDefault();const v=$("#em").value.trim();$("#emErr").textContent="";
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){$("#emErr").textContent=ERR.email;return}
  $("#sendCode").disabled=true;
  try{await api("auth.request",{email:v});$("#emTo").textContent=v;$("#s1").classList.add("hide");$("#s2").classList.remove("hide");boxes.forEach(b=>b.value="");boxes[0].focus()}
  catch(err){$("#emErr").textContent=err.message}finally{$("#sendCode").disabled=false}});
boxes.forEach((b,i)=>{b.addEventListener("input",()=>{const v=b.value.replace(/\D/g,"");if(v.length>1){v.slice(0,6).split("").forEach((c,j)=>boxes[j]&&(boxes[j].value=c))}else b.value=v;
  const nx=boxes.find(x=>!x.value);(nx||boxes[5]).focus();$("#go").disabled=!boxes.every(x=>x.value);if(boxes.every(x=>x.value))$("#go").click()});
 b.addEventListener("keydown",e=>{if(e.key==="Backspace"&&!b.value&&boxes[i-1])boxes[i-1].focus()});
 b.addEventListener("paste",e=>{const d=(e.clipboardData.getData("text")||"").replace(/\D/g,"").slice(0,6);if(d.length){e.preventDefault();boxes.forEach((x,j)=>x.value=d[j]||"");$("#go").disabled=d.length<6;if(d.length===6)$("#go").click()}})});
$("#back").onclick=()=>{$("#s2").classList.add("hide");$("#s1").classList.remove("hide");$("#codeErr").textContent=""};
$("#go").onclick=async()=>{$("#go").disabled=true;$("#codeErr").textContent="";
  try{const r=await api("auth.verify",{email:$("#em").value.trim(),code:boxes.map(b=>b.value).join("")});TOK=r.token;USER=r.user;try{localStorage.setItem("ct-token",TOK)}catch(e){}enter()}
  catch(err){$("#codeErr").textContent=err.message;boxes.forEach(b=>b.value="");boxes[0].focus()}};
function signOut(expired){if(TOK&&!expired)api("auth.logout").catch(()=>{});TOK=null;USER=null;ORDER=null;try{localStorage.removeItem("ct-token")}catch(e){}
  $("#app").classList.add("hide");$("#login").classList.remove("hide");$("#back").click();if(expired)$("#emErr").textContent=ERR.auth}
$("#out").onclick=()=>signOut(false);
function enter(){$("#login").classList.add("hide");$("#app").classList.remove("hide");$("#who").textContent=USER.email;
  document.querySelectorAll(".house-only").forEach(x=>x.classList.toggle("hide",!house()));
  if(!USER.terms_ok){$("#terms").classList.remove("hide");$("#tAgree").checked=false;$("#tGo").disabled=true}route()}
$("#tAgree").onchange=e=>{$("#tGo").disabled=!e.target.checked};
$("#tGo").onclick=async()=>{try{const r=await api("terms.accept");USER=r.user;$("#terms").classList.add("hide")}catch(e){toast(e.message)}};
$("#tOut").onclick=()=>{$("#terms").classList.add("hide");signOut(false)};
async function boot(){if(!TOK)return;try{const r=await api("me");USER=r.user;enter()}catch(e){}}

/* ================= routing ================= */
function route(){const h=location.hash;if(/^#o\d+$/.test(h))openOrder(+h.slice(2));else if(h==="#clients"&&house())showClients();else if(h==="#settings"&&house())showSettings();else showOrders()}
let docsP=null;
const docs=()=>docsP||(docsP=new Promise((ok,no)=>{const s=document.createElement("script");s.src="docs.js?v=2";s.onload=()=>ok(window.CTDocs);s.onerror=()=>{docsP=null;no(new Error("Could not load the export tools — check your connection."))};document.head.appendChild(s)}));
async function busy(btn,fn){const t=btn.textContent;btn.disabled=true;btn.textContent="Preparing…";try{await fn()}catch(e){toast(e.message||"Could not create the file.",5000)}finally{btn.disabled=false;btn.textContent=t}}
window.addEventListener("hashchange",()=>{if(USER)route()});
$("#nav").addEventListener("click",e=>{const v=e.target.dataset.v;if(!v)return;location.hash="#"+v});
const setNav=v=>document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));

/* ================= order list ================= */
async function showOrders(){VIEW="orders";setNav("orders");ORDER=null;const v=$("#view");v.innerHTML=`<p class="small">Loading…</p>`;
  let r,cl=[];try{r=await api("orders.list");if(house())cl=(await api("users.list")).users.filter(u=>u.role==="client"&&+u.active)}catch(e){v.innerHTML=`<p class="err">${esc(e.message)}</p>`;return}
  v.innerHTML=`<div class="ohead"><div><div class="no">${esc(USER.company||"")}</div><h1>${house()?"All trade orders":"Your orders"}</h1></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end">${house()?`<div style="min-width:220px"><label for="newFor">New order for</label><select id="newFor"><option value="">Choose a client…</option>${cl.map(u=>`<option value="${u.id}">${esc(u.company||u.email)} — ${esc(u.name||"")}</option>`).join("")}</select></div>`:""}<button class="btn" id="newO">+ New order</button></div></div>
   ${r.orders.length?`<div style="display:flex;gap:10px;flex-wrap:wrap;margin:-6px 0 14px"><button class="btn ghost" id="xAll">Download Excel</button><button class="btn ghost" id="pAll">Download PDF</button><span class="small" style="align-self:center">${r.orders.length} order${r.orders.length>1?"s":""}</span></div>`:""}
   <div class="panel">${r.orders.length?`<table class="list stack"><thead><tr><th>Order</th>${house()?"<th>Client</th>":""}<th>Project</th><th>Windows</th><th>Status</th><th class="r">Total</th><th class="r">Updated</th></tr></thead><tbody>
   ${r.orders.map(o=>`<tr data-id="${o.id}" tabindex="0"><td data-l="Order"><b>${esc(o.no)}</b></td>${house()?`<td data-l="Client">${esc(o.company||"")}<br><span class="small">${esc(o.name||"")}</span></td>`:""}<td data-l="Project">${esc(o.proj||"—")}</td><td data-l="Windows">${o.lines}</td><td data-l="Status">${o.cancelled?'<span class="pill sx">Cancelled</span>':`<span class="pill s${o.status}">${STEPS[o.status]}</span>`}</td><td data-l="Total" class="r">${esc(o.total||"—")}</td><td data-l="Updated" class="r small">${fmtT(o.updated)}</td></tr>`).join("")}</tbody></table>`
   :`<p>No orders yet. ${house()?"Open one for a client above.":"Start with “New order” — add one ticket per window, then submit it for pricing."}</p>`}</div>`;
  v.querySelector("tbody")?.addEventListener("click",e=>{const tr=e.target.closest("tr[data-id]");if(tr)location.hash="#o"+tr.dataset.id});
  v.querySelector("tbody")?.addEventListener("keydown",e=>{if(e.key==="Enter"){const tr=e.target.closest("tr[data-id]");if(tr)location.hash="#o"+tr.dataset.id}});
  const who=house()?"all":(USER.company||"mine").replace(/\W+/g,"_");
  if($("#xAll"))$("#xAll").onclick=e=>busy(e.target,async()=>{const[D2,full]=await Promise.all([docs(),api("orders.list",{full:true})]);D2.listXlsx(full.orders,who)});
  if($("#pAll"))$("#pAll").onclick=e=>busy(e.target,async()=>{const D2=await docs();await D2.listPDF(r.orders,who)});
  $("#newO").onclick=async()=>{try{const b={};if(house()){b.user_id=+$("#newFor").value;if(!b.user_id)return toast(ERR.client)}const r=await api("orders.create",b);location.hash="#o"+r.order.id}catch(e){toast(e.message)}}}

/* ================= clients (house) ================= */
const PORTAL=location.origin+location.pathname;
const invText=u=>`Hello ${(u.name||"").split(" ")[0]||"there"}, your Curtainia trade account is open. Sign in at ${PORTAL} with ${u.email} — we send a one-time code, no password needed. You can place orders, see our quotations and approve them there.`;
async function showClients(){VIEW="clients";setNav("clients");const v=$("#view");v.innerHTML=`<p class="small">Loading…</p>`;
  let us;try{us=(await api("users.list")).users}catch(e){v.innerHTML=`<p class="err">${esc(e.message)}</p>`;return}
  v.innerHTML=`<div class="ohead"><h1>Trade clients</h1></div>
  <div class="panel"><h2 style="margin-bottom:14px" id="cfT">Open a trade account</h2>
   <div class="grid" id="cf"><input type="hidden" id="c_id"><div class="s2"><label for="c_em">Email (sign-in address)</label><input id="c_em" type="email"></div><div class="s2"><label for="c_co">Company / studio</label><input id="c_co"></div>
   <div class="s2"><label for="c_nm">Contact name</label><input id="c_nm"></div><div><label for="c_wa">WhatsApp</label><input id="c_wa" type="tel"></div>
   <div><label for="c_role">Access</label><select id="c_role"><option value="client">Trade client</option><option value="house">Curtainia team</option></select></div>
   <div class="s2" id="c_sameBox"><label for="c_same">Same company as <span style="font-weight:400">(shares orders)</span></label><select id="c_same"><option value="">— new company —</option>${us.filter(u=>u.role==="client").map(u=>`<option value="${u.id}">${esc(u.company||u.email)} — ${esc(u.name||u.email)}</option>`).join("")}</select></div>
   <div><label>&nbsp;</label><label class="chk"><input type="checkbox" id="c_act" checked> Active</label></div>
   <div class="s2"><label class="chk"><input type="checkbox" id="c_inv" checked> Email the client a welcome message with the sign-in link</label></div>
   <div class="s2" style="display:flex;gap:10px;justify-content:flex-end;align-items:end"><button class="btn ghost hide" id="c_new">Cancel</button><button class="btn" id="c_save">Save client</button></div></div></div>
  <div class="panel"><table class="list stack"><thead><tr><th>Company</th><th>Contact</th><th>Email</th><th>WhatsApp</th><th class="r">Orders</th><th></th></tr></thead><tbody>
  ${us.slice().sort((a,b)=>(a.role===b.role?0:a.role==="house"?1:-1)||String(a.company||"").localeCompare(String(b.company||""))).map(u=>`<tr><td data-l="Company"><b>${esc(u.company||"—")}</b>${u.role==="house"?' <span class="pill">Curtainia team</span>':""}${+u.active?"":' <span class="pill">inactive</span>'}${u.role==="client"&&us.filter(x=>x.org===u.org).length>1?' <span class="pill">team</span>':""}${u.accepted?"":' <span class="small">· not signed in yet</span>'}</td><td data-l="Contact">${esc(u.name||"")}</td><td data-l="Email">${esc(u.email)}</td><td data-l="WhatsApp">${esc(u.wa||"")}</td><td data-l="Orders" class="r">${u.orders}</td><td class="r" style="white-space:nowrap">${u.wa&&u.role==="client"?`<a class="lnk" href="${esc(waURL(u.wa,invText(u)))}" target="_blank" rel="noopener">WhatsApp invite</a> · `:""}<button class="lnk" data-edit='${esc(JSON.stringify(u))}'>Edit</button></td></tr>`).join("")||'<tr><td colspan="6">No clients yet.</td></tr>'}</tbody></table></div>`;
  const roleUI=()=>{$("#c_sameBox").classList.toggle("hide",$("#c_role").value!=="client"||!!$("#c_id").value)};$("#c_role").onchange=roleUI;
  const reset=()=>{["#c_id","#c_em","#c_co","#c_nm","#c_wa","#c_same"].forEach(s=>$(s).value="");$("#c_role").value="client";$("#c_act").checked=true;$("#c_inv").checked=true;$("#c_inv").parentElement.classList.remove("hide");$("#c_new").classList.add("hide");$("#cfT").textContent="Open a trade account";roleUI()};
  v.querySelector("tbody").addEventListener("click",e=>{const d=e.target.dataset.edit;if(!d)return;const u=JSON.parse(d);$("#c_id").value=u.id;$("#c_em").value=u.email;$("#c_co").value=u.company||"";$("#c_nm").value=u.name||"";$("#c_wa").value=u.wa||"";$("#c_act").checked=!!+u.active;$("#c_role").value=u.role;$("#c_inv").parentElement.classList.add("hide");roleUI();$("#c_new").classList.remove("hide");$("#cfT").textContent="Edit "+(u.company||u.email);window.scrollTo(0,0)});
  $("#c_new").onclick=reset;
  $("#c_save").onclick=async()=>{const b={id:+$("#c_id").value||0,email:$("#c_em").value.trim(),company:$("#c_co").value,name:$("#c_nm").value,wa:$("#c_wa").value,active:$("#c_act").checked,role:$("#c_role").value,same_as:+$("#c_same").value||0,invite:!$("#c_id").value&&$("#c_inv").checked};
    try{await api("users.save",b);toast(b.id?"Client updated.":"Client account opened"+(b.invite?" — welcome email sent.":"."),5000);await showClients();
     if(!b.id&&b.wa&&b.role==="client"){const w=waURL(b.wa,invText(b));if(w)$("#view").insertAdjacentHTML("afterbegin",`<div class="bar" style="margin:0 0 20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><span>${esc(b.company||b.email)} is ready. Send the invitation on WhatsApp too?</span><a class="btn" href="${esc(w)}" target="_blank" rel="noopener">Open WhatsApp</a></div>`)}}catch(e){toast(e.message)}}}

/* ================= order ================= */
const sym=()=>({USD:"$",GBP:"£",EUR:"€"})[D.h.cur]||"";
const money=v=>sym()+v.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const toCm=v=>D.h.unit==="in"?num(v)*2.54:num(v);
const pcs=L=>Math.max(0,num(L.qty))*(L.panels==="Pair"?2:1);
const canEdit=()=>ORDER&&ORDER.editable;
const blank=()=>({id:rid(),room:"",fabric:"",variant:"",w:"",h:"",mtype:"Finished size",panels:"Pair",qty:"1",head:"Ripple fold",full:"2.5×",lining:"None",open:"Centre split",ring:"Satin Nickel",tie:"None",wts:"No",acc:"",photos:"",note:"",price:"",ed:""});

async function openOrder(id){VIEW="order";setNav("orders");const v=$("#view");v.innerHTML=`<p class="small">Loading…</p>`;
  try{const r=await api("orders.get",{id});setOrder(r.order,true)}catch(e){v.innerHTML=`<p class="err">${esc(e.message)}</p><p><a class="lnk" href="#orders">Back to orders</a></p>`}}
function setOrder(o,full){ORDER=o;if(full||!D||D._id!==o.id){D=JSON.parse(JSON.stringify(o.data));D._id=o.id;D.lines=D.lines||[];if(!D.lines.length&&o.editable&&!house())D.lines.push(blank());D.smp=D.smp||[];shell();render()}else{meta()}}

function shell(){$("#view").innerHTML=`
 <p style="margin:0 0 14px"><a class="lnk" href="#orders">← All orders</a></p>
 <div class="bar hide" id="cxBar"></div>
 <div class="ohead"><div><div class="no">${esc(ORDER.no)}</div><h1>Trade order</h1>${house()?`<p class="small" style="margin-top:6px">${esc(ORDER.client.company||"")} · ${esc(ORDER.client.name||"")} · ${esc(ORDER.client.email)}</p>`:""}</div>
  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="small" id="saved"></span><button class="btn ghost hide" id="viewQ">View quotation</button></div></div>
 <div class="dl" id="dl"><span class="small">Download:</span><button class="lnk" data-dl="opdf">Order PDF</button><button class="lnk" data-dl="oxls">Order Excel</button><button class="lnk hide" data-dl="qpdf">Quotation PDF</button><button class="lnk hide" data-dl="ipdf">Invoice PDF</button></div>
 <ol class="steps" id="steps"></ol><div class="bar hide" id="lockBar"></div>
 <div class="panel"><div class="ph"><h2>Order details</h2><span class="small" id="hEd"></span></div>
  <div class="grid" id="hdr">
   <div><label for="h_date">Order date</label><input id="h_date" type="date" data-h="date"></div>
   <div><label for="h_need">Required on site by</label><input id="h_need" type="date" data-h="need"></div>
   <div class="s2"><label for="h_client">Contact name</label><input id="h_client" data-h="client" autocomplete="name"></div>
   <div class="s2"><label for="h_co">Company / studio</label><input id="h_co" data-h="co" autocomplete="organization"></div>
   <div class="s2"><label for="h_proj">Project / site</label><input id="h_proj" data-h="proj"></div>
   <div><label for="h_mail">Email</label><input id="h_mail" type="email" data-h="mail"></div>
   <div><label for="h_wa">WhatsApp number</label><input id="h_wa" type="tel" data-h="wa" placeholder="+1 617 555 0142"></div>
   <div class="s2"><label for="h_notify">Send quotes and updates by</label><select id="h_notify" data-h="notify"><option>Email and WhatsApp</option><option>Email only</option><option>WhatsApp only</option></select></div>
   <div><label for="h_ref">Your PO / reference</label><input id="h_ref" data-h="ref"></div>
   <div><label for="h_vat">Company tax / VAT no.</label><input id="h_vat" data-h="vat" placeholder="Optional"></div>
   <div class="s2"><label for="h_addr">Delivery address</label><textarea id="h_addr" data-h="addr" rows="2" autocomplete="street-address"></textarea></div>
   <div class="s2"><label for="h_bill">Billing address <span style="font-weight:400">(if different)</span></label><textarea id="h_bill" data-h="bill" rows="2"></textarea></div>
   <div><label for="h_country">Delivery country</label><select id="h_country" data-h="country">${COUNTRIES.map(([c,n])=>`<option value="${c}">${esc(n)}</option>`).join("")}</select></div>
   <div><label for="h_cur">Currency</label><select id="h_cur" data-h="cur"><option>USD</option><option>GBP</option><option>EUR</option></select></div>
   <div><label for="h_terms">Delivery terms</label><select id="h_terms" data-h="terms"><option value="DDP">DDP — duties paid by Curtainia</option><option value="DAP">DAP — duties paid on arrival</option></select></div>
   <div><label for="h_unit">Measurements in</label><select id="h_unit" data-h="unit"><option value="cm">Centimetres</option><option value="in">Inches</option></select></div>
   <div><label for="h_fire">Fire rating needed</label><select id="h_fire" data-h="fire"><option>None</option><option>NFPA 701 (US)</option><option>BS 5867 (UK)</option><option>EN 13773 (EU)</option></select></div>
  </div></div>
 <div class="ph" style="margin-bottom:14px"><h2 style="font-size:28px">Curtains — one ticket per window</h2><span class="small">Made to ±1 cm · maximum drop = fabric width − 20 cm · opening side only for single panels</span></div>
 <datalist id="fl">${FAB.map(f=>`<option value="${esc(f[0])}">${f[1]} · ${f[2]} cm wide</option>`).join("")}</datalist>
 <div id="lines"></div>
 <div style="display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 18px"><button class="btn ghost" id="add">+ Add a window</button><button class="btn ghost" id="sample" aria-expanded="false">Order sample hangers</button></div>
 <div class="panel" id="filesP"><div class="ph"><h2>Files</h2><span class="small">Window photos, drawings and payment receipts · JPG, PNG, HEIC or PDF, up to 10 MB</span></div>
  <ul class="files" id="fileList"></ul>
  <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin-top:12px" id="upBox"><div style="min-width:180px"><label for="upKind">Type</label><select id="upKind"><option value="photo">Window photo</option><option value="drawing">Drawing / plan</option><option value="receipt">Payment receipt</option><option value="other">Other</option></select></div>
   <div style="flex:1 1 220px"><label for="upFile">Choose files</label><input id="upFile" type="file" accept="image/*,.heic,.pdf,application/pdf" multiple></div><button class="btn ghost" id="upGo">Upload</button></div>
  <p class="small" id="upMsg" style="min-height:20px;margin-top:6px"></p></div>
 <div class="panel hide" id="smp"><div class="ph"><h2>Sample hangers</h2><span class="small">$${ORDER.sample_price} per hanger + shipping · we reply with the shipping cost</span></div>
  <div id="smpList"></div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin-top:12px"><div style="flex:1 1 220px"><label for="smpF">Add a fabric</label><input id="smpF" list="fl" placeholder="Start typing…"></div><button class="btn ghost" id="smpAdd">Add</button></div>
  <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-top:16px;border-top:1px solid var(--line);padding-top:14px"><span><b id="smpTot">$0.00</b> <span class="small">+ shipping</span></span><button class="btn" id="smpSend">Send sample request</button></div></div>
 <div class="sum" style="margin-top:12px">
  <div class="panel"><h2 style="margin-bottom:14px">Sign-off</h2>
   <ul class="terms"><li>Curtains are made to the sizes above, within ±1 cm.</li><li>Made-to-order curtains are cut for you and cannot be returned.</li><li>Payment is 100% in advance. Your order ships 10 business days after payment arrives.</li><li>Colours may vary slightly between dye lots — order a sample hanger ($${ORDER.sample_price} each + shipping) if unsure.</li><li>You can change a submitted order for ${LOCK_H} hours; after that it is locked.</li></ul>
   <label class="chk"><input type="checkbox" id="ok"> I have checked every width, drop and measurement type above and approve this order.</label>
   <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:14px"><div><label for="sig">Approved by (full name)</label><input id="sig" autocomplete="name"></div><div><label for="sigd">Date</label><input id="sigd" type="date"></div></div>
   <div id="trkBox" class="hide" style="margin-top:14px"><label for="trk">Carrier and tracking number</label><input id="trk" placeholder="UPS 1Z…"></div>
   <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px" id="acts"></div><p class="small" id="actMsg" style="margin-top:10px;min-height:20px"></p>
   <div id="cxBox" class="hide" style="border-top:1px dashed var(--line);padding-top:12px;margin-top:6px"><label for="cxReason">Reason for cancelling</label><input id="cxReason" placeholder="e.g. project postponed"><div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap"><button class="btn" id="cxGo" style="background:var(--warn);border-color:var(--warn)">Cancel this order</button><button class="btn ghost" id="cxNo">Keep the order</button></div></div>
   <p style="margin-top:8px"><button class="lnk hide" id="cxOpen">Cancel order…</button></p></div>
  <div class="panel"><h2 style="margin-bottom:8px">Order total</h2>
   <div class="rows"><div><span>Curtains (<span id="cnt">0</span> pieces)</span><span id="sub">—</span></div>
    <div><span>Shipping <span id="shipLbl" class="small"></span></span><span><input id="ship" inputmode="decimal" aria-label="Shipping"></span></div>
    <div class="sugg hide" id="shipSug"></div>
    <div><span>Discount</span><span><input id="disc" inputmode="decimal" aria-label="Discount"></span></div>
    <div class="grand"><span>Total</span><span id="grand">—</span></div></div>
   <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:16px">
    <div style="grid-column:1/-1"><label for="lead">Dispatch</label><input id="lead"></div>
    <div><label for="valid">Quote valid for (days)</label><input id="valid" inputmode="numeric"></div>
    <div><label>Payment terms</label><div style="padding-top:10px">100% in advance</div></div></div>
   <p class="small" style="margin-top:12px" id="fabEst"></p></div></div>
 <div class="panel hide" id="payPanel"><div class="ph"><h2>Payment to Curtainia Ltd</h2><span class="small" id="payState"></span></div><div class="pay" id="payGrid"></div>
  <p class="small" style="margin-top:14px">Payment is 100% in advance. Use the order number as the reference so we can match it on arrival. Bank details follow the order currency.</p></div>
 <div class="panel"><div class="ph"><h2>Notes &amp; history</h2><span class="small">Both sides see every note · every change after submission is recorded</span></div>
  <ul class="log" id="log"></ul>
  <div style="display:flex;gap:10px;margin-top:14px"><input id="msg" placeholder="Write a note to the other side…" aria-label="Note"><button class="btn" id="send">Add</button></div></div>`;
 bind()}

function ticket(L,i){const dis=canEdit()?"":"disabled";const pdis=house()&&canEdit()?"":"readonly";const g=L.head==="Grommet";
 const sel=(k,arr)=>`<select data-k="${k}" ${dis}>${arr.map(o=>`<option ${o===L[k]?"selected":""}>${esc(o)}</option>`).join("")}</select>`;
 return `<article class="tk" data-i="${i}">
 <div class="n"><b>${String(i+1).padStart(2,"0")}</b>${L.ed?`<span class="small" style="text-align:center;padding:0 4px">edited<br>${esc(edT(L.ed))}</span>`:""}${canEdit()?`<button data-act="dup">Copy</button><button data-act="del">Remove</button>`:""}</div>
 <div class="f">
  <div class="c3"><label>Room / window</label><input data-k="room" value="${esc(L.room)}" placeholder="e.g. Room 204 — window A" ${dis}></div>
  <div class="c2"><label>Fabric (pattern name)</label><input data-k="fabric" list="fl" value="${esc(L.fabric)}" placeholder="Start typing…" ${dis}><div class="hint" data-o="fab"></div></div>
  <div><label>Colour no.</label><input data-k="variant" value="${esc(L.variant)}" ${dis}></div>
  <div><label>Width (${esc(D.h.unit)})</label><input data-k="w" inputmode="decimal" value="${esc(L.w)}" ${dis}></div>
  <div><label>Drop (${esc(D.h.unit)})</label><input data-k="h" inputmode="decimal" value="${esc(L.h)}" ${dis}><div class="hint" data-o="drop"></div></div>
  <div class="c2"><label>Measurement is</label>${sel("mtype",["Finished size","Track width","Window recess"])}</div>
  <div><label>Panels</label>${sel("panels",["Pair","Single"])}</div>
  <div><label>Quantity</label><input data-k="qty" inputmode="numeric" value="${esc(L.qty)}" ${dis}></div>
  <div class="c2"><label>Heading (stitch)</label>${sel("head",HEADS)}</div>
  <div><label>Fullness</label>${sel("full",FULL)}</div>
  <div><label>Lining</label>${sel("lining",["None","Standard","Blackout","Thermal"])}</div>
  <div class="c2"><label>Opening</label>${L.panels==="Pair"?`<select disabled><option>Centre split (pair)</option></select>`:sel("open",["Stack left","Stack right"])}</div>
  <div class="sub">Accessories</div>
  <div class="c6 ${g?"":"hide"}" data-o="ringBox"><label>Grommet ring colour — <span data-o="ringName">${esc(L.ring)}</span></label><div class="rings">${RINGS.map(([n,f])=>`<button type="button" data-ring="${esc(n)}" class="${n===L.ring?"on":""}" ${dis} title="${esc(n)}" aria-label="${esc(n)}" aria-pressed="${n===L.ring}"><img src="img/rings/${f}" alt="" loading="lazy"></button>`).join("")}</div></div>
  <div class="c2"><label>Tie-backs</label>${sel("tie",["None","Fabric tie-backs (pair)","Rope tassel tie-backs (pair)","Magnetic holdbacks (pair)"])}</div>
  <div class="c2"><label>Hem weights</label>${sel("wts",["No","Yes"])}</div>
  <div class="c2"><label>Other accessories</label><input data-k="acc" value="${esc(L.acc)}" placeholder="Hooks, track, rod…" ${dis}></div>
  <div class="c6"><label>Special note</label><textarea data-k="note" rows="2" placeholder="Hem allowance, pattern placement, stacking space, photo links…" ${dis}>${esc(L.note)}</textarea><div class="hint" data-o="est"></div></div>
 </div>
 <div class="pr"><div><label>Unit price (${esc(D.h.cur)})</label><input data-k="price" inputmode="decimal" value="${esc(L.price)}" ${pdis} placeholder="${house()?"Enter price":"Set by Curtainia"}"></div>
  <div><label>Line total</label><div class="tot" data-o="tot">—</div></div><div class="small">${house()?`Per ${L.panels==="Pair"?"pair":"panel"}, incl. accessories`:"Prices are added by Curtainia"}</div>${house()?`<div class="sugg" data-o="sug"></div>`:""}</div></article>`}

function lineCalc(i){const L=D.lines[i],el=document.querySelector(`.tk[data-i="${i}"]`);if(!el)return{m:0,t:0};const f=fab(L.fabric),o=k=>el.querySelector(`[data-o="${k}"]`);
 o("fab").textContent=f?`${f[1]} · ${f[2]} cm wide`:(L.fabric?"Not in our list — we'll confirm":"");o("fab").className="hint"+(L.fabric&&!f?" bad":"");
 const h=toCm(L.h),max=f?f[2]-20:0,mx=D.h.unit==="in"?(max/2.54).toFixed(1)+" in":max+" cm";
 if(f&&h>max){o("drop").textContent=`Too long — max ${mx} for this fabric`;o("drop").className="hint bad"}else{o("drop").textContent=f&&h?`OK · max ${mx}`:"";o("drop").className="hint"}
 o("ringBox").classList.toggle("hide",L.head!=="Grommet");
 const w=toCm(L.w),m=w?((w/100)*num(L.full)+0.2*(L.panels==="Pair"?2:1))*Math.max(0,num(L.qty)):0;o("est").textContent=m?`Fabric estimate ≈ ${m.toFixed(1)} m`:"";
 const t=num(L.price)*Math.max(0,num(L.qty));o("tot").textContent=L.price!==""?money(t):"—";
 const sg=o("sug");if(sg){const p=suggestLine(L);sg.innerHTML=p?`Suggested <b>${money(p.unit)}</b>${p.fx?"":" (USD)"} <button class="lnk" data-use="${p.unit.toFixed(2)}">Use</button><br><span>${esc(p.how)}</span>`:(PRICING?"No cost data for this fabric":"")}
 return{m,t}}
const sums=()=>{let sub=0,m=0,c=0;D.lines.forEach((L,i)=>{const r=lineCalc(i);sub+=r.t;m+=r.m;c+=pcs(L)});return{sub,m,c,priced:D.lines.length>0&&D.lines.every(L=>L.price!==""),grand:sub+num(D.ship)-num(D.disc)}};
function totals(){shipSuggest&&PRICING&&ORDER&&shipSuggest();const s=sums();$("#cnt").textContent=s.c;$("#sub").textContent=s.priced?money(s.sub):"Awaiting prices";$("#grand").textContent=s.priced?money(s.grand):"—";
 $("#shipLbl").textContent="("+D.h.terms+")";$("#fabEst").textContent=s.m?`Estimated fabric across the order: ≈ ${s.m.toFixed(1)} m. Final cutting is confirmed on the quotation.`:""}

function render(){document.querySelectorAll("#hdr [data-h]").forEach(e=>{e.value=D.h[e.dataset.h]??"";e.disabled=!canEdit()});
 $("#lines").innerHTML=D.lines.map(ticket).join("")||`<p class="small">No windows on this order.</p>`;
 $("#add").classList.toggle("hide",!canEdit());
 [["#ship","ship"],["#disc","disc"],["#lead","lead"],["#valid","valid"]].forEach(([s,k])=>{$(s).value=D[k]??"";$(s).disabled=!(house()&&canEdit())});
 $("#ship").placeholder=$("#disc").placeholder=house()?"0.00":"—";
 meta();totals()}

function meta(){const st=ORDER.status;
 $("#steps").innerHTML=STEPS.map((s,i)=>`<li class="${i<st?"done":i===st?"now":""}">${s}</li>`).join("");
 const lb=$("#lockBar");let t="";
 if(st>=1&&st<=2&&ORDER.lock_until){const now=Date.now()/1000;t=now<ORDER.lock_until?`Submitted ${fmtT(ORDER.sub_at)} — the client can still change this order until <b>${fmtT(ORDER.lock_until)}</b>.`:`Submitted ${fmtT(ORDER.sub_at)} — the ${LOCK_H}-hour change window closed ${fmtT(ORDER.lock_until)}. ${house()?"Only Curtainia can change it now.":"Order is locked; write a note below if something needs to change."}`}
 if(st===4&&ORDER.ship_by)t=`Payment received — planned dispatch <b>${nice(ORDER.ship_by)}</b>.`;
 if(st===6&&D.trk)t=`Shipped — ${esc(D.trk)}`;
 lb.innerHTML=t;lb.classList.toggle("hide",!t);
 $("#viewQ").classList.toggle("hide",st<2&&!(house()&&st===1));$("#viewQ").textContent=st<2?"Preview quotation":"View quotation";
 const sign=!house()&&st===2;$("#ok").checked=!!D.ok;$("#sig").value=D.sig||"";$("#sigd").value=D.sigd||today();["#ok","#sig","#sigd"].forEach(s=>$(s).disabled=!sign);
 $("#trkBox").classList.toggle("hide",!(house()&&st===5)&&st!==6);$("#trk").value=D.trk||"";$("#trk").disabled=!(house()&&st===5);
 const a=[];
 if(!house()){if(st===0)a.push(["submit","Submit for pricing"]);if(st===2)a.push(["approve","Approve & sign order"]);if(st===3)a.push(["paidc","I've made the payment"])}
 else{if(st===1)a.push(["quote","Prepare & send quotation"]);if(st===3)a.push(["paid","Payment received"]);if(st===4)a.push(["prod","Start production"]);if(st===5)a.push(["ship","Mark as shipped"]);if(st===1||st===2)a.push(["back","Return to draft"]);if(waLink())a.push(["wa","WhatsApp the client"])}
 $("#acts").innerHTML=a.map(([k,t],i)=>k==="wa"?`<a class="btn ghost" href="${esc(waLink())}" target="_blank" rel="noopener">${t}</a>`:`<button class="btn ${i?"ghost":""}" data-a="${k}">${t}</button>`).join("")||`<span class="small">Nothing to do on your side right now — waiting for ${house()?"the client":"Curtainia"}.</span>`;
 const pp=$("#payPanel");pp.classList.toggle("hide",!ORDER.pay);
 if(ORDER.pay){const s=sums();$("#payGrid").innerHTML=`<div><span>Amount due</span><b>${s.priced?money(s.grand):"—"} ${esc(D.h.cur)}</b></div><div><span>Reference</span><b>${esc(ORDER.no)}</b></div><div><span>Terms</span><b>100% in advance</b></div>`+ORDER.pay.map(([k,v,n])=>`<div class="${k==="Bank"?"pw":""}"><span>${esc(k)}${n?" · "+esc(n):""}</span><b>${esc(v)}</b></div>`).join("");
  $("#payState").textContent=st>=4?"Payment received ✓":st===3?"Awaiting payment":"Due after approval"}
 $("#log").innerHTML=ORDER.log.slice().reverse().map(l=>`<li><time>${fmtT(l.t)} · ${esc(l.who)}</time>${esc(l.msg)}</li>`).join("");
 $("#saved").textContent=ORDER.updated?"Saved "+fmtT(ORDER.updated):"";
 const cx=$("#cxBar");cx.classList.toggle("hide",!ORDER.cancelled_at);
 if(ORDER.cancelled_at)cx.innerHTML=`<b>Cancelled</b> ${fmtT(ORDER.cancelled_at)} — ${esc(ORDER.cancel_reason||"")}${house()?' <button class="lnk" id="reopen">Reopen order</button>':""}`;
 $("#cxOpen").classList.toggle("hide",!ORDER.can_cancel);if(!ORDER.can_cancel)$("#cxBox").classList.add("hide");
 if(ORDER.cancelled_at)$("#acts").innerHTML="";
 document.querySelector('[data-dl="qpdf"]').classList.toggle("hide",!(st>=2||(house()&&st===1&&sums().priced)));
 document.querySelector('[data-dl="ipdf"]').classList.toggle("hide",!ORDER.inv_no);
 const fl=ORDER.files||[],KIND={photo:"Window photo",drawing:"Drawing",receipt:"Payment receipt",other:"File"};
 $("#fileList").innerHTML=fl.length?fl.map(f=>`<li><button class="lnk" data-fget="${f.id}">${esc(f.name)}</button> <span class="small">${KIND[f.kind]||"File"} · ${(f.size/1048576).toFixed(1)} MB · ${esc(f.who)} · ${fmtT(f.t)}</span> ${house()||(f.who===(USER.name||USER.email)&&st<4)?`<button class="lnk" data-fdel="${f.id}" style="color:var(--muted)">remove</button>`:""}</li>`).join(""):`<li class="small">No files yet.${st===3&&!house()?" Upload your payment receipt here once you have paid.":""}</li>`;
 $("#upBox").classList.toggle("hide",!!ORDER.cancelled_at);if(st===3&&!house())$("#upKind").value="receipt";
 shipSuggest()}

function waText(){const s=sums(),first=(D.h.client||"").split(" ")[0]||"there",link=location.origin+location.pathname+"#o"+ORDER.id,q=ORDER.no.replace("CT","Q"),st=ORDER.status;
 if(st===0)return`Hello ${first}, your Curtainia order ${ORDER.no} is open in our trade portal. Add one ticket per window and press “Submit for pricing” when ready: ${link}`;
 if(st===1)return`Hello ${first}, thank you — we have received order ${ORDER.no}${D.h.proj?" for "+D.h.proj:""}. We will send your quotation shortly: ${link}`;
 if(st===2)return`Hello ${first}, your Curtainia quotation ${q} for ${D.h.proj||"your project"} is ready: ${money(s.grand)} (${D.h.terms}). Review and approve it here: ${link}`;
 if(st===3)return`Hello ${first}, thank you for approving ${ORDER.no}. Amount due ${money(s.grand)} ${D.h.cur}, 100% in advance, reference ${ORDER.no}. Bank details: ${link}`;
 if(st===4||st===5)return`Hello ${first}, we have received your payment for ${ORDER.no} — planned dispatch ${nice(ORDER.ship_by)}. ${link}`;
 return`Hello ${first}, your Curtainia order ${ORDER.no} has shipped: ${D.trk}. ${link}`}
const isPhone=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
function waURL(num,text){const d=String(num||"").replace(/\D/g,"");if(!d)return"";const t=encodeURIComponent(text);return isPhone()?`https://wa.me/${d}?text=${t}`:`https://web.whatsapp.com/send?phone=${d}&text=${t}`}
function waLink(){return waURL(D.h.wa||ORDER.client.wa,waText())}

/* ----- Curtainia: price and shipping suggestions (KUMAŞ MALİYET + ShipEntegra tariffs) ----- */
let PRICING=null;
async function loadPricing(){if(!house()||PRICING)return;try{PRICING=(await api("pricing")).pricing;if(ORDER){totals();shipSuggest()}}catch(e){}}
const region=()=>D.h.country==="US"||D.h.country==="OTHER"||!D.h.country?"us":"eu";
const metresOf=L=>{const w=toCm(L.w);return w?(w/100)*num(L.full)+0.2*(L.panels==="Pair"?2:1):0};
function suggestLine(L){if(!PRICING)return null;const f=PRICING.fab[String(L.fabric||"").trim().toUpperCase()];const m=metresOf(L);if(!f||!m)return null;
 const r=region(),pm=f[r]||f.us;return{unit:Math.round(m*pm*100)/100,fx:D.h.cur==="USD",how:`${m.toFixed(2)} m × $${pm.toFixed(2)}/m (${r==="us"?"US DDP":"EU/UK"}) · lining & accessories not included`}}
function shipEstimate(){if(!PRICING)return null;let kg=0,miss=0;D.lines.forEach(L=>{const f=PRICING.fab[String(L.fabric||"").trim().toUpperCase()];const m=metresOf(L)*Math.max(0,num(L.qty));kg+=m*(f&&f.kgm?f.kgm:(f&&f.t==="Sheer"?0.35:0.82));if(!f)miss++});
 if(!kg)return null;const box=PRICING.box,boxes=Math.max(1,Math.ceil(kg/box)),bill=boxes*box,c=D.h.country||"US";let freight=null,svc="",fees=0,feeTxt="";
 if(c==="US"){const row=PRICING.us.rows.find(r=>r[0]>=bill)||PRICING.us.rows[PRICING.us.rows.length-1];const opts=row.slice(1).map((v,i)=>[v,PRICING.us.cols[i]]).filter(o=>o[0]!=null);opts.sort((a,b)=>a[0]-b[0]);if(opts.length){freight=opts[0][0];svc=opts[0][1]}fees=PRICING.ddp_us;feeTxt=`DDP fee $${fees.toFixed(2)}`}
 else if(c==="GB"||PRICING.eu.c[c]){const T=c==="GB"?PRICING.gb:PRICING.eu,row=T.c[c],i=T.tiers.findIndex(t=>t>=bill),ix=i<0?T.tiers.length-1:i;freight=row.p[ix];svc="cheapest service";if(c!=="GB"){fees=1.5+2*1.0989;feeTxt="EU handling $3.70"}}
 if(freight==null)return{note:"No tariff for this country — check the ShipEntegra panel."};
 const total=Math.round((freight+fees+PRICING.order_fixed)*100)/100;
 return{total,how:`${kg.toFixed(1)} kg → ${boxes} box${boxes>1?"es":""}, billed ${bill.toFixed(2)} kg · ${svc} $${freight.toFixed(2)}${feeTxt?" + "+feeTxt:""} + order fixed $${PRICING.order_fixed.toFixed(2)}${miss?` · ${miss} fabric(s) not in cost sheet, weight estimated`:""}`}}
function shipSuggest(){const b=$("#shipSug");if(!b)return;if(!house()||!canEdit()||!PRICING){b.classList.add("hide");return}const e=shipEstimate();if(!e){b.classList.add("hide");return}
 b.classList.remove("hide");b.innerHTML=e.note?esc(e.note):`<span>Suggested shipping <b>$${e.total.toFixed(2)}</b>${D.h.cur==="USD"?"":" (USD)"} <button class="lnk" id="useShip" data-v="${e.total.toFixed(2)}">Use</button></span><span class="small">${esc(e.how)} · estimate, confirm in the ShipEntegra panel</span>`}

/* ----- files ----- */
async function shrink(file){if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size<1.5e6)return file;
 try{const bmp=await createImageBitmap(file);const k=Math.min(1,2200/Math.max(bmp.width,bmp.height));const c=document.createElement("canvas");c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.86));return blob?new File([blob],file.name.replace(/\.\w+$/,"")+".jpg",{type:"image/jpeg"}):file}catch(e){return file}}
async function uploadFiles(){const files=[...$("#upFile").files];if(!files.length)return $("#upMsg").textContent=ERR.file_missing;const kind=$("#upKind").value;$("#upGo").disabled=true;let n=0;
 for(const f0 of files){$("#upMsg").textContent=`Uploading ${f0.name}…`;const f=await shrink(f0);if(f.size>10*1048576){toast(`${f0.name}: ${ERR.file_big}`,5000);continue}
  const fd=new FormData();fd.append("action","files.upload");fd.append("id",ORDER.id);fd.append("kind",kind);fd.append("file",f,f.name);
  try{const r=await fetch(API,{method:"POST",headers:{Authorization:"Bearer "+TOK},body:fd});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(ERR[j.error]||"Upload failed ("+(j.error||r.status)+").");ORDER=j.order;n++}catch(e){toast(`${f0.name}: ${e.message}`,6000)}}
 $("#upGo").disabled=false;$("#upFile").value="";$("#upMsg").textContent=n?`${n} file${n>1?"s":""} uploaded${house()?"":" — Curtainia has been notified"}.`:"";meta()}
async function getFile(id,name){try{const r=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+TOK},body:JSON.stringify({action:"files.get",id:ORDER.id,file:id})});
 if(!r.ok)throw new Error("Could not open the file.");const b=await r.blob();const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}catch(e){toast(e.message)}}

/* ----- settings (Curtainia) ----- */
async function showSettings(){VIEW="settings";setNav("settings");const v=$("#view");v.innerHTML=`<p class="small">Loading…</p>`;let st;try{st=await api("settings.get")}catch(e){v.innerHTML=`<p class="err">${esc(e.message)}</p>`;return}
 const tg=st.tg;v.innerHTML=`<div class="ohead"><h1>Settings</h1></div>
 <div class="panel"><div class="ph"><h2>Telegram alerts</h2><span class="small">${tg.chat?`Connected — alerts go to ${esc(tg.chat_name||"your chat")}`:tg.set?"Bot saved — finish step 3":"Not connected"}</span></div>
  <p style="margin:0 0 12px">New orders, client edits, approvals, payments, files and notes arrive on your phone instantly. Telegram's bot service is free. Customers keep getting email, and WhatsApp messages you send with one click.</p>
  <ol class="terms" style="color:var(--ink)"><li>In Telegram, open <b>@BotFather</b>, send <code>/newbot</code>, name it e.g. “Curtainia Trade” and copy the token it gives you.</li>
   <li>Paste the token here and save.<div style="display:flex;gap:10px;flex-wrap:wrap;margin:8px 0"><input id="tgTok" placeholder="${tg.set?"Saved (…"+esc(tg.token_tail)+") — paste a new one to replace":"123456789:AA…"}" style="flex:1 1 320px" autocomplete="off"><button class="btn" id="tgSave">Save token</button></div></li>
   <li>Open your new bot in Telegram, press <b>Start</b> and send any message. Then: <button class="btn ghost" id="tgFind" ${tg.set?"":"disabled"} style="margin-left:6px">Find my chat</button></li></ol>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" id="tgTest" ${tg.chat?"":"disabled"}>Send a test alert</button>${tg.set?'<button class="btn ghost" id="tgOff">Disconnect</button>':""}</div><p class="small" id="tgMsg" style="min-height:20px;margin-top:8px"></p></div>
 <div class="panel"><div class="ph"><h2>Backups</h2><span class="small">${st.backup_day?"Last backup: "+esc(st.backup_day):"No backup yet"}</span></div>
  <p style="margin:0 0 12px">Every morning the portal emails <b>${esc(st.house_mail)}</b> a backup: an Excel-ready CSV (one row per window) and a complete JSON file for restoring. Keep those emails — they are the copy outside the server.</p>
  <button class="btn ghost" id="bkNow">Send a backup now</button><p class="small" id="bkMsg" style="min-height:20px;margin-top:8px"></p></div>
 <div class="panel"><h2 style="margin-bottom:10px">Reminders</h2><p style="margin:0">Sent automatically by email: 2 hours before a client's 12-hour change window closes · 3 days before a quotation expires · 3 days after approval if the order is still unpaid (you get a Telegram alert too).</p></div>`;
 const msg=(t,bad)=>{$("#tgMsg").className="small"+(bad?" err":"");$("#tgMsg").textContent=t};
 $("#tgSave").onclick=async()=>{try{const r=await api("settings.tg",{op:"token",token:$("#tgTok").value.trim()});toast(`Saved — your bot is @${r.bot}. Now open it in Telegram and press Start.`,6000);showSettings()}catch(e){msg(e.message,1)}};
 $("#tgFind").onclick=async()=>{try{await api("settings.tg",{op:"find"});toast("Connected — check Telegram for the confirmation.",5000);showSettings()}catch(e){msg(e.message,1)}};
 $("#tgTest").onclick=async()=>{try{await api("settings.tg",{op:"test"});msg("Test sent — check Telegram.")}catch(e){msg(e.message,1)}};
 if($("#tgOff"))$("#tgOff").onclick=async()=>{try{await api("settings.tg",{op:"off"});showSettings()}catch(e){msg(e.message,1)}};
 $("#bkNow").onclick=async e=>{e.target.disabled=true;try{await api("backup.now");$("#bkMsg").textContent="Backup emailed to "+st.house_mail+"."}catch(err){$("#bkMsg").textContent=err.message}e.target.disabled=false}}

/* ----- saving ----- */
let saveT=null,saving=false,again=false;
function dirty(){$("#saved").textContent="Saving…";clearTimeout(saveT);saveT=setTimeout(save,900)}
async function save(){if(saving){again=true;return}saving=true;const body=JSON.parse(JSON.stringify(D));delete body._id;
 try{const r=await api("orders.save",{id:ORDER.id,data:body});const statusChanged=r.order.status!==ORDER.status;ORDER=r.order;
  r.order.data.lines.forEach((L,i)=>{if(D.lines[i]&&D.lines[i].id===L.id&&D.lines[i].ed!==L.ed){D.lines[i].ed=L.ed;const n=document.querySelector(`.tk[data-i="${i}"] .n`);if(n&&L.ed&&!n.querySelector(".small"))n.querySelector("b").insertAdjacentHTML("afterend",`<span class="small" style="text-align:center;padding:0 4px">edited<br>${esc(edT(L.ed))}</span>`)}});
  if(statusChanged||!ORDER.editable)render();else meta()}
 catch(e){toast(e.message,5000);if(e.data&&e.data.order){setOrder(e.data.order,true)}}
 finally{saving=false;if(again){again=false;save()}}}
async function act(a,extra={}){const msg=$("#actMsg");msg.textContent="";msg.className="small";clearTimeout(saveT);if(canEdit()){await save()}
 try{const r=await api("orders.action",{id:ORDER.id,act:a,...extra});setOrder(r.order,true);return true}catch(e){msg.className="small err";msg.textContent=e.message;return false}}

/* ----- events ----- */
function bind(){
 const v=$("#view");
 v.querySelector("#lines").addEventListener("input",e=>{const k=e.target.dataset.k,c=e.target.closest(".tk");if(!k||!c||e.target.tagName==="SELECT")return;D.lines[+c.dataset.i][k]=e.target.value;totals();dirty()});
 v.querySelector("#lines").addEventListener("change",e=>{const k=e.target.dataset.k,c=e.target.closest(".tk");if(!k||!c||e.target.tagName!=="SELECT")return;const L=D.lines[+c.dataset.i];L[k]=e.target.value;
  if(k==="panels"){L.open=L.panels==="Pair"?"Centre split":"Stack left";render()}else if(k==="head")lineCalc(+c.dataset.i);totals();dirty()});
 v.querySelector("#lines").addEventListener("click",e=>{const rb=e.target.closest("[data-ring]");if(rb&&!rb.disabled){const c=rb.closest(".tk"),L=D.lines[+c.dataset.i];L.ring=rb.dataset.ring;
   c.querySelectorAll("[data-ring]").forEach(x=>{x.classList.toggle("on",x===rb);x.setAttribute("aria-pressed",x===rb)});c.querySelector('[data-o="ringName"]').textContent=L.ring;dirty();return}
  const a=e.target.dataset.act;if(!a)return;const i=+e.target.closest(".tk").dataset.i;
  if(a==="del"){if(!confirmDel(i))return;D.lines.splice(i,1)}else D.lines.splice(i+1,0,Object.assign({},D.lines[i],{id:rid(),room:D.lines[i].room+" (copy)",price:house()?D.lines[i].price:"",ed:""}));render();dirty()});
 $("#add").onclick=()=>{D.lines.push(blank());render();dirty();const t=document.querySelectorAll(".tk");t[t.length-1]?.querySelector("input")?.focus()};
 $("#hdr").addEventListener("input",e=>{const k=e.target.dataset.h;if(!k||e.target.tagName==="SELECT")return;D.h[k]=e.target.value;dirty()});
 $("#hdr").addEventListener("change",e=>{const k=e.target.dataset.h;if(!k||e.target.tagName!=="SELECT")return;
  if(k==="unit"&&D.h.unit!==e.target.value){const f=e.target.value==="in"?1/2.54:2.54;D.lines.forEach(L=>["w","h"].forEach(x=>{if(L[x]!=="")L[x]=String(Math.round(num(L[x])*f*10)/10)}))}
  D.h[k]=e.target.value;render();dirty()});
 [["#ship","ship"],["#disc","disc"],["#lead","lead"],["#valid","valid"]].forEach(([s,k])=>$(s).addEventListener("input",e=>{D[k]=e.target.value;totals();dirty()}));
 $("#ok").onchange=e=>{D.ok=e.target.checked};$("#sig").oninput=e=>{D.sig=e.target.value};$("#sigd").oninput=e=>{D.sigd=e.target.value};$("#trk").oninput=e=>{D.trk=e.target.value};
 $("#acts").addEventListener("click",async e=>{const a=e.target.dataset.a;if(!a)return;e.target.disabled=true;
  if(a==="submit"){const bad=D.lines.filter(L=>{const f=fab(L.fabric);return!L.fabric||!num(L.w)||!num(L.h)||(f&&toCm(L.h)>f[2]-20)});
   if(!D.lines.length||bad.length){$("#actMsg").className="small err";$("#actMsg").textContent=D.lines.length?`${bad.length} ticket(s) need a fabric, width and a drop within the fabric limit.`:ERR.no_lines;e.target.disabled=false;return}
   if(await act("submit"))toast("Submitted — Curtainia has been notified. You can still change it for 12 hours.")}
  else if(a==="quote"){const s=sums();if(!s.priced||D.ship===""){$("#actMsg").className="small err";$("#actMsg").textContent=ERR.unpriced;e.target.disabled=false;return}clearTimeout(saveT);await save();openQuote()}
  else if(a==="approve"){if(await act("approve",{ok:D.ok,sig:D.sig,sigd:D.sigd||today()}))toast("Approved — payment details are below.")}
  else if(a==="ship"){if(await act("ship",{trk:D.trk}))toast("Marked as shipped — client notified.")}
  else if(a==="back"){await act("back",{msg:$("#msg").value.trim()});$("#msg").value=""}
  else{await act(a)}
  if(e.target.isConnected)e.target.disabled=false});
 $("#send").onclick=async()=>{const m=$("#msg").value.trim();if(!m)return;if(await act("note",{msg:m})){$("#msg").value="";toast("Note added — the other side has been emailed.")}};
 $("#msg").addEventListener("keydown",e=>{if(e.key==="Enter")$("#send").click()});
 $("#viewQ").onclick=openQuote;
 $("#sample").onclick=()=>{const p=$("#smp"),open=p.classList.toggle("hide");$("#sample").setAttribute("aria-expanded",String(!open));
  if(!open&&!D.smp.length)D.smp=[...new Set(D.lines.map(L=>L.fabric).filter(Boolean))].map(f=>({f,q:1}));smpRender()};
 $("#smpAdd").onclick=()=>{const x=$("#smpF").value.trim().toUpperCase();if(!x)return;if(!D.smp.some(s=>s.f===x))D.smp.push({f:x,q:1});$("#smpF").value="";smpRender()};
 $("#smpList").addEventListener("input",e=>{const i=e.target.dataset.sq;if(i==null)return;D.smp[+i].q=e.target.value;smpRender(true)});
 $("#smpList").addEventListener("click",e=>{const i=e.target.dataset.sx;if(i==null)return;D.smp.splice(+i,1);smpRender()});
 $("#dl").addEventListener("click",e=>{const k=e.target.dataset.dl;if(!k)return;busy(e.target,async()=>{clearTimeout(saveT);if(canEdit())await save();const D2=await docs();const o={...ORDER,data:D};
  if(k==="oxls")D2.orderXlsx(o);else await D2.orderPDF(o,k==="qpdf"?"quote":k==="ipdf"?"invoice":"order")})});
 $("#upGo").onclick=uploadFiles;
 $("#fileList").addEventListener("click",async e=>{const g=e.target.dataset.fget,d=e.target.dataset.fdel;if(g){const f=ORDER.files.find(x=>x.id==g);getFile(+g,f?f.name:"file")}
  if(d){if(!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent="sure?";return}try{const r=await api("files.delete",{id:ORDER.id,file:+d});ORDER=r.order;meta()}catch(err){toast(err.message)}}});
 $("#cxOpen").onclick=()=>{$("#cxBox").classList.remove("hide");$("#cxReason").focus()};$("#cxNo").onclick=()=>$("#cxBox").classList.add("hide");
 $("#cxGo").onclick=async()=>{const r=$("#cxReason").value.trim();if(!r){$("#cxReason").focus();return toast(ERR.reason)}if(await act("cancel",{reason:r}))toast("Order cancelled — the other side has been told.",5000)};
 $("#view").addEventListener("click",async e=>{if(e.target.id==="reopen"){await act("reopen")}if(e.target.id==="useShip"){D.ship=e.target.dataset.v;$("#ship").value=D.ship;totals();dirty()}
  const u=e.target.dataset.use;if(u){const c=e.target.closest(".tk");if(!c)return;const i=+c.dataset.i;D.lines[i].price=u;c.querySelector('[data-k="price"]').value=u;totals();dirty()}});
 loadPricing();
 $("#smpSend").onclick=async()=>{if(!D.smp.length)return toast("Add at least one fabric.");if(await act("sample",{smp:D.smp})){D.smp=[];$("#smp").classList.add("hide");toast("Sample request sent — we'll reply with the shipping cost.")}};
}
function confirmDel(i){const L=D.lines[i];if(!L.room&&!L.fabric)return true;const b=document.querySelector(`.tk[data-i="${i}"] [data-act="del"]`);if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent="Sure?";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="Remove"}},3000);return false}
function smpRender(keep){const P=ORDER.sample_price,tot=D.smp.reduce((a,x)=>a+P*Math.max(1,num(x.q)),0);$("#smpTot").textContent="$"+tot.toFixed(2);if(keep)return;
 $("#smpList").innerHTML=D.smp.length?D.smp.map((x,i)=>`<div style="display:flex;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span style="flex:1">${esc(x.f)} <span class="small">${esc((fab(x.f)||[])[1]||"")}</span></span><label class="small" style="margin:0" for="sq${i}">Qty</label><input id="sq${i}" data-sq="${i}" value="${esc(x.q)}" inputmode="numeric" style="width:70px"><button class="lnk" data-sx="${i}">Remove</button></div>`).join(""):`<p class="small">No fabrics yet — add one below.</p>`}

/* ----- quotation ----- */
function quoteHTML(){const H=D.h,s=sums(),C=ORDER.company,q=ORDER.no.replace("CT","Q"),d=ORDER.sent_at?new Date(ORDER.sent_at*1000):new Date(),vu=new Date(d);vu.setDate(d.getDate()+num(D.valid||30));
 const rows=D.lines.map((L,i)=>{const acc=[L.head==="Grommet"?L.ring+" rings":"",L.tie!=="None"?L.tie:"",L.wts==="Yes"?"hem weights":"",L.acc].filter(Boolean).join(", ");
  return`<tr><td>${i+1}</td><td><b>${esc(L.room)}</b><br>${esc(L.fabric)} ${esc(L.variant)} · ${esc(L.w)}×${esc(L.h)} ${esc(H.unit)} (${esc(L.mtype)})</td><td class="hide-s">${esc(L.head)} ${esc(L.full)} · ${esc(L.panels)}${L.panels==="Single"?" ("+esc(L.open)+")":""} · lining ${esc(L.lining)}${acc?"<br>"+esc(acc):""}</td><td class="r">${esc(L.qty)}</td><td class="r">${money(num(L.price))}</td><td class="r">${money(num(L.price)*num(L.qty))}</td></tr>`}).join("");
 const head=`<div class="qh"><div><div class="mk">CURTAINIA</div><div style="font-size:12px;color:#6b6153;max-width:46ch">${esc(C.name)} · ${esc(C.address)} · Company no. ${esc(C.no)} · ${esc(C.email)}</div></div><div style="text-align:right"><h2>Quotation</h2><div style="font-family:var(--d);color:#8a6a3e">${esc(q)}</div></div></div>`;
 return`<section class="sheet">${head}<div class="qmeta"><div><span>Prepared for</span>${esc(H.client)}<br>${esc(H.co)}<br>${esc(H.mail)}${H.vat?"<br>Tax no. "+esc(H.vat):""}</div><div><span>Deliver to</span>${esc(H.addr).replace(/\n/g,"<br>")}${H.bill?`<span style="margin-top:6px">Bill to</span>${esc(H.bill).replace(/\n/g,"<br>")}`:""}</div><div><span>Date · valid until</span>${nice(iso(d))}<br>${nice(iso(vu))}<br><span style="margin-top:6px">Project · ref</span>${esc(H.proj)}${H.ref?" · "+esc(H.ref):""}</div></div>
  <table class="qt"><thead><tr><th>#</th><th>Window · fabric · size</th><th class="hide-s">Make-up</th><th class="r">Qty</th><th class="r">Unit</th><th class="r">Total</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="qsum"><div><span>Curtains</span><span>${money(s.sub)}</span></div><div><span>Shipping (${esc(H.terms)})</span><span>${money(num(D.ship))}</span></div>${num(D.disc)?`<div><span>Discount</span><span>−${money(num(D.disc))}</span></div>`:""}<div class="g"><span>Total ${esc(H.cur)}</span><span>${money(s.grand)}</span></div></div><div class="pg">Page 1 of 2</div></section>
 <section class="sheet">${head}<h3 style="font-family:var(--d);font-weight:400;font-size:22px;margin-bottom:10px">Terms &amp; notes</h3>
  <ol><li>Payment: 100% in advance by bank transfer, quoting ${esc(ORDER.no)}.</li><li>Dispatch: ${esc(D.lead)}.</li><li>Delivery: ${H.terms==="DDP"?"DDP — import duties and customs clearance are paid by Curtainia.":"DAP — import duties and local taxes are paid by the receiver on arrival."}</li><li>Curtains are made to the sizes on page 1 within ±1 cm. Please check the measurement type for each window.</li><li>Made-to-order curtains are cut for you and cannot be returned; faults are repaired or remade.</li><li>Colours may vary slightly between dye lots.</li>${H.fire!=="None"?`<li>Fire rating requested: ${esc(H.fire)}. Certificates are sent with the order confirmation.</li>`:""}<li>Seller and invoicing party: ${esc(C.name)}, England and Wales, company no. ${esc(C.no)}.</li><li>This quotation is valid until ${nice(iso(vu))}. Governed by the laws of England and Wales.</li></ol>
  <h3 style="font-family:var(--d);font-weight:400;font-size:22px;margin:22px 0 10px">Payment details</h3>
  ${ORDER.pay?`<table class="qt"><tbody>${ORDER.pay.map(([k,v,n])=>`<tr><td style="width:40%;color:#6b6153">${esc(k)}${n?`<br><span style="font-size:11px">${esc(n)}</span>`:""}</td><td>${esc(v)}</td></tr>`).join("")}<tr><td style="color:#6b6153">Reference</td><td>${esc(ORDER.no)}</td></tr></tbody></table>`:`<p style="font-size:14px">Bank details for ${esc(H.cur)} are shown with the sent quotation.</p>`}
  <div class="pg">Page 2 of 2</div></section>`}
function notifyHTML(){if(!house())return"";const st=ORDER.status,s=sums(),first=(D.h.client||"").split(" ")[0]||"there",q=ORDER.no.replace("CT","Q");
 if(st>=2){const w=waLink();return`<h2 style="font-size:24px">Quotation sent ${ORDER.sent_at?fmtT(ORDER.sent_at):""}</h2><p class="small">Email went to ${esc(D.h.mail||ORDER.client.email)}. ${w?"Send the WhatsApp message with one click:":"No WhatsApp number on this order."}</p>${w?`<p><a class="btn" href="${esc(w)}" target="_blank" rel="noopener">Open WhatsApp</a></p>`:""}`}
 return`<h2 style="font-size:24px">Send to the client</h2><p class="small">Client prefers: ${esc(D.h.notify)}. The email always goes (it is the written record); WhatsApp opens with the message ready.</p>
 <div class="msgs"><div><b>Email → ${esc(D.h.mail||ORDER.client.email)}</b><pre>${esc(`Subject: Your Curtainia quotation ${q} is ready\n\nHello ${first},\n\nYour quotation for ${D.h.proj||"your project"} is ready: ${money(s.grand)} ${D.h.cur}, ${D.h.terms}.\nReview, approve and sign it here: (order link)`)}</pre></div>
 <div><b>WhatsApp → ${esc(D.h.wa||"—")}</b><pre>${esc(`Hello ${first}, your Curtainia quotation ${q} for ${D.h.proj||"your project"} is ready: ${money(s.grand)} (${D.h.terms}). Review and approve it here: (order link)`)}</pre></div></div>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="qSend">Send quotation</button><button class="btn ghost" id="qCancel">Back to prices</button></div>`}
function openQuote(){$("#qDoc").innerHTML=quoteHTML();$("#qNotify").innerHTML=notifyHTML();$("#qNotify").classList.toggle("hide",!house());$("#qv").classList.remove("hide");document.body.style.overflow="hidden";$("#qv").scrollTop=0;$("#qClose").focus()}
function closeQuote(){$("#qv").classList.add("hide");document.body.style.overflow=""}
$("#qClose").onclick=closeQuote;$("#qPrint").onclick=()=>{try{window.print()}catch(e){}};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#qv").classList.contains("hide"))closeQuote()});
$("#qNotify").addEventListener("click",async e=>{if(e.target.id==="qCancel")closeQuote();
 if(e.target.id==="qSend"){e.target.disabled=true;if(await act("quote")){toast("Quotation emailed to the client.");$("#qDoc").innerHTML=quoteHTML();$("#qNotify").innerHTML=notifyHTML()}else{e.target.disabled=false;closeQuote()}}});
window.addEventListener("beforeunload",e=>{if(saveT&&$("#saved")?.textContent==="Saving…"){e.preventDefault();e.returnValue=""}});

boot();
})();
