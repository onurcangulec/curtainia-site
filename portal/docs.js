/* Curtainia Trade — Excel (.xlsx) ve PDF uretimi. Indirme dugmesine basilinca yuklenir.
   XLSX: kutuphanesiz, kendi zip yazicisi. PDF: jsPDF + autotable (vendor/, MIT), Karla/Fraunces fontu (Turkce karakterler). */
(()=>{
/* ---------------- ortak ---------------- */
const save=(blob,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)};
const safe=s=>String(s||"").replace(/[^\w.\- ]+/g,"_").replace(/\s+/g,"_");

/* ---------------- XLSX ---------------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zip(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
 for(const[name,str]of files){const nm=enc.encode(name),data=enc.encode(str),crc=crc32(data);
  const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);
  parts.push(new Uint8Array(h.buffer),nm,data);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+data.length}
 const cdLen=cd.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdLen,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cd,new Uint8Array(e.buffer)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
const x=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"");
const col=n=>{let s="";n++;while(n){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-m-1)/26|0}return s};
function sheetXML(rows,widths){const r=rows.map((row,ri)=>`<row r="${ri+1}">${row.map((v,ci)=>{const ref=col(ci)+(ri+1),st=ri===0?' s="1"':"";
  if(typeof v==="number"&&isFinite(v))return`<c r="${ref}"${st}><v>${v}</v></c>`;if(v===null||v===undefined||v==="")return"";
  return`<c r="${ref}" t="inlineStr"${st}><is><t xml:space="preserve">${x(v)}</t></is></c>`}).join("")}</row>`).join("");
 const cols=widths?`<cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols>`:"";
 return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${r}</sheetData></worksheet>`}
function xlsx(sheets,name){const ws=sheets.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheetXML(s.rows,s.widths)]);
 const files=[["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`],
  ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ["xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${x(s.name.slice(0,31))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets></workbook>`],
  ["xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
  ["xl/styles.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEFE9DE"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],...ws];
 save(zip(files),name)}

/* ---------------- satir tablolari (Excel ve PDF ortak) ---------------- */
const STEPS=["Draft","Submitted","Quoted","Approved","Paid","In production","Shipped"];
const status=o=>o.cancelled||o.cancelled_at?"Cancelled":STEPS[o.status];
const num=v=>{const n=parseFloat(String(v).replace(",","."));return isFinite(n)?n:""};
const LINE_HEAD=["Order","Line","Room / window","Fabric","Colour","Width","Drop","Unit","Measurement","Panels","Qty","Heading","Fullness","Lining","Opening","Ring colour","Tie-backs","Hem weights","Other accessories","Note","Unit price","Line total"];
function lineRows(no,d){return(d.lines||[]).map((L,i)=>[no,i+1,L.room,L.fabric,L.variant,num(L.w),num(L.h),d.h.unit,L.mtype,L.panels,num(L.qty),L.head,L.full,L.lining,L.panels==="Pair"?"Centre split":L.open,L.head==="Grommet"?L.ring:"",L.tie==="None"?"":L.tie,L.wts==="Yes"?"Yes":"",L.acc,L.note,L.price===""?"":num(L.price),L.price===""?"":Math.round(num(L.price)*num(L.qty||1)*100)/100])}

function orderXlsx(o){const d=o.data,h=d.h,t=totals(d);
 const info=[["Field","Value"],["Order",o.no],["Status",status(o)],["Order date",h.date],["Required by",h.need],["Contact",h.client],["Company",h.co],["Email",h.mail],["WhatsApp",h.wa],["Project",h.proj],["PO / reference",h.ref],["Tax / VAT no.",h.vat],["Delivery address",h.addr],["Billing address",h.bill],["Country",h.country],["Currency",h.cur],["Delivery terms",h.terms],["Units",h.unit],["Fire rating",h.fire],
  ["Curtains subtotal",t.priced?t.sub:""],["Shipping",d.ship===""?"":num(d.ship)],["Discount",d.disc===""?"":num(d.disc)],["Total",t.priced?Math.round(t.grand*100)/100:""],["Invoice",o.inv_no||""],["Tracking",d.trk||""],["Cancelled",o.cancelled_at?("Yes — "+(o.cancel_reason||"")):""]];
 xlsx([{name:"Order",rows:info,widths:[22,60]},{name:"Windows",rows:[LINE_HEAD,...lineRows(o.no,d)],widths:[14,6,26,16,8,8,8,6,14,8,6,18,9,10,12,14,18,10,20,30,10,10]}],`${safe(o.no)}.xlsx`)}
function listXlsx(list,who){const head=["Order","Status","Company","Contact","Email","Project","Windows","Currency","Total","Invoice","Updated"];
 const rows=list.map(o=>[o.no,status(o),o.company||"",o.name||"",o.email||"",o.proj||"",o.lines,o.cur||"",o.grand??"",o.inv_no||"",new Date(o.updated*1000).toISOString().slice(0,16).replace("T"," ")]);
 const lines=[];list.forEach(o=>{if(o.data)lines.push(...lineRows(o.no,o.data))});
 xlsx([{name:"Orders",rows:[head,...rows],widths:[14,13,26,18,26,26,9,9,11,14,17]},{name:"Windows",rows:[LINE_HEAD,...lines],widths:[14,6,26,16,8,8,8,6,14,8,6,18,9,10,12,14,18,10,20,30,10,10]}],`Curtainia_orders_${who}_${new Date().toISOString().slice(0,10)}.xlsx`)}
function totals(d){let sub=0,priced=(d.lines||[]).length>0;(d.lines||[]).forEach(L=>{if(L.price===""){priced=false;return}sub+=num(L.price)*Math.max(0,num(L.qty)||0)});return{sub,priced,grand:sub+(num(d.ship)||0)-(num(d.disc)||0)}}

/* ---------------- PDF ---------------- */
let libP=null;
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>no(new Error("Could not load "+src));document.head.appendChild(s)});
const b64=buf=>{let s="";const b=new Uint8Array(buf);for(let i=0;i<b.length;i+=0x8000)s+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(s)};
function lib(){if(!libP)libP=(async()=>{await loadScript("vendor/jspdf.umd.min.js");await loadScript("vendor/jspdf.plugin.autotable.min.js");
  const f=await Promise.all(["karla-400","karla-700","fraunces-400"].map(n=>fetch("vendor/"+n+".ttf").then(r=>{if(!r.ok)throw new Error("font");return r.arrayBuffer()})));return f.map(b64)})();return libP}
