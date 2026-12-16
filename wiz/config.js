// WIZ Market settings. Fill these two lines in after you create your free Supabase project
// (Supabase > Project Settings > API). Leave them empty to run the site in demo mode.
window.WIZ_CONFIG = {
  SUPABASE_URL: "https://bbkzuzbkrxpvgunhigao.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_rZyefYX805FA4r5Ck23CnA_gbUfKN1v",
  TELEGRAM: "WIZ_MARKET",
  // Fix 2: how many days from the bag leaving Bangkok to the item being ready in Addis.
  // Write the shortest and longest, like [7, 10]. Leave it [] to hide the line.
  DELIVERY_DAYS: [],
  // Fix 3: real delivered orders. Put each photo in the wiz/proof folder, then add a line like:
  // {img:"proof/naol-bag.jpg", en:"Naol, Addis: backpack from Shopee", am:"ናኦል፣ አዲስ አበባ፦ ከShopee ቦርሳ"},
  // Only add a buyer's name or words when they said yes. While the list is empty, the strip is hidden.
  PROOF: [],
  // Products shown under "Ready to order". One line per item:
  // {shop:"Shopee", seller:"Shopee Mall: shop name", en:"Long-sleeve lace dress", am:"...", price:390, size:"s", img:"products/dress1.jpg", link:"https://shopee.co.th/...", checked:"2026-12-15"}
  // price is the shop price in baht; size is the weight: "s" light, "m" medium, "l" heavy. While the list is empty, the section is hidden.
  // cat: dress, set, sleep, beauty or bag. rating (like 4.8), sold (like 1200) and photos:true (buyers posted photos) show on the card.
  // addis: what the same kind of item costs in Addis shops, in birr, from your own check. Leave it out if you haven't checked.
  // Picking rules (Dav, Dec 16): rating 4.7 or more, 100+ sold (50+ only for a new Mall shop), buyer photos in the reviews,
  // official Mall or top-rated seller, fits Ethiopian taste (modest, popular colours), light and safe for the bag (no batteries, liquids over 100 ml, fakes),
  // and a clear margin: the WIZ price should be well below what Addis shops charge.
  PRODUCTS: []
};
