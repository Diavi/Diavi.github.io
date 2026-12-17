{
const W = window.WIZ, $ = s => document.querySelector(s), esc = W.esc, fmt = W.fmt;
const T = {
 am: {
  demo:"የሙከራ ገጽ፦ ዳታቤዙ እስኪገናኝ ድረስ ትዕዛዞች በዚህ ብራውዘር ብቻ ይቀመጣሉ።",
  nOrder:"ይዘዙ", nShops:"ሱቆች", nGuide:"እንዴት እንደሚያረጋግጡ", nTrack:"ይከታተሉ",
  h1:"ዓለምን ይሸምቱ፣ በብር ይክፈሉ",
  lead:"በትላልቅ የኦንላይን ሱቆች እቃዎችዎን ይምረጡ፣ ሊንኮቹን እዚህ ያስገቡ፣ አዲስ አበባ ድረስ የሚደርስበትን ሙሉ ዋጋ በብር ይመልከቱ። የመጨረሻውን ዋጋ ካረጋገጥንልዎ በኋላ በብር ይከፍላሉ።",
  storesT:"የምናዝዝባቸው የኦንላይን ሱቆች", storesD:"ሱቁን ይክፈቱ፣ እቃዎችዎን ይምረጡ፣ ሊንካቸውን ኮፒ ያድርጉ፦",
  lPaste:"ሊንኮቹን እዚህ ያስገቡ", pasteD:"አንድ ወይም ብዙ ሊንክ። በሱቁ አፕ ላይ Share ተጭነው ሊንኩን ኮፒ ያድርጉ።", pasteB:"እቃዎቹን ይጨምሩ",
  s2:"ዋጋዎ በብር", s3:"የእርስዎ መረጃ",
  pdT:"የዋጋ ዝርዝር ይመልከቱ", sgo:"አሁን ይዘዙ", statusL:"የትዕዛዝ ሁኔታ", tcopy:"የመከታተያ ሊንኩን ኮፒ ያድርጉ", task:"በቴሌግራም ይጠይቁ", mineT:"ትዕዛዞችዎ፦", upd:"መጨረሻ የተቀየረው", noItems:"እቃዎችዎ እዚህ ይታያሉ። ዋጋውን በሱቁ ላይ እንዳለው ያስገቡ።",
  nextS:["ቀጣይ፦ እቃዎችዎን ገዝተን ባንኮክ ወደሚገኘው WIZ ይመጣሉ።","ቀጣይ፦ አረጋግጠን ለቀጣዩ ሻንጣ እናሽጋቸዋለን።","ቀጣይ፦ እቃዎችዎ ወደ አዲስ አበባ ይበራሉ።","ቀጣይ፦ ለመረከብ ወይም ለማድረስ እናገኝዎታለን።","ትዕዛዝዎ ዝግጁ ነው። ለመረከብ ወይም ለማድረስ @WIZ_MARKET ያናግሩ።"],
  lMarket:"ገበያ", lShop:"ሱቅ", lLink:"የእቃው ሊንክ", lPrice:"በሱቁ ያለው ዋጋ", lQty:"ብዛት", lSize:"ክብደቱ ምን ያህል ነው?", lNote:"መጠንና ቀለም", notePh:"ለምሳሌ፦ M፣ ጥቁር",
  revT:"የገዢዎች አስተያየት", rvAsk:"እቃዎ ደርሷል። እንዴት ነበር?", rvStars:"ኮከቦች", rvBody:"አጭር አስተያየት (አማራጭ)", rvName:"ስምዎ (አማራጭ፣ የመጀመሪያ ስም ብቻ)", rvSend:"አስተያየት ላክ", rvPick:"እባክዎ ኮከብ ይምረጡ።", rvWait:"እናመሰግናለን! አስተያየትዎ ካየነው በኋላ ይታያል።", rvDone:"እናመሰግናለን! አስተያየትዎ በገጹ ላይ ይታያል።", rvEdit:"አስተያየቴን ልቀይር", rvAnon:"የWIZ ገዢ", termsL:"ደንቦችና ግላዊነት", termsL2:"ትዕዛዝ እንዴት እንደሚሰራ", proofT:"የደረሱ እውነተኛ ትዕዛዞች", catT:"ለማዘዝ ዝግጁ", catD:"WIZ ከይፋዊና ከታመኑ ሱቆች የመረጣቸው። ዋጋው እስከ አዲስ አበባ ማድረሻን ያካትታል።", catAll:"ሁሉንም ይመልከቱ", catSold:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} ተሽጧል`, catRev:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} ግምገማዎች`, catPhotos:"የገዢዎች ፎቶ አለው", catAddis:"አዲስ አበባ ሱቆች፦ ወደ", tProd:"እቃዎች", catNone:"ተጨማሪ እቃዎች በቅርቡ ይመጣሉ። በመነሻ ገጹ ላይ ማንኛውንም ሊንክ መለጠፍ ይችላሉ።", cAll:"ሁሉም", cDress:"ቀሚሶች", cSet:"ሙሉ ልብሶች", cSleep:"የመኝታ ልብስ", cBeauty:"ውበት", cBag:"ቦርሳዎች", cShoes:"ጫማዎች", cSport:"የስፖርት ልብስ", cBrands:"ብራንዶች", cBrandAll:"ሁሉም ብራንዶች", brandOff:b=>`ይፋዊ የ${b} ሱቅ`, brandD:"ከብራንዱ ይፋዊ ሱቅ ብቻ። ኦሪጅናል ነው።", catBtn:"ይህን እዘዝ", catSeen:"ዋጋ የታየው", catOpen:"በሱቁ ይመልከቱ", promT2:"WIZ ቃል የሚገባው", pr1:"በሊንክዎ ያለውን እቃ ብቻ በትክክል እንገዛለን።", pr2:"ምንም ከመክፈልዎ በፊት የመጨረሻውን ዋጋ ያያሉ።", pr3:"በየደረጃው የእቃዎን እውነተኛ ፎቶ ያገኛሉ።", pr4:"በቴሌግራም @WIZ_MARKET እውነተኛ ሰዎች ይመልሱልዎታል።",
  prYou:"እቃውን የሚመርጡት እርስዎ ስለሆኑ WIZ ጥራቱን ቃል መግባት አይችልም። መጀመሪያ የሱቁን አስተያየቶችና የገዢዎች ፎቶ ይመልከቱ።", prChecks:"6ቱን ፈጣን ማረጋገጫዎች ይመልከቱ",
  add:"+ በእጅ አንድ ይጨምሩ", remove:"ያስወግዱ", item:"እቃ",
  tot:"አዲስ አበባ ድረስ", birr:"ብር",
  est:"ይህ ግምታዊ ዋጋ ነው። ምንም ከመክፈልዎ በፊት WIZ የመጨረሻውን ዋጋ ያረጋግጥልዎታል።",
  lName:"ስምዎ", lPhone:"ስልክ", lCity:"ከተማ", send:"ትዕዛዝ ይላኩ",
  doneT:"ትዕዛዝዎ ደርሶናል። ኮድዎ፦",
  doneL:"ይህንን መልዕክት ኮፒ አድርገው በቴሌግራም ለ @WIZ_MARKET ይላኩ። እቃዎቹን፣ የመጨረሻውን ዋጋና የመክፈያ መንገዱን እዚያ እናረጋግጣለን።",
  copy:"መልዕክቱን ኮፒ ያድርጉ", keep:"ኮድዎን ይያዙ። ትዕዛዝዎን ለመከታተል ያስፈልግዎታል።",
  shopsT:"የምናዝዝባቸው ሱቆች", shopsL:"ይፋዊ ሱቆች ካሏቸው ትላልቅ ድረ-ገጾች እናዝዛለን፤ ሻጩን፣ አስተያየቶቹንና የመመለሻ ደንቡን ራስዎ ማየት ይችላሉ።",
  promT:"ምርጫው የእርስዎ፣ ማድረሱ የእኛ", prom:"እቃውን የሚመርጡት እርስዎ ስለሆኑ ከማዘዝዎ በፊት በደንብ ያረጋግጡ። WIZ የመረጡትን እቃ በትክክል ገዝቶ አዲስ አበባ ያደርሳል፤ በየደረጃው ፎቶ ያሳይዎታል። የመረጡትን እቃ ጥራት አንረጋግጥም።",
  other:"በሌላ ሱቅ ላይ ያዩት እቃ አለ? ሊንኩን ለ @WIZ_MARKET ይላኩ፤ ልናመጣው እንደምንችል እንነግርዎታለን።",
  guideT:"ከማዘዝዎ በፊት ያረጋግጡ", guideL:"እቃውን የሚመርጡት እርስዎ ስለሆኑ ማረጋገጡም የእርስዎ ነው። እነዚህ ስድስት ነገሮች ጥቂት ደቂቃ ይወስዳሉ፤ ከመጥፎ አጋጣሚ ያድኑዎታል።",
  partT:"በአቅራቢያዎ ባለ ሱቅ ይክፈሉና ይረከቡ", partL:"እነዚህ አዲስ አበባ ያሉ ሱቆች ከWIZ ጋር ይሰራሉ። እዚያ መክፈልና ትዕዛዝዎን መረከብ ይችላሉ።",
  trackT:"ትዕዛዝዎ የት ደረሰ?", trackL:"የትዕዛዝ ኮድዎን ያስገቡ። በየደረጃው የእቃዎ እውነተኛ ፎቶ አለ።", trackB:"ይከታተሉ",
  foot:"ከውጭ ከታመኑ ሱቆች፣ እስከ አዲስ አበባ",
  soon:"በቅርቡ", open:"ክፍት", light:"ቀላል", lightD:"ልብስ፣ ሜካፕ", med:"መካከለኛ", medD:"ጫማ፣ ወፍራም ልብስ", heavy:"ከባድ", heavyD:"ቦርሳ፣ ቡትስ",
  bItem:"የእቃዎቹ ዋጋ", bServ:"የWIZ አገልግሎት (አንድ ጊዜ)", bDel:"እስከ አዲስ አበባ ማድረሻ (አንድ ጊዜ)", bSize:"የክብደት ክፍያ", bOff:"የብዛት ቅናሽ", bEach:"የአንዱ እቃ ዋጋ በአማካይ",
  needLink:"ለእያንዳንዱ እቃ ሊንክና ዋጋ ያስገቡ።", needPhone:"ሙሉ ስልክ ቁጥርዎን ያስገቡ።", soonMsg:"ይህ ገበያ በቅርቡ ይከፈታል። ሊንኩን ለ @WIZ_MARKET ይላኩ።",
  notFound:"በዚህ ኮድ ትዕዛዝ አልተገኘም። ኮዱን ደግመው ይመልከቱ።", done:"ተጠናቋል", now:"አሁን", next:"ቀጣይ", noPhoto:"ፎቶ በቅርቡ",
  price:"የመጨረሻ ዋጋ", copied:"ኮፒ ተደርጓል።", copyFail:"ጽሑፉን መርጠው ኮፒ ያድርጉ።", sending:"በመላክ ላይ…", fail:"አልተላከም። እንደገና ይሞክሩ።",
  openStore:s=>`${s} ↗`, soonList:"በቅርቡ፦", pasteOk:n=>`${n} እቃ ተጨምሯል። አሁን የእያንዳንዱን ዋጋ ያስገቡ።`, pasteNone:"ሊንክ አልተገኘም። በhttps:// የሚጀምር ሊንክ ያስገቡ።",
  pasteSoon:l=>`ገና አልተከፈተም፦ ${l}።`, noRate:c=>`${c} በቅርቡ ይከፈታል፤ የብር ዋጋ ገና የለም። ሊንኩን ለ @WIZ_MARKET ይላኩ።`, pasteOther:n=>`${n} ሊንክ ከሌላ ሱቅ ነው። ለ @WIZ_MARKET ይላኩ፤ ልናመጣው እንደምንችል እንነግርዎታለን።`,
  bag:"ቀጣዩ ሻንጣ ወደ አዲስ አበባ፦ ትዕዛዝ የሚዘጋው", days:(a,b)=>`ሻንጣው ከተነሳ በኋላ ከ${a} እስከ ${b} ቀናት ውስጥ አዲስ አበባ ይደርሳል።`, whenT:"መቼ ይደርሳል?", ex:(a,b)=>`ለምሳሌ፦ ฿390 የሆነ ቀሚስ አዲስ አበባ ድረስ ወደ ${a} ብር ይደርሳል። ሁለት ካዘዙ እያንዳንዱ ወደ ${b} ብር።`, payT:"እንዴት እንደሚከፍሉ", payWait:a=>`ግምታዊ ዋጋ፦ ${a} ብር ገደማ። የመጨረሻውን ዋጋ በቴሌግራም እስክናረጋግጥልዎ ድረስ አይክፈሉ።`, payNow:a=>`የሚከፍሉት የመጨረሻ ዋጋ፦ ${a} ብር`, payProof:"ከከፈሉ በኋላ የክፍያውን ስክሪንሾት ከትዕዛዝ ኮድዎ ጋር ለ @WIZ_MARKET ይላኩ።", payNone:"የመክፈያ መንገዱን በቴሌግራም እንልክልዎታለን።", payDone:"ክፍያዎ ደርሶናል። እናመሰግናለን!", refT:"ከፍለዋል? የክፍያውን ቁጥር (Transaction ID) እዚህ ያስገቡ", refPh:"ለምሳሌ ከቴሌብር ወይም ከባንክ መልዕክት የመጣው ቁጥር", refB:"ላክ", refSent:a=>`የክፍያ ቁጥርዎ ${a} ደርሶናል። አረጋግጠን ክፍያዎን እናፀድቃለን።`, refChange:"ቁጥሩን ይቀይሩ", refShort:"እባክዎ ሙሉውን ቁጥር ያስገቡ።", items:"እቃዎች", item1:"እቃ",
  nudgeMore:n=>`${n.need} ተጨማሪ እቃ ቢጨምሩ ${n.off}% ቅናሽ ያገኛሉ።`, nudgeEach:e=>`አሁን አንዱ እቃ በአማካይ ${e} ብር ነው።`,
  hBadge:"እስከ ኢትዮጵያ እናደርሳለን", h1b:"ዓለምን ይሸምቱ። በብር ይክፈሉ።", leadb:"መጀመሪያ የመጨረሻውን ዋጋ ከእርስዎ ጋር እናረጋግጣለን። ከዚያ በብር ይከፍላሉ።",
  howT:"እንዴት ይሰራል", h1T:"ሊንኩን ኮፒ ያድርጉ", h1D:"በLazada፣ Shopee፣ Shein ወይም Temu ላይ እቃውን ይክፈቱ፣ Share ይንኩ፣ ከዚያ Copy link ይንኩ።",
  h2T:"እዚህ ይለጥፉ", h2D:"እስከ አዲስ አበባ ያለውን ሙሉ ዋጋ በብር ያያሉ።", h3T:"አዲስ አበባ ይረከቡ", h3D:"እኛ ገዝተን አዲስ አበባ እናመጣዋለን። በየደረጃው ፎቶ ይደርስዎታል።",
  pasteNow:"ለጥፍ", pasteHint:"ሳጥኑን ተጭነው ይያዙ፣ ከዚያ Paste ይንኩ።", askT:"ጥያቄ አለዎት? በቴሌግራም ያናግሩን", guideS:"6 ቀላል ማረጋገጫዎች",
  phH:"ትዕዛዝዎን ለማረጋገጥ በዚህ ቁጥር እንደውላለን ወይም በቴሌግራም እንጽፍልዎታለን።", less:"ቀንስ", more:"ጨምር",
  estT:"ዋጋ ያስሉ", pastePh:"የእቃ ሊንኮችን እዚህ ያስገቡ", pasteB2:"ዋጋውን በብር ይመልከቱ", byMkt:"በሀገር ይሸምቱ", mktLink:"ክፍያዎች",
  ceT:"ዋጋዎ በብር", doneB:"ትዕዛዝ ደርሷል", knowT:"ሙሉ ዋጋዎን ይወቁ።", knowL:"አዲስ አበባ ድረስ የሚደርስበትን ሙሉ ዋጋ በብር ይመልከቱ።", add2:"ሌላ እቃ ይጨምሩ",
  totL:"ግምታዊ ጠቅላላ ዋጋ፣ አዲስ አበባ ድረስ", estB:"ግምት", brkT:"ዋጋው እንዴት እንደተሰላ", birrU:"ብር", obTot:"ጠቅላላ", obarN:"ከመክፈልዎ በፊት የመጨረሻውን ዋጋ እናረጋግጥልዎታለን።",
  trT:"ትዕዛዝ መከታተያ", bagL:"ቀጣዩ ሻንጣ ወደ አዲስ አበባ", arrL:"አዲስ አበባ የደረሰው", bagTbc:"ቀኑ በቅርቡ ይገለጻል", actT:"የትዕዛዙ ሂደት", localT:"የአካባቢ ሰዓት", helpT:"በዚህ ትዕዛዝ ላይ እርዳታ ይፈልጋሉ?",
  accT:"ትዕዛዞቼ", myT:"ትዕዛዞችዎ", accL:"የትዕዛዝ ኮዶችዎ በዚህ ስልክ ላይ ተቀምጠዋል። ለመከታተል አንዱን ይንኩ።", accSoon:"በስም መግቢያ ያለው የገዢ መለያ በቅርቡ ይመጣል።", accNone:"በዚህ ስልክ ላይ እስካሁን ትዕዛዝ የለም።", tapTrack:"ለመከታተል ይንኩ",
  deskL:"የሱቅ ባለቤት ነዎት? የትዕዛዝ ዴስኩን ይክፈቱ", tShop:"መነሻ", tEst:"ዋጋ", tTrack:"መከታተያ", tAcc:"ትዕዛዞቼ", sgo2:"ዋጋዬን አሳዩኝ",
  mktOpenL:"አሁን ክፍት ነው። አፑን ይክፈቱ፣ እቃዎችዎን ይምረጡ፣ ሊንካቸውን ኮፒ ያድርጉ።", mktSoonL:"በቅርቡ ይከፈታል። ሊንኩን ለ @WIZ_MARKET ይላኩ፤ ልናመጣው እንደምንችል እንነግርዎታለን።",
  mktApps:n=>`በ${n} ያሉ የሸመታ አፖች`, openApp:n=>`${n} ይክፈቱ`,
  titleS:["ትዕዛዝዎ ደርሶናል።","እቃዎችዎ ባንኮክ ደርሰዋል።","እቃዎችዎ ታሽገዋል።","እቃዎችዎ አዲስ አበባ ደርሰዋል።","ትዕዛዝዎ ዝግጁ ነው።"],
  bulk:(tiers,w)=>tiers.map(t=>`${t.min}+ እቃዎች፦ ${t.off}% ቅናሽ`).join(" · ") + (w?` · ሱቆችና ነጋዴዎች ${w}+ እቃ ሲያዙ ለጅምላ ዋጋ @WIZ_MARKET ያናግሩ።`:"")
 },
 en: {arrL:"Arrived in Addis", bagTbc:"Date coming soon", accNone:"No orders on this phone yet.", tapTrack:"Tap to track",
  mktOpenL:"Open now. Tap an app, pick your items and copy their links.", mktSoonL:"Coming soon. Send links to @WIZ_MARKET and we'll tell you if we can take them.",
  mktApps:n=>`Shopping apps in ${n}`, openApp:n=>`Open ${n}`,
  titleS:["We got your order.","Your items are in Bangkok.","Your items are packed.","Your items are in Addis.","Your order is ready."],
  soon:"Coming soon", open:"Open now", light:"Light", lightD:"Clothes, makeup", med:"Medium", medD:"Shoes, heavy dress", heavy:"Heavy", heavyD:"Bag, boots",
  remove:"Remove", item:"Item", noItems:"Your items show here. Type each price as the shop shows it.", pasteHint:"Tap and hold in the box, then tap Paste.", less:"Less", more:"More", mineT:"Your orders:", upd:"Last updated",
  nextS:["Next: we buy your items and they travel to WIZ in Bangkok.","Next: we check them and pack them for the next bag to Addis.","Next: your items fly to Addis Ababa.","Next: we contact you to pick up or deliver.","Your order is ready. Message @WIZ_MARKET to pick it up or get it delivered."], lShop:"Shop", lLink:"Product link", lPrice:"Price at the shop", lQty:"Quantity", lSize:"How heavy is it?", lNote:"Size and colour", notePh:"e.g. M, black",
  bItem:"Items, bought for you", bServ:"WIZ service (once per order)", bDel:"Delivery to Addis (once per order)", bSize:"Weight fee", bOff:"Bigger order discount", catSold:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} sold`, catRev:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} reviews`, catPhotos:"Buyer photos in reviews", catAddis:"In Addis shops: about", cAll:"All", cDress:"Dresses", cSet:"Sets", cSleep:"Sleepwear", cBeauty:"Beauty", cBag:"Bags", cShoes:"Shoes", cSport:"Sportswear", cBrands:"Brands", cBrandAll:"All brands", brandOff:b=>`Official ${b} store`, brandD:"Only from the brand's own official store, so it's original.", catBtn:"Order this", catSeen:"Price checked", catOpen:"See it in the shop", bEach:"Average per item",
  needLink:"Add a link and a price for each item.", needPhone:"Add your full phone number.", soonMsg:"This market opens soon. Send the link to @WIZ_MARKET.",
  notFound:"No order found with that code. Check it and try again.", done:"Done", now:"Now", next:"Next", noPhoto:"Photo coming",
  price:"Final price", copied:"Copied.", copyFail:"Select the text and copy it.", sending:"Sending…", fail:"Not sent. Please try again.",
  openStore:s=>`${s} ↗`, soonList:"Coming soon:", pasteOk:n=>`Added ${n} item${n>1?"s":""}. Now type the price of each.`, pasteNone:"No links found. Paste links that start with https://",
  pasteSoon:l=>`Not open yet: ${l}.`, noRate:c=>`${c} opens soon, so there is no birr price yet. Send your links to @WIZ_MARKET.`, pasteOther:n=>`${n} link${n>1?"s are":" is"} from another shop. Send ${n>1?"them":"it"} to @WIZ_MARKET and we'll tell you if we can take ${n>1?"them":"it"}.`,
  bag:"Next bag to Addis: orders close", days:(a,b)=>`It reaches Addis about ${a} to ${b} days after the bag leaves.`, whenT:"When will it arrive?", ex:(a,b)=>`Example: a ฿390 dress comes to about ${a} birr, delivered to Addis. Order two and each is about ${b} birr.`, payT:"How to pay", payWait:a=>`Estimate: about ${a} birr. Please wait until we confirm the final price on Telegram before you pay.`, payNow:a=>`Final price to pay: ${a} birr`, payProof:"After you pay, send a screenshot of the payment with your order code to @WIZ_MARKET.", payNone:"We'll send you how to pay on Telegram.", rvAsk:"Your order arrived. How was it?", rvStars:"stars", rvBody:"A short review (optional)", rvName:"Your name (optional, first name only)", rvSend:"Send review", rvPick:"Please pick the stars.", rvWait:"Thank you! Your review shows after we check it.", rvDone:"Thank you! Your review is on the site.", rvEdit:"Change my review", rvAnon:"WIZ buyer", payDone:"We received your payment. Thank you!", refT:"Paid? Type the transaction number here", refPh:"The number in your telebirr or bank message", refB:"Send", refSent:a=>`We got your transaction number ${a}. We'll check it and confirm your payment.`, refChange:"Change number", refShort:"Please type the full number.", items:"items", item1:"item",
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
// Every country: the desk's markets plus USA (added in code, coming soon).
const EXTRA = [{id:"us", name:"USA", am:"አሜሪካ", cur:"USD", mult:0, delivery:0, open:false, shops:["Amazon","Walmart"]}];
const allMkts = () => S.markets.concat(EXTRA.filter(x => !S.markets.some(m => m.id === x.id)));
// S with every country in it, so prices and labels follow the country the buyer picked.
const SC = () => ({...S, markets: allMkts()});
const curMkt = () => W.market(SC(), $("#market").value);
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
document.querySelectorAll("[data-tp]").forEach(e => { EN[e.dataset.tp] = e.placeholder; });
const D = () => T[lang === "am" ? "am" : "en"];
const t = k => (lang === "am" ? T.am[k] : (T.en[k] ?? EN[k])) ?? T.en[k] ?? EN[k] ?? k;
const L = (en, am) => lang === "am" ? am : en;
let S, items = [], lastTrack = null;
const newItem = () => ({shop: curMkt().shops[0], link:"", price:"", qty:1, size:"s", note:""});

function applyLang(){
  document.documentElement.lang = lang === "am" ? "am" : "en";
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll("[data-tp]").forEach(e => { e.placeholder = t(e.dataset.tp); });
  document.querySelectorAll("#lang [data-l]").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  renderMarkets(); renderItems(); renderInfo(); calc();
  if (lastTrack !== null) showTrack(lastTrack);
  drawReviews();
}
$("#lang").addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b || b.dataset.l === lang) return; lang = b.dataset.l; try { localStorage.setItem("wiz-lang", lang); } catch(e){} applyLang(); });

