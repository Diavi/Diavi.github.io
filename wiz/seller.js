// SELLER CENTRE (seller.html). Someone who wants to sell on WIZ:
//   1. signs in or creates an account (the same kind of account buyers use),
//   2. applies with their shop's name, phone, city and a photo of the shop or trade licence,
//   3. waits while WIZ staff check the shop on the desk,
//   4. once approved, adds items. Every new or changed item waits for staff before buyers see it.
// The database checks every rule again (who owns what, what may change, what buyers see),
// so this page only helps people fill things in right. Nothing here can skip a staff check.
{
const W = window.WIZ, $ = s => document.querySelector(s), esc = W.esc, fmt = W.fmt;
const BACK = location.href.split("#")[0].split("?")[0];
let lang = "en"; try { lang = localStorage.getItem("wiz-lang") || "en"; } catch(e){}
const L = (en, am) => lang === "am" ? am : en;

// What the page knows right now.
let acct = null;     // the signed-in account, or null
let shop = null;     // this account's shop (from seller_me), or null if they haven't applied
let items = [];      // this shop's items
let orders = [];     // this shop's part of each order (no buyer name or phone)
let authMode = "in"; // in | up | forgot | newpw
let applying = false;// true while a pending or rejected shop edits its application
let tab = "items";   // items | orders | details (for an approved shop)
let edit = null;     // the item being added ({}) or changed, or null
let docPath = "";    // the shop photo just uploaded
let imgUrl = "";     // the item photo just uploaded
let note = "";       // a short message to show once (saved, sent, error)
let counts = {};     // messages per order: {code: {n, wait}} (wait = the buyer wrote last)
let openMsg = "";    // the order whose messages are open
let thread = null;   // that order's messages (only the ones with this shop)

const CATS = [["dress", "Dresses", "ቀሚሶች"], ["set", "Sets", "ሙሉ ልብሶች"], ["sleep", "Sleepwear", "የእንቅልፍ ልብስ"], ["beauty", "Beauty", "ውበት"],
  ["bag", "Bags", "ቦርሳዎች"], ["shoes", "Shoes", "ጫማዎች"], ["sport", "Sport", "ስፖርት"], ["other", "Other", "ሌላ"]];

// Messages from the database and sign-in, in both languages.
const ERR = {
  "Invalid login credentials": ["Wrong email or password.", "ኢሜይሉ ወይም የይለፍ ቃሉ ትክክል አይደለም።"],
  "User already registered": ["This email already has an account. Sign in instead.", "ይህ ኢሜይል መለያ አለው። ይግቡ።"],
  "Email not confirmed": ["Please open the link we emailed you first.", "መጀመሪያ በኢሜይል የላክንልዎትን ሊንክ ይክፈቱ።"],
  "Password should be at least 8 characters": ["Use at least 8 characters for the password.", "የይለፍ ቃሉ ቢያንስ 8 ፊደል ይሁን።"],
  "Please sign in first": ["Please sign in first.", "መጀመሪያ ይግቡ።"],
  "Please check the phone number": ["Please check the phone number.", "ስልክ ቁጥሩን ያረጋግጡ።"],
  "Some text is too long": ["Some text is too long. Please make it shorter.", "አንዳንድ ጽሁፍ ረጅም ነው። ያሳጥሩት።"],
  "Shop name: 2 to 60 letters": ["The shop name needs 2 to 60 letters.", "የሱቁ ስም ከ2 እስከ 60 ፊደል ይሁን።"],
  "Shop names cannot say official": ["Shop names can't use the word \"official\". Only brands' own stores use it.", "የሱቅ ስም \"official\" የሚል ቃል መያዝ አይችልም።"],
  "Please add a photo of your shop or trade licence": ["Please add a photo of your shop or your trade licence.", "የሱቅዎን ወይም የንግድ ፈቃድዎን ፎቶ ያክሉ።"],
  "Apply to sell first": ["Please apply to sell first.", "መጀመሪያ ለመሸጥ ያመልክቱ።"],
  "You can add items once your shop is approved": ["You can add items once we approve your shop.", "ሱቅዎ ሲፈቀድ እቃ ማከል ይችላሉ።"],
  "Item name: 3 to 120 letters": ["The item name needs 3 to 120 letters.", "የእቃው ስም ከ3 እስከ 120 ፊደል ይሁን።"],
  "Please check the price": ["Please check the price.", "ዋጋውን ያረጋግጡ።"],
  "Please pick a category": ["Please pick a category.", "ምድብ ይምረጡ።"],
  "Please add a photo of the item": ["Please add a photo of the item.", "የእቃውን ፎቶ ያክሉ።"],
  "Please check the colours and sizes": ["Please check the colours and sizes (up to 20 each, short names).", "ቀለሞቹን እና መጠኖቹን ያረጋግጡ።"],
  "You have the most items allowed for now": ["Your shop has the most items allowed for now (300).", "ሱቅዎ ለጊዜው የሚፈቀደውን ያህል እቃ (300) ይዟል።"],
  "Item not found": ["We couldn't find that item. Please reload the page.", "እቃው አልተገኘም። ገጹን እንደገና ይክፈቱ።"],
  "This order is not paid yet, or it is already marked ready": ["This order isn't paid yet, or it's already marked ready. Please reload the page.", "ይህ ትዕዛዝ ገና አልተከፈለም፣ ወይም ዝግጁ ተብሏል። ገጹን እንደገና ይክፈቱ።"],
  "Please sign in to your Seller Centre": ["Please sign in to your Seller Centre.", "ወደ ሻጭ ማዕከልዎ ይግቡ።"],
  "Could not read photo": ["We couldn't read that photo. Please try another one.", "ፎቶውን ማንበብ አልተቻለም። ሌላ ይሞክሩ።"]
};
const errText = e => {
  const m = String(e && e.message || ""), k = Object.keys(ERR).find(x => m.includes(x));
  if (k) return L(ERR[k][0], ERR[k][1]);
  if (/rate limit|too many/i.test(m)) return L("Too many tries. Please wait a few minutes.", "ብዙ ሙከራ ሆኗል። ጥቂት ደቂቃ ይጠብቁ።");
  if (/fetch|network/i.test(m)) return L("No connection. Check your internet and try again.", "ግንኙነት የለም። ኢንተርኔትዎን አይተው እንደገና ይሞክሩ።");
  return L("Something went wrong. Please try again.", "ችግር ተፈጥሯል። እንደገና ይሞክሩ።");
};

// Small builders for the page.
const fld = (id, en, am, val, extra, type) => `<label for="${id}">${esc(L(en, am))}</label><input id="${id}" type="${type || "text"}" value="${esc(val || "")}"${extra || ""}>`;
const area = (id, en, am, val, max) => `<label for="${id}">${esc(L(en, am))}</label><textarea id="${id}" rows="3" maxlength="${max}">${esc(val || "")}</textarea>`;
const pick = (id, en, am, list, val) => `<label for="${id}">${esc(L(en, am))}</label><select id="${id}">${list.map(([v, e, a]) => `<option value="${v}"${v === val ? " selected" : ""}>${esc(L(e, a))}</option>`).join("")}</select>`;
const initials = s => String(s || "").trim().split(/\s+/).slice(0, 2).map(w => w[0] || "").join("").toUpperCase() || "S";
const list = s => String(s || "").split(",").map(x => x.trim()).filter(Boolean);
const okMsg = () => note ? `<p class="small sc-ok" role="status">${esc(note)}</p>` : "";
const RULES = () => `<ul class="sc-rules">
  <li>${esc(L("Real items only. No fakes or copies of brands.", "እውነተኛ እቃዎች ብቻ። የተመሰሉ ወይም የተቀዱ የብራንድ እቃዎች አይፈቀዱም።"))}</li>
  <li>${esc(L("No batteries or power banks, and no liquids over 100 ml.", "ባትሪ ወይም ፓወር ባንክ፣ እና ከ100 ሚሊ በላይ ፈሳሽ አይፈቀድም።"))}</li>
  <li>${esc(L("Clear photos of the item itself, and the price you really sell at.", "የእቃውን ግልጽ ፎቶ፣ እና በእውነት የሚሸጡበትን ዋጋ ያስገቡ።"))}</li>
</ul>`;

function draw(){
  document.documentElement.lang = lang === "am" ? "am" : "en";
  document.querySelectorAll("#lang [data-l]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.l === lang)));
  $("#role").textContent = L("For shops selling on WIZ: apply, add your items with your own birr price, and see your own orders.", "በWIZ ለሚሸጡ ሱቆች፦ ያመልክቱ፣ እቃዎችዎን በራስዎ የብር ዋጋ ያስገቡ፣ የራስዎን ትዕዛዞች ይመልከቱ።");
  $("#toshop").textContent = L("Back to the shop", "ወደ ሱቁ ተመለስ");
  $("#toterms").textContent = L("Terms and privacy", "ውሎች እና ግላዊነት");
  const box = $("#sc");
  if (authMode === "newpw") box.innerHTML = newPw();
  else if (!acct) box.innerHTML = intro() + signIn();
  else if (!shop || applying || shop.status === "rejected") box.innerHTML = apply();
  else if (shop.status === "pending") box.innerHTML = pending();
  else box.innerHTML = myShop();
  if (acct && authMode !== "newpw") box.insertAdjacentHTML("beforeend", `<p class="small sc-who">${esc(L("Signed in as", "የገቡት በ"))} ${esc(acct.email || "")} · <button type="button" class="lnk" data-do="out">${esc(L("Sign out", "ውጣ"))}</button></p>`);
  note = "";
}

// Before sign-in: what selling on WIZ means, in three steps.
function intro(){
  return `<section class="card sc-hero">
    <h1>${esc(L("Sell on WIZ", "በWIZ ይሽጡ"))}</h1>
    <p class="sub">${esc(L("Open your shop on WIZ and reach buyers in Ethiopia. Buyers pay in birr; WIZ brings the items to Addis.", "ሱቅዎን በWIZ ይክፈቱ፣ በኢትዮጵያ ያሉ ገዢዎችን ያግኙ። ገዢዎች በብር ይከፍላሉ፤ WIZ እቃዎቹን አዲስ አበባ ያደርሳል።"))}</p>
    <ol class="chk">
      <li><span class="num">1</span><div><h3>${esc(L("Apply", "ያመልክቱ"))}</h3><p>${esc(L("Your shop's name, phone and a photo of your shop or trade licence. No ID or bank numbers.", "የሱቅዎ ስም፣ ስልክ እና የሱቅዎ ወይም የንግድ ፈቃድዎ ፎቶ። የመታወቂያ ወይም የባንክ ቁጥር አንጠይቅም።"))}</p></div></li>
      <li><span class="num">2</span><div><h3>${esc(L("We check your shop", "ሱቅዎን እናረጋግጣለን"))}</h3><p>${esc(L("WIZ staff look at every shop before buyers can see it.", "ገዢዎች ከማየታቸው በፊት የWIZ ሰራተኞች እያንዳንዱን ሱቅ ያያሉ።"))}</p></div></li>
      <li><span class="num">3</span><div><h3>${esc(L("Add your items", "እቃዎችዎን ያክሉ"))}</h3><p>${esc(L("Each item shows in the shop after we check it.", "እያንዳንዱ እቃ ካረጋገጥን በኋላ በሱቁ ይታያል።"))}</p></div></li>
    </ol>
    <p class="small">${esc(L("How sellers get paid is still being set up. We'll explain it to you before your first sale.", "ሻጮች የሚከፈላቸው መንገድ ገና እየተዘጋጀ ነው። ከመጀመሪያው ሽያጭዎ በፊት እናስረዳዎታለን።"))}</p>
  </section>`;
}
function signIn(){
  const up = authMode === "up", fg = authMode === "forgot";
  return `<section class="card acc">
    <h2>${esc(fg ? L("Reset your password", "የይለፍ ቃልዎን ይቀይሩ") : up ? L("Create your account", "መለያ ይክፈቱ") : L("Sign in to start", "ለመጀመር ይግቡ"))}</h2>
    ${fg ? "" : `<div class="sttabs" role="tablist"><button type="button" role="tab" data-am="in" aria-selected="${!up}">${esc(L("Sign in", "ግባ"))}</button><button type="button" role="tab" data-am="up" aria-selected="${up}">${esc(L("Create account", "መለያ ክፈት"))}</button></div>`}
    <form id="af" novalidate>
      ${up ? fld("anm", "Your name", "ስምዎ", "", ' maxlength="60" autocomplete="name"') : ""}
      ${fld("aem", "Email", "ኢሜይል", "", ' inputmode="email" autocapitalize="off" autocomplete="email"', "email")}
      ${fg ? "" : fld("apw", up ? "Password (8 or more characters)" : "Password", up ? "የይለፍ ቃል (8 ወይም ከዚያ በላይ ፊደል)" : "የይለፍ ቃል", "", up ? ' minlength="8" autocomplete="new-password"' : ' autocomplete="current-password"', "password")}
      <p class="err" id="ferr" role="alert"></p>${okMsg()}
      <button class="p go" type="submit">${esc(fg ? L("Send the link", "ሊንኩን ላክ") : up ? L("Create account", "መለያ ክፈት") : L("Sign in", "ግባ"))}</button>
      ${up ? "" : `<button type="button" class="lnk" data-am="${fg ? "in" : "forgot"}">${esc(fg ? L("Back to sign in", "ወደ መግቢያ ተመለስ") : L("Forgot password?", "የይለፍ ቃል ረሱ?"))}</button>`}
    </form>
    <p class="small">${esc(L("Already shop on WIZ? Use the same account.", "በWIZ ይገዛሉ? ያንኑ መለያ ይጠቀሙ።"))}</p>
  </section>`;
}
function newPw(){
  return `<section class="card acc"><h1>${esc(L("Choose a new password", "አዲስ የይለፍ ቃል ያስገቡ"))}</h1>
    <form id="af" novalidate>${fld("apw", "New password (8 or more characters)", "አዲስ የይለፍ ቃል (8 ወይም ከዚያ በላይ ፊደል)", "", ' minlength="8" autocomplete="new-password"', "password")}
    <p class="err" id="ferr" role="alert"></p><button class="p go" type="submit">${esc(L("Save password", "የይለፍ ቃሉን አስቀምጥ"))}</button></form></section>`;
}

// The application. A pending or turned-down shop can change everything; the photo is kept unless a new one is added.
function apply(){
  const s = shop || {}, again = s.status === "rejected";
  const hasDoc = docPath || s.doc_path;
  return `<section class="card acc">
    <h1>${esc(again ? L("Apply again", "እንደገና ያመልክቱ") : s.id ? L("Change your application", "ማመልከቻዎን ይቀይሩ") : L("Open your shop", "ሱቅዎን ይክፈቱ"))}</h1>
    ${again ? `<div class="note sc-no"><div><b>${esc(L("We couldn't approve your shop yet.", "ሱቅዎን ገና ማጽደቅ አልቻልንም።"))}</b>${s.staff_note ? `<br>${esc(s.staff_note)}` : ""}<br>${esc(L("Fix what's needed below and send it again.", "የሚያስፈልገውን ከታች አስተካክለው እንደገና ይላኩ።"))}</div></div>` : ""}
    <p class="sub">${esc(L("WIZ staff check every shop. We usually reply within a day or two.", "የWIZ ሰራተኞች እያንዳንዱን ሱቅ ያረጋግጣሉ።"))}</p>
    <form id="apf" novalidate>
      ${fld("s_name", "Shop name", "የሱቁ ስም", s.name, ' maxlength="60" required')}
      ${fld("s_phone", "Phone (Telegram)", "ስልክ (ቴሌግራም)", s.phone, ' maxlength="30" inputmode="tel" autocomplete="tel"', "tel")}
      ${fld("s_city", "City or area", "ከተማ ወይም አካባቢ", s.city, ' maxlength="60" placeholder="' + esc(L("e.g. Bangkok, Pratunam", "ለምሳሌ ባንኮክ፣ ፕራቱናም")) + '"')}
      ${fld("s_sells", "What do you sell?", "ምን ይሸጣሉ?", s.sells, ' maxlength="200" placeholder="' + esc(L("e.g. women's dresses and bags", "ለምሳሌ የሴቶች ቀሚስ እና ቦርሳ")) + '"')}
      ${area("s_about", "About your shop (buyers see this)", "ስለ ሱቅዎ (ገዢዎች ያዩታል)", s.about, 300)}
      <label>${esc(L("Photo of your shop or trade licence", "የሱቅዎ ወይም የንግድ ፈቃድዎ ፎቶ"))}</label>
      <div class="acts"><label class="btn" style="margin:0">${esc(hasDoc ? L("Change photo", "ፎቶ ቀይር") : L("Add photo", "ፎቶ አክል"))}<input type="file" id="s_doc" accept="image/*" class="hide"></label>
        <span class="small" id="s_docok">${hasDoc ? esc(docPath ? L("Photo added ✓", "ፎቶው ተጨምሯል ✓") : L("We have your photo ✓", "ፎቶዎ ደርሶናል ✓")) : ""}</span></div>
      <p class="small">${esc(L("Only WIZ staff see this photo. We don't ask for ID or bank numbers.", "ይህን ፎቶ የሚያዩት የWIZ ሰራተኞች ብቻ ናቸው። የመታወቂያ ወይም የባንክ ቁጥር አንጠይቅም።"))}</p>
      <h3 class="sc-h3">${esc(L("What you can sell", "መሸጥ የሚችሉት"))}</h3>${RULES()}
      <p class="err" id="ferr" role="alert"></p>
      <button class="p go" type="submit">${esc(L("Send to WIZ", "ወደ WIZ ላክ"))}</button>
      ${applying ? `<button type="button" class="lnk" data-do="noapply">${esc(L("Cancel", "ተው"))}</button>` : ""}
    </form>
  </section>`;
}
function pending(){
  const s = shop;
  return `<section class="card acc">
    <div class="sth sm"><span class="sav" aria-hidden="true">${esc(initials(s.name))}</span><div class="stn"><h2>${esc(s.name)}</h2><span class="tag sc-wait">${esc(L("Being checked", "እየተረጋገጠ ነው"))}</span></div></div>
    ${okMsg()}
    <p>${esc(L("Thanks! WIZ staff are checking your shop. Come back here to see the answer. Once we approve it, you can add your items.", "እናመሰግናለን! የWIZ ሰራተኞች ሱቅዎን እያረጋገጡ ነው። መልሱን ለማየት ወደዚህ ይመለሱ። ካጸደቅነው በኋላ እቃዎችዎን ማከል ይችላሉ።"))}</p>
    <p class="small">${esc(L("Questions? Message us on Telegram", "ጥያቄ አለዎት? በቴሌግራም ይጻፉልን"))} <a href="https://t.me/${esc(W.tg)}">@${esc(W.tg)}</a></p>
    <button type="button" data-do="apply">${esc(L("Change my application", "ማመልከቻዬን ቀይር"))}</button>
  </section>`;
}

// An approved (or paused) shop: its items and its details.
const STATE = p => p.review === "pending" ? ["sc-wait", L("Waiting for WIZ to check", "WIZ እስኪያረጋግጥ በመጠበቅ ላይ")]
  : p.review === "rejected" ? ["sc-no", L("Not accepted", "አልተቀበልነውም")]
  : p.active ? ["", L("In the shop", "በሱቁ ውስጥ")] : ["soft", L("Out of stock (hidden)", "አልቋል (ተደብቋል)")];
function myShop(){
  const s = shop, paused = s.status === "paused";
  return `<section class="card sthead">
    <div class="sth sm"><span class="sav" aria-hidden="true">${esc(initials(s.name))}</span><div class="stn"><h2>${esc(s.name)}</h2>
      <span class="tag${paused ? " soft" : ""}">${esc(paused ? L("Paused", "ቆሟል") : L("Open", "ክፍት"))}</span></div></div>
    ${paused ? `<p>${esc(L("Your shop is paused, so buyers can't see it right now.", "ሱቅዎ ቆሟል፤ ገዢዎች አሁን ሊያዩት አይችሉም።"))}${s.staff_note ? " " + esc(s.staff_note) : ""}</p>` : `<a class="btn" href="./#store/${esc(s.slug)}">${esc(L("See your shop", "ሱቅዎን ይመልከቱ"))}</a>`}
  </section>
  <div class="sttabs" role="tablist"><button type="button" role="tab" data-tab="items" aria-selected="${tab === "items"}">${esc(L("Items", "እቃዎች"))} ${items.length}</button><button type="button" role="tab" data-tab="orders" aria-selected="${tab === "orders"}">${esc(L("Orders", "ትዕዛዞች"))} ${orders.length}</button><button type="button" role="tab" data-tab="details" aria-selected="${tab === "details"}">${esc(L("Shop details", "የሱቅ መረጃ"))}</button></div>
  ${tab === "details" ? details() : tab === "orders" ? orderList() : edit ? itemForm() : itemList(paused)}`;
}
function itemList(paused){
  const rows = items.map(p => { const [k, txt] = STATE(p);
    return `<div class="sci">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : `<span class="sci-ph"></span>`}<div>
      <b>${esc(p.en)}</b><span class="small">${+p.birr ? `${fmt(p.birr)} ${esc(L("birr", "ብር"))}` : esc(L("No birr price yet", "የብር ዋጋ ገና የለም"))}${+p.days ? ` · ${esc(L(`about ${p.days} days`, `${p.days} ቀናት ገደማ`))}` : ""}${p.wholesale === false ? "" : ` · ${esc(L("wholesale OK", "በጅምላ ይሸጣል"))}`}</span> <span class="tag ${k}">${esc(txt)}</span>
      ${p.review === "rejected" && p.review_note ? `<p class="small sc-why">${esc(p.review_note)}</p>` : ""}
      ${paused ? "" : `<div class="acts"><button type="button" data-edit="${p.id}">${esc(L("Change", "ቀይር"))}</button>${p.review === "approved" ? `<button type="button" data-show="${p.id}" data-on="${p.active ? 0 : 1}">${esc(p.active ? L("Mark out of stock", "አልቋል በል") : L("Back in stock", "ተመልሶ አለ"))}</button>` : ""}</div>`}
    </div></div>`; }).join("");
  return `<section class="card">${okMsg()}
    ${paused ? `<p class="small sc-lock">${esc(L("Adding and changing items is locked while your shop is paused.", "ሱቅዎ በቆመበት ጊዜ እቃ ማከልና መቀየር አይቻልም።"))}</p>` : `<button type="button" class="p go" data-edit="new">${esc(L("Add an item", "እቃ አክል"))}</button>`}
    ${rows || `<p class="small">${esc(L("No items yet. Add your first one: buyers see it after WIZ checks it.", "ገና እቃ የለም። የመጀመሪያውን ያክሉ፤ WIZ ካረጋገጠው በኋላ ገዢዎች ያዩታል።"))}</p>`}
  </section>`;
}
// The item form, in five short parts: photo, name and category, price, options, then wholesale.
// Buyers see nothing of this until WIZ checks the item.
function itemForm(){
  const p = edit, img = imgUrl || p.img || "", st = p.id ? STATE(p) : null;
  const part = (n, en, am) => `<h3 class="sc-part"><span>${n}</span>${esc(L(en, am))}</h3>`;
  return `<section class="card acc">
    <h2>${esc(p.id ? L("Change item", "እቃ ቀይር") : L("Add an item", "እቃ አክል"))}</h2>
    ${st ? `<p><span class="tag ${st[0]}">${esc(st[1])}</span></p>` : ""}
    <p class="small">${esc(L("Buyers see the item after WIZ checks it. If you change it later, we check it again.", "WIZ ካረጋገጠው በኋላ ገዢዎች እቃውን ያያሉ። በኋላ ከቀየሩት እንደገና እናረጋግጣለን።"))}</p>
    <form id="itf" novalidate>
      ${part(1, "Photo", "ፎቶ")}
      ${img ? `<img class="sc-img" src="${esc(img)}" alt="">` : ""}
      <div class="acts"><label class="btn" style="margin:0">${esc(img ? L("Change photo", "ፎቶ ቀይር") : L("Add photo", "ፎቶ አክል"))}<input type="file" id="f_img" accept="image/*" class="hide"></label><span class="small" id="f_imgok"></span></div>
      <p class="small">${esc(L("A clear, square photo of the item itself works best.", "የእቃውን ግልጽ፣ ካሬ ፎቶ ቢያስገቡ ይመረጣል።"))}</p>
      ${part(2, "Name and category", "ስምና ምድብ")}
      ${fld("f_en", "Item name in English", "የእቃው ስም በእንግሊዝኛ", p.en, ' maxlength="120" required')}
      ${fld("f_am", "Item name in Amharic (if you can)", "የእቃው ስም በአማርኛ (ከቻሉ)", p.am, ' maxlength="120"')}
      ${pick("f_cat", "Category", "ምድብ", CATS, p.cat || "other")}
      ${part(3, "Price and delivery", "ዋጋና የማድረሻ ጊዜ")}
      ${fld("f_birr", "Price in birr (what buyers pay)", "ዋጋ በብር (ገዢዎች የሚከፍሉት)", p.birr || "", ' inputmode="numeric" step="1" min="1" max="10000000"', "number")}
      <p class="small">${esc(L("Buyers pay exactly this price for one piece. Set it yourself, the way you price it in your shop.", "ገዢዎች ለአንድ እቃ ይህን ዋጋ ብቻ ይከፍላሉ። በሱቅዎ እንደሚሸጡት ዋጋውን ራስዎ ያስቀምጡ።"))}</p>
      ${fld("f_days", "Days to reach the buyer", "ገዢው ጋር ለመድረስ የሚፈጅባቸው ቀናት", p.days || "", ' inputmode="numeric" step="1" min="1" max="60"', "number")}
      <p class="small">${esc(L("Count from the day the buyer pays until the item is in their hands. For example 2 for a shop in Addis. Buyers see “Arrives in about 2 days”.", "ገዢው ከከፈለበት ቀን ጀምሮ እቃው እጁ እስኪገባ ድረስ ይቁጠሩ። ለምሳሌ አዲስ አበባ ላለ ሱቅ 2። ገዢዎች “በ2 ቀናት ገደማ ይደርሳል” ብለው ያያሉ።"))}</p>
      ${part(4, "Colours and sizes", "ቀለሞችና መጠኖች")}
      ${fld("f_colors", "Colours, separated by commas", "ቀለሞች፣ በኮማ ይለዩ", (p.colors || []).join(", "), ' placeholder="Black, White"')}
      ${fld("f_sizes", "Sizes, separated by commas", "መጠኖች፣ በኮማ ይለዩ", (p.sizes || []).join(", "), ' placeholder="S, M, L"')}
      ${part(5, "Wholesale", "ጅምላ")}
      <label class="sc-check"><input type="checkbox" id="f_ws"${p.wholesale === false ? "" : " checked"}> <span>${esc(L("I can sell 10 or more of this item to a shop", "ይህን እቃ 10 እና ከዚያ በላይ ለሱቅ መሸጥ እችላለሁ"))}</span></label>
      <p class="small">${esc(L("Sold out later? Use “Mark out of stock” in your item list. Buyers stop seeing it at once.", "በኋላ ካለቀ በእቃ ዝርዝርዎ ላይ “አልቋል በል” ይጫኑ። ገዢዎች ወዲያው ማየት ያቆማሉ።"))}</p>
      ${RULES()}
      <p class="err" id="ferr" role="alert"></p>
      <button class="p go" type="submit">${esc(L("Send for checking", "ለማረጋገጥ ላክ"))}</button>
      <button type="button" class="lnk" data-do="noedit">${esc(L("Cancel", "ተው"))}</button>
    </form>
  </section>`;
}
// The shop's orders: only its own items in each order. The buyer's name and phone stay with WIZ,
// because WIZ collects the items and delivers them. WIZ staff mark an order paid on the desk;
// after that the shop packs its items and presses "Mark ready" so WIZ knows to collect them.
const when = d => new Date(d).toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {day: "numeric", month: "short"});
const whenT = d => new Date(d).toLocaleString(lang === "am" ? "am-ET" : "en-GB", {day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"});
function orderList(){
  const last = (W.STEPS || []).length - 1;
  const rows = orders.map(o => {
    const lines = o.lines || [], total = lines.reduce((n, l) => n + (+l.price || 0) * (+l.qty || 1), 0);
    const delivered = last > 0 && o.step === last;
    const [k, txt] = delivered ? ["", L("Delivered to the buyer", "ለገዢው ደርሷል")] : o.paid ? ["", L("Paid", "ተከፍሏል")] : ["sc-wait", L("Waiting for payment", "ክፍያ በመጠበቅ ላይ")];
    const act = delivered ? "" : o.ready_at ? `<p class="small sc-ok">${esc(L("You marked it ready", "ዝግጁ ብለዋል"))} ✓ ${esc(when(o.ready_at))}. ${esc(L("WIZ will collect it.", "WIZ ይወስደዋል።"))}</p>`
      : o.paid ? `<div class="acts"><button type="button" class="p go" data-ready="${esc(o.code)}">${esc(L("Mark ready", "ዝግጁ ነው በል"))}</button></div><p class="small">${esc(L("Press this when the items are packed and ready for WIZ to collect.", "እቃዎቹ ታሽገው WIZ ሊወስዳቸው ሲዘጋጁ ይህን ይጫኑ።"))}</p>`
      : `<p class="small">${esc(L("Please wait: WIZ tells you here once the buyer has paid. Don't pack it before then.", "እባክዎ ይጠብቁ፦ ገዢው ሲከፍል WIZ እዚህ ያሳውቅዎታል። ከዚያ በፊት አያሽጉት።"))}</p>`;
    return `<div class="sco"><div class="sco-h"><b>${esc(o.code)}</b> <span class="small">${esc(when(o.created_at))}${o.kind === "wholesale" ? ` · ${esc(L("wholesale", "ጅምላ"))}` : ""}</span> <span class="tag ${k}">${esc(txt)}</span></div>
      <ul class="sco-l">${lines.map(l => `<li>${esc(l.name || L("Item", "እቃ"))}${[l.color, l.fit].filter(Boolean).length ? ` <span class="small">(${esc([l.color, l.fit].filter(Boolean).join(", "))})</span>` : ""} × ${esc(+l.qty || 1)} · <b>${fmt((+l.price || 0) * (+l.qty || 1))} ${esc(L("birr", "ብር"))}</b></li>`).join("")}</ul>
      <p class="small">${esc(L("Your items in this order:", "በዚህ ትዕዛዝ ያሉ የእርስዎ እቃዎች፦"))} <b>${fmt(total)} ${esc(L("birr", "ብር"))}</b></p>
      ${act}${msgPart(o.code)}</div>`; }).join("");
  return `<section class="card">${okMsg()}
    <p class="small">${esc(L("You see only your own items in each order. WIZ keeps the buyer's details and delivers to them.", "በእያንዳንዱ ትዕዛዝ የራስዎን እቃዎች ብቻ ያያሉ። የገዢውን መረጃ WIZ ይይዛል፣ ያደርስላቸዋልም።"))}</p>
    ${rows || `<p class="small">${esc(L("No orders yet. When a buyer orders your items, they show here.", "ገና ትዕዛዝ የለም። ገዢ እቃዎችዎን ሲያዝ እዚህ ይታያል።"))}</p>`}
  </section>`;
}
// Messages about one order between this shop, the buyer and WIZ. The shop sees only messages sent to it.
function msgPart(code){
  const c = counts[code] || {}, open = openMsg === code;
  const btn = `<button type="button" class="ghost" data-msg="${esc(code)}" aria-expanded="${open}">${esc(L("Messages", "መልዕክቶች"))}${c.n ? ` (${c.n})` : ""}</button>${c.wait ? ` <span class="tag sc-wait">${esc(L("The buyer is waiting for your reply", "ገዢው መልስዎን እየጠበቀ ነው"))}</span>` : ""}`;
  if (!open) return `<div class="acts">${btn}</div>`;
  const ms = (thread && thread.msgs) || [], who = m => m.from === "seller" ? L("You", "እርስዎ") : m.from === "buyer" ? L("Buyer", "ገዢ") : L("WIZ team", "የWIZ ቡድን");
  return `<div class="acts">${btn}</div>
    ${ms.length ? `<ol class="msgs">${ms.map(m => `<li class="${m.from === "seller" ? "me" : ""}"><span class="mwho">${esc(who(m))} · ${esc(whenT(m.at))}</span><p>${esc(m.body)}</p></li>`).join("")}</ol>`
      : `<p class="small">${esc(L("No messages yet. Write to the buyer about this order here.", "እስካሁን መልዕክት የለም። ስለዚህ ትዕዛዝ ለገዢው እዚህ ይጻፉ።"))}</p>`}
    <form class="mform" data-msgf="${esc(code)}">
      <textarea maxlength="500" rows="2" aria-label="${esc(L("Type a message", "መልዕክት ይጻፉ"))}" placeholder="${esc(L("Type a message", "መልዕክት ይጻፉ"))}"></textarea>
      <p class="err"></p><button class="p" type="submit">${esc(L("Send", "ላክ"))}</button>
      <p class="small">${esc(L("For your safety, please keep payments on WIZ. WIZ collects the payment and pays you.", "ለደህንነትዎ ክፍያ በWIZ በኩል ብቻ ይሁን። WIZ ክፍያውን ተቀብሎ ይከፍልዎታል።"))}</p>
    </form>`;
}
function details(){
  const s = shop;
  return `<section class="card acc">${okMsg()}
    <p class="small">${esc(L("To change your shop's name, message us on Telegram", "የሱቅዎን ስም ለመቀየር በቴሌግራም ይጻፉልን"))} <a href="https://t.me/${esc(W.tg)}">@${esc(W.tg)}</a>.</p>
    <form id="apf" novalidate>
      ${fld("s_phone", "Phone (Telegram)", "ስልክ (ቴሌግራም)", s.phone, ' maxlength="30" inputmode="tel" autocomplete="tel"', "tel")}
      ${fld("s_city", "City or area", "ከተማ ወይም አካባቢ", s.city, ' maxlength="60"')}
      ${fld("s_sells", "What do you sell?", "ምን ይሸጣሉ?", s.sells, ' maxlength="200"')}
      ${area("s_about", "About your shop (buyers see this)", "ስለ ሱቅዎ (ገዢዎች ያዩታል)", s.about, 300)}
      <p class="err" id="ferr" role="alert"></p>
      <button class="p go" type="submit">${esc(L("Save", "አስቀምጥ"))}</button>
    </form>
  </section>`;
}


async function load(){
  try { acct = await W.account(); } catch(e) { acct = null; }
  shop = null; items = []; orders = [];
  if (acct) {
    try { shop = await W.sellerMe(); } catch(e) { console.error(e); note = errText(e); }
    if (shop && (shop.status === "approved" || shop.status === "paused")) {
      try { items = await W.sellerProducts(); } catch(e) { console.error(e); note = errText(e); }
      try { orders = await W.sellerOrders(); } catch(e) { console.error(e); note = errText(e); }
      try { counts = await W.messageCounts(); } catch(e) { console.error(e); counts = {}; }
    }
  }
  draw();
}

const fail = (e, b) => { const x = $("#ferr"); if (x) x.textContent = typeof e === "string" ? e : errText(e); if (b) b.disabled = false; };
const val = id => ($(id) && $(id).value || "").trim();

$("#sc").addEventListener("click", async e => {
  const t = e.target;
  const am = t.closest("[data-am]"); if (am) { authMode = am.dataset.am; draw(); const f = $("#anm") || $("#aem"); if (f) f.focus(); return; }
  const tb = t.closest("[data-tab]"); if (tb) { tab = tb.dataset.tab; edit = null; draw(); return; }
  const ed = t.closest("[data-edit]");
  if (ed) { edit = ed.dataset.edit === "new" ? {} : items.find(p => String(p.id) === ed.dataset.edit) || {}; imgUrl = ""; draw(); window.scrollTo(0, 0); return; }
  const sh = t.closest("[data-show]");
  if (sh) { sh.disabled = true; try { await W.sellerSetActive(+sh.dataset.show, sh.dataset.on === "1"); items = await W.sellerProducts(); draw(); } catch(x) { sh.disabled = false; note = errText(x); draw(); } return; }
  const mb = t.closest("[data-msg]");
  if (mb) {
    const code = mb.dataset.msg;
    if (openMsg === code) { openMsg = ""; thread = null; draw(); return; }
    openMsg = code; thread = null;
    try { thread = await W.orderThread(code); } catch(x) { note = errText(x); }
    draw(); return;
  }
  const rd = t.closest("[data-ready]");
  if (rd) { rd.disabled = true; try { await W.sellerMarkReady(rd.dataset.ready); note = L("Marked ready ✓ WIZ will collect it.", "ዝግጁ ተብሏል ✓ WIZ ይወስደዋል።"); }
    catch(x) { note = errText(x); } try { orders = await W.sellerOrders(); } catch(x) {} draw(); return; }
  const d = t.closest("[data-do]"); if (!d) return;
  if (d.dataset.do === "out") { await W.signOut(); acct = null; shop = null; authMode = "in"; applying = false; edit = null; load(); }
  if (d.dataset.do === "apply") { applying = true; docPath = ""; draw(); }
  if (d.dataset.do === "noapply") { applying = false; docPath = ""; draw(); }
  if (d.dataset.do === "noedit") { edit = null; imgUrl = ""; draw(); }
});

// Send a message on an open order
$("#sc").addEventListener("submit", async e => {
  const f = e.target.closest("form[data-msgf]"); if (!f) return; e.preventDefault(); e.stopImmediatePropagation();
  const body = f.querySelector("textarea").value.trim(), b = f.querySelector("button[type=submit]"), code = f.dataset.msgf;
  if (!body) return;
  b.disabled = true;
  try { await W.postMessage(code, null, body); thread = await W.orderThread(code); counts = await W.messageCounts(); draw(); }
  catch(x) { f.querySelector(".err").textContent = errText(x); b.disabled = false; }
}, true);

// Photos upload as soon as they are picked, so sending the form is quick.
$("#sc").addEventListener("change", async e => {
  const t = e.target;
  if (t.id !== "s_doc" && t.id !== "f_img") return;
  const file = t.files && t.files[0]; if (!file) return;
  const ok = $(t.id === "s_doc" ? "#s_docok" : "#f_imgok");
  if (!/^image\//.test(file.type)) { ok.textContent = L("Please pick a photo.", "ፎቶ ይምረጡ።"); return; }
  ok.textContent = L("Uploading…", "እየተጫነ ነው…");
  try {
    if (t.id === "s_doc") { docPath = await W.uploadSellerDoc(file); ok.textContent = L("Photo added ✓", "ፎቶው ተጨምሯል ✓"); }
    else { keepItemForm(); imgUrl = await W.uploadSellerImg(file); draw(); restoreItemForm(); $("#f_imgok").textContent = L("Photo added ✓", "ፎቶው ተጨምሯል ✓"); }
  } catch(x) { ok.textContent = errText(x); }
});

// Redrawing the item form (to show a new photo) must not lose what the seller typed.
let typed = null;
const FORM = ["f_en", "f_am", "f_birr", "f_days", "f_cat", "f_colors", "f_sizes", "f_ws"];
const fval = el => el.type === "checkbox" ? el.checked : el.value;
function keepItemForm(){ typed = {}; FORM.forEach(id => { const el = $("#" + id); if (el) typed[id] = fval(el); }); }
function restoreItemForm(){ if (typed) FORM.forEach(id => { const el = $("#" + id); if (el && typed[id] != null) { if (el.type === "checkbox") el.checked = typed[id]; else el.value = typed[id]; } }); typed = null; }

$("#sc").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, b = f.querySelector("button[type=submit]");
  if (f.id === "af") return authSubmit(b);
  if (f.id === "apf") {
    const full = !shop || applying || shop.status === "rejected";
    const form = {name: full ? val("#s_name") : shop.name, phone: val("#s_phone"), city: val("#s_city"), sells: val("#s_sells"), about: val("#s_about"), doc: docPath || (shop && shop.doc_path) || ""};
    if (full && (form.name.length < 2 || form.name.length > 60)) return fail(L("Please type your shop's name.", "የሱቅዎን ስም ያስገቡ።"));
    if (form.phone.replace(/\D/g, "").length < 9) return fail(L("Please type a phone number we can reach on Telegram.", "በቴሌግራም የምናገኝዎትን ስልክ ቁጥር ያስገቡ።"));
    if (full && !form.doc) return fail(L("Please add a photo of your shop or your trade licence.", "የሱቅዎን ወይም የንግድ ፈቃድዎን ፎቶ ያክሉ።"));
    b.disabled = true;
    try { shop = await W.sellerApply(form); applying = false; docPath = "";
      note = full ? L("Sent ✓ We'll check your shop.", "ተልኳል ✓ ሱቅዎን እናረጋግጣለን።") : L("Saved ✓", "ተቀምጧል ✓"); draw(); window.scrollTo(0, 0); }
    catch(x) { fail(x, b); }
    return;
  }
  if (f.id === "itf") {
    const p = {id: edit.id || null, en: val("#f_en"), am: val("#f_am"), birr: Math.round(+val("#f_birr")), days: Math.round(+val("#f_days")), cat: val("#f_cat"),
      colors: list(val("#f_colors")).slice(0, 20), sizes: list(val("#f_sizes")).slice(0, 20), wholesale: $("#f_ws").checked, img: imgUrl || edit.img || ""};
    if (p.en.length < 3) return fail(L("Please type the item's name (3 letters or more).", "የእቃውን ስም ያስገቡ (ቢያንስ 3 ፊደል)።"));
    if (!(p.birr >= 1 && p.birr <= 10000000)) return fail(L("Please type your price in birr.", "ዋጋዎን በብር ያስገቡ።"));
    if (!(p.days >= 1 && p.days <= 60)) return fail(L("Please type how many days it takes to reach the buyer (1 to 60).", "እቃው ገዢው ጋር ለመድረስ የሚፈጅበትን ቀን ያስገቡ (ከ1 እስከ 60)።"));
    if (!p.img) return fail(L("Please add a photo of the item.", "የእቃውን ፎቶ ያክሉ።"));
    if ([...p.colors, ...p.sizes].some(x => x.length > 30)) return fail(L("Keep each colour and size short (30 letters at most).", "እያንዳንዱን ቀለም እና መጠን አጭር ያድርጉ።"));
    b.disabled = true;
    try { await W.sellerSaveProduct(p); edit = null; imgUrl = ""; items = await W.sellerProducts();
      note = L("Sent ✓ Buyers see it once WIZ checks it.", "ተልኳል ✓ WIZ ካረጋገጠው በኋላ ገዢዎች ያዩታል።"); draw(); window.scrollTo(0, 0); }
    catch(x) { fail(x, b); }
  }
});

async function authSubmit(b){
  const em = val("#aem"), pw = $("#apw") ? $("#apw").value : "";
  if (authMode !== "newpw" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return fail(L("Please type your email.", "ኢሜይልዎን ያስገቡ።"));
  if ((authMode === "up" || authMode === "newpw") && pw.length < 8) return fail(L("Use at least 8 characters for the password.", "የይለፍ ቃሉ ቢያንስ 8 ፊደል ይሁን።"));
  if (authMode === "in" && !pw) return fail(L("Please type your password.", "የይለፍ ቃልዎን ያስገቡ።"));
  b.disabled = true;
  try {
    if (authMode === "forgot") { await W.resetPassword(em, BACK); authMode = "in"; note = L("If that email has an account, a link is on its way. Check your inbox.", "ኢሜይሉ መለያ ካለው ሊንኩ ይደርስዎታል። ኢሜይልዎን ይመልከቱ።"); draw(); return; }
    if (authMode === "newpw") { await W.setPassword(pw); authMode = "in"; return load(); }
    if (authMode === "up") {
      const r = await W.signUp(em, pw, val("#anm"), BACK);
      if (r && r.confirm) { authMode = "in"; note = L("Almost done: open the link we emailed you, then sign in here.", "ሊጨርሱ ነው፦ በኢሜይል የላክንልዎትን ሊንክ ይክፈቱ፣ ከዚያ እዚህ ይግቡ።"); draw(); return; }
    } else await W.signIn(em, pw);
    await load();
  } catch(x) { fail(x, b); }
}

$("#lang").addEventListener("click", e => {
  const b = e.target.closest("[data-l]"); if (!b || b.dataset.l === lang) return;
  if ($("#itf")) keepItemForm();
  lang = b.dataset.l; try { localStorage.setItem("wiz-lang", lang); } catch(x){}
  draw(); restoreItemForm();
});

// Links from emails (confirm sign-up, reset password) come back here with a code in the address.
// The sign-in library reads it; afterwards the address is cleaned so a refresh doesn't reuse it.
const linkErr = /(^|[#&?])error(_code)?=/.test(location.hash + location.search);
W.onAccount(ev => {
  if (ev === "PASSWORD_RECOVERY") { authMode = "newpw"; draw(); }
  else if ((ev === "SIGNED_IN" || ev === "SIGNED_OUT") && authMode !== "newpw") setTimeout(load, 0);
});
(async () => {
  if (!W.live) $("#demo").classList.remove("hide");
  await load();
  if (linkErr) { note = L("That email link has expired or was already used. Please sign in, or ask for a new link.", "ያ የኢሜይል ሊንክ ጊዜው አልፏል ወይም ተጠቅመውበታል። ይግቡ፣ ወይም አዲስ ሊንክ ይጠይቁ።"); draw(); }
  if (/access_token|error/.test(location.hash)) history.replaceState(null, "", BACK);
})();
}
