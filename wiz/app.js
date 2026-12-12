{
const W = window.WIZ, $ = s => document.querySelector(s), esc = W.esc, fmt = W.fmt;
const T = {
 am: {
  demo:"የሙከራ ገጽ፦ ዳታቤዙ እስኪገናኝ ድረስ ትዕዛዞች በዚህ ብራውዘር ብቻ ይቀመጣሉ።",
  nOrder:"ይዘዙ", nShops:"ሱቆች", nGuide:"እንዴት እንደሚያረጋግጡ", nTrack:"ይከታተሉ",
  h1:"ዓለምን ይሸምቱ፣ በብር ይክፈሉ",
  lead:"በትላልቅ የኦንላይን ሱቆች እቃዎችዎን ይምረጡ፣ ሊንኮቹን እዚህ ያስገቡ፣ አዲስ አበባ ድረስ የሚደርስበትን ሙሉ ዋጋ በብር ይመልከቱ። ግማሹን ሲያዙ፣ ቀሪውን እቃው እጅዎ ሲገባ ይከፍላሉ።",
  storesT:"የምናዝዝባቸው የኦንላይን ሱቆች", storesD:"ሱቁን ይክፈቱ፣ እቃዎችዎን ይምረጡ፣ ሊንካቸውን ኮፒ ያድርጉ፦",
  lPaste:"ሊንኮቹን እዚህ ያስገቡ", pasteD:"አንድ ወይም ብዙ ሊንክ። በሱቁ አፕ ላይ Share ተጭነው ሊንኩን ኮፒ ያድርጉ።", pasteB:"እቃዎቹን ይጨምሩ",
  s2:"ዋጋዎ በብር", s3:"የእርስዎ መረጃ",
  pdT:"የዋጋ ዝርዝር ይመልከቱ", sgo:"አሁን ይዘዙ", statusL:"ሁኔታ", tcopy:"የመከታተያ ሊንኩን ኮፒ ያድርጉ", task:"በቴሌግራም ይጠይቁ", mineT:"ትዕዛዞችዎ፦", upd:"መጨረሻ የተቀየረው", noItems:"እቃዎችዎ እዚህ ይታያሉ። ዋጋው በሱቁ ላይ እንዳለው በታይ ባት ነው።",
  nextS:["ቀጣይ፦ እቃዎችዎን ገዝተን ባንኮክ ወደሚገኘው WIZ ይመጣሉ።","ቀጣይ፦ አረጋግጠን ለቀጣዩ ሻንጣ እናሽጋቸዋለን።","ቀጣይ፦ እቃዎችዎ ወደ አዲስ አበባ ይበራሉ።","ቀጣይ፦ ለመረከብ ወይም ለማድረስ እናገኝዎታለን።","ትዕዛዝዎ ዝግጁ ነው። ለመረከብ ወይም ለማድረስ @WIZ_MARKET ያናግሩ።"],
  lMarket:"ገበያ", lShop:"ሱቅ", lLink:"የእቃው ሊንክ", lPrice:"በሱቁ ያለው ዋጋ", lQty:"ብዛት", lSize:"የእቃው መጠን",
  add:"+ በእጅ አንድ ይጨምሩ", remove:"ያስወግዱ", item:"እቃ",
  tot:"አዲስ አበባ ድረስ", birr:"ብር", d1:"ሲያዙ የሚከፍሉት (50%)", d2:"ሲረከቡ የሚከፍሉት",
  est:"ይህ ግምታዊ ዋጋ ነው። ምንም ከመክፈልዎ በፊት WIZ የመጨረሻውን ዋጋ ያረጋግጥልዎታል።",
  lName:"ስምዎ", lPhone:"ስልክ", lCity:"ከተማ", send:"ትዕዛዝ ይላኩ",
  doneT:"ትዕዛዝዎ ደርሶናል። ኮድዎ፦",
  doneL:"ይህንን መልዕክት ኮፒ አድርገው በቴሌግራም ለ @WIZ_MARKET ይላኩ። እቃዎቹን፣ የመጨረሻውን ዋጋና ቅድመ ክፍያውን እዚያ እናረጋግጣለን።",
  copy:"መልዕክቱን ኮፒ ያድርጉ", keep:"ኮድዎን ይያዙ። ትዕዛዝዎን ለመከታተል ያስፈልግዎታል።",
  shopsT:"የምናዝዝባቸው ሱቆች", shopsL:"ይፋዊ ሱቆች ካሏቸው ትላልቅ ድረ-ገጾች እናዝዛለን፤ ሻጩን፣ አስተያየቶቹንና የመመለሻ ደንቡን ራስዎ ማየት ይችላሉ።",
  promT:"ምርጫው የእርስዎ፣ ማድረሱ የእኛ", prom:"እቃውን የሚመርጡት እርስዎ ስለሆኑ ከማዘዝዎ በፊት በደንብ ያረጋግጡ። WIZ የመረጡትን እቃ በትክክል ገዝቶ አዲስ አበባ ያደርሳል፤ በየደረጃው ፎቶ ያሳይዎታል። የመረጡትን እቃ ጥራት አንረጋግጥም።",
  other:"በሌላ ሱቅ ላይ ያዩት እቃ አለ? ሊንኩን ለ @WIZ_MARKET ይላኩ፤ ልናመጣው እንደምንችል እንነግርዎታለን።",
  guideT:"ከማዘዝዎ በፊት ያረጋግጡ", guideL:"እቃውን የሚመርጡት እርስዎ ስለሆኑ ማረጋገጡም የእርስዎ ነው። እነዚህ ስድስት ነገሮች ጥቂት ደቂቃ ይወስዳሉ፤ ከመጥፎ አጋጣሚ ያድኑዎታል።",
  partT:"በአቅራቢያዎ ባለ ሱቅ ይክፈሉና ይረከቡ", partL:"እነዚህ አዲስ አበባ ያሉ ሱቆች ከWIZ ጋር ይሰራሉ። ቅድመ ክፍያዎን እዚያ መክፈልና ትዕዛዝዎን መረከብ ይችላሉ።",
  trackT:"ትዕዛዝዎ የት ደረሰ?", trackL:"የትዕዛዝ ኮድዎን ያስገቡ። በየደረጃው የእቃዎ እውነተኛ ፎቶ አለ።", trackB:"ይከታተሉ",
  foot:"ከውጭ ከታመኑ ሱቆች፣ እስከ አዲስ አበባ",
  soon:"በቅርቡ", open:"ክፍት", light:"ቀላል", lightD:"ልብስ፣ ሜካፕ", med:"መካከለኛ", medD:"ጫማ፣ ወፍራም ልብስ", heavy:"ከባድ", heavyD:"ቦርሳ፣ ቡትስ",
  bItem:"የእቃዎቹ ዋጋ", bServ:"የWIZ አገልግሎት (አንድ ጊዜ)", bDel:"እስከ አዲስ አበባ ማድረሻ (አንድ ጊዜ)", bSize:"መጠንና ክብደት", bOff:"የብዛት ቅናሽ", bEach:"የአንዱ እቃ ዋጋ በአማካይ",
  needLink:"ለእያንዳንዱ እቃ ሊንክና ዋጋ ያስገቡ።", needPhone:"ሙሉ ስልክ ቁጥርዎን ያስገቡ።", soonMsg:"ይህ ገበያ በቅርቡ ይከፈታል። ሊንኩን ለ @WIZ_MARKET ይላኩ።",
  notFound:"በዚህ ኮድ ትዕዛዝ አልተገኘም። ኮዱን ደግመው ይመልከቱ።", done:"ተጠናቋል", now:"አሁን", next:"ቀጣይ", noPhoto:"ፎቶ በቅርቡ",
  price:"የመጨረሻ ዋጋ", copied:"ኮፒ ተደርጓል።", copyFail:"ጽሑፉን መርጠው ኮፒ ያድርጉ።", sending:"በመላክ ላይ…", fail:"አልተላከም። እንደገና ይሞክሩ።",
  openStore:s=>`${s} ↗`, soonList:"በቅርቡ፦", pasteOk:n=>`${n} እቃ ተጨምሯል። አሁን የእያንዳንዱን ዋጋ ያስገቡ።`, pasteNone:"ሊንክ አልተገኘም። በhttps:// የሚጀምር ሊንክ ያስገቡ።",
  pasteSoon:l=>`ገና አልተከፈተም፦ ${l}።`, pasteOther:n=>`${n} ሊንክ ከሌላ ሱቅ ነው። ለ @WIZ_MARKET ይላኩ፤ ልናመጣው እንደምንችል እንነግርዎታለን።`,
  bag:"ቀጣዩ ሻንጣ ወደ አዲስ አበባ፦ ትዕዛዝ የሚዘጋው", payT:"ቅድመ ክፍያውን እንዴት እንደሚከፍሉ", payWait:a=>`ቅድመ ክፍያ (50%)፦ ${a} ብር ገደማ። የመጨረሻውን ዋጋ በቴሌግራም እስክናረጋግጥልዎ ድረስ አይክፈሉ።`, payNow:a=>`አሁን የሚከፍሉት ቅድመ ክፍያ፦ ${a} ብር`, payProof:"ከከፈሉ በኋላ የክፍያውን ስክሪንሾት ከትዕዛዝ ኮድዎ ጋር ለ @WIZ_MARKET ይላኩ።", payNone:"የመክፈያ መንገዱን በቴሌግራም እንልክልዎታለን።", payDone:"ቅድመ ክፍያዎ ደርሶናል። እናመሰግናለን!", items:"እቃዎች", item1:"እቃ",
  nudgeMore:n=>`${n.need} ተጨማሪ እቃ ቢጨምሩ ${n.off}% ቅናሽ ያገኛሉ።`, nudgeEach:e=>`አሁን አንዱ እቃ በአማካይ ${e} ብር ነው።`,
  bulk:(tiers,w)=>tiers.map(t=>`${t.min}+ እቃዎች፦ ${t.off}% ቅናሽ`).join(" · ") + (w?` · ሱቆችና ነጋዴዎች ${w}+ እቃ ሲያዙ ለጅምላ ዋጋ @WIZ_MARKET ያናግሩ።`:"")
 },
 en: {soon:"Coming soon", open:"Open now", light:"Light", lightD:"Clothes, makeup", med:"Medium", medD:"Shoes, heavy dress", heavy:"Heavy", heavyD:"Bag, boots",
  remove:"Remove", item:"Item", noItems:"Your items show here. Prices are in Thai baht, as on the store.", mineT:"Your orders:", upd:"Last updated",
  nextS:["Next: we buy your items and they travel to WIZ in Bangkok.","Next: we check them and pack them for the next bag to Addis.","Next: your items fly to Addis Ababa.","Next: we contact you to pick up or deliver.","Your order is ready. Message @WIZ_MARKET to pick it up or get it delivered."], lShop:"Shop", lLink:"Product link", lPrice:"Price at the shop", lQty:"Quantity", lSize:"Size",
  bItem:"Items, bought for you", bServ:"WIZ service (once per order)", bDel:"Delivery to Addis (once per order)", bSize:"Size and weight", bOff:"Bigger order discount", bEach:"Average per item",
  needLink:"Add a link and a price for each item.", needPhone:"Add your full phone number.", soonMsg:"This market opens soon. Send the link to @WIZ_MARKET.",
  notFound:"No order found with that code. Check it and try again.", done:"Done", now:"Now", next:"Next", noPhoto:"Photo coming",
  price:"Final price", copied:"Copied.", copyFail:"Select the text and copy it.", sending:"Sending…", fail:"Not sent. Please try again.",
  openStore:s=>`${s} ↗`, soonList:"Coming soon:", pasteOk:n=>`Added ${n} item${n>1?"s":""}. Now type the price of each.`, pasteNone:"No links found. Paste links that start with https://",
  pasteSoon:l=>`Not open yet: ${l}.`, pasteOther:n=>`${n} link${n>1?"s are":" is"} from another shop. Send ${n>1?"them":"it"} to @WIZ_MARKET and we'll tell you if we can take ${n>1?"them":"it"}.`,
  bag:"Next bag to Addis: orders close", payT:"How to pay the deposit", payWait:a=>`Deposit (50%): about ${a} birr. Please wait until we confirm the final price on Telegram before you pay.`, payNow:a=>`Deposit to pay now: ${a} birr`, payProof:"After you pay, send a screenshot of the payment with your order code to @WIZ_MARKET.", payNone:"We'll send you how to pay on Telegram.", payDone:"We received your deposit. Thank you!", items:"items", item1:"item",
  nudgeMore:n=>`Add ${n.need} more item${n.need>1?"s":""} and get ${n.off}% off.`, nudgeEach:e=>`Each item now costs about ${e} birr.`,
  bulk:(tiers,w)=>tiers.map(t=>`${t.min}+ items: ${t.off}% off`).join(" · ") + (w?` · Shops and resellers ordering ${w}+ items: message @WIZ_MARKET for wholesale prices.`:"")}
};
// The online stores. hosts = web addresses we recognise, so a pasted link finds its store.
// Which stores are open comes from the desk (Prices and markets): a store is open when its market is open.
const STORES = {
 "Lazada":{url:"https://www.lazada.co.th/", hosts:["lazada.co.th","lzd.co"], en:"Pick items with the LazMall badge: official brand stores with returns.", am:"LazMall ምልክት ያላቸውን ይምረጡ፦ ይፋዊ የብራንድ ሱቆች፣ መመለስ ይቻላል።"},
 "Shopee":{url:"https://shopee.co.th/", hosts:["shopee.co.th","shp.ee"], en:"Pick items from stores marked Mall: brand-owned, with returns.", am:"Mall የሚል ምልክት ካላቸው ሱቆች ይምረጡ፦ የብራንዱ ሱቆች፣ መመለስ ይቻላል።"},
 "Shein":{url:"https://th.shein.com/", hosts:["shein.com"], en:"Fashion with clear size charts and many buyer photos.", am:"ግልጽ የሳይዝ ሰንጠረዥና ብዙ የገዢዎች ፎቶ ያለው ፋሽን።"},
 "Temu":{url:"https://www.temu.com/th", hosts:["temu.com","temu.to"], en:"Very low prices. Check the reviews and buyer photos well.", am:"በጣም ርካሽ ዋጋ። አስተያየቶቹንና የገዢዎችን ፎቶ በደንብ ይመልከቱ።"},
 "AliExpress":{hosts:["aliexpress.com"]}, "Taobao":{hosts:["taobao.com","tb.cn"]}, "1688":{hosts:["1688.com"]},
 "Amazon":{hosts:["amazon.ae","amazon.com"]}, "Noon":{hosts:["noon.com"]}, "Namshi":{hosts:["namshi.com"]}
};
const ALIAS = {"LazMall on Lazada":"Lazada", "Shopee Mall":"Shopee", "Amazon.ae":"Amazon", "Tmall":"Taobao"};
const sinfo = name => STORES[ALIAS[name] || name] || {};
// Every store from every market, with open or coming soon.
const allShops = () => S.markets.flatMap(m => m.shops.map(name => ({name, market:m.id, open:!!m.open})));
// Which store a link belongs to, from its web address. null if we don't know the shop.
function storeOf(link){
  let h; try { h = new URL(String(link).trim()).hostname.toLowerCase(); } catch(e){ return null; }
  const hit = Object.entries(STORES).find(([, x]) => (x.hosts||[]).some(d => h === d || h.endsWith("." + d)));
  if (!hit) return null;
  return allShops().find(x => (ALIAS[x.name] || x.name) === hit[0]) || {name:hit[0], open:false};
}
const CHECKS = [
 [["Official store","Pick items with the LazMall or Shopee Mall badge. On Shein and Temu, pick items with many reviews. Avoid unknown small sellers."],["ይፋዊ ሱቅ","LazMall ወይም Shopee Mall ምልክት ያላቸውን ይምረጡ። በShein እና Temu ላይ ብዙ አስተያየት ያላቸውን ይምረጡ። የማይታወቁ ትናንሽ ሻጮችን ያስወግዱ።"]],
 [["Rating and reviews","Choose items rated 4.5 or more with at least 100 reviews. A few reviews can be fake."],["ደረጃና አስተያየት","ደረጃቸው 4.5 እና ከዚያ በላይ፣ ቢያንስ 100 አስተያየት ያላቸውን ይምረጡ። ጥቂት አስተያየቶች ሐሰት ሊሆኑ ይችላሉ።"]],
 [["Buyers' photos","Look at the photos other buyers posted. They show the real colour and quality."],["የገዢዎች ፎቶ","ሌሎች ገዢዎች የለጠፏቸውን ፎቶዎች ይመልከቱ። እውነተኛውን ቀለምና ጥራት ያሳያሉ።"]],
 [["Size chart","Measure yourself in centimetres and compare with the chart. Asian sizes often run small."],["የሳይዝ ሰንጠረዥ","ራስዎን በሴንቲሜትር ለክተው ከሰንጠረዡ ጋር ያነጻጽሩ። የእስያ ሳይዞች ብዙ ጊዜ ትንሽ ናቸው።"]],
 [["Material","Read what it's made of: cotton, polyester or lace. It tells you how it feels and washes."],["የጨርቅ አይነት","ከምን እንደተሰራ ያንብቡ፦ ጥጥ፣ ፖሊስተር ወይስ ዳንቴል። ስሜቱንና አጣጣቡን ይነግርዎታል።"]],
 [["Returns and fakes","Check that the shop accepts returns. If a brand item is far cheaper than elsewhere, it is likely fake."],["መመለስና ፎርጅድ","ሱቁ እቃ እንደሚመልስ ያረጋግጡ። የብራንድ እቃ ከሌላው ቦታ በጣም ርካሽ ከሆነ ፎርጅድ ሊሆን ይችላል።"]]
];
let lang = "en"; try { lang = localStorage.getItem("wiz-lang") || "en"; } catch(e){}
const EN = {}; document.querySelectorAll("[data-t]").forEach(e => { EN[e.dataset.t] = e.textContent; });
const t = k => (lang === "am" ? T.am[k] : (T.en[k] ?? EN[k])) ?? T.en[k] ?? EN[k] ?? k;
const L = (en, am) => lang === "am" ? am : en;
let S, items = [], lastTrack = null;
const newItem = () => ({shop: W.market(S, $("#market").value).shops[0], link:"", price:"", qty:1, size:"s"});

function applyLang(){
  document.documentElement.lang = lang === "am" ? "am" : "en";
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t); });
  $("#lang").textContent = lang === "am" ? "English" : "አማርኛ";
  renderMarkets(); renderItems(); renderInfo(); calc();
  if (lastTrack !== null) showTrack(lastTrack);
}
$("#lang").addEventListener("click", () => { lang = lang === "am" ? "en" : "am"; try { localStorage.setItem("wiz-lang", lang); } catch(e){} applyLang(); });

