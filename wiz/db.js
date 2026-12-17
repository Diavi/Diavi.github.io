// Data layer: real (Supabase) when config.js is filled in, demo (this browser only) otherwise.
(function(){
const C = window.WIZ_CONFIG || {};
const LIVE = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY && window.supabase);
const DEF = {service:700, fee_s:0, fee_m:800, fee_l:2300,
  bulk:[{min:3, off:5}, {min:6, off:8}], wholesale_min:10, bag_close:"", bag_note:"", pay_info:"", pay_qr:"", partners:[], markets:[
  {id:"th", name:"Thailand", am:"ታይላንድ", cur:"THB", mult:7.75, delivery:500, open:true, shops:["Lazada","Shopee","Shein","Temu"]},
  {id:"cn", name:"China", am:"ቻይና", cur:"CNY", mult:0, delivery:0, open:false, shops:["AliExpress","Taobao","1688"]},
  {id:"ae", name:"Dubai", am:"ዱባይ", cur:"AED", mult:0, delivery:0, open:false, shops:["Amazon","Noon","Namshi"]}]};
const ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newCode = () => "WIZ-" + Array.from({length:5}, () => ABC[Math.floor(Math.random()*ABC.length)]).join("");

// Shrink a photo before upload so it loads fast on Ethiopian mobile data.
function shrink(file, max=1280){
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(b => b ? res(b) : rej(new Error("Could not read photo")), "image/jpeg", 0.82);
    };
    img.onerror = () => rej(new Error("Could not read photo"));
    img.src = url;
  });
}

// A product row in the database uses "store" for the seller's shop name; the shop page calls it "seller".
const arr = v => Array.isArray(v) ? v : [];
function fromRow(r){
  return {id:r.id, market:r.market || "th", shop:r.shop || "", seller:r.store || "", brand:r.brand || "", en:r.en || "", am:r.am || "",
    price:+r.price || 0, size:r.size || "s", cat:r.cat || "", rating:+r.rating || 0, reviews:+r.reviews || 0, sold:+r.sold || 0,
    photos:!!r.photos, img:r.img || "", link:r.link || "", checked:r.checked || "", colors:arr(r.colors), sizes:arr(r.sizes), soldout:arr(r.soldout), addis:+r.addis || 0};
}
function toRow(p){
  return {id:p.id, market:p.market || "th", shop:p.shop || "", store:p.seller || "", brand:p.brand || "", en:p.en || "", am:p.am || "",
    price:+p.price || 0, size:p.size || "s", cat:p.cat || "", rating:+p.rating || null, reviews:+p.reviews || 0, sold:+p.sold || null,
    photos:!!p.photos, img:p.img || "", link:p.link || "", checked:p.checked || null, colors:arr(p.colors), sizes:arr(p.sizes), soldout:arr(p.soldout),
    addis:+p.addis || null, active:p.active !== false, sort:+p.sort || 0};
}

