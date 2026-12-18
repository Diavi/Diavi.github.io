{
const W = window.WIZ, $ = s => document.querySelector(s), esc = W.esc, fmt = W.fmt;
let orders = [], S = null, tab = "all", open = new Set();
let mcounts = {}, threads = {};  // messages per order ({code: {n, wait}}) and the open message threads
const SITE = location.href.split("#")[0].split("?")[0].replace(/admin\.html$/, "");
// One line of an order on the desk: the item, which shop sells it, its birr price and the buyer's colour and size.
// Older orders (before sellers set birr prices) show the shop price abroad with its currency and the link.
function orderItem(o, m, it){
  const birr = (o.currency || "") === "ETB", qty = +it.qty || 1, price = +it.price || 0;
  const cost = !price ? "price not given" : birr ? `${fmtN(price)} birr × ${esc(qty)} = <b>${fmtN(price * qty)} birr</b>` : `${esc(price)} ${esc(o.currency || m.cur)} × ${esc(qty)}`;
  const link = /^https?:\/\//i.test(it.link || "") ? ` · <a href="${esc(it.link)}" rel="noopener">Open</a>` : "";
  // When the shop has marked its part of a paid order ready (on its Seller Centre), the desk sees when.
  const readyAt = it.seller_id && (o.ready || {})[it.seller_id];
  const ready = readyAt ? ` · <b style="color:#1a7f37">Shop says ready</b> ${esc(new Date(readyAt).toLocaleString("en-GB", {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"}))}` : "";
  return `<li style="margin-bottom:8px">${it.name ? `<b>${esc(it.name)}</b>` : "Item"}${it.pid ? ` <span class="small">#${esc(it.pid)}</span>` : ""}
    <div class="small">Sold by <b>${esc(it.shop || "Shop not known")}</b>${+it.days ? ` · reaches the buyer in about ${esc(it.days)} days` : ""}${ready}</div>
    <div>${cost}${it.note ? ` · <b>${esc(it.note)}</b>` : ""}${birr ? "" : ` · ${esc(sizeName[it.size] || it.size || "")}`}${link}</div></li>`;
}
const fmtN = n => Math.round(+n || 0).toLocaleString("en-US");
const sizeName = {s:"Light", m:"Medium", l:"Heavy"};

async function start(){
  if (!W.live) $("#demo").classList.remove("hide");
  const u = await W.me().catch(() => null);
  // Being signed in is not enough: buyers and sellers have accounts too. Only accounts on the staff list (the admins table) open the desk.
  const staff = u ? await W.isStaff().catch(() => false) : false;
  $("#login").classList.toggle("hide", !!u); $("#nostaff").classList.toggle("hide", !u || staff);
  $("#app").classList.toggle("hide", !staff); $("#out").classList.toggle("hide", !u);
  if (staff) { await loadSettings(); await load(); await loadProducts(); await loadReviews(); await loadSellers(); }
}
$("#lf").addEventListener("submit", async e => {
  e.preventDefault(); $("#lerr").textContent = "";
  try { await W.login($("#em").value.trim(), $("#pw").value); $("#pw").value = ""; start(); }
  catch(err) { $("#lerr").textContent = "Wrong email or password."; }
});
$("#out").addEventListener("click", async () => { await W.logout(); start(); });
$("#out2").addEventListener("click", async () => { await W.logout(); start(); });

async function load(){
  try { orders = await W.orders(); } catch(e) { $("#list").innerHTML = `<p class="err">Could not load orders. ${esc(e.message||"")}</p>`; return; }
  try { mcounts = await W.messageCounts(); } catch(e) { console.error(e); mcounts = {}; }
  for (const c of Object.keys(threads)) { try { threads[c] = await W.orderThread(c); } catch(e) { delete threads[c]; } }
  render();
}
$("#reload").addEventListener("click", () => { load(); loadProducts(); loadReviews(); loadSellers(); });

// Reviews: new ones wait here until staff approve them. Only approved ones show on the shop.
// Two kinds: order reviews (the whole order) and item reviews (one product, shown on that product).
let reviews = [], previews = [];
const rvRow = (r, kind) => `<div class="panel" style="margin-top:10px">
    <div><b>${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</b>${kind === "p" ? ` · ${esc(r.products?.en || "Item " + r.product_id)}${r.fit ? ` · size: ${esc({small:"runs small", true:"true to size", large:"runs large"}[r.fit] || "")}` : ""}` : ` · ${esc(r.name || "No name")}`} · <a href="#" data-find="${esc(r.code)}">${esc(r.code)}</a> · ${esc(new Date(r.created_at).toLocaleDateString("en-GB"))}${r.approved ? ' · <span class="small">On the shop</span>' : ' · <b>Waiting</b>'}</div>
    ${r.body ? `<p style="margin:6px 0">${esc(r.body)}</p>` : ""}
    <div class="acts">${r.approved ? `<button type="button" data-rv="hide" data-kind="${kind}" data-id="${r.id}">Hide from shop</button>` : `<button type="button" class="p" data-rv="ok" data-kind="${kind}" data-id="${r.id}">Approve</button>`}<button type="button" data-rv="del" data-kind="${kind}" data-id="${r.id}">Delete</button></div>
  </div>`;
async function loadReviews(){
  try { [reviews, previews] = await Promise.all([W.allReviews(), W.allProductReviews()]); }
  catch(e) { $("#rvlist").innerHTML = `<p class="err">Could not load reviews. ${esc(e.message||"")}</p>`; return; }
  const waiting = reviews.filter(r => !r.approved).length + previews.filter(r => !r.approved).length;
  $("#rvhead").textContent = waiting ? `Reviews: ${waiting} waiting for you` : "Reviews";
  $("#rvlist").innerHTML = reviews.length ? reviews.map(r => rvRow(r, "o")).join("") : `<p class="small">No order reviews yet.</p>`;
  $("#prvlist").innerHTML = previews.length ? previews.map(r => rvRow(r, "p")).join("") : `<p class="small">No item reviews yet.</p>`;
}
async function onReview(e){
  const f = e.target.closest("[data-find]");
  if (f) { e.preventDefault(); tab = "all"; $("#q").value = f.dataset.find; render(); $("#orders").scrollIntoView(); return; }
  const b = e.target.closest("button[data-rv]"); if (!b) return;
  const id = +b.dataset.id, item = b.dataset.kind === "p";
  // Delete takes two taps, so a slip of the finger never removes a review.
  if (b.dataset.rv === "del" && !b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Tap again to delete"; return; }
  b.disabled = true;
  try {
    if (b.dataset.rv === "del") await (item ? W.deleteProductReview(id) : W.deleteReview(id));
    else await (item ? W.updateProductReview(id, {approved: b.dataset.rv === "ok"}) : W.updateReview(id, {approved: b.dataset.rv === "ok"}));
  } catch(x) { b.disabled = false; b.insertAdjacentHTML("afterend", ` <span class="err">${esc(x.message || "Failed")}</span>`); return; }
  loadReviews();
}
$("#rvlist").addEventListener("click", onReview);
$("#prvlist").addEventListener("click", onReview);
$("#q").addEventListener("input", render);

function render(){
  const counts = [0,0,0,0,0]; orders.forEach(o => counts[o.step]++);
  const waiting = orders.filter(o => o.step === 0 && !o.final_price).length;
  $("#headline").textContent = waiting ? `${waiting} new order${waiting>1?"s":""} to confirm` : `${orders.length} order${orders.length===1?"":"s"}, none waiting to confirm`;
  const ws = orders.filter(o => o.kind === "wholesale").length;
  const T = [["all", `All ${orders.length}`]].concat(W.STEPS.map((s,i) => [String(i), `${s.en[0]} ${counts[i]}`]), ws ? [["ws", `Wholesale ${ws}`]] : []);
  $("#tabs").innerHTML = T.map(([k,l]) => `<button type="button" data-k="${k}" aria-pressed="${k===tab}">${esc(l)}</button>`).join("");
  const q = $("#q").value.trim().toLowerCase();
  const show = orders.filter(o => (tab === "all" || (tab === "ws" ? o.kind === "wholesale" : String(o.step) === tab)) &&
    (!q || [o.code, o.name, o.phone, o.pay_ref, ...(o.items||[]).map(i=>i.link)].some(v => String(v||"").toLowerCase().includes(q))));
  $("#list").innerHTML = show.length ? show.map(card).join("") : `<p class="small" style="margin-top:14px">No orders here yet.</p>`;
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { tab = b.dataset.k; render(); } });

function card(o){
  const m = W.market(S, o.market), STP = W.stepsFor(o.market), st = STP[o.step], d = new Date(o.created_at);
  const photos = o.photos.filter(p => p.step === o.step);
  return `<details class="panel ord" data-c="${esc(o.code)}" ${open.has(o.code)?"open":""}>
  <summary><div><b>${esc(o.code)}</b>${o.kind === "wholesale" ? ` <span class="pill ws">Wholesale</span>` : ""} · ${esc(o.name||"No name")} · ${esc(o.item_count)} item${o.item_count==1?"":"s"}<div class="small">${d.toLocaleDateString()} · estimate ${fmt(o.estimate)} birr${o.final_price?` · final ${fmt(o.final_price)}`:""}${o.deposit_paid?" · paid":o.pay_ref?" · <b>paid? check number</b>":""}${(mcounts[o.code] || {}).wait ? " · <b>new message</b>" : ""}</div></div>
  <span class="pill s${o.step}">${esc(st.en[0])}</span></summary>
  <div class="kv">
    <div><span>Phone</span><a href="tel:${esc(o.phone)}">${esc(o.phone||"-")}</a> ${esc(o.phone||"")}</div>
    <div><span>City</span>${esc(o.city||"-")}</div>
    <div><span>Market</span>${esc(m.name)}</div>
  </div>
  ${o.kind === "wholesale" ? `<p class="small" style="margin:0 0 10px">Wholesale request: send this buyer a price per piece on Telegram, then put the total in Final price.</p>` : ""}
  ${o.buyer_note ? `<div class="kv"><div><span>Buyer's note</span><span style="white-space:pre-wrap">${esc(o.buyer_note)}</span></div></div>` : ""}
  <ol style="margin:0 0 16px;padding-left:22px">${(o.items||[]).map(it => orderItem(o, m, it)).join("")}</ol>
  <div class="row">
    <div><label>Final price (birr)</label><input data-f="final_price" type="number" inputmode="numeric" value="${esc(o.final_price ?? "")}" placeholder="${esc(o.estimate)}"></div>
    <div><label>Note the buyer sees</label><input data-f="note" value="${esc(o.note||"")}" placeholder="e.g. Ships on Tuesday"></div>
  </div>
  ${o.final_price == null && !o.deposit_paid ? `<p class="small" style="margin:-4px 0 12px">Save a final price after you confirm it with the buyer. Only then can the buyer send their payment number on Track.</p>` : ""}
  ${o.pay_ref ? `<div class="kv"><div><span>Transaction no.</span><b style="overflow-wrap:anywhere">${esc(o.pay_ref)}</b></div></div>` : ""}
  ${o.pay_ref && !o.deposit_paid ? `<p class="small" style="margin:0 0 8px">The buyer says they paid. Find this number in your telebirr or bank app, check the amount, then press Mark paid.</p><div class="acts" style="margin:0 0 12px"><button type="button" class="p" data-a="paid">Mark paid</button></div>` : ""}
  <label class="chk"><input data-f="deposit_paid" type="checkbox" ${o.deposit_paid?"checked":""}> Payment received</label>
  <div class="acts" style="margin:8px 0 18px"><button type="button" data-a="save">Save</button><span class="small" data-ok></span></div>
  <div class="stepper"><button type="button" data-a="back" ${o.step===0?"disabled":""}>Back</button>
    <b>Step ${o.step+1} of 5: ${esc(st.en[0])}</b>
    <button type="button" class="p" data-a="next" ${o.step===4?"disabled":""}>${o.step===4?"Finished":"Move to " + esc(STP[o.step+1].en[0])}</button></div>
  <p class="small" style="margin:10px 0 0">Photos for ${esc(st.en[0])}</p>
  <div class="ph">${photos.map(p => `<figure><img src="${esc(p.url)}" alt=""><button type="button" data-a="delp" data-id="${esc(p.id)}">Remove</button></figure>`).join("") || `<span class="small">None yet. Buyers see a photo at each step, so add one before you move on.</span>`}</div>
  <div class="acts"><label class="btn" style="margin:0">Add photo<input type="file" accept="image/*" data-a="photo" class="hide" multiple></label>
    <button type="button" data-a="msg">Copy update for the buyer</button><span class="small" data-ok2></span></div>
  ${msgBox(o)}
</details>`;
}

// Messages on an order. Only buyers who ordered while signed in can read them on Track.
// A message to "the buyer only" stays between the buyer and WIZ; a message with a shop also shows to that shop.
function msgBox(o){
  if (!o.user_id) return `<p class="small" style="margin:14px 0 0">Messages: this buyer ordered without an account, so they can't read messages on the site. Reach them on Telegram or by phone.</p>`;
  const c = mcounts[o.code] || {}, th = threads[o.code];
  const head = `<div class="acts" style="margin-top:14px"><button type="button" data-a="msgs">${th ? "Hide messages" : "Messages"}${c.n ? ` (${c.n})` : ""}</button>${c.wait ? ' <b class="small">The buyer wrote last</b>' : ""}</div>`;
  if (!th) return head;
  const shops = (th.shops || []).filter(x => !x.house);
  const who = m => m.from === "buyer" ? "Buyer" : m.from === "seller" ? (m.shop || "Shop") : "WIZ team";
  const ms = th.msgs || [];
  return head + (ms.length ? `<ol class="msgs">${ms.map(m => `<li class="${m.from === "staff" ? "me" : ""}"><span class="mwho">${esc(who(m))}${m.from !== "seller" && m.shop ? ` · with ${esc(m.shop)}` : ""} · ${esc(new Date(m.at).toLocaleString("en-GB", {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"}))}</span><p>${esc(m.body)}</p></li>`).join("")}</ol>` : `<p class="small">No messages yet.</p>`) +
    `<div class="mform">${shops.length ? `<label class="small">Send to <select data-mto><option value="">The buyer only</option>${shops.map(x => `<option value="${esc(x.id)}">The buyer and ${esc(x.name)}</option>`).join("")}</select></label>` : ""}
      <textarea data-mbody maxlength="500" rows="2" placeholder="Type a message"></textarea>
      <div class="acts"><button type="button" class="p" data-a="msend">Send</button></div></div>`;
}

function upd(o){
  // orders from shops in Ethiopia use the step names without shipping from abroad
  const st = W.stepsFor(o.market)[o.step], link = `${SITE}#${o.code}`;
  return `WIZ ${o.code}: ${st.en[0]}. ${st.en[1]}.${o.final_price ? ` Price: ${fmt(o.final_price)} birr.` : ""}${o.note ? ` ${o.note}` : ""}\n` +
         `WIZ ${o.code}፦ ${st.am[0]}። ${st.am[1]}።${o.final_price ? ` ዋጋ፦ ${fmt(o.final_price)} ብር።` : ""}\n` +
         `Track / ይከታተሉ: ${link}`;
}

$("#list").addEventListener("toggle", e => { const d = e.target.closest("details"); if (!d) return; d.open ? open.add(d.dataset.c) : open.delete(d.dataset.c); }, true);
$("#list").addEventListener("click", async e => {
  const b = e.target.closest("button[data-a]"); if (!b) return;
  const box = b.closest("details"), code = box.dataset.c, o = orders.find(x => x.code === code), a = b.dataset.a;
  b.disabled = true;
  try {
    if (a === "save") {
      const fp = box.querySelector('[data-f="final_price"]').value;
      await W.updateOrder(code, {final_price: fp === "" ? null : Math.round(+fp), note: box.querySelector('[data-f="note"]').value.trim(), deposit_paid: box.querySelector('[data-f="deposit_paid"]').checked});
      await load(); return;
    }
    if (a === "paid") { await W.updateOrder(code, {deposit_paid: true}); await load(); return; }
    if (a === "next" || a === "back") { await W.updateOrder(code, {step: o.step + (a === "next" ? 1 : -1)}); await load(); return; }
    if (a === "delp") { const p = o.photos.find(x => String(x.id) === b.dataset.id); if (p) await W.deletePhoto(p); await load(); return; }
    if (a === "msgs") {
      if (threads[code]) delete threads[code]; else threads[code] = await W.orderThread(code);
      render(); return;
    }
    if (a === "msend") {
      const body = box.querySelector("[data-mbody]").value.trim(); if (!body) { b.disabled = false; return; }
      const to = box.querySelector("[data-mto]") ? box.querySelector("[data-mto]").value : "";
      await W.postMessage(code, to || null, body);
      threads[code] = await W.orderThread(code); mcounts = await W.messageCounts(); render(); return;
    }
    if (a === "msg") {
      await navigator.clipboard.writeText(upd(o)).then(() => { box.querySelector("[data-ok2]").textContent = "Copied. Paste it to the buyer on Telegram."; },
        () => { box.querySelector("[data-ok2]").textContent = upd(o); });
    }
  } catch(err) { alertBox(box, err); }
  b.disabled = false;
});
$("#list").addEventListener("change", async e => {
  const inp = e.target.closest('input[data-a="photo"]'); if (!inp || !inp.files.length) return;
  const box = inp.closest("details"), code = box.dataset.c, o = orders.find(x => x.code === code);
  box.querySelector("[data-ok2]").textContent = "Uploading…";
  try { for (const f of inp.files) await W.addPhoto(code, o.step, f); await load(); }
  catch(err) { alertBox(box, err); }
});
function alertBox(box, err){ const s = box.querySelector("[data-ok2]") || box.querySelector("[data-ok]"); if (s) s.textContent = "Something went wrong: " + (err.message || err); console.error(err); }

// Products: the items buyers see in the shop. Add, change, hide or show them here.
let prods = [], stores = [], pedit = null, pimg = "";
const list = v => String(v || "").split(",").map(x => x.trim()).filter(Boolean);
const catName = {dress:"Dresses", set:"Sets", sleep:"Sleepwear", beauty:"Beauty", bag:"Bags", shoes:"Shoes", sport:"Sport", other:"Other"};
async function loadProducts(){
  try { [stores, prods] = await Promise.all([W.sellers(), W.allProducts()]); } catch(e) { $("#plist").innerHTML = `<p class="err">Could not load products. ${esc(e.message||"")}</p>`; return; }
  renderProducts();
}
function renderProducts(){
  const on = prods.filter(p => p.active !== false && (!p.review || p.review === "approved")).length;
  $("#pdhead").textContent = `Products: ${on} in the shop` + (prods.length > on ? `, ${prods.length - on} hidden` : "");
  const q = $("#pq").value.trim().toLowerCase();
  const show = prods.filter(p => !q || [p.en, p.am, p.brand, p.store, p.shop, storeOf(p).name].some(v => String(v||"").toLowerCase().includes(q)));
  $("#plist").innerHTML = show.length ? show.map(p => `<div class="prow${p.active === false ? " off" : ""}">
    <img src="${esc(p.img||"")}" alt="" loading="lazy">
    <div><b>${esc(p.en)}</b><div class="small">${+p.birr ? `${fmtN(p.birr)} birr` : "<b>No birr price</b>"}${+p.days ? ` · about ${esc(p.days)} days` : ""} · ${esc(catName[p.cat]||p.cat||"")} · ${esc(storeOf(p).name || "No store")}${p.active === false ? " · <b>Hidden</b>" : ""}${p.review === "pending" ? " · <b>Waiting for your check (see Sellers)</b>" : p.review === "rejected" ? " · <b>Turned down</b>" : ""}</div></div>
    <div class="acts"><button type="button" data-pe="${p.id}">Edit</button><button type="button" data-pv="${p.id}">${p.active === false ? "Show" : "Hide"}</button></div>
  </div>`).join("") : `<p class="small">No products here.</p>`;
}
$("#pq").addEventListener("input", renderProducts);
const storeOf = p => stores.find(s => s.id === p.seller_id) || {};
function fillStores(sel){
  $("#p_seller").innerHTML = stores.map(s => `<option value="${esc(s.id)}">${esc(s.kind === "house" ? s.name + " (not an official store)" : s.name)}</option>`).join("") + `<option value="new">New official store…</option>`;
  $("#p_seller").value = sel || (stores.find(s => s.kind === "house") || {}).id || "";
  $("#p_newst").classList.toggle("hide", $("#p_seller").value !== "new");
}
$("#p_seller").addEventListener("change", () => { $("#p_newst").classList.toggle("hide", $("#p_seller").value !== "new"); if ($("#p_seller").value === "new") $("#p_brand").focus(); });
function showPimg(){ $("#p_imgprev").src = pimg; $("#p_imgprev").classList.toggle("hide", !pimg); }
function openForm(p){
  pedit = p || null; pimg = p ? p.img || "" : "";
  $("#pfh").textContent = p ? "Change product" : "Add product";
  const v = (k, x) => { $("#p_"+k).value = x ?? ""; };
  v("en", p?.en); v("am", p?.am); v("price", p?.price || ""); v("birr", p?.birr); v("days", p?.days || (p ? "" : 14)); v("cat", p?.cat || "dress");
  v("shop", p ? p.shop : "Shopee"); v("store", p?.store); v("brand", ""); v("link", p?.link); fillStores(p?.seller_id);
  v("rating", p?.rating); v("reviews", p?.reviews || ""); v("sold", p?.sold); v("addis", p?.addis);
  v("colors", (p?.colors||[]).join(", ")); v("sizes", (p?.sizes||[]).join(", ")); v("soldout", (p?.soldout||[]).join(", "));
  v("checked", p?.checked || new Date().toISOString().slice(0,10));
  v("sort", p ? p.sort : (Math.max(0, ...prods.map(x => +x.sort || 0)) + 10));
  $("#p_photos").checked = !!p?.photos; $("#p_active").checked = p ? p.active !== false : true;
  $("#perr").textContent = ""; $("#p_imgok").textContent = ""; showPimg();
  $("#pf").classList.remove("hide"); $("#p_en").focus(); $("#pf").scrollIntoView({block:"start"});
}
$("#padd").addEventListener("click", () => openForm(null));
$("#pcancel").addEventListener("click", () => { $("#pf").classList.add("hide"); pedit = null; });
$("#plist").addEventListener("click", async e => {
  const ed = e.target.closest("[data-pe]");
  if (ed) { openForm(prods.find(p => String(p.id) === ed.dataset.pe)); return; }
  const b = e.target.closest("[data-pv]"); if (!b) return;
  const p = prods.find(x => String(x.id) === b.dataset.pv); if (!p) return;
  b.disabled = true;
  try { await W.saveProduct({id: p.id, active: p.active === false}); await loadProducts(); }
  catch(x) { b.disabled = false; b.insertAdjacentHTML("afterend", ` <span class="err">${esc(x.message || "Failed")}</span>`); }
});
$("#p_img").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  $("#p_imgok").textContent = "Uploading…";
  try { pimg = await W.uploadProductImg(f); showPimg(); $("#p_imgok").textContent = "Uploaded. Press Save product."; }
  catch(err) { $("#p_imgok").textContent = "Not uploaded: " + (err.message || err); }
  e.target.value = "";
});
$("#pf").addEventListener("submit", async e => {
  e.preventDefault();
  const g = k => $("#p_"+k).value.trim(), n = k => g(k) === "" ? null : +g(k);
  const link = g("link");
  const sid = g("seller");
  const row = {en: g("en"), am: g("am"), price: n("price") || 0, birr: Math.round(n("birr") || 0), days: Math.round(n("days") || 0), cat: g("cat"), shop: g("shop"), store: g("store"),
    link, rating: n("rating"), reviews: Math.round(n("reviews") || 0), sold: n("sold") == null ? null : Math.round(n("sold")), addis: n("addis") == null ? null : Math.round(n("addis")),
    colors: list(g("colors")), sizes: list(g("sizes")), soldout: list(g("soldout")), checked: g("checked") || null, sort: Math.round(n("sort") || 0),
    photos: $("#p_photos").checked, active: $("#p_active").checked, img: pimg};
  const bad = !row.en ? "Add a name in English." : !(row.birr >= 1 && row.birr <= 10000000) ? "Add the price in birr." : !(row.days >= 1 && row.days <= 60) ? "Add the days to reach the buyer (1 to 60)." : link && !/^https:\/\//i.test(link) ? "The link must start with https://" :
    row.rating != null && (row.rating < 0 || row.rating > 5) ? "Stars go from 0 to 5." : row.active && !row.img ? "Upload a photo, or untick Show in the shop." :
    !sid ? "Pick a store." : sid === "new" && !g("brand") ? "Add the brand name for the new store." : "";
  if (bad) { $("#perr").textContent = bad; return; }
  $("#psave").disabled = true; $("#perr").textContent = "";
  try {
    // the store decides the badge: items in a brand's official store carry its brand name, the rest carry none
    const st = sid === "new" ? await W.addStore(g("brand"), row.shop) : stores.find(s => s.id === sid);
    if (sid === "new") { stores.push(st); fillStores(st.id); }
    if (!pedit) row.size = "s";
    row.seller_id = st.id; row.brand = st.kind === "official" ? st.brand : "";
    await W.saveProduct(pedit ? {...row, id: pedit.id} : row);
    $("#pf").classList.add("hide"); pedit = null; await loadProducts();
  } catch(err) { $("#perr").textContent = "Not saved: " + (err.message || err); }
  $("#psave").disabled = false;
});

let qr = "";
function showQr(){ $("#qrprev").src = qr ? W.fileUrl(qr) : ""; $("#qrprev").classList.toggle("hide", !qr); $("#qrdel").classList.toggle("hide", !qr); }
$("#s_qr").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  $("#qrok").textContent = "Uploading…";
  try { qr = await W.uploadQr(f); showQr(); $("#qrok").textContent = "Uploaded. Now press Save prices and markets."; }
  catch(err) { $("#qrok").textContent = "Not uploaded: " + (err.message || err); }
  e.target.value = "";
});
$("#qrdel").addEventListener("click", () => { qr = ""; showQr(); $("#qrok").textContent = "Removed. Press Save prices and markets."; });
async function loadSettings(){
  S = await W.settings();
  ["service","fee_s","fee_m","fee_l","wholesale_min","bag_note","pay_info"].forEach(k => { $("#s_"+k).value = S[k] ?? ""; });
  $("#s_bag_close").value = S.bag_close || "";
  qr = S.pay_qr || ""; showQr();
  $("#s_bulk").value = (S.bulk||[]).map(t => `${t.min}:${t.off}`).join(", ");
  $("#s_partners").value = (S.partners||[]).map(p => [p.name, p.area, p.does].filter(x => x !== undefined).join(" | ")).join("\n");
  $("#mks").innerHTML = S.markets.map((m,i) => `<div class="mk" data-i="${i}">
    <h3>${esc(m.name)} <span class="small">(${esc(m.cur)})</span></h3>
    <label class="chk"><input type="checkbox" data-k="open" ${m.open?"checked":""}> Open for orders</label>
    <div class="row">
      <div><label>Rate: birr per 1 ${esc(m.cur)} (with your margin)</label><input data-k="mult" type="number" step="any" value="${esc(m.mult)}"></div>
      <div><label>Delivery to Addis (birr)</label><input data-k="delivery" type="number" value="${esc(m.delivery)}"></div>
    </div>
    <div class="full"><label>Shops, separated by commas</label><input data-k="shops" value="${esc(m.shops.join(", "))}"></div>
  </div>`).join("");
}
$("#sf").addEventListener("submit", async e => {
  e.preventDefault(); $("#sok").textContent = "";
  const markets = S.markets.map((m,i) => { const box = $(`.mk[data-i="${i}"]`), v = k => box.querySelector(`[data-k="${k}"]`);
    return {...m, open: v("open").checked, mult: +v("mult").value || 0, delivery: Math.round(+v("delivery").value || 0), shops: v("shops").value.split(",").map(s=>s.trim()).filter(Boolean)}; });
  const bad = markets.find(m => m.open && !m.mult);
  if (bad) { $("#sok").textContent = `Set a rate for ${bad.name} before opening it.`; return; }
  try {
    const bulk = $("#s_bulk").value.split(",").map(x => x.split(":").map(Number)).filter(([a,b]) => a > 1 && b > 0 && b < 100).map(([min,off]) => ({min, off}));
    const partners = $("#s_partners").value.split("\n").map(l => l.split("|").map(x => x.trim())).filter(p => p[0]).map(([name, area="", does=""]) => ({name, area, does}));
    await W.saveSettings({service: Math.round(+$("#s_service").value||0), fee_s: Math.round(+$("#s_fee_s").value||0), fee_m: Math.round(+$("#s_fee_m").value||0), fee_l: Math.round(+$("#s_fee_l").value||0),
      bulk, wholesale_min: Math.round(+$("#s_wholesale_min").value||0), bag_close: $("#s_bag_close").value || null, bag_note: $("#s_bag_note").value.trim(), pay_info: $("#s_pay_info").value.trim(), pay_qr: qr, partners, markets});
    await loadSettings(); $("#sok").textContent = "Saved. The shop uses the new settings now."; $("#qrok").textContent = "";
  } catch(err) { $("#sok").textContent = "Not saved: " + (err.message || err); }
});

start();

// SELLERS: shops that applied on the seller page, and their new or changed items.
// Nothing from a seller shows to buyers until it is approved here. A note you write when turning something down is shown to the seller.
let apps = [], waitItems = [];
const acc1 = s => (Array.isArray(s.seller_accounts) ? s.seller_accounts[0] : s.seller_accounts) || {};
const SLS = {pending:["Waiting for you", "s0"], approved:["Open", "s4"], paused:["Paused", ""], rejected:["Turned down", ""]};
async function loadSellers(){
  try { [apps, waitItems] = await Promise.all([W.sellerApps(), W.waitingProducts()]); }
  catch(e) { $("#sllist").innerHTML = `<p class="err">Could not load sellers. ${esc(e.message||"")}</p>`; return; }
  const n = apps.filter(s => s.status === "pending").length, m = waitItems.filter(p => p.review === "pending").length;
  $("#slhead").textContent = n ? `Sellers: ${n} waiting for you` : "Sellers";
  $("#sihead").textContent = m ? `Items from sellers: ${m} waiting for you` : "Items from sellers";
  const order = {pending:0, rejected:1, paused:2, approved:3};
  $("#sllist").innerHTML = apps.length ? apps.slice().sort((a, b) => order[a.status] - order[b.status]).map(s => { const a = acc1(s), [lab, cls] = SLS[s.status] || [s.status, ""];
    return `<div class="panel" style="margin-top:10px" data-sid="${esc(s.id)}">
      <div class="stepper"><b>${esc(s.name)}</b><span class="pill ${cls}">${esc(lab)}</span>${s.status === "approved" ? `<a class="small" href="index.html#store/${esc(s.slug)}" target="_blank" rel="noopener">See the shop</a>` : ""}</div>
      <div class="kv"><div><span>Phone (Telegram)</span>${esc(a.phone || "")}</div><div><span>City or area</span>${esc(s.city || "")}</div><div><span>Sells</span>${esc(a.sells || "")}</div><div><span>Applied</span>${esc(new Date(s.created_at).toLocaleDateString("en-GB"))}</div></div>
      ${s.about ? `<p style="margin:0 0 10px">${esc(s.about)}</p>` : ""}
      <div class="ph" data-doc></div>
      ${a.doc_path ? `<button type="button" data-sl="doc" data-path="${esc(a.doc_path)}">See the shop or licence photo</button>` : `<p class="small">No photo sent.</p>`}
      <label for="sn-${esc(s.id)}" style="margin-top:12px">Note to the seller (they see it when you turn down or pause the shop)</label>
      <input id="sn-${esc(s.id)}" maxlength="300" value="${esc(a.staff_note || "")}" placeholder="e.g. The photo is not clear. Please send a photo of the shop front.">
      <div class="acts" style="margin-top:10px">
        ${s.status !== "approved" ? `<button type="button" class="p" data-sl="approved">${s.status === "paused" ? "Open the shop again" : "Approve the shop"}</button>` : ""}
        ${s.status === "pending" ? `<button type="button" data-sl="rejected">Turn down</button>` : ""}
        ${s.status === "approved" ? `<button type="button" data-sl="paused">Pause the shop</button>` : ""}
        <span class="err"></span></div>
    </div>`; }).join("") : `<p class="small">No one has applied to sell yet. The seller page is seller.html.</p>`;
  $("#silist").innerHTML = waitItems.length ? waitItems.map(p => `<div class="panel" style="margin-top:10px" data-pid="${p.id}">
      <div class="prow" style="border-top:0;padding-top:0"><img src="${esc(p.img || "")}" alt="" loading="lazy">
        <div><b>${esc(p.en)}</b>${p.am ? `<div class="small">${esc(p.am)}</div>` : ""}<div class="small">${esc(p.price)} THB · ${esc(sizeName[p.size] || "")} · ${esc(catName[p.cat] || p.cat || "")} · ${esc(p.sellers?.name || "")}</div>
        ${(p.colors || []).length || (p.sizes || []).length ? `<div class="small">${esc([(p.colors || []).join(", "), (p.sizes || []).join(", ")].filter(Boolean).join(" · "))}</div>` : ""}</div>
        <span class="pill ${p.review === "pending" ? "s0" : ""}">${p.review === "pending" ? "Waiting for you" : "Turned down"}</span></div>
      <label for="pn-${p.id}">Note to the seller (they see it if you turn the item down)</label>
      <input id="pn-${p.id}" maxlength="300" value="${esc(p.review_note || "")}" placeholder="e.g. Please add a clearer photo of the item itself.">
      <div class="acts" style="margin-top:10px"><button type="button" class="p" data-si="approved">Approve</button>${p.review === "pending" ? `<button type="button" data-si="rejected">Turn down</button>` : ""}<span class="err"></span></div>
    </div>`).join("") : `<p class="small">No seller items are waiting.</p>`;
}
$("#sellers").addEventListener("click", async e => {
  const b = e.target.closest("button[data-sl],button[data-si]"); if (!b) return;
  const box = b.closest(".panel"), errEl = box.querySelector(".err"), noteEl = box.querySelector("input");
  if (b.dataset.sl === "doc") {
    b.disabled = true;
    const url = await W.docUrl(b.dataset.path).catch(() => "");
    box.querySelector("[data-doc]").innerHTML = url ? `<a href="${esc(url)}" target="_blank" rel="noopener"><img src="${esc(url)}" alt="Shop or licence photo" style="width:220px;height:auto;max-height:260px"></a>` : `<p class="err">Could not open the photo.</p>`;
    b.remove(); return;
  }
  const status = b.dataset.sl || b.dataset.si, note = noteEl.value.trim();
  if ((status === "rejected" || status === "paused") && !note) { errEl.textContent = "Please write a short note, so the seller knows what to fix."; noteEl.focus(); return; }
  b.disabled = true; errEl.textContent = "";
  try {
    if (b.dataset.sl) await W.setSellerStatus(box.dataset.sid, status, status === "approved" ? "" : note);
    else await W.reviewProduct(+box.dataset.pid, status, status === "approved" ? "" : note);
  } catch(x) { b.disabled = false; errEl.textContent = x.message || "Failed"; return; }
  loadSellers(); loadProducts();
});
}
