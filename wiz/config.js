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
  // reviews (like 835): shown when the sold count isn't known (Shopee hides it unless you sign in). A link adds a "See it in the shop" button.
  // addis: what the same kind of item costs in Addis shops, in birr, from your own check. Leave it out if you haven't checked.
  // Picking rules (Dav, Dec 16): rating 4.7 or more, 100+ sold (50+ only for a new Mall shop), buyer photos in the reviews,
  // official Mall or top-rated seller, fits Ethiopian taste (modest, popular colours), light and safe for the bag (no batteries, liquids over 100 ml, fakes),
  // and a clear margin: the WIZ price should be well below what Addis shops charge.
  // Checked on Shopee 17 Dec 2026 (Bangkok). Two dresses have a price range; the top price is used.
  PRODUCTS: [
    {"shop": "Shopee", "seller": "JUST GIRLIE", "en": "Long lace maxi dress, puff sleeves, lined", "am": "ረጅም የዳንቴል ቀሚስ፣ አጭር እጅጌ፣ ሽፋን ያለው", "price": 295, "size": "s", "cat": "dress", "rating": 4.9, "reviews": 835, "photos": true, "img": "products/kimmy.jpg", "link": "https://shopee.co.th/product/67708382/23836268446", "checked": "2026-12-17"},
    {"shop": "Shopee", "seller": "EVIOVIO.Studio", "en": "Plus-size long dress, V-neck, sizes S to 6XL", "am": "ትልቅ መጠን ረጅም ቀሚስ፣ V አንገት፣ ከS እስከ 6XL", "price": 449, "size": "s", "cat": "dress", "rating": 4.9, "reviews": 848, "photos": true, "img": "products/eviovio.jpg", "link": "https://shopee.co.th/product/1246859632/40574641911", "checked": "2026-12-17"},
    {"shop": "Shopee", "seller": "ZANZEA Official Store", "en": "Long-sleeve tiered maxi dress, front buttons, S to 5XL", "am": "ረጅም እጅጌ ረጅም ቀሚስ፣ የፊት ቁልፍ፣ ከS እስከ 5XL", "price": 523, "size": "m", "cat": "dress", "rating": 4.9, "reviews": 2800, "photos": true, "img": "products/zanzea.jpg", "link": "https://shopee.co.th/product/26975472/22887826595", "checked": "2026-12-17"},
    {"shop": "Shopee", "seller": "KONVY Official Shop", "en": "Srichand Sunlution sunscreen SPF50+, 40 ml", "am": "Srichand የፀሐይ መከላከያ SPF50+፣ 40 ml", "price": 149, "size": "s", "cat": "beauty", "rating": 4.9, "reviews": 37700, "photos": true, "img": "products/srichand.jpg", "link": "https://shopee.co.th/product/70998059/22746475716", "checked": "2026-12-17"},
    {"shop": "Shopee", "seller": "COCOTAYA Official Store", "en": "COCOTAYA Dannia shoulder bag, soft PU leather", "am": "COCOTAYA የትከሻ ቦርሳ፣ ለስላሳ ቆዳ መሰል", "price": 232, "size": "m", "cat": "bag", "rating": 4.9, "reviews": 8300, "photos": true, "img": "products/cocotaya.jpg", "link": "https://shopee.co.th/product/1218372252/26185890495", "checked": "2026-12-17"}
  ]
};