// Countries we buy from. Each country has its own shopping apps and its own money.
let selMkt = "";
const mname = m => L(m.name, m.am || m.name);
function renderMarkets(){
  // The hidden market box holds the chosen country. It tells the estimate which money and rate to use.
  const all = allMkts(), cur = $("#market").value || all.find(m=>m.open)?.id || all[0].id;
  $("#market").innerHTML = all.map(m => `<option value="${esc(m.id)}">${esc(m.name)}</option>`).join("");
  $("#market").value = cur;
  if (!all.some(m => m.id === selMkt)) selMkt = cur;
  // 1. One card per country
  $("#mkts").innerHTML = all.map(m => `<button type="button" class="mkt" data-m="${esc(m.id)}" aria-pressed="${m.id === selMkt}"><span class="mt">${esc(mname(m))}<span class="cur">${esc(m.cur)}</span></span><span class="ms">${esc(m.shops.map(s => ALIAS[s]||s).join(", "))}</span>${m.open ? "" : `<span class="soon">${esc(t("soon"))}</span>`}</button>`).join("");
  // 2. The shopping apps of the chosen country
  const sm = all.find(m => m.id === selMkt);
  $("#mstores").innerHTML = `<h3>${esc(D().mktApps(mname(sm)))}</h3><p class="small">${esc(t(sm.open ? "mktOpenL" : "mktSoonL"))}</p>` + sm.shops.map(s => {
    const i = sinfo(s), nm = ALIAS[s] || s;
    const inner = `<span class="sq">${esc(nm[0])}</span><span><span class="sn">${esc(nm)}</span>${i.en ? `<span class="sd">${esc(L(i.en, i.am))}</span>` : ""}</span>`;
    return sm.open && i.url ? `<a class="sto" href="${esc(i.url)}" target="_blank" rel="noopener" aria-label="${esc(D().openApp(nm))}">${inner}<svg class="ic" aria-hidden="true"><use href="#i-out"/></svg></a>`
      : `<div class="sto off">${inner}<span class="tag soft">${esc(t("soon"))}</span></div>`;
  }).join("");
}
$("#mkts").addEventListener("click", e => {
  const b = e.target.closest("[data-m]"); if (!b) return;
  selMkt = b.dataset.m;
  // Picking a country also switches the estimate to that country's money.
  if (selMkt !== $("#market").value) { $("#market").value = selMkt; $("#market").dispatchEvent(new Event("change")); }
  renderMarkets();
  $(`#mkts [data-m="${selMkt}"]`)?.focus();
});
function renderItems(){
  const m = curMkt();
  const Z = [["s","light","lightD"],["m","med","medD"],["l","heavy","heavyD"]];
  $("#items").innerHTML = !items.length ? `<p class="empty">${esc(t("noItems"))}</p>` : items.map((it,i) => `<div class="item" data-i="${i}">
    <div class="ih"><select data-k="shop" aria-label="${esc(t("lShop"))}">${m.shops.map(s=>`<option value="${esc(s)}" ${s===it.shop?"selected":""}>${esc(ALIAS[s]||s)}</option>`).join("")}</select><span class="n">${esc(t("item"))} ${i+1}</span><button type="button" class="x" data-a="rm" aria-label="${esc(t("remove"))}"><svg class="ic" aria-hidden="true"><use href="#i-x"/></svg></button></div>
    <input class="lk" data-k="link" type="url" inputmode="url" placeholder="${esc(t("lLink"))}: https://..." aria-label="${esc(t("lLink"))}" autocomplete="off" value="${esc(it.link)}">
    <label>${esc(t("lNote"))}</label>
    <input data-k="note" maxlength="120" placeholder="${esc(t("notePh"))}" aria-label="${esc(t("lNote"))}" autocomplete="off" value="${esc(it.note||"")}">
    <div class="ir">
      <div><label>${esc(t("lPrice"))} (${esc(m.cur)})</label><input data-k="price" type="number" min="0" step="any" inputmode="decimal" value="${esc(it.price)}"></div>
      <div><label>${esc(t("lQty"))}</label><div class="step"><button type="button" data-a="dec" aria-label="${esc(t("less"))}">−</button><input data-k="qty" type="number" min="1" step="1" inputmode="numeric" value="${esc(it.qty)}" aria-label="${esc(t("lQty"))}"><button type="button" data-a="inc" aria-label="${esc(t("more"))}">+</button></div></div>
    </div>
    <label>${esc(t("lSize"))}</label>
    <div class="sz">${Z.map(z => `<button type="button" data-a="size" data-z="${z[0]}" aria-pressed="${z[0]===it.size}"><b>${esc(t(z[1]))}</b><span>${esc(t(z[2]))}</span></button>`).join("")}</div>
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
  items = items.filter(it => it.link || it.price);
  // Links from an open shop of another country: switch to that country first, if the order is still empty.
  const first = links.map(storeOf).find(st => st && st.open);
  if (first && first.market !== $("#market").value && !items.length) { selMkt = first.market; $("#market").value = first.market; $("#market").dispatchEvent(new Event("change")); renderMarkets(); }
  const cur = $("#market").value, soon = new Set(); let other = 0, added = 0;
  for (const u of links) {
    const st = storeOf(u);
    if (!st) { other++; continue; }
    if (!st.open || st.market !== cur) { soon.add(ALIAS[st.name] || st.name); continue; }
    if (items.length >= 30) break;
    items.push({shop: st.name, link: u, price: "", qty: 1, size: "s", note: ""}); added++;
  }
  if (added) { msg.push(D.pasteOk(added)); $("#paste").value = ""; }
  if (soon.size) msg.push(D.pasteSoon([...soon].join(", ")));
  if (other) msg.push(D.pasteOther(other));
  $("#pmsg").textContent = msg.join(" ");
  renderItems(); calc();
  if (added) { $("#done").classList.add("hide"); go("estimate"); setTimeout(() => $("#items").querySelector('input[data-k="price"][value=""]')?.focus(), 60); }
});
// The Paste button reads the link the buyer copied, so they don't need to know how to paste.
$("#pasteNow").addEventListener("click", async () => {
  let txt = "";
  try { txt = await navigator.clipboard.readText(); } catch(e) {}
  if (/https?:\/\//.test(txt)) { $("#paste").value = txt; $("#pasteB").click(); }
  else { $("#paste").focus(); $("#pmsg").textContent = t("pasteHint"); }
});
$("#paste").addEventListener("paste", () => setTimeout(() => { if (/https?:\/\//.test($("#paste").value)) $("#pasteB").click(); }, 0));
$("#items").addEventListener("change", e => { const f = e.target.closest("select[data-k]"); if (f) { items[+f.closest("[data-i]").dataset.i][f.dataset.k] = f.value; calc(); } });
$("#items").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]"); if (!b) return; const i = +b.closest("[data-i]").dataset.i;
  if (b.dataset.a === "rm") items.splice(i, 1);
  if (b.dataset.a === "inc") items[i].qty = Math.min(99, (Math.floor(+items[i].qty) || 1) + 1);
  if (b.dataset.a === "dec") items[i].qty = Math.max(1, (Math.floor(+items[i].qty) || 1) - 1);
  if (b.dataset.a === "size") items[i].size = b.dataset.z;
  renderItems(); calc();
});
$("#add").addEventListener("click", () => {
  if (items.length >= 30) return;
  items.push(newItem()); $("#done").classList.add("hide"); renderItems(); calc();
  const last = $("#items").lastElementChild; last?.querySelector('[data-k="link"]')?.focus();
});
$("#market").addEventListener("change", () => { const m = curMkt(); items.forEach(it => { if (!m.shops.includes(it.shop)) it.shop = m.shops[0]; }); renderItems(); calc(); });

// Products: the full list on its own screen (2 a row on phones), and a short sideways row on Home
let catSel = "all", brandSel = "";
const CATS = [["all","cAll"],["dress","cDress"],["set","cSet"],["sleep","cSleep"],["beauty","cBeauty"],["bag","cBag"],["shoes","cShoes"],["sport","cSport"]];
// how many bought it: the sold count when we know it, otherwise the number of reviews (a lower bound)
const cnt = p => +p.sold ? t("catSold")(+p.sold) : +p.reviews ? t("catRev")(+p.reviews) : "";
const birrOne = p => W.price(S, p.market || "th", [{price:p.price, qty:1, size:p.size || "s"}]).total;
function renderCat(){
  const cat = W.products ? W.products() : [];
  const have = new Set(cat.map(p => p.cat));
  const brands = [...new Set(cat.map(p => p.brand).filter(Boolean))];
  const chips = CATS.filter(([k]) => k === "all" || have.has(k)).concat(brands.length ? [["brands","cBrands"]] : []);
  if (!chips.some(([k]) => k === catSel)) catSel = "all";
  if (!brands.includes(brandSel)) brandSel = "";
  // Brands: a second row of chips, one per brand, and only items from the brand's own official store
  $("#bchips").innerHTML = catSel === "brands" ? [["", t("cBrandAll")], ...brands.map(b => [b, b])].map(([k, n]) => `<button type="button" data-b="${esc(k)}" aria-pressed="${k === brandSel}">${esc(n)}</button>`).join("") : "";
  $("#bnote").classList.toggle("hide", catSel !== "brands");
  $("#cchips").innerHTML = chips.length > 2 ? chips.map(([k, tk]) => `<button type="button" data-c="${k}" aria-pressed="${k === catSel}">${esc(t(tk))}</button>`).join("") : "";
  const list = cat.map((p, i) => [p, i]).filter(([p]) => catSel === "all" || (catSel === "brands" ? p.brand && (!brandSel || p.brand === brandSel) : p.cat === catSel));
  $("#cgrid").innerHTML = list.map(([p, i]) => {
    const seen = p.checked ? new Date(p.checked + "T12:00:00").toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {day:"numeric", month:"short"}) : "";
    return `<article class="pc" id="p${i}"><img src="${esc(p.img||"")}" alt="" loading="lazy" width="300" height="300"><div class="pb">
      <b class="pn">${esc(L(p.en||"", p.am||p.en||""))}</b>
      <span class="pp">${fmt(birrOne(p))} <small>${esc(t("birr"))}</small></span>
      ${+p.addis > birrOne(p) ? `<span class="pad">${esc(t("catAddis"))} ${fmt(+p.addis)} ${esc(t("birr"))}</span>` : ""}
      ${+p.rating || cnt(p) ? `<span class="prs">${+p.rating ? `<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc((+p.rating).toFixed(1))}` : ""}${+p.rating && cnt(p) ? " · " : ""}${esc(cnt(p))}</span>` : ""}
      ${p.brand ? `<span class="pof"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("brandOff")(p.brand))}</span>` : ""}
      ${p.photos ? `<span class="pph"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("catPhotos"))}</span>` : ""}
      <span class="pst">${esc(p.seller||p.shop)}</span>
      ${seen ? `<span class="pck">${esc(t("catSeen"))} ${esc(seen)}</span>` : ""}
      ${/^https:\/\//.test(p.link||"") ? `<a class="pln" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t("catOpen"))}</a>` : ""}
      <button type="button" class="p" data-p="${i}">${esc(t("catBtn"))}</button>
    </div></article>`;
  }).join("");
  $("#cnone").classList.toggle("hide", list.length > 0);
  $("#crow").innerHTML = cat.slice(0, 8).map((p, i) => `<a class="rc" href="#products" data-p="${i}"><img src="${esc(p.img||"")}" alt="" loading="lazy" width="140" height="140"><span class="pn">${esc(L(p.en||"", p.am||p.en||""))}</span><b>${fmt(birrOne(p))} ${esc(t("birr"))}</b>${+p.rating ? `<span class="prs"><svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc((+p.rating).toFixed(1))}${cnt(p) ? " · " + esc(cnt(p)) : ""}</span>` : ""}</a>`).join("");
  $("#cat").classList.toggle("hide", !cat.length);
  // no items yet: hide the Products tab too, so buyers never see an empty screen
  document.querySelectorAll('nav.tabs a[data-v="prod"]').forEach(a => a.classList.toggle("hide", !cat.length));
}
function renderInfo(){
  // checks and tips
  $("#checks").innerHTML = CHECKS.map((c,i) => { const x = lang==="am" ? c[1] : c[0]; return `<li><span class="num">${i+1}</span><div><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></div></li>`; }).join("");
  // next bag
  // Fix 2: when it arrives = next bag date (desk) + days to Addis (config.js). Shown on Shop and Price.
  const bc = S.bag_close ? new Date(S.bag_close + "T23:59:59") : null, D2 = T[lang==="am"?"am":"en"];
  const days = (window.WIZ_CONFIG||{}).DELIVERY_DAYS || [];
  const lines = [];
  if (bc && bc >= new Date()) lines.push(`<b>${esc(t("bag"))} ${esc(bc.toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {weekday:"long", day:"numeric", month:"long"}))}.</b>`);
  if (days.length === 2) lines.push(`<span>${esc(D2.days(days[0], days[1]))}</span>`);
  if (lines.length && S.bag_note) lines.push(`<span>${esc(S.bag_note)}</span>`);
  const wh = lines.length ? `<span class="ici"><svg class="ic" aria-hidden="true"><use href="#i-clock"/></svg></span><div><h3>${esc(t("whenT"))}</h3>${lines.join("")}</div>` : "";
  ["#bag", "#bag2"].forEach(id => { $(id).innerHTML = wh; $(id).classList.toggle("hide", !wh); });
  // Fix 3: real orders strip
  const proof = ((window.WIZ_CONFIG||{}).PROOF || []).filter(p => p && p.img);
  $("#prow").innerHTML = proof.map(p => `<figure><img src="${esc(p.img)}" alt="" loading="lazy" width="160" height="160"><figcaption>${esc(L(p.en||"", p.am||p.en||""))}</figcaption></figure>`).join("");
  $("#proof").classList.toggle("hide", !proof.length);
  // Products list: each card shows the birr price for one, worked out with the same formula as the price screen
  renderCat();
  // Fix 5: example price from today's rate and fees
  const mk = (S.markets||[]).find(m => m.open && +m.mult && m.cur === "THB");
  if (mk) {
    const one = W.price(S, mk.id, [{price:390, qty:1, size:"s"}]), two = W.price(S, mk.id, [{price:390, qty:2, size:"s"}]);
    $("#example").textContent = D2.ex(fmt(one.total), fmt(W.up50(two.total / 2)));
  }
  $("#example").classList.toggle("hide", !mk);
  // bulk line
  const tiers = (S.bulk||[]).filter(x => x.min > 1 && x.off > 0).sort((a,b) => a.min - b.min);
  const bl = tiers.length || S.wholesale_min ? T[lang==="am"?"am":"en"].bulk(tiers, S.wholesale_min) : "";
  $("#bulkline").textContent = bl; $("#bulkline").classList.toggle("hide", !bl);
  // partners
  const ps = S.partners || [];
  $("#partners").classList.toggle("hide", !ps.length);
  $("#plist").innerHTML = ps.map(p => `<div class="tile"><h3>${esc(p.name)}</h3><p>${esc(p.area||"")}${p.does ? ` · ${esc(p.does)}` : ""}</p></div>`).join("");
}

function calc(){
  const r = W.price(SC(), $("#market").value, items);
  $("#tot").textContent = fmt(r.total);
  const rows = [["bItem", r.item], ["bSize", r.fee], ["bServ", r.service], ["bDel", r.delivery]];
  if (r.off) rows.push(["bOff", -r.off]);
  $("#brk").innerHTML = rows.map(([k,v]) => `<li><span>${esc(t(k))}${k==="bOff"?` (${r.offPct}%)`:""}</span><span>${v<0?"−"+fmt(-v):fmt(v)}</span></li>`).join("")
    + (r.n > 1 ? `<li><span><b>${esc(t("bEach"))}</b></span><span><b>${fmt(r.each)}</b></span></li>` : "");
  $("#obTot").textContent = fmt(r.total);
  const m = curMkt();
  $("#rate").textContent = m.mult ? `1 ${m.cur} = ${m.mult} ${t("birr")}` : T[lang==="am"?"am":"en"].noRate(mname(m));
  if (!m.mult) { $("#obTot").textContent = "—"; $("#tot").textContent = "—"; }
  $("#curpill").textContent = `${m.cur} → ${t("birr")}`;
  $("#stot").textContent = fmt(r.total); $("#sbar").classList.toggle("hide", !r.total || view !== "shop");
  const nt = W.nextTier(S, r.n), D = T[lang==="am"?"am":"en"];
  $("#nudge").textContent = !r.n ? "" : nt ? D.nudgeMore({need: nt.min - r.n, off: nt.off}) : D.nudgeEach(fmt(r.each));
  return r;
}

$("#f").addEventListener("submit", async e => {
  e.preventDefault(); $("#ferr").textContent = "";
  const m = curMkt(), r = calc(), phone = $("#ph").value.trim();
  if (!m.open) { $("#ferr").textContent = t("soonMsg"); return; }
  const clean = items.map(it => ({shop: it.shop, link: String(it.link||"").trim(), price: +it.price || 0, qty: Math.max(1, Math.floor(+it.qty || 1)), size: it.size, note: String(it.note||"").trim().slice(0,120)}));
  if (!clean.length || clean.some(it => !it.link || !it.price)) { $("#ferr").textContent = t("needLink"); return; }
  if (phone.replace(/\D/g,"").length < 9) { $("#ferr").textContent = t("needPhone"); return; }
  const b = $("#send"), bt = b.querySelector("span"); b.disabled = true; bt.textContent = t("sending");
  try {
    const o = {market:m.id, items:clean, item_count:r.n, currency:m.cur, estimate:r.total, name:$("#nm").value.trim(), phone, city:$("#city").value.trim()};
    const code = await W.createOrder(o);
    const site = location.href.split("#")[0].split("?")[0];
    $("#dcode").textContent = code;
    const lines = clean.map((it,i) => `${i+1}. ${ALIAS[it.shop]||it.shop} · ${it.price} ${m.cur} × ${it.qty}${it.note ? ` · ${it.note}` : ""}\n   ${it.link}`).join("\n");
    $("#dmsg").textContent = `WIZ order ${code} (${[...new Set(clean.map(i => ALIAS[i.shop]||i.shop))].join(", ")}, ${r.n} ${t(r.n==1?"item1":"items")})\n${lines}\n${L("Estimate","ግምታዊ ዋጋ")}: ${fmt(r.total)} ${t("birr")}\n${o.name || "-"} · ${phone}\n${L("Track","ይከታተሉ")}: ${site}#${code}`;
    $("#tglink").href = "https://t.me/" + encodeURIComponent(W.tg);
    $("#dtrack").href = "#" + code;
    $("#payinfo").innerHTML = payBox(null, r.total); $("#payinfo").classList.remove("hide");
    $("#done").classList.remove("hide");
    scrollTo(0, 0);
    remember(code); items = []; $("#nm").value = ""; $("#ph").value = ""; renderItems(); calc();
  } catch(err) { $("#ferr").textContent = t("fail"); console.error(err); }
  b.disabled = false; bt.textContent = t("send");
});
$("#cp").addEventListener("click", () => {
  navigator.clipboard.writeText($("#dmsg").textContent).then(() => { $("#cpn").textContent = t("copied"); }, () => { $("#cpn").textContent = t("copyFail"); });
});