async function newDoc(orient){const fonts=await lib();const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:"mm",format:"a4",orientation:orient||"portrait"});
 doc.addFileToVFS("K4.ttf",fonts[0]);doc.addFont("K4.ttf","Karla","normal");doc.addFileToVFS("K7.ttf",fonts[1]);doc.addFont("K7.ttf","Karla","bold");doc.addFileToVFS("F4.ttf",fonts[2]);doc.addFont("F4.ttf","Fraunces","normal");
 doc.setFont("Karla","normal");doc.setTextColor(42,36,30);return doc}
const INK=[42,36,30],MUTED=[107,97,83],BRONZE=[138,106,62],LINE=[195,184,164];
function header(doc,C,title,sub){const W=doc.internal.pageSize.getWidth();doc.setFont("Fraunces","normal");doc.setFontSize(20);doc.setTextColor(...INK);doc.text("CURTAINIA",15,20,{charSpace:1});
 doc.setFont("Karla","normal");doc.setFontSize(7.5);doc.setTextColor(...MUTED);doc.text(doc.splitTextToSize(`${C.name} · ${C.address} · Company no. ${C.no} · ${C.email}`,100),15,26);
 doc.setFont("Fraunces","normal");doc.setFontSize(18);doc.setTextColor(...INK);doc.text(title,W-15,20,{align:"right"});doc.setFont("Karla","normal");doc.setFontSize(10);doc.setTextColor(...BRONZE);doc.text(sub,W-15,26,{align:"right"});
 doc.setDrawColor(...INK);doc.setLineWidth(.5);doc.line(15,33,W-15,33)}
function footer(doc){const n=doc.getNumberOfPages(),W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFont("Karla","normal");doc.setFontSize(8);doc.setTextColor(...MUTED);doc.text(`Page ${i} of ${n}`,W-15,H-10,{align:"right"});doc.text("curtainia.com",15,H-10)}}
function metaBlock(doc,cols,y){const W=doc.internal.pageSize.getWidth(),w=(W-30)/cols.length;let maxY=y;cols.forEach(([label,text],i)=>{const xx=15+i*w;doc.setFontSize(7.5);doc.setTextColor(...MUTED);doc.text(label,xx,y);doc.setFontSize(9.5);doc.setTextColor(...INK);const lines=doc.splitTextToSize(String(text||"—"),w-4);doc.text(lines,xx,y+4.5);maxY=Math.max(maxY,y+4.5+lines.length*4.2)});return maxY+4}
const tableStyle={styles:{font:"Karla",fontSize:8.5,textColor:INK,cellPadding:1.8,lineColor:LINE,lineWidth:.1},headStyles:{fillColor:[239,233,222],textColor:INK,fontStyle:"bold",lineWidth:0},alternateRowStyles:{fillColor:[251,248,242]},margin:{left:15,right:15}};
const nice=s=>{if(!s)return"—";const[y,m,d]=String(s).split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};
const isoD=t=>{const d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};

