# WIZ Market website

Live shop: https://diavi.github.io/wiz/ . Order desk (staff only): https://diavi.github.io/wiz/admin.html

## What each file does
- index.html: the shop's screens (Home, Products, Price, Track, My orders).
- style.css: all the looks: colours, sizes, phone and computer layouts.
- app.js: what the shop does: prices, the order form, tracking, reviews, English and Amharic words.
- admin.html and admin.js: the order desk: orders, photos, payments, reviews, prices.
- db.js: talks to the database (Supabase). Without settings it runs a demo that stays in one browser.
- config.js: your settings, the Telegram name and the product list (PRODUCTS). Read its top comment before adding items.
- schema.sql: a record of the database tables and rules.
- products/: the product photos, 600 pixels wide.

## After every change
Change the number after ?v= in index.html and admin.html (for example v=20261217c), so phones load the new files.

## Before launch
1. Desk > Prices and markets: fill in how buyers pay (and the QR picture), and the next bag date.
2. config.js: check DELIVERY_DAYS matches how long a bag really takes.
3. Place one test order end to end: order, set the price, mark paid, move through every step with a photo, leave a review, approve it. Then delete it in Supabase > Table Editor.
4. Check a few product prices against Addis shops, and re-check Shopee prices (many were a 16 to 24 Dec sale).
5. Have an Amharic speaker read every screen.
6. Add a short terms and privacy page: what WIZ does, what it doesn't guarantee, refunds, what we do with phone numbers.
7. Supabase > Authentication > turn on leaked password protection, and use a strong desk password.
8. Telegram order alerts: make the bot with @BotFather. The token goes only in Supabase Vault, never in a chat or a file here.
9. Later: Chapa payments (needs a trade licence and TIN), your own domain, a preview picture for links (og:image), visit counts.

## Good to know
- Free Supabase projects pause after a week with no use; daily orders keep it awake.
- Product photos are the sellers' own. Keep the link back to the shop, and remove a photo if a seller asks.