function renderMarkets(){
  // The hidden market box still tells the price which currency and rate to use.
  const ms = S.markets, cur = $("#market").value || ms.find(m=>m.open)?.id || ms[0].id;
  $("#market").innerHTML = ms.map(m => `<option value="${esc(m.id)}">${esc(m.name)}</option>`).join("");
  $("#market").value = cur;
  const all = allShops(), open = all.filter(x => x.open), soon = all.filter(x => !x.open);
  const box = x => { const i = sinfo(x.name), nm = ALIAS[x.name] || x.name;
    return `<div class="store${x.open?"":" off"}"><b>${esc(nm)}${x.open?"":` <span class="tag soft">${esc(t("soon"))}</span>`}</b>${i.en ? `<span class="small">${esc(L(i.en, i.am))}</span>` : ""}${x.open && i.url ? `<a class="btn" href="${esc(i.url)}" target="_blank" rel="noopener">${esc(L("Open ","")+nm+L(""," ይክፈቱ"))} ↗</a>` : ""}</div>`; };
  $("#stores").innerHTML = open.map(x => { const i = sinfo(x.name), nm = ALIAS[x.name] || x.name; return i.url ? `<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(T[lang==="am"?"am":"en"].openStore(nm))}</a>` : ""; }).join("");
  const sn = [...new Set(soon.map(x => ALIAS[x.name] || x.name))];
  $("#soonline").textContent = sn.length ? `${t("soonList")} ${sn.join(", ")}` : "";
  $("#mlist").innerHTML = `<div class="stores wide">${open.concat(soon.filter((x,i,a) => a.findIndex(y => (ALIAS[y.name]||y.name) === (ALIAS[x.name]||x.name)) === i)).map(box).join("")}</div>`;
}
function renderItems(){
  const m = W.market(S, $("#market").value);
  const Z = [["s","light","lightD"],["m","med","medD"],["l","heavy","heavyD"]];
  $("#items").innerHTML = !items.length ? `<p class="small" style="margin:0 0 10px">${esc(t("noItems"))}</p>` : items.map((it,i) => `<div class="item" data-i="${i}">
    <div class="ih"><select data-k="shop" aria-label="${esc(t("lShop"))}">${m.shops.map(s=>`<option value="${esc(s)}" ${s===it.shop?"selected":""}>${esc(ALIAS[s]||s)}</option>`).join("")}</select><span class="n">${esc(t("item"))} ${i+1}</span><button type="button" class="x" data-a="rm" aria-label="${esc(t("remove"))}">✕</button></div>
    <input class="lk" data-k="link" type="url" inputmode="url" placeholder="${esc(t("lLink"))}: https://..." aria-label="${esc(t("lLink"))}" autocomplete="off" value="${esc(it.link)}">
    <div class="ir">
      <div><label>${esc(t("lPrice"))} (${esc(m.cur)})</label><input data-k="price" type="number" min="0" step="any" inputmode="decimal" value="${esc(it.price)}"></div>
      <div><label>${esc(t("lQty"))}</label><input data-k="qty" type="number" min="1" step="1" inputmode="numeric" value="${esc(it.qty)}"></div>
      <div><label>${esc(t("lSize"))}</label><select data-k="size">${Z.map(z => `<option value="${z[0]}" ${z[0]===it.size?"selected":""}>${esc(t(z[1]))} · ${esc(t(z[2]))}</option>`).join("")}</select></div>
    </div>
  </div>`).join("");
}
$("#items").addEventListener("input", e => {
  const f = e.target.closest("[data-k]"); if (!f) return;
  const box = f.closest("[data-i]"), it = items[+box.dataset.i];
  it[f.dataset.k] = f.value;
  if (f.dataset.k === "link") { const st = storeOf(f.value); if (st && st.open && st.market === $("#market").value) { it.shop = st.name; box.querySelector('[data-k="shop"]').value = st.name; } }
  calc();
});
// Paste many links at once: each link becomes an item, with its store found from the address.
$("#pasteB").addEventListener("click", () => {
  const links = [...new Set(($("#paste").value.match(/https?:\/\/[^\s<>"']+/g) || []).map(u => u.replace(/[).,;!?]+$/, "")))];
  const msg = [], D = T[lang==="am"?"am":"en"];
  if (!links.length) { $("#pmsg").textContent = t("pasteNone"); return; }
  const cur = $("#market").value, soon = new Set(); let other = 0, added = 0;
  items = items.filter(it => it.link || it.price);
  for (const u of links) {
    const st = storeOf(u);
    if (!st) { other++; continue; }
    if (!st.open || st.market !== cur) { soon.add(ALIAS[st.name] || st.name); continue; }
    if (items.length >= 30) break;
    items.push({shop: st.name, link: u, price: "", qty: 1, size: "s"}); added++;
  }
  if (added) { msg.push(D.pasteOk(added)); $("#paste").value = ""; }
  if (soon.size) msg.push(D.pasteSoon([...soon].join(", ")));
  if (other) msg.push(D.pasteOther(other));
  $("#pmsg").textContent = msg.join(" ");
  renderItems(); calc();
  if (added) $("#items").querySelector('input[data-k="price"][value=""]')?.focus();
});
$("#items").addEventListener("change", e => { const f = e.target.closest("select[data-k]"); if (f) { items[+f.closest("[data-i]").dataset.i][f.dataset.k] = f.value; calc(); } });
$("#items").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]"); if (!b) return; const i = +b.closest("[data-i]").dataset.i;
  if (b.dataset.a === "rm") items.splice(i, 1);
  renderItems(); calc();
});
$("#add").addEventListener("click", () => {
  if (items.length >= 30) return;
  items.push(newItem()); renderItems(); calc();
  const last = $("#items").lastElementChild; last?.querySelector('[data-k="link"]')?.focus();
});
$("#market").addEventListener("change", () => { const m = W.market(S, $("#market").value); items.forEach(it => { if (!m.shops.includes(it.shop)) it.shop = m.shops[0]; }); renderItems(); calc(); });

function renderInfo(){
  // checks and tips
  $("#checks").innerHTML = CHECKS.map((c,i) => { const x = lang==="am" ? c[1] : c[0]; return `<div class="panel"><div class="k">${i+1}</div><h3>${esc(x[0])}</h3><p class="small" style="margin:0;font-size:15px">${esc(x[1])}</p></div>`; }).join("");
  // next bag
  const bc = S.bag_close ? new Date(S.bag_close + "T23:59:59") : null;
  if (bc && bc >= new Date()) {
    const ds = bc.toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {weekday:"long", day:"numeric", month:"long"});
    $("#bag").innerHTML = `<b>${esc(t("bag"))} ${esc(ds)}.</b>${S.bag_note ? `<div class="small" style="font-size:15px">${esc(S.bag_note)}</div>` : ""}`;
    $("#bag").classList.remove("hide");
  } else $("#bag").classList.add("hide");
  // bulk line
  const tiers = (S.bulk||[]).filter(x => x.min > 1 && x.off > 0).sort((a,b) => a.min - b.min);
  const bl = tiers.length || S.wholesale_min ? T[lang==="am"?"am":"en"].bulk(tiers, S.wholesale_min) : "";
  $("#bulkline").textContent = bl; $("#bulkline").classList.toggle("hide", !bl);
  // partners
  const ps = S.partners || [];
  $("#partners").classList.toggle("hide", !ps.length);
  $("#plist").innerHTML = ps.map(p => `<div class="panel"><h3>${esc(p.name)}</h3><p class="small" style="margin:0;font-size:15px">${esc(p.area||"")}${p.does ? ` · ${esc(p.does)}` : ""}</p></div>`).join("");
}

function calc(){
  const r = W.price(S, $("#market").value, items);
  $("#tot").textContent = fmt(r.total);
  const rows = [["bItem", r.item], ["bSize", r.fee], ["bServ", r.service], ["bDel", r.delivery]];
  if (r.off) rows.push(["bOff", -r.off]);
  $("#brk").innerHTML = rows.map(([k,v]) => `<li><span>${esc(t(k))}${k==="bOff"?` (${r.offPct}%)`:""}</span><span>${v<0?"−"+fmt(-v):fmt(v)}</span></li>`).join("")
    + (r.n > 1 ? `<li><span><b>${esc(t("bEach"))}</b></span><span><b>${fmt(r.each)}</b></span></li>` : "");
  $("#d1").textContent = fmt(r.half); $("#d2").textContent = fmt(r.rest);
  $("#stot").textContent = fmt(r.total); $("#sbar").classList.toggle("hide", !r.total); document.body.classList.toggle("has-sbar", !!r.total);
  const nt = W.nextTier(S, r.n), D = T[lang==="am"?"am":"en"];
  $("#nudge").textContent = !r.n ? "" : nt ? D.nudgeMore({need: nt.min - r.n, off: nt.off}) : D.nudgeEach(fmt(r.each));
  return r;
}

$("#f").addEventListener("submit", async e => {
  e.preventDefault(); $("#ferr").textContent = "";
  const m = W.market(S, $("#market").value), r = calc(), phone = $("#ph").value.trim();
  if (!m.open) { $("#ferr").textContent = t("soonMsg"); return; }
  const clean = items.map(it => ({shop: it.shop, link: String(it.link||"").trim(), price: +it.price || 0, qty: Math.max(1, Math.floor(+it.qty || 1)), size: it.size}));
  if (!clean.length || clean.some(it => !it.link || !it.price)) { $("#ferr").textContent = t("needLink"); return; }
  if (phone.replace(/\D/g,"").length < 9) { $("#ferr").textContent = t("needPhone"); return; }
  const b = $("#send"); b.disabled = true; b.textContent = t("sending");
  try {
    const o = {market:m.id, items:clean, item_count:r.n, currency:m.cur, estimate:r.total, name:$("#nm").value.trim(), phone, city:$("#city").value.trim()};
    const code = await W.createOrder(o);
    const site = location.href.split("#")[0].split("?")[0];
    $("#dcode").textContent = code;
    const lines = clean.map((it,i) => `${i+1}. ${ALIAS[it.shop]||it.shop} · ${it.price} ${m.cur} × ${it.qty}\n   ${it.link}`).join("\n");
    $("#dmsg").textContent = `WIZ order ${code} (${[...new Set(clean.map(i => ALIAS[i.shop]||i.shop))].join(", ")}, ${r.n} ${t(r.n==1?"item1":"items")})\n${lines}\n${L("Estimate","ግምታዊ ዋጋ")}: ${fmt(r.total)} ${t("birr")} (50%: ${fmt(r.half)})\n${o.name || "-"} · ${phone}\n${L("Track","ይከታተሉ")}: ${site}#${code}`;
    $("#tglink").href = "https://t.me/" + encodeURIComponent(W.tg);
    $("#dtrack").href = "#" + code;
    $("#payinfo").innerHTML = payBox(null, r.total); $("#payinfo").classList.remove("hide");
    $("#done").classList.remove("hide");
    $("#done").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
    remember(code); items = []; $("#nm").value = ""; $("#ph").value = ""; renderItems(); calc();
  } catch(err) { $("#ferr").textContent = t("fail"); console.error(err); }
  b.disabled = false; b.textContent = t("send");
});
$("#cp").addEventListener("click", () => {
  navigator.clipboard.writeText($("#dmsg").textContent).then(() => { $("#cpn").textContent = t("copied"); }, () => { $("#cpn").textContent = t("copyFail"); });
});

// How to pay: the amount, the account details and the QR picture from the desk.
function payBox(final, estimate){
  const D = T[lang==="am"?"am":"en"];
  const amt = final ? `<p style="margin:0 0 8px"><b>${esc(D.payNow(fmt(W.up50(final/2))))}</b></p>` : `<p class="small" style="margin:0 0 8px;font-size:15px">${esc(D.payWait(fmt(W.up50((estimate||0)/2))))}</p>`;
  const has = S.pay_info || S.pay_qr;
  return `<h3>${esc(t("payT"))}</h3>${amt}${S.pay_info ? `<div style="white-space:pre-wrap;font-weight:600">${esc(S.pay_info)}</div>` : ""}`
    + (S.pay_qr ? `<img src="${esc(W.fileUrl(S.pay_qr))}" alt="QR" style="width:200px;max-width:100%;background:#fff;border-radius:10px;padding:8px;margin-top:10px;display:block">` : "")
    + `<p class="small" style="margin:10px 0 0">${esc(has ? t("payProof") : t("payNone"))}</p>`;
}
const when = ts => { const d = new Date(ts); return isNaN(d) ? "" : d.toLocaleString(lang==="am" ? "am-ET" : "en-GB", {weekday:"short", day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"}); };
function showTrack(d){
  lastTrack = d;
  if (!d) { $("#tinfo").innerHTML = `<p class="err" style="color:#ff8a70">${esc(t("notFound"))}</p>`; $("#tbox").classList.add("hide"); return; }
  $("#tinfo").innerHTML = ""; $("#tbox").classList.remove("hide"); remember(d.code);
  const st = W.STEPS[d.step], shops = [...new Set((d.items||[]).map(i => ALIAS[i.shop]||i.shop))].join(", "), times = d.step_times || {};
  $("#tstatus").textContent = L(st.en[0], st.am[0]);
  let next = t("nextS")[d.step] || "";
  const bc = S.bag_close ? new Date(S.bag_close + "T23:59:59") : null;
  if (d.step < 2 && bc && bc >= new Date()) next += " " + t("bag") + " " + bc.toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {weekday:"long", day:"numeric", month:"long"}) + ".";
  $("#tnext").textContent = next;
  $("#tmeta").textContent = `${d.code} · ${d.item_count || ""} ${t(d.item_count==1?"item1":"items")} · ${shops}${d.final_price ? ` · ${t("price")}: ${fmt(d.final_price)} ${t("birr")}` : ""}`;
  $("#tupd").textContent = d.updated_at ? `${t("upd")}: ${when(d.updated_at)}` : "";
  $("#tnote").textContent = d.note || ""; $("#tnote").classList.toggle("hide", !d.note);
  $("#tpay").innerHTML = d.deposit_paid === false ? payBox(d.final_price, d.estimate) : d.deposit_paid ? `<p style="margin:0">${esc(t("payDone"))}</p>` : "";
  $("#tpay").classList.toggle("hide", d.deposit_paid == null);
  $("#tbar").style.width = ((d.step+1)/5*100) + "%";
  $("#tcopy").dataset.code = d.code;
  $("#steps").innerHTML = W.STEPS.map((s,i) => {
    const ps = d.photos.filter(p => p.step === i), cls = i < d.step ? "done" : i === d.step ? "now" : "";
    const tm = i <= d.step && times[i] ? when(times[i]) : i === d.step + 1 ? t("next") : "";
    return `<li class="${cls}"><span class="dot"></span><h3>${esc(L(s.en[0], s.am[0]))}</h3><div class="when">${esc(tm)}</div><div class="small">${esc(L(s.en[1], s.am[1]))}</div>${ps.length ? `<div class="pics">${ps.map(p=>`<a href="${esc(p.url)}" target="_blank" rel="noopener"><img src="${esc(p.url)}" alt="" loading="lazy"></a>`).join("")}</div>` : i <= d.step ? `<div class="when">${esc(t("noPhoto"))}</div>` : ""}</li>`;
  }).join("");
}
// Codes this phone ordered or tracked, so buyers find them again without writing them down.
function mine(){ try { return JSON.parse(localStorage.getItem("wiz-mine")) || []; } catch(e){ return []; } }
function remember(code){ const m = [code, ...mine().filter(c => c !== code)].slice(0, 8); try { localStorage.setItem("wiz-mine", JSON.stringify(m)); } catch(e){} renderMine(); }
function renderMine(){
  const m = mine(), html = m.length ? `<span class="small" style="align-self:center">${esc(t("mineT"))}</span>` + m.map(c => `<button type="button" data-code="${esc(c)}">${esc(c)}</button>`).join("") : "";
  $("#recent").innerHTML = html;
  $("#mine").innerHTML = m.length ? `<a href="#${esc(m[0])}" class="btn">${esc(L("Track my order", "ትዕዛዜን ልከታተል"))} ${esc(m[0])}</a>` : ""; $("#mine").classList.toggle("hide", !m.length);
}
$("#recent").addEventListener("click", e => { const b = e.target.closest("button[data-code]"); if (b) track(b.dataset.code); });
$("#tcopy").addEventListener("click", () => {
  const url = location.href.split("#")[0].split("?")[0] + "#" + $("#tcopy").dataset.code;
  navigator.clipboard.writeText(url).then(() => { $("#tcn").textContent = t("copied"); }, () => { $("#tcn").textContent = url; });
});
$("#sgo").addEventListener("click", () => { $("#nm").scrollIntoView({behavior:"smooth", block:"center"}); setTimeout(() => $("#nm").focus({preventScroll:true}), 400); });
async function track(code){
  code = (code||"").trim().toUpperCase(); if (!code) return;
  $("#code").value = code;
  try { showTrack(await W.track(code)); } catch(e) { $("#tinfo").innerHTML = `<p class="err">${esc(t("fail"))}</p>`; console.error(e); }
}
$("#tf").addEventListener("submit", e => { e.preventDefault(); track($("#code").value); $("#track").scrollIntoView(); });
function fromUrl(){
  const q = new URLSearchParams(location.search).get("track"), h = decodeURIComponent(location.hash.slice(1));
  const code = q || (/^WIZ-/i.test(h) ? h : "");
  if (code) track(code).then(() => $("#track").scrollIntoView());
}
addEventListener("hashchange", fromUrl);

(async () => {
  if (!W.live) $("#demo").classList.remove("hide");
  try { S = await W.settings(); } catch(e) { console.error(e); }
  if (!S || !S.markets) { $("#ferr").textContent = t("fail"); S = {service:700, fee_s:0, fee_m:800, fee_l:2300, bulk:[], partners:[], markets:[{id:"th",name:"Thailand",am:"ታይላንድ",cur:"THB",mult:7.75,delivery:500,open:true,shops:["Lazada","Shopee","Shein","Temu"]}]}; }
  $("#market").innerHTML = ""; renderMarkets();
  items = [];
  applyLang(); fromUrl(); renderMine();
})();
}