let api;
if (C.SUPABASE_URL && !LIVE) {
  // Settings are filled in but the database library didn't load (bad connection). Never fall back to demo here.
  const fail = async () => { throw new Error("Connection problem. Please try again."); };
  api = {live:true, sendPayRef:fail, uploadQr:fail, settings:fail, createOrder:fail, track:fail, login:fail, logout:fail, me:async()=>null, orders:fail, updateOrder:fail, addPhoto:fail, deletePhoto:fail, saveSettings:fail, submitReview:fail, reviews:async()=>[], allReviews:fail, updateReview:fail, deleteReview:fail, fetchProducts:async()=>null, allProducts:fail, saveProduct:fail, uploadProductImg:fail};
} else if (LIVE) {
  const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
  const pub = p => sb.storage.from("photos").getPublicUrl(p).data.publicUrl;
  const ok = r => { if (r.error) throw r.error; return r.data; };
  api = {
    live: true,
    async settings(){ const r = await sb.from("settings").select("*").eq("id",1).maybeSingle(); return {...DEF, ...(r.data||{})}; },
    async createOrder(o){
      for (let i=0; i<4; i++) {
        const code = newCode();
        const r = await sb.from("orders").insert({...o, code});
        if (!r.error) return code;
        if (r.error.code !== "23505") throw r.error;
      }
      throw new Error("Please try again");
    },
    async track(code){
      const d = ok(await sb.rpc("track", {p_code: code.trim()}));
      if (!d) return null;
      d.photos = (d.photos||[]).map(p => ({...p, url: pub(p.path)}));
      return d;
    },
    // The buyer types the transaction number of their payment. Only works while the payment isn't confirmed yet.
    async sendPayRef(code, ref){ ok(await sb.rpc("submit_pay_ref", {p_code: code, p_ref: ref})); },
    // Reviews: a buyer can review only a delivered order. It shows to others only after staff approve it on the desk.
    async submitReview(code, stars, body, name){ ok(await sb.rpc("submit_review", {p_code: code, p_stars: stars, p_body: body, p_name: name})); },
    async reviews(){ const r = await sb.rpc("list_reviews"); return r.error ? [] : (r.data || []); },
    async allReviews(){ return ok(await sb.from("reviews").select("*").order("created_at",{ascending:false}).limit(200)); },
    async updateReview(id, patch){ ok(await sb.from("reviews").update(patch).eq("id", id)); },
    async deleteReview(id){ ok(await sb.from("reviews").delete().eq("id", id)); },
    async login(email, password){ ok(await sb.auth.signInWithPassword({email, password})); },
    async logout(){ await sb.auth.signOut(); },
    async me(){ const r = await sb.auth.getSession(); return r.data.session?.user || null; },
    async orders(){
      const os = ok(await sb.from("orders").select("*").order("created_at",{ascending:false}).limit(300));
      const ps = ok(await sb.from("photos").select("*").in("code", os.map(o=>o.code).concat("-")));
      return os.map(o => ({...o, photos: ps.filter(p=>p.code===o.code).map(p=>({...p, url:pub(p.path)}))}));
    },
    async updateOrder(code, patch){ ok(await sb.from("orders").update(patch).eq("code", code)); },
    async addPhoto(code, step, file){
      const blob = await shrink(file);
      const path = code + "/" + step + "-" + Date.now() + ".jpg";
      ok(await sb.storage.from("photos").upload(path, blob, {contentType:"image/jpeg"}));
      ok(await sb.from("photos").insert({code, step, path}));
    },
    async deletePhoto(p){ ok(await sb.from("photos").delete().eq("id", p.id)); await sb.storage.from("photos").remove([p.path]); },
    async saveSettings(s){ ok(await sb.from("settings").update(s).eq("id",1)); },
    // The payment QR picture goes in the photos folder online; settings keep its path.
    async uploadQr(file){
      const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const blob = ext === "jpg" ? await shrink(file, 1400) : file;
      const path = "pay/qr-" + Date.now() + "." + ext;
      ok(await sb.storage.from("photos").upload(path, blob, {contentType: ext === "jpg" ? "image/jpeg" : file.type}));
      return path;
    },
    // Products for the shop come from the "products" table. Buyers only get items that are switched on, from approved sellers.
    async fetchProducts(){
      const r = await sb.from("products").select("id,market,shop,store,brand,en,am,price,size,cat,rating,reviews,sold,photos,img,link,checked,colors,sizes,soldout,addis").order("sort").order("id");
      if (r.error) throw r.error;
      return r.data.map(fromRow);
    },
    // The desk sees every item, also the hidden ones.
    async allProducts(){ return ok(await sb.from("products").select("*").order("sort").order("id")); },
    async saveProduct(p){
      const {id, ...rest} = p;
      if (id) { ok(await sb.from("products").update(rest).eq("id", id)); return; }
      const h = ok(await sb.from("sellers").select("id").eq("is_house", true).limit(1));
      if (!h.length) throw new Error("No WIZ seller found");
      ok(await sb.from("products").insert({...rest, seller_id: h[0].id}));
    },
    // A product photo goes to the photos folder online; the product keeps its full web address.
    async uploadProductImg(file){
      const blob = await shrink(file, 900);
      const path = "products/" + Date.now() + ".jpg";
      ok(await sb.storage.from("photos").upload(path, blob, {contentType:"image/jpeg"}));
      return pub(path);
    },
    fileUrl: p => p ? pub(p) : ""
  };
} else {
  const K = "wiz-demo";
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || null; } catch(e){ return null; } };
  let st = load();
  if (!st) st = {settings:{...DEF}, photos:[], orders:[
    {code:"WIZ-H7K2P", created_at:new Date(Date.now()-5*864e5).toISOString(), name:"Hanna", phone:"0911 000 000", city:"Addis Ababa", market:"th", items:[{shop:"Shein", link:"https://th.shein.com/", qty:1, price:650, size:"s"},{shop:"Shein", link:"https://th.shein.com/", qty:2, price:390, size:"s"}], item_count:3, currency:"THB", estimate:11700, final_price:11700, deposit_paid:true, step:2, note:"Packed in today's bag."},
    {code:"WIZ-M3QTR", created_at:new Date(Date.now()-1*864e5).toISOString(), name:"Abel", phone:"0922 000 000", city:"Addis Ababa", market:"th", items:[{shop:"LazMall on Lazada", link:"https://www.lazada.co.th/", qty:1, price:1290, size:"m"}], item_count:1, currency:"THB", estimate:12000, final_price:null, deposit_paid:false, step:0, note:""}
  ]};
  const save = () => { try { localStorage.setItem(K, JSON.stringify(st)); } catch(e){} };
  const toUrl = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
  let user = null;
  api = {
    live: false,
    async settings(){ return {...DEF, ...st.settings}; },
    async createOrder(o){ const code = newCode(); const now = new Date().toISOString(); st.orders.unshift({...o, code, created_at:now, updated_at:now, step_times:{"0":now}, step:0, final_price:null, deposit_paid:false, note:""}); save(); return code; },
    async track(code){
      const o = st.orders.find(x => x.code === code.trim().toUpperCase()); if (!o) return null;
      const rv = (st.reviews||[]).find(r => r.code === o.code);
      return {review: rv ? {stars:rv.stars, approved:rv.approved} : null, code:o.code, market:o.market, estimate:o.estimate, deposit_paid:o.deposit_paid, pay_ref:o.pay_ref||"", items:o.items.map(i=>({shop:i.shop, qty:i.qty})), item_count:o.item_count, created_at:o.created_at, step:o.step, final_price:o.final_price, note:o.note, step_times:o.step_times||{"0":o.created_at}, updated_at:o.updated_at||o.created_at, photos: st.photos.filter(p=>p.code===o.code)};
    },
    async sendPayRef(code, ref){ const o = st.orders.find(x => x.code === code); if (!o || o.deposit_paid) throw new Error("Not allowed"); o.pay_ref = ref; o.updated_at = new Date().toISOString(); save(); },
    async submitReview(code, stars, body, name){
      const o = st.orders.find(x => x.code === code); if (!o || o.step !== 4) throw new Error("Not allowed");
      st.reviews = st.reviews || []; const old = st.reviews.find(r => r.code === code);
      if (old && old.approved) throw new Error("Already published");
      const r = {id: old ? old.id : Date.now(), code, stars, body: String(body||"").slice(0,300), name: String(name||"").slice(0,40), approved:false, created_at:new Date().toISOString()};
      st.reviews = st.reviews.filter(x => x.code !== code).concat(r); save();
    },
    async reviews(){ return (st.reviews||[]).filter(r => r.approved).map(r => ({stars:r.stars, body:r.body, name:r.name, created_at:r.created_at, shops:[...new Set((st.orders.find(o=>o.code===r.code)?.items||[]).map(i=>i.shop))]})).reverse(); },
    async allReviews(){ return (st.reviews||[]).slice().reverse(); },
    async updateReview(id, patch){ const r = (st.reviews||[]).find(x => x.id === id); if (r) Object.assign(r, patch); save(); },
    async deleteReview(id){ st.reviews = (st.reviews||[]).filter(x => x.id !== id); save(); },
    async login(){ user = {email:"demo"}; },
    async logout(){ user = null; },
    async me(){ return user; },
    async orders(){ return st.orders.map(o => ({...o, photos: st.photos.filter(p=>p.code===o.code)})); },
    async updateOrder(code, patch){ const o = st.orders.find(o=>o.code===code), now = new Date().toISOString(); if (patch.step != null && patch.step !== o.step) o.step_times = {...(o.step_times||{}), [patch.step]: now}; Object.assign(o, patch, {updated_at: now}); save(); },
    async addPhoto(code, step, file){ const url = await toUrl(await shrink(file, 640)); st.photos.push({id:Date.now(), code, step, url, path:""}); save(); },
    async deletePhoto(p){ st.photos = st.photos.filter(x => x.id !== p.id); save(); },
    async saveSettings(s){ st.settings = {...st.settings, ...s}; save(); },
    async uploadQr(file){ return await toUrl(await shrink(file, 640)); },
    // Demo products start as the list in config.js and stay in this browser once the desk changes them.
    async fetchProducts(){ return st.products ? st.products.filter(p => p.active !== false).sort((a,b) => (a.sort||0) - (b.sort||0)).map(fromRow) : null; },
    async allProducts(){
      if (!st.products) st.products = (C.PRODUCTS || []).map((p, i) => toRow({...p, id: i + 1, sort: (i + 1) * 10}));
      return st.products.slice().sort((a,b) => (a.sort||0) - (b.sort||0));
    },
    async saveProduct(p){
      await api.allProducts();
      if (p.id) Object.assign(st.products.find(x => x.id === p.id) || {}, p);
      else st.products.push({...p, id: Math.max(0, ...st.products.map(x => x.id)) + 1});
      save();
    },
    async uploadProductImg(file){ return await toUrl(await shrink(file, 640)); },
    fileUrl: p => p || ""
  };
}