/** kind: "order" (tum detay, uretim icin de), "quote" (teklif, 2. sayfa sartlar), "invoice" (fatura) */
async function orderPDF(o,kind){const d=o.data,H=d.h,C=o.company,t=totals(d),cur=H.cur,sym={USD:"$",GBP:"£",EUR:"€"}[cur]||"",money=v=>sym+Number(v||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
 const doc=await newDoc();const W=doc.internal.pageSize.getWidth();
 const title=kind==="quote"?"Quotation":kind==="invoice"?"Invoice":"Order",no=kind==="quote"?o.no.replace("CT","Q"):kind==="invoice"?o.inv_no:o.no;
 header(doc,C,title,no);
 const issued=kind==="invoice"&&o.inv_at?new Date(o.inv_at*1000):kind==="quote"&&o.sent_at?new Date(o.sent_at*1000):new Date(),vu=new Date(issued);vu.setDate(vu.getDate()+(num(d.valid)||30));
 const third=kind==="quote"?["Date · valid until",`${nice(isoD(issued))}\n${nice(isoD(vu))}\nProject: ${H.proj||"—"}${H.ref?"\nRef: "+H.ref:""}`]:kind==="invoice"?["Invoice date · order",`${nice(isoD(issued))}\n${o.no}${H.ref?"\nYour ref: "+H.ref:""}\nPaid in full`]:["Order · status",`${o.no} · ${status(o)}\nDate: ${nice(H.date)}${H.need?"\nRequired by: "+nice(H.need):""}\nProject: ${H.proj||"—"}`];
 let y=metaBlock(doc,[[kind==="invoice"?"Bill to":"Prepared for",`${H.client||""}\n${H.co||""}${H.bill?"\n"+H.bill:""}\n${H.mail||""}${H.vat?"\nTax no. "+H.vat:""}`],["Deliver to",`${H.addr||"—"}${H.country?"\n"+H.country:""}`],third],41);
 const body=(d.lines||[]).map((L,i)=>{const acc=[L.head==="Grommet"?L.ring+" rings":"",L.tie!=="None"?L.tie:"",L.wts==="Yes"?"hem weights":"",L.acc].filter(Boolean).join(", ");
  const make=`${L.head} ${L.full} · ${L.panels}${L.panels==="Single"?" ("+L.open+")":""} · lining ${L.lining}${acc?"\n"+acc:""}${kind==="order"&&L.note?"\nNote: "+L.note:""}`;
  return[i+1,`${L.room||"—"}\n${L.fabric} ${L.variant||""} · ${L.w}×${L.h} ${H.unit} (${L.mtype})`,make,L.qty,L.price===""?"—":money(num(L.price)),L.price===""?"—":money(num(L.price)*num(L.qty||1))]});
 doc.autoTable({...tableStyle,startY:y,head:[["#","Window · fabric · size","Make-up","Qty","Unit","Total"]],body,columnStyles:{0:{cellWidth:7},1:{cellWidth:62},2:{cellWidth:62},3:{halign:"right",cellWidth:10},4:{halign:"right"},5:{halign:"right"}}});
 y=doc.lastAutoTable.finalY+6;
 if(t.priced){const rows=[["Curtains",money(t.sub)],[`Shipping (${H.terms})`,money(num(d.ship)||0)],...(num(d.disc)?[["Discount","−"+money(num(d.disc))]]:[])];
  if(y>250){doc.addPage();y=20}
  doc.setFontSize(9.5);rows.forEach(([a,b])=>{doc.setTextColor(...MUTED);doc.text(a,W-80,y);doc.setTextColor(...INK);doc.text(b,W-15,y,{align:"right"});y+=5.5});
  doc.setDrawColor(...INK);doc.setLineWidth(.4);doc.line(W-80,y-2,W-15,y-2);doc.setFont("Fraunces","normal");doc.setFontSize(13);doc.text(`Total ${cur}`,W-80,y+4);doc.text(money(t.grand),W-15,y+4,{align:"right"});doc.setFont("Karla","normal");y+=12;
  if(kind==="invoice"){doc.setFontSize(8.5);doc.setTextColor(...MUTED);doc.text(doc.splitTextToSize(`Paid in full by bank transfer${o.paid_at?" on "+nice(isoD(new Date(o.paid_at*1000))):""}. ${H.terms==="DDP"?"Delivered duty paid: import duties are paid by Curtainia.":"Delivered at place: import duties and local taxes are paid by the receiver."}`,W-30),15,y)}}
 else{doc.setFontSize(9);doc.setTextColor(...MUTED);doc.text("Prices are added by Curtainia on the quotation.",15,y)}
 if(kind==="order"&&o.files&&o.files.length){y=Math.max(y,doc.lastAutoTable.finalY)+14;if(y>260){doc.addPage();y=20}doc.setFontSize(9);doc.setTextColor(...MUTED);doc.text("Attached files: "+o.files.map(f=>f.name).join(", "),15,y,{maxWidth:W-30})}
 if(kind!=="order"){doc.addPage();header(doc,C,title,no);let yy=44;doc.setFont("Fraunces","normal");doc.setFontSize(14);doc.setTextColor(...INK);doc.text(kind==="invoice"?"Notes":"Terms & notes",15,yy);doc.setFont("Karla","normal");yy+=7;
  const terms=kind==="invoice"?[`Order ${o.no}${H.ref?", your reference "+H.ref:""}.`,`Seller and invoicing party: ${C.name}, England and Wales, company no. ${C.no}, ${C.address}.`,`Delivery terms: ${H.terms}. Planned dispatch: ${nice(o.ship_by)}.`,"Curtains are made to the agreed sizes within ±1 cm. Made-to-order goods cannot be returned; faults are repaired or remade.","Governed by the laws of England and Wales."]
   :[`Payment: 100% in advance by bank transfer, quoting ${o.no}.`,`Dispatch: ${d.lead||"10 business days after payment"}.`,H.terms==="DDP"?"Delivery: DDP — import duties and customs clearance are paid by Curtainia.":"Delivery: DAP — import duties and local taxes are paid by the receiver on arrival.","Curtains are made to the sizes on page 1 within ±1 cm. Please check the measurement type for each window.","Made-to-order curtains are cut for you and cannot be returned; faults are repaired or remade.","Colours may vary slightly between dye lots.",...(H.fire&&H.fire!=="None"?[`Fire rating requested: ${H.fire}. Certificates are sent with the order confirmation.`]:[]),`Seller and invoicing party: ${C.name}, England and Wales, company no. ${C.no}.`,`This quotation is valid until ${nice(isoD(vu))}. Governed by the laws of England and Wales.`];
  doc.setFontSize(9.5);terms.forEach((s,i)=>{const L=doc.splitTextToSize(`${i+1}.  ${s}`,W-30);doc.text(L,15,yy);yy+=L.length*4.6+1.5});
  if(o.pay){yy+=6;doc.setFont("Fraunces","normal");doc.setFontSize(14);doc.text(kind==="invoice"?"Paid to":"Payment details",15,yy);doc.setFont("Karla","normal");
   doc.autoTable({...tableStyle,startY:yy+4,body:[...o.pay.map(([k,v,n])=>[k+(n?"\n"+n:""),v]),["Reference",o.no]],columnStyles:{0:{cellWidth:55,textColor:MUTED}},theme:"plain"})}}
 footer(doc);doc.save(`${safe(no)}${kind==="order"?"_order":""}.pdf`)}

async function listPDF(list,who){const doc=await newDoc("landscape");header(doc,{name:"Curtainia Ltd",address:"London",no:"17203286",email:"export@curtainia.com"},"Trade orders",new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}));
 doc.autoTable({...tableStyle,startY:40,head:[["Order","Status","Company","Contact","Project","Windows","Total","Invoice","Updated"]],body:list.map(o=>[o.no,status(o),o.company||"",o.name||"",o.proj||"",o.lines,o.total||"—",o.inv_no||"",new Date(o.updated*1000).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})]),columnStyles:{5:{halign:"right"},6:{halign:"right"}}});
 footer(doc);doc.save(`Curtainia_orders_${who}_${new Date().toISOString().slice(0,10)}.pdf`)}

window.CTDocs={orderXlsx,listXlsx,orderPDF,listPDF};
})();
