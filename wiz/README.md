# WIZ Market website

Buyer site: index.html. Your private desk: admin.html.
Without settings in config.js the site runs in demo mode (orders stay in one browser).

## Put it online (about 30 minutes, free)

### 1. Database (Supabase)
1. Go to supabase.com and sign in with your GitHub account.
2. New project: name it wiz-order, choose a strong database password (keep it private), region Frankfurt (Central EU).
3. SQL Editor > New query > paste everything in schema.sql > Run.
4. Authentication > Users > Add user > Create new user: your email and a password, tick "Auto Confirm User".
5. SQL Editor > New query > run this with your own email:
   insert into admins select id from auth.users where email = 'YOUR EMAIL';
6. Authentication > Sign In / Providers: turn off "Allow new users to sign up".
7. Project Settings > API: copy the Project URL and the anon public key into config.js.
   Only the anon key goes in config.js. Never the database password or the service_role key.

### 2. Website (GitHub Pages)
1. On github.com: New repository, name it wiz, Public, Create.
2. "uploading an existing file": drag in every file from this folder (with your edited config.js), then Commit.
3. Settings > Pages > Branch: main, folder / (root) > Save.
4. After a minute or two: shop at https://YOUR-NAME.github.io/wiz/ and desk at https://YOUR-NAME.github.io/wiz/admin.html

### 3. Test it
Place a test order on the shop, sign in on the desk, set the price, move it a step, add a photo,
then track the code on the shop. Delete the test order in Supabase > Table Editor > orders.

### Later
- Your own address (for example a .com) can be connected in GitHub > Settings > Pages > Custom domain.
- Before Facebook ads, add a picture for link previews (og:image in index.html).
- Free Supabase projects pause after a week with no use; daily orders keep it awake.