// Shared helpers
api.market = (s, id) => (s.markets || []).find(m => m.id === id) || s.markets[0];
api.up50 = n => Math.ceil(n / 50) * 50;
// Products list. It comes from the "products" table (staff edit it on the desk).
// If that can't load, or is empty, the shop falls back to the list in config.js, so it is never left blank.
const good = p => p && p.active !== false && +p.price > 0 && p.img;
let PROD = null;
api.loadProducts = async () => {
  try { const r = await api.fetchProducts(); PROD = r && r.length ? r.filter(good) : null; }
  catch(e) { console.warn("Products: using the backup list", e); PROD = null; }
  return api.products();
};
api.products = () => PROD || (C.PRODUCTS || []).filter(good);
// One order = one market, many items. Service and delivery are paid once per order, so each item gets cheaper as the order grows.
api.price = (s, market, items) => {
  const m = api.market(s, market), mult = +m.mult || 0;
  let item = 0, fee = 0, n = 0;
  for (const it of items) {
    const p = Math.max(0, +it.price || 0), q = Math.max(1, Math.floor(+it.qty || 1));
    if (!p) continue;
    item += p * q * mult; fee += (+s["fee_" + (it.size || "s")] || 0) * q; n += q;
  }
  if (!n || !mult) return {item:0, fee:0, delivery:0, service:0, off:0, offPct:0, total:0, n:0, each:0, cur:m.cur};
  const tiers = (s.bulk || []).filter(t => n >= t.min).sort((a,b) => b.min - a.min);
  const offPct = tiers[0] ? +tiers[0].off || 0 : 0;
  const sub = item + fee + (+s.service || 0) + (+m.delivery || 0);
  const off = Math.floor(sub * offPct / 100);
  const total = api.up50(sub - off);
  return {item, fee, delivery:+m.delivery || 0, service:+s.service || 0, off, offPct, total, n, each: Math.round(total / n), cur:m.cur};
};
// What the next tier would give, to nudge bigger orders.
api.nextTier = (s, n) => (s.bulk || []).filter(t => t.min > n).sort((a,b) => a.min - b.min)[0] || null;
api.STEPS = [
  {en:["Ordered","Order and payment confirmed"], am:["ታዟል","ትዕዛዙ እና ክፍያው ተረጋግጧል"]},
  {en:["In Bangkok","Your item reached WIZ in Bangkok"], am:["ባንኮክ ደርሷል","እቃዎ ባንኮክ ውስጥ WIZ ጋር ደርሷል"]},
  {en:["Packed","Packed for the flight to Addis"], am:["ታሽጓል","ወደ አዲስ አበባ ለሚሄደው በረራ ታሽጓል"]},
  {en:["In Addis","Landed in Addis Ababa"], am:["አዲስ አበባ ደርሷል","አዲስ አበባ ገብቷል"]},
  {en:["Ready","Ready for pickup or delivery"], am:["ዝግጁ","ለመረከብ ወይም ለማድረስ ዝግጁ"]}
];
api.fmt = n => Math.round(n || 0).toLocaleString("en-US");
api.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
api.tg = C.TELEGRAM || "WIZ_MARKET";
window.WIZ = api;
})();
