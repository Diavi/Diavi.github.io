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
// A store's web name, like "new-balance" for New Balance. Used in the store page's address (#store/new-balance).
const slugOf = n => String(n || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
function fromRow(r){
  const st = r.sellers || null;
  return {id:r.id, market:r.market || "th", shop:r.shop || "", seller:r.store || "", brand:r.brand || "",
    storeSlug: st ? st.slug : (r.brand ? slugOf(r.brand) : "wiz"), storeName: st ? st.name : (r.brand ? r.brand + " official store" : "WIZ Market"),
    storeKind: st ? st.kind : (r.brand ? "official" : "house"), storeAbout: st && st.about || "", storeCity: st && st.city || "", en:r.en || "", am:r.am || "",
    price:+r.price || 0, birr:+r.birr || 0, size:r.size || "s", cat:r.cat || "", rating:+r.rating || 0, reviews:+r.reviews || 0, sold:+r.sold || 0,
    photos:!!r.photos, img:r.img || "", link:r.link || "", checked:r.checked || "", colors:arr(r.colors), sizes:arr(r.sizes), soldout:arr(r.soldout), addis:+r.addis || 0, ws:r.wholesale !== false, days:+r.days || 0};
}
function toRow(p){
  return {id:p.id, market:p.market || "th", shop:p.shop || "", store:p.seller || "", brand:p.brand || "", en:p.en || "", am:p.am || "",
    price:+p.price || 0, birr:+p.birr || null, size:p.size || "s", cat:p.cat || "", rating:+p.rating || null, reviews:+p.reviews || 0, sold:+p.sold || null,
    photos:!!p.photos, img:p.img || "", link:p.link || "", checked:p.checked || null, colors:arr(p.colors), sizes:arr(p.sizes), soldout:arr(p.soldout),
    addis:+p.addis || null, active:p.active !== false, sort:+p.sort || 0, days:+p.days || null};
}

let api;
if (C.SUPABASE_URL && !LIVE) {
  // Settings are filled in but the database library didn't load (bad connection). Never fall back to demo here.
  const fail = async () => { throw new Error("Connection problem. Please try again."); };
  api = {live:true, sendPayRef:fail, uploadQr:fail, settings:fail, createOrder:fail, track:fail, login:fail, logout:fail, me:async()=>null, orders:fail, updateOrder:fail, addPhoto:fail, deletePhoto:fail, saveSettings:fail, submitReview:fail, reviews:async()=>[], allReviews:fail, updateReview:fail, deleteReview:fail, fetchProducts:async()=>null, isStaff:async()=>false, account:async()=>null, onAccount(){}, signUp:fail, signIn:fail, signOut:fail, resetPassword:fail, setPassword:fail, profile:async()=>null, saveProfile:fail, myOrders:async()=>[], sellerMe:fail, uploadSellerDoc:fail, sellerApply:fail, sellerProducts:fail, uploadSellerImg:fail, sellerSaveProduct:fail, sellerSetActive:fail, sellerOrders:fail, sellerMarkReady:fail, sellerApps:fail, docUrl:async()=>"", setSellerStatus:fail, waitingProducts:fail, reviewProduct:fail, allProducts:fail, saveProduct:fail, uploadProductImg:fail, sellers:fail, addStore:fail, productRatings:async()=>[], productReviews:async()=>[], orderProducts:fail, submitProductReview:fail, allProductReviews:fail, updateProductReview:fail, deleteProductReview:fail, orderThread:async()=>null, postMessage:fail, messageCounts:async()=>({})};
} else if (LIVE) {
  const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
  const pub = p => sb.storage.from("photos").getPublicUrl(p).data.publicUrl;
  const ok = r => { if (r.error) throw r.error; return r.data; };
  api = {
    live: true,
    async settings(){ const r = await sb.from("settings").select("*").eq("id",1).maybeSingle(); return {...DEF, ...(r.data||{})}; },
    // The order goes through the database's place_order step, which looks up each item's shop and birr price itself.
    async createOrder(o){ return ok(await sb.rpc("place_order", {o})); },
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
      const r = await sb.from("products").select("id,market,shop,store,brand,en,am,price,birr,size,cat,rating,reviews,sold,photos,img,link,checked,colors,sizes,soldout,addis,wholesale,days,sellers(slug,name,kind,about,city)").order("sort").order("id");
      if (r.error) throw r.error;
      return r.data.map(fromRow);
    },
    // The desk sees every item, also the hidden ones.
    async allProducts(){ return ok(await sb.from("products").select("*").order("sort").order("id")); },
    async saveProduct(p){
      const {id, ...rest} = p;
      if (id) { ok(await sb.from("products").update(rest).eq("id", id)); return; }
      if (!rest.seller_id) throw new Error("Pick a store");
      ok(await sb.from("products").insert(rest));
    },
    // Reviews of single products. Only a buyer whose delivered order had the item can write one; it shows after staff approve it.
    async productRatings(){ const r = await sb.rpc("product_ratings"); return r.error ? [] : (r.data || []); },
    async productReviews(id){ const r = await sb.rpc("product_reviews_of", {p_product: id}); return r.error ? [] : (r.data || []); },
    async orderProducts(code){ return ok(await sb.rpc("order_products", {p_code: code})) || []; },
    async submitProductReview(code, id, stars, body, name, fit){ ok(await sb.rpc("submit_product_review", {p_code: code, p_product: id, p_stars: stars, p_body: body, p_name: name, p_fit: fit || null})); },
    // ORDER MESSAGES. The database decides who is writing and who may read: the signed-in buyer who owns the order,
    // the shop a message is with, or staff. orderThread says which of the three you are ("as"), or null if none.
    async orderThread(code){ return ok(await sb.rpc("order_thread", {p_code: code})) || null; },
    async postMessage(code, shop, body){ ok(await sb.rpc("post_order_message", {p_code: code, p_shop: shop || null, p_body: body})); },
    // For the desk and the seller's order list: {code: {n: how many, wait: true when the buyer wrote last}}
    async messageCounts(){ return ok(await sb.rpc("message_counts")) || {}; },
    async allProductReviews(){ return ok(await sb.from("product_reviews").select("*, products(en)").order("created_at",{ascending:false}).limit(300)); },
    async updateProductReview(id, patch){ ok(await sb.from("product_reviews").update(patch).eq("id", id)); },
    async deleteProductReview(id){ ok(await sb.from("product_reviews").delete().eq("id", id)); },
    // Stores on WIZ: WIZ Market itself, and one store for each brand's official store that WIZ picks items from.
    async sellers(){ return ok(await sb.from("sellers").select("id,name,slug,kind,brand,source,status").order("kind").order("name")); },
    async addStore(brand, source){
      const r = ok(await sb.from("sellers").insert({name: brand + " official store", slug: slugOf(brand), kind: "official", brand, source, status: "approved"}).select("id,name,slug,kind,brand,source,status"));
      return r[0];
    },
    // A product photo goes to the photos folder online; the product keeps its full web address.
    async uploadProductImg(file){
      const blob = await shrink(file, 900);
      const path = "products/" + Date.now() + ".jpg";
      ok(await sb.storage.from("photos").upload(path, blob, {contentType:"image/jpeg"}));
      return pub(path);
    },
    fileUrl: p => p ? pub(p) : "",

    // ACCOUNTS. Buyers and sellers use the same kind of account (email and password), like on other shopping apps.
    // Being signed in never makes someone staff: the desk checks isStaff(), which reads the admins list in the database.
    async isStaff(){ const r = await sb.rpc("is_admin"); return !r.error && r.data === true; },
    async account(){ const r = await sb.auth.getSession(); return r.data.session?.user || null; },
    onAccount(fn){ sb.auth.onAuthStateChange((ev, s) => fn(ev, s?.user || null)); },
    // Sign up. When the project asks people to confirm their email first, there is no session yet: the page says "check your email".
    async signUp(email, password, name, back){
      const r = ok(await sb.auth.signUp({email, password, options: {data: {name}, emailRedirectTo: back}}));
      if (r.session && name) await api.saveProfile({name});
      return {confirm: !r.session};
    },
    async signIn(email, password){ ok(await sb.auth.signInWithPassword({email, password})); },
    async signOut(){ await sb.auth.signOut(); },
    async resetPassword(email, back){ ok(await sb.auth.resetPasswordForEmail(email, {redirectTo: back})); },
    async setPassword(password){ ok(await sb.auth.updateUser({password})); },
    // The buyer's own name, phone and city, used to fill in checkout.
    async profile(){
      const u = await api.account(); if (!u) return null;
      const r = ok(await sb.from("profiles").select("name,phone,city").eq("id", u.id).maybeSingle());
      return r || {name: u.user_metadata?.name || "", phone: "", city: ""};
    },
    async saveProfile(p){
      const u = await api.account(); if (!u) throw new Error("Please sign in first");
      const row = {id: u.id}; ["name", "phone", "city"].forEach(k => { if (p[k] != null) row[k] = String(p[k]).trim(); });
      ok(await sb.from("profiles").upsert(row));
    },
    async myOrders(){ return ok(await sb.rpc("my_orders")) || []; },

    // SELLER CENTRE (seller.html). The database only lets a seller see and change their own store and items.
    async sellerMe(){ return ok(await sb.rpc("seller_me")) || null; },
    async uploadSellerDoc(file){
      const u = await api.account(); if (!u) throw new Error("Please sign in first");
      const path = u.id + "/shop-" + Date.now() + ".jpg";
      ok(await sb.storage.from("seller-docs").upload(path, await shrink(file, 1600), {contentType: "image/jpeg"}));
      return path;
    },
    async sellerApply(f){ return ok(await sb.rpc("seller_apply", {p_name: f.name, p_phone: f.phone, p_city: f.city, p_sells: f.sells, p_about: f.about, p_doc: f.doc})); },
    async sellerProducts(){ return ok(await sb.rpc("seller_products")) || []; },
    async uploadSellerImg(file){
      const u = await api.account(); if (!u) throw new Error("Please sign in first");
      const path = "sellers/" + u.id + "/" + Date.now() + ".jpg";
      ok(await sb.storage.from("photos").upload(path, await shrink(file, 900), {contentType: "image/jpeg"}));
      return pub(path);
    },
    async sellerSaveProduct(p){ return ok(await sb.rpc("seller_save_product", {p})); },
    async sellerSetActive(id, on){ ok(await sb.rpc("seller_set_active", {p_id: id, p_active: !!on})); },
    // The seller's own orders: only their shop's lines, never the buyer's name or phone.
    async sellerOrders(){ return ok(await sb.rpc("seller_orders")) || []; },
    async sellerMarkReady(code){ return ok(await sb.rpc("seller_mark_ready", {p_code: code})); },

    // DESK: staff check new sellers and new seller items.
    async sellerApps(){ return ok(await sb.from("sellers").select("id,name,slug,status,about,city,created_at,seller_accounts(phone,sells,doc_path,staff_note)").eq("kind", "shop").order("created_at", {ascending: false})); },
    async docUrl(path){ const r = await sb.storage.from("seller-docs").createSignedUrl(path, 600); return r.error ? "" : r.data.signedUrl; },
    async setSellerStatus(id, status, note){
      ok(await sb.from("sellers").update({status}).eq("id", id));
      ok(await sb.from("seller_accounts").update({staff_note: String(note || "").slice(0, 300)}).eq("seller_id", id));
    },
    async waitingProducts(){ return ok(await sb.from("products").select("id,en,am,price,birr,size,cat,img,colors,sizes,review,review_note,updated_at,sellers(name,slug)").neq("review", "approved").order("updated_at")); },
    async reviewProduct(id, review, note){ ok(await sb.from("products").update({review, review_note: String(note || "").slice(0, 300)}).eq("id", id)); }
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
  // Accounts in the demo live in this browser only.
  const authFns = [], fire = ev => { const u = me2(); authFns.forEach(f => { try { f(ev, u ? {id:u.id, email:u.email} : null); } catch(e){} }); };
  const me2 = () => (st.users || []).find(x => x.id === st.sess) || null;
  const myShop = () => { const u = me2(); return u && (st.sellers || []).find(x => x.owner === u.id) || null; };
  api = {
    live: false,
    async settings(){ return {...DEF, ...st.settings}; },
    // Demo copy of place_order: the phone sends only which items; the shop and birr price come from the product list.
    async createOrder(o){
      const kind = o.kind === "wholesale" ? "wholesale" : "personal", ps = await api.allProducts(), ss = await api.sellers();
      if (!Array.isArray(o.items) || !o.items.length || o.items.length > 60) throw new Error("Your bag is empty");
      if (String(o.phone || "").replace(/\D/g, "").length < 9) throw new Error("Please check the phone number");
      let total = 0, n = 0, market = "";
      const items = o.items.map(it => {
        const p = ps.find(x => x.id === +it.pid && x.active !== false && (!x.review || x.review === "approved") && +x.birr > 0);
        const s = p && ss.find(x => x.id === p.seller_id);
        if (!p || !s || s.status !== "approved") throw new Error("An item in your bag is no longer in the shop");
        let qty = Math.max(1, Math.floor(+it.qty) || 1);
        const color = String(it.color || "").trim().slice(0, 30), fit = String(it.fit || "").trim().slice(0, 30);
        if (kind === "personal") {
          if ((p.colors || []).length && !p.colors.includes(color)) throw new Error("Please pick a colour for " + p.en);
          if ((p.sizes || []).length && (!p.sizes.includes(fit) || (p.soldout || []).includes(fit))) throw new Error("Please pick a size for " + p.en);
          qty = Math.min(99, qty);
        } else if (p.wholesale === false) throw new Error(p.en + " is not sold wholesale");
        total += p.birr * qty; n += qty; market = market || p.market;
        return {pid:p.id, seller_id:p.seller_id, shop:s.name, name:p.en, link:p.link || "", price:p.birr, qty, size:p.size, color, fit, days:+p.days || null, from_shop:true,
          note:[color && "Colour: " + color, fit && "Size: " + fit].filter(Boolean).join(" · ")};
      });
      if (n > 1000) throw new Error("Too many pieces in one order");
      const code = newCode(), now = new Date().toISOString();
      st.orders.unshift({code, market, kind, items, item_count:n, currency:"ETB", estimate:total, name:String(o.name || "").trim().slice(0, 100), phone:String(o.phone).trim().slice(0, 30),
        city:String(o.city || "").trim().slice(0, 60), buyer_note: kind === "wholesale" ? String(o.buyer_note || "").trim().slice(0, 500) : "",
        user_id: st.sess || null, created_at:now, updated_at:now, step_times:{"0":now}, step:0, final_price:null, deposit_paid:false, note:""});
      save(); return code;
    },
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
    // Product reviews in the demo. The products are the shop's list; a bag line matches by product number or link.
    async orderProducts(code){
      const o = st.orders.find(x => x.code === code.trim().toUpperCase()); if (!o || o.step !== 4) return [];
      const pr = (st.previews || []);
      return api.products().filter(p => (o.items||[]).some(i => (i.pid && +i.pid === p.id) || (p.link && i.link === p.link)))
        .map(p => { const r = pr.find(x => x.code === o.code && x.product_id === p.id); return {id:p.id, en:p.en, am:p.am, img:p.img, sizes:p.sizes || [], review: r ? {stars:r.stars, approved:r.approved, fit:r.fit || null} : null}; });
    },
    async submitProductReview(code, id, stars, body, name, fit){
      if (!(await api.orderProducts(code)).some(p => p.id === id)) throw new Error("Not allowed");
      if (fit && !["small", "true", "large"].includes(fit)) throw new Error("Bad size note");
      st.previews = st.previews || []; const old = st.previews.find(r => r.code === code && r.product_id === id);
      if (old && old.approved) throw new Error("Already published");
      st.previews = st.previews.filter(r => r !== old).concat({id: old ? old.id : Date.now(), product_id:id, code, stars, body:String(body||"").slice(0,300), name:String(name||"").slice(0,40), fit:fit || null, approved:false, created_at:new Date().toISOString()});
      save();
    },
    async productRatings(){
      const m = {}; (st.previews||[]).filter(r => r.approved).forEach(r => { (m[r.product_id] = m[r.product_id] || []).push(r); });
      const fits = (a, f) => a.filter(r => r.fit === f).length;
      return Object.entries(m).map(([id, a]) => ({id:+id, n:a.length, avg:Math.round(a.reduce((x,r) => x + r.stars, 0) / a.length * 10) / 10, small:fits(a, "small"), true:fits(a, "true"), large:fits(a, "large")}));
    },
    async productReviews(id){ return (st.previews||[]).filter(r => r.approved && r.product_id === id).slice().reverse().slice(0, 20); },
    async allProductReviews(){ const ps = api.products(); return (st.previews||[]).slice().reverse().map(r => ({...r, products: {en: (ps.find(p => p.id === r.product_id) || {}).en || ""}})); },
    async updateProductReview(id, patch){ const r = (st.previews||[]).find(x => x.id === id); if (r) Object.assign(r, patch); save(); },
    async deleteProductReview(id){ st.previews = (st.previews||[]).filter(x => x.id !== id); save(); },
    // Demo products start as the list in config.js and stay in this browser once the desk changes them.
    // Like the database: only switched-on, approved items from approved stores reach the shop.
    async fetchProducts(){
      if (!st.products) return null;
      const ss = st.sellers || [];
      return st.products.filter(p => p.active !== false && (!p.review || p.review === "approved") && (!ss.length || ss.some(x => x.id === p.seller_id && x.status === "approved")))
        .sort((a,b) => (a.sort||0) - (b.sort||0))
        .map(p => { const x = ss.find(v => v.id === p.seller_id); return fromRow({...p, sellers: x ? {slug:x.slug, name:x.name, kind:x.kind, about:x.about || "", city:x.city || ""} : p.sellers}); });
    },
    async allProducts(){
      if (!st.products) st.products = (C.PRODUCTS || []).map((p, i) => ({...toRow({...p, id: i + 1, sort: (i + 1) * 10}), seller_id: p.brand ? slugOf(p.brand) : "wiz"}));
      // items saved in this browser before prices were in birr get their birr price once, like the database did
      const S0 = {...DEF, ...st.settings};
      st.products.forEach(p => { if (!(+p.birr > 0) && +p.price > 0) p.birr = api.price(S0, p.market || "th", [{price:p.price, size:p.size, qty:1}]).total || null; });
      // WIZ's own items start at 14 days to reach the buyer, like the database did
      st.products.forEach(p => { if (!(+p.days > 0) && p.market !== "et") p.days = 14; });
      // in the demo a store's id is its web name, and each row carries its store like the database does
      const ss = await api.sellers();
      st.products.forEach(p => { const x = ss.find(s => s.id === p.seller_id); p.sellers = x ? {slug:x.slug, name:x.name, kind:x.kind} : null; });
      return st.products.slice().sort((a,b) => (a.sort||0) - (b.sort||0));
    },
    async saveProduct(p){
      await api.allProducts();
      if (p.id) Object.assign(st.products.find(x => x.id === p.id) || {}, p);
      else st.products.push({...p, id: Math.max(0, ...st.products.map(x => x.id)) + 1});
      await api.allProducts(); save();
    },
    async sellers(){
      if (!st.sellers) st.sellers = [{id:"wiz", name:"WIZ Market", slug:"wiz", kind:"house", brand:"", source:"", status:"approved"}]
        .concat([...new Set((C.PRODUCTS || []).map(p => p.brand).filter(Boolean))].map(b => ({id:slugOf(b), name:b + " official store", slug:slugOf(b), kind:"official", brand:b, source:"Shopee", status:"approved"})));
      return st.sellers.slice();
    },
    async addStore(brand, source){
      await api.sellers(); const slug = slugOf(brand);
      if (!slug || st.sellers.some(s => s.slug === slug)) throw new Error("That store is already there");
      const s = {id:slug, name:brand + " official store", slug, kind:"official", brand, source, status:"approved"};
      st.sellers.push(s); save(); return s;
    },
    async uploadProductImg(file){ return await toUrl(await shrink(file, 640)); },
    async isStaff(){ return !!user; },
    async account(){ const u = me2(); return u ? {id:u.id, email:u.email, user_metadata:{name:u.name}} : null; },
    onAccount(fn){ authFns.push(fn); },
    async signUp(email, password, name){
      email = String(email || "").trim().toLowerCase(); st.users = st.users || [];
      if (st.users.some(u => u.email === email)) throw new Error("User already registered");
      if (String(password || "").length < 8) throw new Error("Password should be at least 8 characters");
      const u = {id: "u" + Date.now(), email, pw: password, name: String(name || "").trim(), phone: "", city: ""};
      st.users.push(u); st.sess = u.id; save(); fire("SIGNED_IN"); return {confirm: false};
    },
    async signIn(email, password){
      const u = (st.users || []).find(x => x.email === String(email || "").trim().toLowerCase() && x.pw === password);
      if (!u) throw new Error("Invalid login credentials");
      st.sess = u.id; save(); fire("SIGNED_IN");
    },
    async signOut(){ st.sess = null; save(); fire("SIGNED_OUT"); },
    async resetPassword(){},
    async setPassword(pw){ const u = me2(); if (u) { u.pw = pw; save(); } },
    async profile(){ const u = me2(); return u ? {name: u.name || "", phone: u.phone || "", city: u.city || ""} : null; },
    async saveProfile(p){ const u = me2(); if (!u) throw new Error("Please sign in first"); ["name", "phone", "city"].forEach(k => { if (p[k] != null) u[k] = String(p[k]).trim(); }); save(); },
    async myOrders(){ const u = me2(); return u ? st.orders.filter(o => o.user_id === u.id).map(o => ({code:o.code, created_at:o.created_at, step:o.step, item_count:o.item_count, estimate:o.estimate, final_price:o.final_price, currency:o.currency, kind:o.kind || "personal", deposit_paid:o.deposit_paid})) : []; },
    // The seller centre in the demo: same rules as the database, kept in this browser.
    async sellerMe(){ const s = myShop(); return s ? {id:s.id, name:s.name, slug:s.slug, status:s.status, about:s.about, city:s.city, phone:s.phone, sells:s.sells, doc_path:s.doc_path, staff_note:s.staff_note || "", created_at:s.created_at} : null; },
    async uploadSellerDoc(file){ if (!me2()) throw new Error("Please sign in first"); return await toUrl(await shrink(file, 640)); },
    async sellerApply(f){
      const u = me2(); if (!u) throw new Error("Please sign in first");
      await api.sellers(); const t = k => String(f[k] || "").trim(); let s = myShop();
      if (t("phone").length < 6 || t("phone").length > 30) throw new Error("Please check the phone number");
      if (s && (s.status === "approved" || s.status === "paused")) { Object.assign(s, {about:t("about"), city:t("city"), phone:t("phone"), sells:t("sells")}); save(); return api.sellerMe(); }
      if (t("name").length < 2 || t("name").length > 60) throw new Error("Shop name: 2 to 60 letters");
      if (/\bofficial\b/i.test(t("name"))) throw new Error("Shop names cannot say official");
      if (!t("doc")) throw new Error("Please add a photo of your shop or trade licence");
      if (!s) {
        const base = slugOf(t("name")).slice(0, 34) || "shop"; let slug = base, n = 1;
        while (st.sellers.some(x => x.slug === slug) || ["wiz","shop","admin","seller","store","official"].includes(slug)) slug = base + "-" + (++n);
        s = {id: slug, slug, kind: "shop", source: "WIZ seller", brand: "", owner: u.id, created_at: new Date().toISOString()}; st.sellers.push(s);
      }
      Object.assign(s, {name:t("name"), about:t("about"), city:t("city"), phone:t("phone"), sells:t("sells"), doc_path:t("doc"), status:"pending"}); save();
      return api.sellerMe();
    },
    async sellerProducts(){ const s = myShop(); if (!s) return []; await api.allProducts(); return st.products.filter(p => p.seller_id === s.id).map(p => ({id:p.id, en:p.en, am:p.am, birr:p.birr, cat:p.cat, img:p.img, colors:p.colors, sizes:p.sizes, wholesale:p.wholesale !== false, days:+p.days || null, active:p.active !== false, review:p.review || "approved", review_note:p.review_note || "", updated_at:p.updated_at})).reverse(); },
    async uploadSellerImg(file){ if (!me2()) throw new Error("Please sign in first"); return await toUrl(await shrink(file, 640)); },
    async sellerSaveProduct(p){
      const s = myShop(); if (!s) throw new Error("Apply to sell first");
      if (s.status !== "approved") throw new Error("You can add items once your shop is approved");
      if (String(p.en || "").trim().length < 3) throw new Error("Item name: 3 to 120 letters");
      if (!(Math.round(+p.birr) >= 1 && +p.birr <= 10000000)) throw new Error("Please check the price");
      if (!(Math.round(+p.days) >= 1 && Math.round(+p.days) <= 60)) throw new Error("Please type the delivery days (1 to 60)");
      if (!p.img) throw new Error("Please add a photo of the item");
      await api.allProducts();
      const row = {en:String(p.en).trim(), am:String(p.am || "").trim(), price:0, birr:Math.round(+p.birr), size:"s", cat:p.cat || "other", img:p.img, colors:arr(p.colors), sizes:arr(p.sizes), wholesale:p.wholesale !== false, days:Math.round(+p.days), store:s.name, review:"pending", review_note:"", updated_at:new Date().toISOString()};
      if (p.id) { const x = st.products.find(v => v.id === p.id && v.seller_id === s.id); if (!x) throw new Error("Item not found"); Object.assign(x, row); save(); return x.id; }
      const id = Math.max(0, ...st.products.map(x => x.id)) + 1;
      st.products.push({...row, id, seller_id:s.id, market:"et", shop:"WIZ seller", brand:"", link:"", soldout:[], photos:false, active:true, sort:1000}); save(); return id;
    },
    async sellerSetActive(id, on){ const s = myShop(); const x = s && (st.products || []).find(v => v.id === id && v.seller_id === s.id); if (!x) throw new Error("Item not found"); x.active = !!on; save(); },
    // Same rules as the database: only this shop's lines, no buyer details, ready only once the desk marked it paid.
    async sellerOrders(){
      const s = myShop(); if (!s) return [];
      return st.orders.filter(o => (o.items || []).some(i => i.seller_id === s.id)).map(o => ({code:o.code, created_at:o.created_at, kind:o.kind || "personal", paid:!!o.deposit_paid, step:o.step, ready_at:(o.ready || {})[s.id] || null,
        lines:o.items.filter(i => i.seller_id === s.id).map(i => ({pid:i.pid, name:i.name, color:i.color, fit:i.fit, qty:i.qty, price:i.price, days:i.days}))})).reverse();
    },
    async sellerMarkReady(code){
      const s = myShop(); if (!s) throw new Error("Please sign in to your Seller Centre");
      const o = st.orders.find(x => x.code === String(code || "").trim().toUpperCase() && x.deposit_paid && (x.items || []).some(i => i.seller_id === s.id) && !(x.ready || {})[s.id]);
      if (!o) throw new Error("This order is not paid yet, or it is already marked ready");
      const now = new Date().toISOString(); o.ready = {...(o.ready || {}), [s.id]: now}; o.updated_at = now; save(); return now;
    },
    // Order messages in the demo: same rules as the database (buyer who owns the order, the shop a message is with, staff).
    async orderThread(code){
      const o = st.orders.find(x => x.code === String(code || "").trim().toUpperCase()); if (!o) return null;
      const u = me2(), s = myShop(), ids = [...new Set((o.items || []).map(i => i.seller_id).filter(Boolean))];
      const as = u && o.user_id === u.id ? "buyer" : user ? "staff" : s && ids.includes(s.id) ? "seller" : null;
      if (!as) return {as:null, has_owner:!!o.user_id};
      const ss = st.sellers || [], nm = id => (ss.find(x => x.id === id) || {}).name || null;
      return {as, has_owner:!!o.user_id,
        shops: ids.filter(id => as !== "seller" || id === s.id).map(id => ({id, name:nm(id) || "", house:(ss.find(x => x.id === id) || {}).kind === "house"})),
        msgs: (st.msgs || []).filter(m => m.code === o.code && (as !== "seller" || m.seller_id === s.id)).map(m => ({id:m.id, from:m.from, shop:nm(m.seller_id), seller_id:m.seller_id, body:m.body, at:m.at}))};
    },
    async postMessage(code, shop, body){
      if (!me2() && !user) throw new Error("Please sign in first");
      const b = String(body || "").trim().slice(0, 500); if (!b) throw new Error("Please type a message");
      const d = await api.orderThread(code); if (!d) throw new Error("Order not found"); if (!d.as) throw new Error("Not allowed");
      let sid = d.as === "seller" ? myShop().id : shop || null;
      if (sid && !d.shops.some(x => x.id === sid)) throw new Error("Not allowed");
      if (d.as !== "seller" && sid && d.shops.find(x => x.id === sid).house) sid = null;
      st.msgs = st.msgs || []; st.msgs.push({id:Date.now() + st.msgs.length, code:d.as && String(code).trim().toUpperCase(), seller_id:sid, from:d.as, body:b, at:new Date().toISOString()}); save();
    },
    async messageCounts(){
      const s = myShop(), r = {};
      (st.msgs || []).filter(m => user || (s && m.seller_id === s.id)).forEach(m => { const x = r[m.code] = r[m.code] || {n:0}; x.n++; x.wait = m.from === "buyer"; });
      return r;
    },
    async sellerApps(){ return (await api.sellers()).filter(s => s.kind === "shop").map(s => ({id:s.id, name:s.name, slug:s.slug, status:s.status, about:s.about || "", city:s.city || "", created_at:s.created_at, seller_accounts:{phone:s.phone, sells:s.sells, doc_path:s.doc_path, staff_note:s.staff_note || ""}})).reverse(); },
    async docUrl(path){ return path || ""; },
    async setSellerStatus(id, status, note){ const s = (st.sellers || []).find(x => x.id === id); if (s) { s.status = status; s.staff_note = String(note || "").slice(0, 300); save(); } },
    async waitingProducts(){ const ps = await api.allProducts(); return ps.filter(p => p.review && p.review !== "approved").map(p => ({...p, sellers: p.sellers ? {name:p.sellers.name, slug:p.sellers.slug} : null})); },
    async reviewProduct(id, review, note){ const x = (st.products || []).find(v => v.id === id); if (x) { x.review = review; x.review_note = String(note || "").slice(0, 300); save(); } },
    fileUrl: p => p || ""
  };
}

// Shared helpers
api.market = (s, id) => (s.markets || []).find(m => m.id === id) || s.markets[0];
api.up50 = n => Math.ceil(n / 50) * 50;
// Products list. It comes from the "products" table (sellers add items on the seller page, staff on the desk).
// Each item's price is in birr ("birr"): the price the buyer pays. The shop price abroad ("price") is only for WIZ's own items.
// If that can't load, or is empty, the shop falls back to the list in config.js, so it is never left blank.
// Those backup items are all WIZ's own from Thailand, so they show about 14 days to reach the buyer.
const good = p => p && p.active !== false && +p.birr > 0 && p.img;
let PROD = null;
api.loadProducts = async () => {
  try { const r = await api.fetchProducts(); PROD = r && r.length ? r.filter(good) : null; }
  catch(e) { console.warn("Products: using the backup list", e); PROD = null; }
  return api.products();
};
let BACKUP = null;
api.products = () => PROD || (BACKUP = BACKUP || (C.PRODUCTS || []).map((p, i) => p && {...p, id: i + 1}).filter(good).map(p => fromRow({...p, store: p.seller, days: p.days || 14})));
// WIZ's own price calculator, used on the desk when staff add items from shops abroad: shop price, rate, fees and delivery to birr.
// Buyers never see it; they see each item's birr price. One order = one market, many items.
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
  {en:["Packed","Packed and ready to ship to Addis"], am:["ታሽጓል","ወደ አዲስ አበባ ለመላክ ታሽጓል"]},
  {en:["In Addis","Arrived in Addis Ababa"], am:["አዲስ አበባ ደርሷል","አዲስ አበባ ገብቷል"]},
  {en:["Ready","Ready for pickup or delivery"], am:["ዝግጁ","ለመረከብ ወይም ለማድረስ ዝግጁ"]}
];
// The same 5 steps for an order from shops in Ethiopia: nothing is shipped from abroad, so the middle steps say where the item is instead.
api.STEPS_LOCAL = [
  api.STEPS[0],
  {en:["With the shop","The shop is getting your item ready"], am:["ሱቁ ጋር","ሱቁ እቃዎን እያዘጋጀ ነው"]},
  {en:["Packed","The shop packed it for WIZ to collect"], am:["ታሽጓል","ሱቁ አሽጎታል፣ WIZ ይወስደዋል"]},
  {en:["With WIZ","WIZ has your item"], am:["WIZ ጋር","እቃዎ WIZ ጋር ደርሷል"]},
  api.STEPS[4]
];
api.stepsFor = market => market === "et" ? api.STEPS_LOCAL : api.STEPS;
api.fmt = n => Math.round(n || 0).toLocaleString("en-US");
api.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
api.tg = C.TELEGRAM || "WIZ_MARKET";
window.WIZ = api;
})();