// How to pay: the amount, the account details and the QR picture from the desk.
function payBox(final, estimate, code, ref){
  const D = T[lang==="am"?"am":"en"];
  const amt = final ? `<p style="margin:0 0 8px"><b>${esc(D.payNow(fmt(final)))}</b></p>` : `<p class="small" style="margin:0 0 8px;font-size:15px">${esc(D.payWait(fmt(estimate||0)))}</p>`;
  const has = S.pay_info || S.pay_qr;
  return `<h3>${esc(t("payT"))}</h3>${amt}${S.pay_info ? `<div style="white-space:pre-wrap;font-weight:600">${esc(S.pay_info)}</div>` : ""}`
    + (S.pay_qr ? `<img src="${esc(W.fileUrl(S.pay_qr))}" alt="QR" style="width:200px;max-width:100%;background:#fff;border-radius:10px;padding:8px;margin-top:10px;display:block">` : "")
    + `<p class="small" style="margin:10px 0 0">${esc(has ? t("payProof") : t("payNone"))}</p>`
    + (final && code ? refBox(code, ref) : "");
}
// The box where buyers type the transaction number after they pay. It goes to the order, and you check it on the desk.
function refBox(code, ref){
  const D = T[lang==="am"?"am":"en"];
  if (ref) return `<div class="refok"><p style="margin:0">${esc(D.refSent(ref))}</p><button type="button" class="ghost" data-ref-edit>${esc(t("refChange"))}</button></div>`;
  return `<form class="reff" data-code="${esc(code)}"><label for="refin">${esc(t("refT"))}</label>`
    + `<div class="refrow"><input id="refin" name="ref" maxlength="40" autocomplete="off" placeholder="${esc(t("refPh"))}"><button type="submit" class="p">${esc(t("refB"))}</button></div>`
    + `<p class="err" data-referr></p></form>`;
}
document.addEventListener("submit", async e => {
  const f = e.target.closest("form.reff"); if (!f) return;
  e.preventDefault();
  const ref = f.ref.value.trim().replace(/\s+/g, " "), err = f.querySelector("[data-referr]"), b = f.querySelector("button");
  err.textContent = "";
  if (ref.replace(/\W/g, "").length < 6) { err.textContent = t("refShort"); return; }
  b.disabled = true;
  try { await W.sendPayRef(f.dataset.code, ref); await track(f.dataset.code); }
  catch(x) { err.textContent = t("fail"); console.error(x); b.disabled = false; }
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ref-edit]"); if (!b || !lastTrack) return;
  b.closest(".refok").outerHTML = refBox(lastTrack.code, "");
  const i = document.querySelector("#refin"); if (i) i.focus();
});
// Reviews. A buyer can review a delivered order. It shows on Home only after staff approve it on the desk.
const starLine = n => "★".repeat(n) + "☆".repeat(5 - n);
function revBox(d, edit){
  const r = d.review;
  if (r && !edit) return `<p style="margin:0"><span class="stars" aria-label="${r.stars} ${esc(t("rvStars"))}">${starLine(r.stars)}</span> ${esc(t(r.approved ? "rvDone" : "rvWait"))}</p>${r.approved ? "" : `<button type="button" class="ghost" data-rv-edit>${esc(t("rvEdit"))}</button>`}`;
  return `<form id="rvf" data-code="${esc(d.code)}"><h2>${esc(t("rvAsk"))}</h2>
    <div class="starpick" role="radiogroup" aria-label="${esc(t("rvStars"))}">${[1,2,3,4,5].map(n => `<label><input type="radio" name="rvs" value="${n}"${r && r.stars === n ? " checked" : ""}><span aria-hidden="true">★</span><span class="vh">${n} ${esc(t("rvStars"))}</span></label>`).join("")}</div>
    <textarea id="rvb" maxlength="300" rows="3" aria-label="${esc(t("rvBody"))}" placeholder="${esc(t("rvBody"))}"></textarea>
    <input id="rvn" maxlength="40" autocomplete="given-name" aria-label="${esc(t("rvName"))}" placeholder="${esc(t("rvName"))}">
    <p class="err" id="rverr"></p><button class="p" type="submit">${esc(t("rvSend"))}</button></form>`;
}
document.addEventListener("submit", async e => {
  const f = e.target.closest("#rvf"); if (!f) return; e.preventDefault();
  const stars = +(f.querySelector('input[name="rvs"]:checked') || {}).value || 0, err = f.querySelector("#rverr"), b = f.querySelector("button[type=submit]");
  if (!stars) { err.textContent = t("rvPick"); return; }
  b.disabled = true;
  try { await W.submitReview(f.dataset.code, stars, f.querySelector("#rvb").value.trim(), f.querySelector("#rvn").value.trim()); await track(f.dataset.code); }
  catch(x) { err.textContent = t("fail"); console.error(x); b.disabled = false; }
});
document.addEventListener("click", e => { if (e.target.closest("[data-rv-edit]") && lastTrack) $("#trev").innerHTML = revBox(lastTrack, true); });
var revList = [];
async function loadReviews(){ try { revList = await W.reviews(); } catch(e) { console.error(e); } drawReviews(); }
function drawReviews(){
  const rs = revList || [];
  $("#rvrow").innerHTML = rs.slice(0, 12).map(r => `<figure class="rv"><div class="stars" aria-label="${r.stars} ${esc(t("rvStars"))}">${starLine(r.stars)}</div>${r.body ? `<p>${esc(r.body)}</p>` : ""}<figcaption>${esc(r.name || t("rvAnon"))}${(r.shops||[]).length ? " · " + esc(r.shops.map(x => ALIAS[x]||x).join(", ")) : ""}</figcaption></figure>`).join("");
  $("#revs").classList.toggle("hide", !rs.length);
}
const when = ts => { const d = new Date(ts); return isNaN(d) ? "" : d.toLocaleString(lang==="am" ? "am-ET" : "en-GB", {weekday:"short", day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"}); };
function showTrack(d){
  lastTrack = d;
  if (!d) {
    $("#tinfo").innerHTML = `<p class="err">${esc(t("notFound"))}</p>`; $("#tbox").classList.add("hide"); $("#tcode").classList.add("hide");
    $("#ttitle").textContent = t("trackT"); $("#tmeta").textContent = t("trackL"); return;
  }
  $("#tinfo").innerHTML = ""; $("#tbox").classList.remove("hide"); remember(d.code);
  const st = W.STEPS[d.step], shops = [...new Set((d.items||[]).map(i => ALIAS[i.shop]||i.shop))].join(", "), times = d.step_times || {};
  // 1. Big title and the line under it
  $("#ttitle").textContent = D().titleS[d.step] || L(st.en[0], st.am[0]);
  $("#tmeta").textContent = `${d.item_count || ""} ${t(d.item_count==1?"item1":"items")} · ${shops}${d.final_price ? ` · ${t("price")}: ${fmt(d.final_price)} ${t("birr")}` : ""}`;
  $("#tcode").textContent = d.code; $("#tcode").classList.remove("hide");
  // 2. Navy card: status, the plane between Bangkok and Addis, the bag date
  $("#tstatus").textContent = L(st.en[0], st.am[0]);
  const p = d.step / (W.STEPS.length - 1), pos = `calc(${p} * (100% - 30px) + 15px)`;
  $("#tbar").style.width = pos; $("#tplane").style.left = pos;
  const bc = S.bag_close ? new Date(S.bag_close + "T23:59:59") : null, day = x => x.toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {weekday:"short", day:"numeric", month:"short"});
  if (d.step >= 3) { $("#tbagL").textContent = t("arrL"); $("#tbag").textContent = times[3] ? day(new Date(times[3])) : "✓"; }
  else { $("#tbagL").textContent = t("bagL"); $("#tbag").textContent = bc && bc >= new Date() ? day(bc) : t("bagTbc"); }
  $("#tnext").textContent = t("nextS")[d.step] || "";
  $("#tupd").textContent = d.updated_at ? `${t("upd")}: ${when(d.updated_at)}` : "";
  $("#tnote").textContent = d.note || ""; $("#tnote").classList.toggle("hide", !d.note);
  $("#tpay").innerHTML = d.deposit_paid === false ? payBox(d.final_price, d.estimate, d.code, d.pay_ref) : d.deposit_paid ? `<p style="margin:0">${esc(t("payDone"))}</p>` : "";
  $("#tpay").classList.toggle("hide", d.deposit_paid == null);
  $("#tcopy").dataset.code = d.code;
  const delivered = d.step === W.STEPS.length - 1;
  $("#trev").innerHTML = delivered ? revBox(d) : ""; $("#trev").classList.toggle("hide", !delivered);
  // 3. Activity, newest first: the step now, then the done steps, and at the bottom where it ends (Ready in Addis)
  const last = W.STEPS.length - 1, order = [d.step, ...Array.from({length: d.step}, (_, k) => d.step - 1 - k)];
  if (d.step < last) order.push(last);
  $("#steps").innerHTML = order.map(i => {
    const s = W.STEPS[i], ps = d.photos.filter(p => p.step === i), cls = i < d.step ? "done" : i === d.step ? "now" : "up";
    const icon = cls === "done" ? "check" : cls === "now" ? "box" : "clock";
    const tm = i <= d.step && times[i] ? when(times[i]) : i === d.step + 1 ? t("next") : "";
    return `<li class="${cls}"><span class="dot"><svg class="ic" aria-hidden="true"><use href="#i-${icon}"/></svg></span><div><h3>${esc(L(s.en[0], s.am[0]))}</h3><div class="when">${esc(tm)}</div><div class="small">${esc(L(s.en[1], s.am[1]))}</div>${ps.length ? `<div class="pics">${ps.map(p=>`<a href="${esc(p.url)}" target="_blank" rel="noopener"><img src="${esc(p.url)}" alt="" loading="lazy"></a>`).join("")}</div>` : i === d.step ? `<div class="when">${esc(t("noPhoto"))}</div>` : ""}</div></li>`;
  }).join("");
}
// Codes this phone ordered or tracked, so buyers find them again without writing them down.
function mine(){ try { return JSON.parse(localStorage.getItem("wiz-mine")) || []; } catch(e){ return []; } }
function remember(code){ const m = [code, ...mine().filter(c => c !== code)].slice(0, 8); try { localStorage.setItem("wiz-mine", JSON.stringify(m)); } catch(e){} renderMine(); }
function renderMine(){
  const m = mine(), html = m.length ? `<span class="small" style="align-self:center">${esc(t("mineT"))}</span>` + m.map(c => `<button type="button" data-code="${esc(c)}">${esc(c)}</button>`).join("") : "";
  $("#recent").innerHTML = html;
  $("#mine").innerHTML = m.length ? `<a href="#${esc(m[0])}" class="btn">${esc(L("Track my order", "ትዕዛዜን ልከታተል"))} ${esc(m[0])}</a>` : ""; $("#mine").classList.toggle("hide", !m.length);
  $("#accl").innerHTML = m.length ? m.map(c => `<a class="acco" href="#${esc(c)}"><span class="ici"><svg class="ic" aria-hidden="true"><use href="#i-box"/></svg></span><span><b>${esc(c)}</b><span class="small">${esc(t("tapTrack"))}</span></span><svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg></a>`).join("") : `<p class="empty">${esc(t("accNone"))}</p>`;
}
$("#recent").addEventListener("click", e => { const b = e.target.closest("button[data-code]"); if (b) location.hash = "#" + b.dataset.code; });
$("#tcopy").addEventListener("click", () => {
  const url = location.href.split("#")[0].split("?")[0] + "#" + $("#tcopy").dataset.code;
  navigator.clipboard.writeText(url).then(() => { $("#tcn").textContent = t("copied"); }, () => { $("#tcn").textContent = url; });
});
$("#sgo").addEventListener("click", () => go("estimate"));
async function track(code){
  code = (code||"").trim().toUpperCase(); if (!code) return;
  $("#code").value = code;
  try { showTrack(await W.track(code)); } catch(e) { $("#tinfo").innerHTML = `<p class="err">${esc(t("fail"))}</p>`; console.error(e); }
}
$("#tf").addEventListener("submit", e => { e.preventDefault(); const c = $("#code").value.trim().toUpperCase(); if (!c) return; if (location.hash === "#" + c) track(c); else location.hash = "#" + c; });

// The 4 screens. The part of the address after # says which screen shows:
// #shop, #estimate, #track, #account, or an order code like #WIZ-AB12C (opens Track with that order).
const VIEWS = {shop:"v-shop", products:"v-prod", estimate:"v-est", track:"v-track", account:"v-acc"}, TABS = {shop:"shop", products:"prod", estimate:"est", track:"track", account:"acc"};
let view = "shop";
const go = v => { if (location.hash === "#" + v) route(); else location.hash = "#" + v; };
function route(){
  const h = decodeURIComponent(location.hash.slice(1)), q = new URLSearchParams(location.search).get("track");
  let v = "shop", code = "", spot = null;
  if (VIEWS[h]) v = h;
  else if (/^WIZ-/i.test(h)) { v = "track"; code = h; }
  else if (!h && q) { v = "track"; code = q; }
  else if (h) { const el = document.getElementById(h); if (el && $("#v-shop").contains(el)) spot = el; }  // a link to a part of the Shop screen, like #shops
  view = v;
  Object.entries(VIEWS).forEach(([k, id]) => $("#" + id).classList.toggle("hide", k !== v));
  document.querySelectorAll("nav.tabs a").forEach(a => { if (a.dataset.v === TABS[v]) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  calc();
  if (spot) spot.scrollIntoView(); else scrollTo(0, 0);
  if (code) track(code);
}
addEventListener("hashchange", route);
$("#cchips").addEventListener("click", e => { const b = e.target.closest("button[data-c]"); if (b) { catSel = b.dataset.c; brandSel = ""; renderCat(); } });
$("#bchips").addEventListener("click", e => { const b = e.target.closest("button[data-b]"); if (b) { brandSel = b.dataset.b; renderCat(); } });
// A tap on a Home card opens the Products screen at that item
$("#crow").addEventListener("click", e => { const a = e.target.closest("a[data-p]"); if (!a) return; e.preventDefault(); catSel = "all"; renderCat(); go("products"); setTimeout(() => $("#p" + a.dataset.p)?.scrollIntoView({block:"center"}), 60); });
// Products: "Order this" puts the item on the order form, then opens the price screen to add size and colour
$("#cgrid").addEventListener("click", e => {
  const b = e.target.closest("button[data-p]"); if (!b) return;
  const p = (W.products ? W.products() : [])[+b.dataset.p]; if (!p) return;
  if ($("#market").value !== (p.market || "th")) { $("#market").value = p.market || "th"; $("#market").dispatchEvent(new Event("change")); }
  if (items.length >= 30) return;
  items = items.filter(it => it.link || it.price);
  items.push({shop: p.shop, link: p.link || "", price: String(p.price), qty: 1, size: p.size || "s", note: ""});
  renderItems(); calc(); go("estimate");
  setTimeout(() => $("#items").querySelectorAll('input[data-k="note"]')[items.length-1]?.focus(), 60);
});
// Fix 4: "See the 6 quick checks" opens the checks box and scrolls to it
$("#toGuide").addEventListener("click", e => { e.preventDefault(); const g = $("#guide"); g.open = true; g.scrollIntoView({behavior:"smooth", block:"start"}); });

(async () => {
  if (!W.live) $("#demo").classList.remove("hide");
  try { S = await W.settings(); } catch(e) { console.error(e); }
  if (!S || !S.markets) { $("#ferr").textContent = t("fail"); S = {service:700, fee_s:0, fee_m:800, fee_l:2300, bulk:[], partners:[], markets:[{id:"th",name:"Thailand",am:"ታይላንድ",cur:"THB",mult:7.75,delivery:500,open:true,shops:["Lazada","Shopee","Shein","Temu"]}]}; }
  $("#market").innerHTML = ""; renderMarkets();
  items = [];
  applyLang(); renderMine(); route(); loadReviews();
})();
}
