{
const W = window.WIZ, $ = s => document.querySelector(s), esc = W.esc, fmt = W.fmt;
const T = {
 am: {
  demo:"የሙከራ ገጽ፦ ዳታቤዙ እስኪገናኝ ድረስ ትዕዛዞች በዚህ ብራውዘር ብቻ ይቀመጣሉ።",
  nTrack:"ይከታተሉ",
  h1:"ዓለምን ይሸምቱ፣ በብር ይክፈሉ",
  s3:"የእርስዎ መረጃ",
  sgo:"አሁን ይዘዙ", statusL:"የትዕዛዝ ሁኔታ", tcopy:"የመከታተያ ሊንኩን ኮፒ ያድርጉ", task:"በቴሌግራም ይጠይቁ", mineT:"ትዕዛዞችዎ፦", upd:"መጨረሻ የተቀየረው",
  nextL:["ቀጣይ፦ ሱቁ እቃዎችዎን ያዘጋጃል።","ቀጣይ፦ ሱቁ እቃዎችዎን አሽጎ ለWIZ ያስረክባል።","ቀጣይ፦ WIZ እቃዎችዎን ከሱቁ ይወስዳል።","ቀጣይ፦ ለመረከብ ወይም ለማድረስ እናገኝዎታለን።","ትዕዛዝዎ ዝግጁ ነው። ለመረከብ ወይም ለማድረስ @WIZ_MARKET ያናግሩ።"], rShop:"ሱቅ", rYou:"እርስዎ", nextS:["ቀጣይ፦ እቃዎችዎን ገዝተን ባንኮክ ወደሚገኘው WIZ ይመጣሉ።","ቀጣይ፦ አረጋግጠን ወደ አዲስ አበባ ለመላክ እናሽጋቸዋለን።","ቀጣይ፦ እቃዎችዎ ወደ አዲስ አበባ ይላካሉ።","ቀጣይ፦ ለመረከብ ወይም ለማድረስ እናገኝዎታለን።","ትዕዛዝዎ ዝግጁ ነው። ለመረከብ ወይም ለማድረስ @WIZ_MARKET ያናግሩ።"],
  lQty:"ብዛት",
  sH1a:"ኦሪጅናል ብራንዶችና የታመኑ ሱቆች።", sH1b:"በብር ይክፈሉ።", sLead2:"እያንዳንዱ ሱቅ ዋጋውን በብር ያስቀምጣል። ከመክፈልዎ በፊት ትዕዛዝዎን እናረጋግጥልዎታለን።",
  mMe:"ለራሴ", mMeD:"አንድ ወይም ጥቂት እቃ", mWs:"በጅምላ", wsMinD:n=>`ለመሸጥ ${n} እና ከዚያ በላይ`,
  wsNote:"ለመሸጥ የሚፈልጉትን እቃዎች ይጨምሩ፣ ከዚያ ዋጋ ይጠይቁ። በቴሌግራም በአንድ እቃ ዝቅ ያለ ዋጋ እንልክልዎታለን።",
  qL:"እቃ ይፈልጉ", qPh3:"Nike፣ ቀሚስ፣ ቦርሳ ይፈልጉ…", toTop:"ወደ ላይ ይመለሱ", catNone3:"እስካሁን የሚመሳሰል የለም። ሌላ ቃል ይሞክሩ።",
  tShop2:"ሱቅ", tWs:"ጅምላ", sgo3:"ይዘዙ", catBtn2:"ወደ ቦርሳ ጨምር", catAdded:"ተጨምሯል ✓",
  wsT:"የጅምላ ዋጋ ጥያቄ", wsH:"ለመሸጥ ነው የሚገዙት?", wsLead:n=>`${n} ወይም ከዚያ በላይ እቃ ሲያዙ የአንዱ ዋጋ ይቀንሳል። ከሱቁ እቃ ይምረጡ ወይም ሊንክ ይለጥፉ፣ ከዚያ ይህንን ጥያቄ ይላኩ። ዋጋዎን በቴሌግራም እንልክልዎታለን።`,
  wsPick:"ከሱቁ ይምረጡ", wsBiz:"የንግድዎ መረጃ",
  lBiz:"የሱቅ ወይም የንግድ ስም", lWNote:"የሚፈልጉት (መጠን፣ ቀለም፣ መቼ)", wsSend:"የጅምላ ዋጋዬን ጠይቅ", wsNoPay:"አሁን ክፍያ የለም። መጀመሪያ ዋጋ እንልክልዎታለን።",
  wDoneB:"ጥያቄዎ ደርሷል", wDoneT:"ጥያቄዎ ደርሶናል። ኮድዎ፦", wDoneL:"ይህንን መልዕክት ኮፒ አድርገው በቴሌግራም ለ @WIZ_MARKET ይላኩ። በአንድ እቃ ያለውን ዋጋ እዚያ እንልክልዎታለን።",
  wsBtn:"ወደ ጥያቄ ጨምር", wsIn:"በጥያቄዎ ውስጥ አለ ✓", wsEach:b=>`መደበኛ ዋጋ፦ አንዱ ${b} ብር`, wsAsk:"የጅምላ ዋጋውን ይጠይቁን",
  wsCount:n=>`በጥያቄዎ ውስጥ ${n} እቃ`, wsGo:"ዋጋ ጠይቅ", wsNeed:(n,h)=>`ጅምላ ከ${n} እቃ ይጀምራል። አሁን ${h} አለዎት።`,
  wsEmpty:"የጥያቄ ዝርዝርዎ ባዶ ነው። ከሱቁ እቃ ይምረጡ።",
  wsUsual2:a=>`በሱቆቹ መደበኛ ዋጋ ${a} ብር ይሆናል። የጅምላ ዋጋዎ ከዚህ ያንሳል።`,
  wsMsg:"የጅምላ ጥያቄ", wsPieces:"እቃ", wsNoteL:"ማስታወሻ",
  revT:"የገዢዎች አስተያየት", rvAsk:"እቃዎ ደርሷል። እንዴት ነበር?", rvStars:"ኮከቦች", rvBody:"አጭር አስተያየት (አማራጭ)", rvName:"ስምዎ (አማራጭ፣ የመጀመሪያ ስም ብቻ)", rvSend:"አስተያየት ላክ", rvPick:"እባክዎ ኮከብ ይምረጡ።", rvWait:"እናመሰግናለን! አስተያየትዎ ካየነው በኋላ ይታያል።", rvDone:"እናመሰግናለን! አስተያየትዎ በገጹ ላይ ይታያል።", rvEdit:"አስተያየቴን ልቀይር", rvAnon:"የWIZ ገዢ", termsL:"ደንቦችና ግላዊነት", termsL2:"ትዕዛዝ እንዴት እንደሚሰራ", proofT:"የደረሱ እውነተኛ ትዕዛዞች", catSold:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} ተሽጧል`, catRev:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} ግምገማዎች`, catPhotos:"የገዢዎች ፎቶ አለው", catAddis:"አዲስ አበባ ሱቆች፦ ወደ", cAll:"ሁሉም", cDress:"ቀሚሶች", cSet:"ሙሉ ልብሶች", cSleep:"የመኝታ ልብስ", cBeauty:"ውበት", cBag:"ቦርሳዎች", cShoes:"ጫማዎች", cSport:"የስፖርት ልብስ", cBrands:"ብራንዶች", cBrandAll:"ሁሉም ብራንዶች", storeD:(b,s)=>`የ${b} ይፋዊ ሱቅ በ${s} ላይ። WIZ ከዚህ ሱቅ እቃዎችን መርጦ ወደ አዲስ አበባ ያመጣል። WIZ የ${b} አካል አይደለም።`, storeAll:"ሁሉም ሱቆች", stTabP:"እቃዎች", stTabR:n=>`አስተያየቶች (${n})`, stI:"እቃዎች", stS:s=>`የ${s} ደረጃ`, stW:"የWIZ አስተያየቶች", stNew:"እስካሁን የለም", stRvNone:"ለዚህ ሱቅ እስካሁን የWIZ ገዢዎች አስተያየት የለም። ገዢዎች እቃው ከደረሳቸው በኋላ አስተያየት መስጠት ይችላሉ።", stShopSum:(s,a,n)=>`በ${s} ላይ፦ ${a} ኮከብ ከ${n} ደረጃዎች። እያንዳንዱ የእቃ ገጽ ወደ አስተያየቶቹ ይወስዳል።`, stWizD:"WIZ እነዚህን እቃዎች በታይላንድ ካሉ የታመኑ ሱቆች ይመርጣል።", stQ:"በዚህ ሱቅ ውስጥ ይፈልጉ", itBack:"ተመለስ", itSold:"ሻጭ", arrive:n=>`በ${n} ${n===1 ? "ቀን" : "ቀናት"} ገደማ ይደርሳል`, arriveS:n=>`በ${n} ${n===1 ? "ቀን" : "ቀናት"} ይደርሳል`, fromM:m=>`ከ${m}`, bagGo:"ቦርሳዎን ይክፈቱ", itVisit:"ሱቁን ይጎብኙ", itMore:"ከዚህ ሱቅ ተጨማሪ", itNone:"ይህ እቃ አሁን በሱቁ ውስጥ የለም።", itShopRevT:s=>`የ${s} ገዢዎች አስተያየት`, itShopRevD:s=>`እነዚህ WIZ እቃውን ከሚገዛበት ከ${s} የመጡ ናቸው።`, itRead:s=>`አስተያየቶቹን በ${s} ላይ ያንብቡ`, itWiz:"WIZ Market", wizRev:(a,n)=>`${a} · ${n} የWIZ ገዢዎች አስተያየት`, pkrvT:"የWIZ ገዢዎች አስተያየት", pkrvNone:"እስካሁን የWIZ ገዢዎች አስተያየት የለም። ገዢዎች እቃው ከደረሳቸው በኋላ አስተያየት መስጠት ይችላሉ።", tprT:"እያንዳንዱን እቃ ይገምግሙ", tprD:"ኮከቦችዎ ሌሎች ገዢዎችን ይረዳሉ። WIZ ካየው በኋላ በእቃው ላይ ይታያሉ።", tprSend:"ላክ", brandOff:b=>`ይፋዊ የ${b} ሱቅ`, orig:"ኦሪጅናል", brandD:"ከብራንዱ ይፋዊ ሱቅ ብቻ። ኦሪጅናል ነው።", catSeen:"ዋጋ የታየው", catOpen:"በሱቁ ይመልከቱ", msgT:"መልዕክቶች", msgEmpty:"ስለ መጠን፣ ስለ ማድረስ ወይም ስለ ሌላ ነገር ይጠይቁ። መልሱ እዚህ ይታያል።", msgYou:"እርስዎ", msgWiz:"የWIZ ቡድን", msgTo:"ለ", msgPh:"መልዕክት ይጻፉ", msgSend:"ላክ", msgHint:"ሱቅ የሚያየው ለሱ የተላከውን መልዕክት ብቻ ነው።", msgTg:c=>`ፈጣን መልስ ከፈለጉ በቴሌግራም @WIZ_MARKET ላይ ኮድዎን ${c} ይዘው ይጻፉ።`, msgSignIn:"ይህን ትዕዛዝ የሰጡት ገብተው ከሆነ፣ እዚህ ለሱቁ መልዕክት ለመጻፍ ይግቡ።", msgSignB:"ይግቡ", msgCheck:"መልስ ካለ ይመልከቱ", fitQ:"መጠኑ እንዴት ነው? (አማራጭ)", fitS:"ያንሳል", fitT:"ልክ ነው", fitL:"ይበልጣል", fitSum:(f,k,n)=>`መጠን፦ ከ${n} ገዢዎች ${k}ቱ «${f}» ይላሉ`,
  add:"+ በእጅ አንድ ይጨምሩ", remove:"ያስወግዱ", item:"እቃ",
  tot:"አዲስ አበባ ድረስ", birr:"ብር",
  est2:"እያንዳንዱ ሱቅ ዋጋውን ራሱ ያስቀምጣል። ከመክፈልዎ በፊት WIZ ትዕዛዝዎን ያረጋግጥልዎታል።", sTot:"ጠቅላላ", noItems2:"ቦርሳዎ ባዶ ነው። ከሱቁ እቃ ይምረጡ።", needItem:"ቦርሳዎ ባዶ ነው። መጀመሪያ ከሱቁ እቃ ይጨምሩ።", goneItem:"በቦርሳዎ ያለ አንድ እቃ ከሱቁ ተነስቷል። ያስወግዱትና እንደገና ይሞክሩ።",
  lName:"ስምዎ", lPhone:"ስልክ", lCity:"ከተማ", send:"ትዕዛዝ ይላኩ",
  doneT:"ትዕዛዝዎ ደርሶናል። ኮድዎ፦",
  doneL:"ይህንን መልዕክት ኮፒ አድርገው በቴሌግራም ለ @WIZ_MARKET ይላኩ። እቃዎቹን፣ የመጨረሻውን ዋጋና የመክፈያ መንገዱን እዚያ እናረጋግጣለን።",
  copy:"መልዕክቱን ኮፒ ያድርጉ", keep:"ኮድዎን ይያዙ። ትዕዛዝዎን ለመከታተል ያስፈልግዎታል።",
  other:"በሌላ ሱቅ ላይ ያዩት እቃ አለ? ሊንኩን ለ @WIZ_MARKET ይላኩ፤ ልናመጣው እንደምንችል እንነግርዎታለን።",
  trackT:"ትዕዛዝዎ የት ደረሰ?", trackL:"የትዕዛዝ ኮድዎን ያስገቡ። በየደረጃው የእቃዎ እውነተኛ ፎቶ አለ።", trackB:"ይከታተሉ",
  foot:"ከውጭ ከታመኑ ሱቆች፣ እስከ አዲስ አበባ",
  open:"ክፍት",
  needPhone:"ሙሉ ስልክ ቁጥርዎን ያስገቡ።",
  notFound:"በዚህ ኮድ ትዕዛዝ አልተገኘም። ኮዱን ደግመው ይመልከቱ።", done:"ተጠናቋል", now:"አሁን", next:"ቀጣይ", noPhoto:"ፎቶ በቅርቡ",
  price:"የመጨረሻ ዋጋ", copied:"ኮፒ ተደርጓል።", copyFail:"ጽሑፉን መርጠው ኮፒ ያድርጉ።", sending:"በመላክ ላይ…", fail:"አልተላከም። እንደገና ይሞክሩ።",
  bag:"ቀጣዩ ጭነት ወደ አዲስ አበባ፦ ትዕዛዝ የሚዘጋው", days:(a,b)=>`ከተላከ በኋላ ከ${a} እስከ ${b} ቀናት ውስጥ አዲስ አበባ ይደርሳል።`, whenT:"ከውጭ የሚመጡ እቃዎች መቼ ይደርሳሉ?", payT:"እንዴት እንደሚከፍሉ", payWait:a=>`ግምታዊ ዋጋ፦ ${a} ብር ገደማ። የመጨረሻውን ዋጋ በቴሌግራም እስክናረጋግጥልዎ ድረስ አይክፈሉ።`, payNow:a=>`የሚከፍሉት የመጨረሻ ዋጋ፦ ${a} ብር`, payProof:"ከከፈሉ በኋላ የክፍያውን ስክሪንሾት ከትዕዛዝ ኮድዎ ጋር ለ @WIZ_MARKET ይላኩ።", payNone:"የመክፈያ መንገዱን በቴሌግራም እንልክልዎታለን።", payDone:"ክፍያዎ ደርሶናል። እናመሰግናለን!", refT:"ከፍለዋል? የክፍያውን ቁጥር (Transaction ID) እዚህ ያስገቡ", refPh:"ለምሳሌ ከቴሌብር ወይም ከባንክ መልዕክት የመጣው ቁጥር", refB:"ላክ", refSent:a=>`የክፍያ ቁጥርዎ ${a} ደርሶናል። አረጋግጠን ክፍያዎን እናፀድቃለን።`, refChange:"ቁጥሩን ይቀይሩ", refShort:"እባክዎ ሙሉውን ቁጥር ያስገቡ።", items:"እቃዎች", item1:"እቃ",
  hBadge:"እስከ ኢትዮጵያ እናደርሳለን",
  askT:"ጥያቄ አለዎት? በቴሌግራም ያናግሩን",
  phH:"ትዕዛዝዎን ለማረጋገጥ በዚህ ቁጥር እንደውላለን ወይም በቴሌግራም እንጽፍልዎታለን።", less:"ቀንስ", more:"ጨምር",
  pkColor:"ቀለም", pkSize:"መጠን", pkSold:"አልቋል", pkPick:"ቀለምና መጠን ይምረጡ", pkPickC:"ቀለም ይምረጡ", pkPickS:"መጠን ይምረጡ", pkChart:"መጠኖቹ የብራንዱን ሰንጠረዥ ይከተላሉ (US፣ UK ወይም EU)። ሲደርሰን እናረጋግጣለን።", pkChart2:"መጠኖቹ የሻጩ ናቸው። ሲያዝዙ ክምችቱን እንደገና እናረጋግጣለን።", pkClose:"ዝጋ", myBagT:"ቦርሳዎ", myBagL:"ቀለሙንና መጠኑን አይተው ትዕዛዝዎን ያስገቡ።", moreShop:"ከሱቁ ተጨማሪ ይምረጡ", each:"አንዱ",
  doneB:"ትዕዛዝ ደርሷል",
  birrU:"ብር", obTot:"ጠቅላላ", obarN2:"ከመክፈልዎ በፊት ትዕዛዝዎን እናረጋግጥልዎታለን።",
  trT:"ትዕዛዝ መከታተያ", bagL:"ቀጣዩ ጭነት ወደ አዲስ አበባ", arrL:"አዲስ አበባ የደረሰው", bagTbc:"ቀኑ በቅርቡ ይገለጻል", actT:"የትዕዛዙ ሂደት", helpT:"በዚህ ትዕዛዝ ላይ እርዳታ ይፈልጋሉ?",
  accT:"መለያ", sellT2:"የሻጮች ማዕከል", sellL2:"በWIZ ይሽጡ፦ ያመልክቱ፣ እቃዎችዎን በብር ዋጋ ያስገቡ፣ ትዕዛዞችዎን ይመልከቱ። እያንዳንዱን ሱቅና እቃ አስቀድመን እናረጋግጣለን።", myT:"ትዕዛዞችዎ", accNone:"በዚህ ስልክ ላይ እስካሁን ትዕዛዝ የለም።", sellH:"በWIZ መሸጥ", appT:"WIZን በስልክዎ ላይ ያስቀምጡ", appD:"WIZን በስልክዎ መነሻ ገጽ ላይ እንደ መተግበሪያ ምልክት ያስቀምጡ። እንደ መተግበሪያ ሙሉ ገጽ ይከፈታል፤ ከመተግበሪያ መደብር ማውረድ አያስፈልግም።", appB:"በመነሻ ገጽ ላይ አስቀምጥ", appI1:"በSafari ውስጥ ከታች ያለውን የማጋሪያ (Share) ቁልፍ ይንኩ።", appI2:"“Add to Home Screen” ን ይንኩ፣ ከዚያ Add ን ይንኩ።", appA1:"የአሳሽዎን ምናሌ ይክፈቱ (ከላይ ያለው ⋮)።", appA2:"“Add to Home screen” ወይም “Install app” ን ይንኩ።", tapTrack:"ለመከታተል ይንኩ",
  staffL:"የWIZ ሰራተኞች፦ የትዕዛዝ ዴስክ", tTrack:"መከታተያ", tAcc:"መለያ",
  titleL:["ትዕዛዝዎ ደርሶናል።","ሱቁ እቃዎችዎን እያዘጋጀ ነው።","እቃዎችዎ ታሽገዋል።","እቃዎችዎ WIZ ጋር ደርሰዋል።","ትዕዛዝዎ ዝግጁ ነው።"], titleS:["ትዕዛዝዎ ደርሶናል።","እቃዎችዎ ባንኮክ ደርሰዋል።","እቃዎችዎ ታሽገዋል።","እቃዎችዎ አዲስ አበባ ደርሰዋል።","ትዕዛዝዎ ዝግጁ ነው።"],
  bulk:(tiers,w)=>tiers.map(t=>`${t.min}+ እቃዎች፦ ${t.off}% ቅናሽ`).join(" · ") + (w?` · ሱቆችና ነጋዴዎች ${w}+ እቃ ሲያዙ ለጅምላ ዋጋ @WIZ_MARKET ያናግሩ።`:"")
 },
 en: {
  wsMinD:n=>`${n}+ pieces to resell`, wsLead:n=>`Order ${n} or more pieces and pay less for each one. Pick items in the shop or paste links, then send this request. We reply on Telegram with your price.`,
  pkColor:"Colour", pkSize:"Size", pkSold:"sold out", pkPick:"Choose a colour and size", pkPickC:"Choose a colour", pkPickS:"Choose a size", pkChart:"Sizes follow the brand's chart (US, UK or EU). We check stock again when you order.", pkChart2:"Sizes are the seller's own. We check stock again when you order.", pkClose:"Close", myBagT:"Your bag", myBagL:"Check the colour and size, then place your order.", each:"each",
  catBtn2:"Add to bag", catAdded:"Added ✓", wsBtn:"Add to quote", wsIn:"In your quote ✓", wsEach:b=>`Normal price: ${b} birr each`, wsAsk:"Ask us for the wholesale price",
  wsCount:n=>`${n} piece${n==1?"":"s"} in your quote`, wsGo:"Ask for price", wsNeed:(n,h)=>`Wholesale starts at ${n} pieces. You have ${h}.`,
  wsEmpty:"Your quote list is empty. Pick items in the shop.",
  wsUsual2:a=>`At the shops' normal prices these come to ${a} birr. Your wholesale price will be lower.`,
  wsMsg:"wholesale request", wsPieces:"pieces", wsNoteL:"Note",
  arrL:"Arrived in Addis", bagTbc:"Date coming soon", accNone:"No orders on this phone yet.", tapTrack:"Tap to track",
  titleL:["We got your order.","The shop is getting your items ready.","Your items are packed.","WIZ has your items.","Your order is ready."], titleS:["We got your order.","Your items are in Bangkok.","Your items are packed.","Your items are in Addis.","Your order is ready."],
  open:"Open now",
  remove:"Remove", item:"Item", noItems2:"Your bag is empty. Pick items in the shop.", needItem:"Your bag is empty. Add an item from the shop first.", goneItem:"An item in your bag was taken off the shop. Remove it and try again.", less:"Less", more:"More", mineT:"Your orders:", upd:"Last updated",
  nextL:["Next: the shop gets your items ready.","Next: the shop packs your items for WIZ to collect.","Next: WIZ collects your items from the shop.","Next: we contact you to pick up or deliver.","Your order is ready. Message @WIZ_MARKET to pick it up or get it delivered."], rShop:"Shop", rYou:"You", nextS:["Next: we buy your items and they travel to WIZ in Bangkok.","Next: we check them and pack them to ship to Addis.","Next: your items are shipped to Addis Ababa.","Next: we contact you to pick up or deliver.","Your order is ready. Message @WIZ_MARKET to pick it up or get it delivered."], lQty:"Quantity",
  catSold:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} sold`, catRev:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} reviews`, catPhotos:"Buyer photos in reviews", catAddis:"In Addis shops: about", cAll:"All", cDress:"Dresses", cSet:"Sets", cSleep:"Sleepwear", cBeauty:"Beauty", cBag:"Bags", cShoes:"Shoes", cSport:"Sportswear", cBrands:"Brands", cBrandAll:"All brands", storeD:(b,s)=>`${b}'s own official store on ${s}. WIZ picks items from it and brings them to Addis. WIZ is not part of ${b}.`, storeAll:"All stores", stTabP:"Products", stTabR:n=>`Reviews (${n})`, stI:"Items", stS:s=>`${s} rating`, stW:"WIZ reviews", stNew:"None yet", stRvNone:"No WIZ buyer reviews for this store yet. Buyers can review an item after it reaches them.", stShopSum:(s,a,n)=>`On ${s}: ${a} stars from ${n} ratings. Each product page links to its reviews there.`, stWizD:"WIZ picks these items from trusted shops in Thailand.", stQ:"Search in this store", itBack:"Back", itSold:"Sold by", arrive:n=>`Arrives in about ${n} ${n===1 ? "day" : "days"}`, arriveS:n=>`${n} ${n===1 ? "day" : "days"} to arrive`, fromM:m=>`from ${m}`, bagGo:"Open your bag", itVisit:"Visit store", itMore:"More from this store", itNone:"This item is no longer in the shop.", itShopRevT:s=>`${s} buyer reviews`, itShopRevD:s=>`These are from ${s}, where WIZ buys this item.`, itRead:s=>`Read the reviews on ${s}`, itWiz:"WIZ Market", wizRev:(a,n)=>`${a} · ${n} WIZ buyer review${n===1?"":"s"}`, pkrvT:"WIZ buyer reviews", pkrvNone:"No WIZ buyer reviews yet. Buyers can review an item after it reaches them.", tprT:"Rate each item", tprD:"Your stars help other buyers. They show on the item after WIZ checks them.", tprSend:"Send", brandOff:b=>`Official ${b} store`, orig:"Original", brandD:"Only from the brand's own official store, so it's original.", catSeen:"Price checked", catOpen:"See it in the shop", msgT:"Messages", msgEmpty:"Ask about sizes, delivery or anything else. Replies show here.", msgYou:"You", msgWiz:"WIZ team", msgTo:"To", msgPh:"Type a message", msgSend:"Send", msgHint:"A shop sees only the messages sent to it.", msgTg:c=>`Faster answer? Message @WIZ_MARKET on Telegram with your code ${c}.`, msgSignIn:"Placed this order while signed in? Sign in to message the shop here.", msgSignB:"Sign in", msgCheck:"Check for replies", fitQ:"How does the size fit? (optional)", fitS:"Runs small", fitT:"True to size", fitL:"Runs large", fitSum:(f,k,n)=>`Size: ${k} of ${n} buyers say "${f}"`,
  needPhone:"Add your full phone number.",
  notFound:"No order found with that code. Check it and try again.", done:"Done", now:"Now", next:"Next", noPhoto:"Photo coming",
  price:"Final price", copied:"Copied.", copyFail:"Select the text and copy it.", sending:"Sending…", fail:"Not sent. Please try again.",
  bag:"Next shipment to Addis: orders close", days:(a,b)=>`It reaches Addis about ${a} to ${b} days after it ships.`, whenT:"When do items from abroad arrive?", payT:"How to pay", payWait:a=>`Estimate: about ${a} birr. Please wait until we confirm the final price on Telegram before you pay.`, payNow:a=>`Final price to pay: ${a} birr`, payProof:"After you pay, send a screenshot of the payment with your order code to @WIZ_MARKET.", payNone:"We'll send you how to pay on Telegram.", rvAsk:"Your order arrived. How was it?", rvStars:"stars", rvBody:"A short review (optional)", rvName:"Your name (optional, first name only)", rvSend:"Send review", rvPick:"Please pick the stars.", rvWait:"Thank you! Your review shows after we check it.", rvDone:"Thank you! Your review is on the site.", rvEdit:"Change my review", rvAnon:"WIZ buyer", payDone:"We received your payment. Thank you!", refT:"Paid? Type the transaction number here", refPh:"The number in your telebirr or bank message", refB:"Send", refSent:a=>`We got your transaction number ${a}. We'll check it and confirm your payment.`, refChange:"Change number", refShort:"Please type the full number.", items:"items", item1:"item",
  bulk:(tiers,w)=>tiers.map(t=>`${t.min}+ items: ${t.off}% off`).join(" · ") + (w?` · Shops and resellers ordering ${w}+ items: message @WIZ_MARKET for wholesale prices.`:"")}
};
// Short names for shops in old orders and reviews ("Shopee Mall" shows as Shopee).
const ALIAS = {"LazMall on Lazada":"Lazada", "Shopee Mall":"Shopee", "Amazon.ae":"Amazon", "Tmall":"Taobao"};
let lang = "en"; try { lang = localStorage.getItem("wiz-lang") || "en"; } catch(e){}
const EN = {}; document.querySelectorAll("[data-t]").forEach(e => { EN[e.dataset.t] = e.textContent; });
document.querySelectorAll("[data-tp]").forEach(e => { EN[e.dataset.tp] = e.placeholder; });
document.querySelectorAll("[data-ta]").forEach(e => { EN[e.dataset.ta] = e.getAttribute("aria-label"); });
const D = () => T[lang === "am" ? "am" : "en"];
const t = k => (lang === "am" ? T.am[k] : (T.en[k] ?? EN[k])) ?? T.en[k] ?? EN[k] ?? k;
const L = (en, am) => lang === "am" ? am : en;
let S, items = [], lastTrack = null;

function applyLang(){
  document.documentElement.lang = lang === "am" ? "am" : "en";
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll("[data-tp]").forEach(e => { e.placeholder = t(e.dataset.tp); });
  document.querySelectorAll("[data-ta]").forEach(e => { e.setAttribute("aria-label", t(e.dataset.ta)); });
  document.querySelectorAll("#lang [data-l]").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  renderItems(); renderInfo(); calc();
  if (lastTrack !== null) showTrack(lastTrack);
  drawReviews(); drawAcc(); drawOrders();
}
$("#lang").addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b || b.dataset.l === lang) return; lang = b.dataset.l; try { localStorage.setItem("wiz-lang", lang); } catch(e){}
  document.querySelectorAll("p.err").forEach(p => { p.textContent = ""; });  // old messages were in the other language
  applyLang(); });

// The bag: the items the buyer picked in the shop, each with its seller's price in birr.
function renderItems(){
  $("#items").innerHTML = !items.length ? `<p class="empty">${esc(t("noItems2"))}</p>` : items.map(shopRow).join("");
}
// The colour and size the buyer chose, as one line: "Colour: Black · Size: UK 8"
const optLine = it => [it.color && `${t("pkColor")}: ${it.color}`, it.fit && `${t("pkSize")}: ${it.fit}`].filter(Boolean).join(" · ");
// A shop item in the bag: photo, name, colour and size, price, quantity. No link or shop price to fill in.
function shopRow(it, i){
  const each = +it.birr || 0;
  return `<div class="item citem" data-i="${i}"><img src="${esc(it.img||"")}" alt="" width="72" height="72"><div class="cb">
    <b>${esc(L(it.name||"", it.am||it.name||""))}</b>
    ${optLine(it) ? `<span class="co">${esc(optLine(it))}</span>` : ""}
    <span class="cp">${fmt(each)} ${esc(t("birr"))} <small>${esc(t("each"))}</small></span>
    <div class="wrow"><div class="step"><button type="button" data-a="dec" aria-label="${esc(t("less"))}">−</button><input data-k="qty" type="number" min="1" step="1" inputmode="numeric" value="${esc(it.qty)}" aria-label="${esc(t("lQty"))}"><button type="button" data-a="inc" aria-label="${esc(t("more"))}">+</button></div>
    <button type="button" class="x" data-a="rm" aria-label="${esc(t("remove"))}"><svg class="ic" aria-hidden="true"><use href="#i-x"/></svg></button></div>
  </div></div>`;
}
$("#items").addEventListener("input", e => {
  const f = e.target.closest("[data-k]"); if (!f) return;
  const box = f.closest("[data-i]"), it = items[+box.dataset.i];
  it[f.dataset.k] = f.value;
  calc();
});
$("#items").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]"); if (!b) return; const i = +b.closest("[data-i]").dataset.i;
  if (b.dataset.a === "rm") items.splice(i, 1);
  if (b.dataset.a === "inc") items[i].qty = Math.min(99, (Math.floor(+items[i].qty) || 1) + 1);
  if (b.dataset.a === "dec") items[i].qty = Math.max(1, (Math.floor(+items[i].qty) || 1) - 1);
  renderItems(); calc();
});
// The shop: products picked from trusted sellers, with search, categories and a Brands section.
// Two modes: "For me" adds items to the bag; "Wholesale" adds them to a quote list for 10+ pieces.
let catSel = "all", brandSel = "", storeSel = "", query = "", mode = "me";
try { mode = localStorage.getItem("wiz-mode") === "ws" ? "ws" : "me"; } catch(e){}
const CATS = [["all","cAll"],["dress","cDress"],["set","cSet"],["sleep","cSleep"],["beauty","cBeauty"],["bag","cBag"],["shoes","cShoes"],["sport","cSport"]];
const prods = () => W.products ? W.products() : [];
// how many bought it: the sold count when we know it, otherwise the number of reviews (a lower bound)
const cnt = p => +p.sold ? t("catSold")(+p.sold) : +p.reviews ? t("catRev")(+p.reviews) : "";
// Every item's price is set by its seller, in birr. That is the price the buyer pays for one.
const birrOne = p => +p.birr || 0;
const wsMin = () => +S.wholesale_min > 1 ? +S.wholesale_min : 10;
// search matches the name in both languages, the brand, the shop and the category
const fold = x => String(x || "").toLowerCase();
// Each item's reference in an order and in the quote list: its shop link, or for items from WIZ sellers (no outside link) its own page here.
const refOf = p => p.link || location.href.split("#")[0].split("?")[0] + "#item/" + p.id;
const hit = (p, q) => !q || q.split(/\s+/).every(w => [p.en, p.am, p.brand, p.seller, p.shop, p.cat, t(((CATS.find(c => c[0] === p.cat)) || [])[1] || "")].some(v => fold(v).includes(w)));
// WIZ buyer reviews per product: star average and count, from approved reviews only
let RT = {};
async function loadRatings(){ try { RT = Object.fromEntries((await W.productRatings()).map(r => [r.id, r])); } catch(e) { console.error(e); } renderCat(); }
const wizLine = p => { const r = RT[p.id]; return r && +r.n ? t("wizRev")((+r.avg).toFixed(1), +r.n) : ""; };
// What most buyers said about the size, from the size notes on approved reviews ("Runs small" and so on)
const FIT = {small:"fitS", true:"fitT", large:"fitL"};
const fitLine = p => { const r = RT[p.id]; if (!r) return ""; const ks = Object.keys(FIT), n = ks.reduce((a, k) => a + (+r[k] || 0), 0); if (!n) return "";
  const top = ks.reduce((a, k) => (+r[k] || 0) > (+r[a] || 0) ? k : a); return t("fitSum")(t(FIT[top]), +r[top], n); };
// the "Original" badge on items from the brand's own official store
const badge = () => `<span class="pbadge"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("orig"))}</span>`;
function renderCat(){
  // a store page (#store/nike) shows only that store's items, under a short note on who runs it
  const all = prods(), sp = storeSel && all.find(p => p.storeSlug === storeSel);
  if (!sp) storeSel = "";
  const cat = sp ? all.filter(p => p.storeSlug === storeSel) : all;
  drawStore(sp, cat);
  $("#sthead").classList.toggle("hide", !sp);
  const have = new Set(cat.map(p => p.cat));
  const brands = [...new Set(cat.map(p => p.brand).filter(Boolean))];
  const chips = CATS.filter(([k]) => k === "all" || have.has(k)).concat(brands.length ? [["brands","cBrands"]] : []);
  if (!chips.some(([k]) => k === catSel)) catSel = "all";
  if (!brands.includes(brandSel)) brandSel = "";
  // Brands: a second row of chips, one per brand, and only items from the brand's own official store
  // Brands: one chip per brand; each opens that brand's store page
  $("#bchips").innerHTML = catSel === "brands" && !sp ? `<button type="button" data-b="" aria-pressed="true">${esc(t("cBrandAll"))}</button>` + brands.map(b => { const s = cat.find(p => p.brand === b).storeSlug; return `<a class="btn" href="#store/${esc(encodeURIComponent(s))}">${esc(b)}</a>`; }).join("") : "";
  $("#bnote").classList.toggle("hide", catSel !== "brands" || !!sp);
  $("#cchips").innerHTML = chips.length > 2 ? chips.map(([k, tk]) => `<button type="button" data-c="${k}" aria-pressed="${k === catSel}">${esc(t(tk))}</button>`).join("") : "";
  const q = fold(query).trim(), ws = mode === "ws", inQuote = new Set(bulk.map(x => x.link));
  const list = cat.map(p => [p, all.indexOf(p)]).filter(([p]) => hit(p, q) && (!ws || p.ws) && (catSel === "all" || (catSel === "brands" ? p.brand && (!brandSel || p.brand === brandSel) : p.cat === catSel)));
  $("#cgrid").innerHTML = list.map(([p, i]) => {
    const added = ws && inQuote.has(refOf(p));
    const price = ws ? `<span class="pp">${esc(t("wsEach")(fmt(birrOne(p))))}</span><span class="pws">${esc(t("wsAsk"))}</span>`
      : `<span class="pp">${fmt(birrOne(p))} <small>${esc(t("birr"))}</small></span>`;  // the Addis shop price shows on the item page
    // A card, kept short for phones: a clean photo, the Original badge, the name (2 lines at most),
    // the price with a small round "add" button, then 3 small grey lines: the rating, the days to arrive, and who sells it.
    // Tapping anywhere else on the card opens the item page, where the full details are.
    const rate = wizLine(p) ? `<span class="pwz"><svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc(wizLine(p))}</span>`
      : +p.rating || cnt(p) ? `<span class="prs">${esc(p.shop || "")} ${+p.rating ? `<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc((+p.rating).toFixed(1))}` : ""}${+p.rating && cnt(p) ? " · " : ""}${esc(cnt(p))}</span>` : "";
    const seller = p.storeKind === "official" && p.brand ? t("brandOff")(p.brand) : (p.storeName || p.seller || p.shop || "");
    return `<article class="pc${ws ? " ws" : ""}" id="p${i}"><a class="pim" href="#item/${esc(p.id)}" tabindex="-1" aria-hidden="true"><img src="${esc(p.img||"")}" alt="" loading="lazy" decoding="async" width="300" height="300"></a><div class="pb">
      ${p.brand ? badge() : ""}
      <a class="pn" href="#item/${esc(p.id)}">${esc(L(p.en||"", p.am||p.en||""))}</a>
      <div class="pprow">${price}${ws ? "" : `<button type="button" class="p pqa" data-p="${i}" aria-label="${esc(t("catBtn2"))}"><svg class="ic" aria-hidden="true"><use href="#i-plus"/></svg></button>`}</div>
      <div class="pmeta">${rate}${+p.days > 0 ? `<span class="pdy"><svg class="ic" aria-hidden="true"><use href="#i-clock"/></svg>${esc(t("arriveS")(+p.days) + fromTxt(p, " · "))}</span>` : ""}<span class="pst">${esc(seller)}</span></div>
      ${ws ? `<button type="button" class="${added ? "ghost" : "p"} pwb" data-p="${i}"${added ? ` data-in="1"` : ""}>${esc(t(added ? "wsIn" : "wsBtn"))}</button>` : ""}
    </div></article>`;
  }).join("");
  $("#cnone").classList.toggle("hide", list.length > 0);
  $("#products").classList.toggle("hide", !cat.length);
  // the two modes
  document.querySelectorAll("#mode [data-m]").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
  $("#mwsd").textContent = t("wsMinD")(wsMin());
  $("#wsnote").classList.toggle("hide", !ws);
  renderBar();
  if (view === "item") renderItem();
}

// THE STORE PROFILE (#store/nike), like a shop page on Shopee: who the store is, its numbers,
// then two tabs: its products and what WIZ buyers said about them.
// Official brand stores are run by WIZ, and the page says so. WIZ Market's own picks are store "wiz".
let storeTab = "p", storeRv = [], storeRvFor = "";
const initials = s => String(s || "").replace(/official store/i, "").trim().split(/\s+/).slice(0, 2).map(w => w[0] || "").join("").toUpperCase() || "W";
const kfmt = n => n >= 1000 ? (Math.floor(n / 100) / 10) + "k" : String(n);
function storeStats(cat){
  let sw = 0, ss = 0, wn = 0, ws = 0;
  cat.forEach(p => { const n = +p.reviews || 0, r = +p.rating || 0; if (r) { const w = n || 1; sw += w; ss += r * w; }
    const q = RT[p.id]; if (q && +q.n) { wn += +q.n; ws += +q.avg * +q.n; } });
  return {items: cat.length, shop: sw ? (ss / sw).toFixed(1) : "", shopN: cat.reduce((s, p) => s + (+p.reviews || 0), 0), wiz: wn ? (ws / wn).toFixed(1) : "", wizN: wn};
}
function storeCard(p, cat, small){
  const off = p.storeKind === "official", own = p.storeKind === "shop", st = storeStats(cat), shop = p.shop || "Shopee";
  const name = off ? t("brandOff")(p.brand) : own ? p.storeName : t("itWiz");
  return `<div class="sth${small ? " sm" : ""}"><span class="sav${off || own ? "" : " wiz"}" aria-hidden="true">${esc(off ? initials(p.brand) : own ? initials(p.storeName) : "W")}</span><div class="stn"><h2>${esc(name)}</h2>${off ? badge() : own ? `<span class="small">${esc(L("Seller checked by WIZ", "በWIZ የተረጋገጠ ሻጭ"))}</span>` : ""}</div></div>
    <dl class="stat">
      <div><dt>${esc(t("stI"))}</dt><dd>${st.items}</dd></div>
      ${own ? `<div><dt>${esc(L("City", "ከተማ"))}</dt><dd>${esc(p.storeCity || "–")}</dd></div>` : `<div><dt>${esc(t("stS")(shop))}</dt><dd>${st.shop ? `<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc(st.shop)}` : "–"}</dd></div>`}
      <div><dt>${esc(t("stW"))}</dt><dd>${st.wiz ? `<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc(st.wiz)} <small>(${st.wizN})</small>` : `<small>${esc(t("stNew"))}</small>`}</dd></div>
    </dl>`;
}
function drawStore(sp, cat){
  const box = $("#sthead"), on = !!sp;
  $("#v-shop").classList.toggle("instore", on);
  box.classList.toggle("hide", !on);
  $("#q").placeholder = on ? t("stQ") : t("qPh3");
  if (!on) { storeTab = "p"; $("#strv").classList.add("hide"); $("#products").classList.remove("instab"); return; }
  const off = sp.storeKind === "official", st = storeStats(cat), shop = sp.shop || "Shopee";
  box.innerHTML = `<a class="back" href="#shop" aria-label="${esc(t("storeAll"))}"><svg class="ic" aria-hidden="true"><use href="#i-back"/></svg><span>${esc(t("storeAll"))}</span></a>
    ${storeCard(sp, cat)}
    <p class="stabout">${esc(off ? t("storeD")(sp.brand, shop) : sp.storeKind === "shop" ? [sp.storeAbout, L("An independent seller on WIZ. We checked this shop before it opened, and we check each item before it shows here.", "በWIZ ላይ ያለ ራሱን የቻለ ሻጭ። ሱቁ ከመከፈቱ በፊት አረጋግጠናል፤ እያንዳንዱን እቃም እዚህ ከመታየቱ በፊት እናረጋግጣለን።")].filter(Boolean).join(" ") : t("stWizD"))}</p>
    <div class="sttabs" role="tablist"><button type="button" role="tab" data-st="p" aria-selected="${storeTab === "p"}">${esc(t("stTabP"))}</button><button type="button" role="tab" data-st="r" aria-selected="${storeTab === "r"}">${esc(t("stTabR")(st.wizN))}</button></div>`;
  $("#products").classList.toggle("instab", storeTab === "r");
  $("#strv").classList.toggle("hide", storeTab !== "r");
  if (storeTab === "r") drawStoreReviews(sp, cat);
}
function drawStoreReviews(sp, cat){
  const st = storeStats(cat), shop = sp.shop || "Shopee", key = sp.storeSlug + ":" + st.wizN;
  const shopSum = st.shop ? `<p class="small">${esc(t("stShopSum")(shop, st.shop, kfmt(st.shopN)))}</p>` : "";
  const list = () => storeRv.length ? storeRv.map(r => { const p = cat.find(x => x.id === r.product_id) || {};
      return `<figure class="rv srv"><a class="srvp" href="#item/${esc(r.product_id)}"><img src="${esc(p.img || "")}" alt="" width="44" height="44" loading="lazy"><span>${esc(L(p.en || "", p.am || p.en || ""))}</span></a><div class="stars" aria-label="${r.stars} ${esc(t("rvStars"))}">${starLine(r.stars)}</div>${r.body ? `<p>${esc(r.body)}</p>` : ""}<figcaption>${esc(r.name || t("rvAnon"))}</figcaption></figure>`; }).join("")
    : `<p class="small">${esc(t("stRvNone"))}</p>`;
  if (storeRvFor === key) { $("#strv").innerHTML = list() + shopSum; return; }
  storeRvFor = key; storeRv = [];
  $("#strv").innerHTML = (st.wizN ? "" : list()) + shopSum;
  if (!st.wizN) return;
  Promise.all(cat.filter(p => RT[p.id] && +RT[p.id].n).map(p => W.productReviews(p.id).then(rs => (rs || []).map(r => ({...r, product_id: r.product_id || p.id}))).catch(() => [])))
    .then(all => { if (storeRvFor !== key) return; storeRv = all.flat().sort((x, y) => String(y.created_at).localeCompare(String(x.created_at))); if (storeTab === "r" && storeSel === sp.storeSlug) $("#strv").innerHTML = list() + shopSum; });
}
$("#sthead").addEventListener("click", e => { const b = e.target.closest("[data-st]"); if (!b || b.dataset.st === storeTab) return; storeTab = b.dataset.st; renderCat(); });

// THE PRODUCT PAGE (#item/12), like a product page on Shopee: photo, price, the store it comes from,
// then reviews: WIZ buyers' own reviews first, then the shop's rating, clearly labelled as the shop's.
let itemSel = null, itemRv = [], itemRvFor = null, itemFrom = "", lastHash = "";
const findItem = id => prods().find(p => String(p.id) === String(id));
// How long the item takes to reach the buyer, as its seller set it. Items without a number show nothing.
function dayLine(p){ return +p.days > 0 ? `<span class="pdy"><svg class="ic" aria-hidden="true"><use href="#i-clock"/></svg>${esc(t("arrive")(+p.days) + fromTxt(p, lang === "am" ? "፣ " : ", "))}</span>` : ""; }
// Items that come from abroad (WIZ's own Thai items): " · from Thailand". Items from shops in Ethiopia (market "et"): nothing.
const abroad = m => (m || "th") !== "et";
function fromTxt(p, sep){
  if (!abroad(p.market)) return "";
  const m = ((S && S.markets) || []).find(x => x.id === (p.market || "th"));
  return m ? sep + t("fromM")(L(m.name, m.am || m.name)) : "";
}
function renderItem(){
  const p = findItem(itemSel), box = $("#itbox");
  if (!p) { box.innerHTML = `<div class="bar2"><a class="back" href="#shop" aria-label="${esc(t("itBack"))}"><svg class="ic" aria-hidden="true"><use href="#i-back"/></svg></a><b></b><span></span></div><p class="empty">${esc(t("itNone"))}</p>`; return; }
  const ws = mode === "ws" && p.ws, nm = L(p.en || "", p.am || p.en || ""), off = p.storeKind === "official";  // items a seller doesn't sell wholesale show the normal price
  const mine = prods().filter(x => x !== p && x.storeSlug && x.storeSlug === p.storeSlug);
  const added = ws && bulk.some(x => x.link === refOf(p));
  const price = ws ? `<span class="pp">${esc(t("wsEach")(fmt(birrOne(p))))}</span><span class="pws">${esc(t("wsAsk"))}</span>`
    : `<span class="pp">${fmt(birrOne(p))} <small>${esc(t("birr"))}</small></span>${+p.addis > birrOne(p) ? `<span class="pad">${esc(t("catAddis"))} ${fmt(+p.addis)} ${esc(t("birr"))}</span>` : ""}`;
  const shopLine = +p.rating || cnt(p) ? `${+p.rating ? `<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg><b>${esc((+p.rating).toFixed(1))}</b>` : ""}${+p.rating && cnt(p) ? " · " : ""}${esc(cnt(p))}` : "";
  const seen = p.checked ? new Date(p.checked + "T12:00:00").toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {day:"numeric", month:"short"}) : "";
  const r = RT[p.id];
  box.innerHTML = `<div class="bar2"><a class="back" href="#${esc(itemFrom || "shop")}" id="itback" aria-label="${esc(t("itBack"))}"><svg class="ic" aria-hidden="true"><use href="#i-back"/></svg></a><b></b><span></span></div>
  <div class="itg">
    <div class="itim"><img src="${esc(p.img || "")}" alt="${esc(nm)}" width="600" height="600">${p.brand ? badge() : ""}</div>
    <div class="itb">
      <h1 class="itn">${esc(nm)}</h1>
      <div class="itp">${price}</div>
      ${dayLine(p)}
      ${r && +r.n ? `<a class="pwz" href="#rv"><svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc(wizLine(p))}</a>` : ""}
      ${shopLine ? `<span class="prs">${esc(p.shop || "")} ${shopLine}</span>` : ""}
      ${p.photos ? `<span class="pph"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("catPhotos"))}</span>` : ""}
      ${seen ? `<span class="pck">${esc(t("catSeen"))} ${esc(seen)}</span>` : ""}
      <!-- the buy bar: on phones it stays at the bottom of the screen while you scroll; on computers it sits here -->
      <div class="itbar"><div class="itbp"><b>${ws ? esc(t("wsEach")(fmt(birrOne(p)))) : `${fmt(birrOne(p))} <small>${esc(t("birr"))}</small>`}</b>${+p.days > 0 ? `<span>${esc(t("arriveS")(+p.days) + fromTxt(p, " · "))}</span>` : ""}</div>
      <button type="button" class="${added ? "ghost" : "p"} go" id="itadd">${esc(t(ws ? (added ? "wsIn" : "wsBtn") : "catBtn2"))}</button>${ws ? "" : `<a class="itbag hide" id="itbag" href="#estimate" aria-label="${esc(t("bagGo"))}"><svg class="ic" aria-hidden="true"><use href="#i-bag"/></svg><i id="itbagn"></i></a>`}</div>
      <a class="itst" href="#store/${esc(encodeURIComponent(p.storeSlug || "wiz"))}">
        <span class="small">${esc(t("itSold"))}</span>
        ${storeCard(p, prods().filter(x => x.storeSlug === p.storeSlug), true)}
        <span class="btn">${esc(t("itVisit"))}<svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg></span>
      </a>
    </div>
  </div>
  <section class="itrv" id="rv">
    <h2>${esc(t("pkrvT"))}${r && +r.n ? ` <small>${esc(wizLine(p))}</small>` : ""}</h2>
    <div id="itrvl">${r && +r.n ? "" : `<p class="small">${esc(t("pkrvNone"))}</p>`}</div>
    ${shopLine ? `<h2>${esc(t("itShopRevT")(p.shop || "Shopee"))} <small>${shopLine}</small></h2>
    <p class="small">${esc(t("itShopRevD")(p.shop || "Shopee"))}${p.photos ? " " + esc(t("catPhotos")) + "." : ""}</p>
    ${/^https:\/\//.test(p.link || "") ? `<a class="pln" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t("itRead")(p.shop || "Shopee"))}</a>` : ""}` : ""}
  </section>
  ${mine.length ? `<section class="itmore"><h2>${esc(t("itMore"))}</h2><div class="rrow">${mine.slice(0, 10).map(x => `<a class="rc" href="#item/${esc(x.id)}"><img src="${esc(x.img || "")}" alt="" loading="lazy" width="140" height="140"><span class="pn">${esc(L(x.en || "", x.am || x.en || ""))}</span><b>${fmt(birrOne(x))} ${esc(t("birr"))}</b></a>`).join("")}</div></section>` : ""}`;
  drawItemReviews(p);
  renderBar();
  if (r && +r.n && itemRvFor !== p.id) {
    itemRvFor = p.id; itemRv = [];
    W.productReviews(p.id).then(rs => { itemRv = rs || []; if (itemSel != null && String(itemSel) === String(p.id)) drawItemReviews(p); }).catch(e => console.error(e));
  }
}
function drawItemReviews(p){
  if (itemRvFor !== p.id || !itemRv.length) return;
  const fl = fitLine(p);
  $("#itrvl").innerHTML = (fl ? `<p class="small fitsum">${esc(fl)}</p>` : "") + itemRv.map(r => `<figure class="rv"><div class="stars" aria-label="${r.stars} ${esc(t("rvStars"))}">${starLine(r.stars)}</div>${FIT[r.fit] ? `<span class="fittag">${esc(t(FIT[r.fit]))}</span>` : ""}${r.body ? `<p>${esc(r.body)}</p>` : ""}<figcaption>${esc(r.name || t("rvAnon"))}${r.created_at ? " · " + esc(new Date(r.created_at).toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {day:"numeric", month:"short"})) : ""}</figcaption></figure>`).join("");
}
$("#itbox").addEventListener("click", e => {
  const b = e.target.closest("#itadd"); if (!b) return;
  const p = findItem(itemSel); if (!p) return;
  if (mode === "ws") {
    if (bulk.some(x => x.link === refOf(p))) { go("wholesale"); return; }
    addBulk({pid: p.id || null, market: p.market || "th", shop: p.shop, link: refOf(p), name: p.en || "", img: p.img || "", birr: birrOne(p), size: p.size || "s", qty: wsMin()});
    renderCat(); return;
  }
  if ((p.colors||[]).length || (p.sizes||[]).length) { openPick(p, b); return; }
  if (addToBag(p, "", "", 1)) flashAdded(b);
});
function renderInfo(){
  // When it arrives: the next shipment date (from the desk) and the days to Addis (from config.js). Shown on Shop and in the bag.
  const bc = S.bag_close ? new Date(S.bag_close + "T23:59:59") : null, D2 = T[lang==="am"?"am":"en"];
  const days = (window.WIZ_CONFIG||{}).DELIVERY_DAYS || [];
  const lines = [];
  if (bc && bc >= new Date()) lines.push(`<b>${esc(t("bag"))} ${esc(bc.toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {weekday:"long", day:"numeric", month:"long"}))}.</b>`);
  if (days.length === 2) lines.push(`<span>${esc(D2.days(days[0], days[1]))}</span>`);
  if (lines.length && S.bag_note) lines.push(`<span>${esc(S.bag_note)}</span>`);
  const wh = lines.length ? `<span class="ici"><svg class="ic" aria-hidden="true"><use href="#i-clock"/></svg></span><div><h3>${esc(t("whenT"))}</h3>${lines.join("")}</div>` : "";
  ["#bag", "#bag2"].forEach(id => { $(id).innerHTML = wh; $(id).classList.toggle("hide", !wh); });
  bagWhen();
  // Real orders, delivered: photos and buyer words from config.js (PROOF)
  const proof = ((window.WIZ_CONFIG||{}).PROOF || []).filter(p => p && p.img);
  $("#prow").innerHTML = proof.map(p => `<figure><img src="${esc(p.img)}" alt="" loading="lazy" width="160" height="160"><figcaption>${esc(L(p.en||"", p.am||p.en||""))}</figcaption></figure>`).join("");
  $("#proof").classList.toggle("hide", !proof.length);
  renderCat();
}

// The bag total: each item's birr price times how many.
function bagSum(){
  let n = 0, total = 0;
  for (const it of items) { const q = Math.max(1, Math.floor(+it.qty) || 1); n += q; total += (+it.birr || 0) * q; }
  return {n, total};
}
function calc(){
  const r = bagSum();
  $("#tot").textContent = fmt(r.total);
  $("#obTot").textContent = fmt(r.total);
  renderBar(r);
  return r;
}

// The bar at the bottom of the shop. For me: the bag total and Check out. Wholesale: the pieces in the quote and Ask for price.
function renderBar(r){
  if (!S) return;
  const ws = mode === "ws", onShop = view === "shop";
  if (ws) {
    const n = bulk.reduce((a, x) => a + (+x.qty || 0), 0);
    $("#sbar").innerHTML = `<div><span class="small">${esc(t("wsT"))}</span><b>${esc(t("wsCount")(n))}</b></div><button type="button" class="p" data-go="wholesale"><span>${esc(t("wsGo"))}</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>`;
    $("#sbar").classList.toggle("hide", !n || view !== "shop");
    return;
  }
  r = r || bagSum();
  $("#sbar").innerHTML = `<div><span class="small">${esc(t("tot"))}</span><b>${fmt(r.total)} ${esc(t("birr"))}</b></div><button type="button" class="p" data-go="estimate"><span>${esc(t("sgo3"))}</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>`;
  $("#sbar").classList.toggle("hide", !r.total || !onShop);
  const ib = $("#itbag"); if (ib) { ib.classList.toggle("hide", !r.n); $("#itbagn").textContent = r.n > 99 ? "99+" : r.n; }
  bagWhen();
}
// In the bag, the "when do items from abroad arrive" box shows only while the bag holds an item from abroad.
function bagWhen(){ const b = $("#bag2"); b.classList.toggle("hide", !b.innerHTML || !items.some(it => abroad(it.market))); }
$("#sbar").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });

$("#f").addEventListener("submit", async e => {
  e.preventDefault(); $("#ferr").textContent = "";
  const r = calc(), phone = $("#ph").value.trim();
  // Each item carries its name and its seller's birr price; colour and size go in the note the desk shows (always in English for staff).
  // What the bag shows. The order itself sends only which item, colour, size and how many:
  // the database looks up each item's shop and birr price, so a price can't be changed on the phone.
  const clean = items.map(it => ({pid: it.pid, name: it.name || "", price: +it.birr || 0, qty: Math.max(1, Math.floor(+it.qty || 1)),
    color: it.color || "", fit: it.fit || "", note: [it.color && `Colour: ${it.color}`, it.fit && `Size: ${it.fit}`].filter(Boolean).join(" · ")}));
  if (!clean.length || clean.some(it => !it.pid || !it.price)) { $("#ferr").textContent = t("needItem"); return; }
  if (phone.replace(/\D/g,"").length < 9) { $("#ferr").textContent = t("needPhone"); return; }
  const b = $("#send"), bt = b.querySelector("span"); b.disabled = true; bt.textContent = t("sending");
  try {
    const o = {items: clean.map(it => ({pid: it.pid, qty: it.qty, color: it.color, fit: it.fit})), name:$("#nm").value.trim(), phone, city:$("#city").value.trim()};
    const code = await W.createOrder(o);
    const site = location.href.split("#")[0].split("?")[0];
    $("#dcode").textContent = code;
    // Each item with its colour, size and price
    const lines = clean.map((it,i) => `${i+1}. ${it.name} × ${it.qty} · ${fmt(it.price)} ${t("birr")}${it.note ? ` · ${it.note}` : ""}`).join("\n");
    $("#dmsg").textContent = `WIZ order ${code} (${r.n} ${t(r.n==1?"item1":"items")})\n${lines}\n${L("Total","ጠቅላላ")}: ${fmt(r.total)} ${t("birr")}\n${o.name || "-"} · ${phone}\n${L("Track","ይከታተሉ")}: ${site}#${code}`;
    $("#tglink").href = "https://t.me/" + encodeURIComponent(W.tg);
    $("#dtrack").href = "#" + code;
    $("#payinfo").innerHTML = payBox(null, r.total); $("#payinfo").classList.remove("hide");
    $("#done").classList.remove("hide");
    scrollTo(0, 0);
    remember(code); keepDetails(o); items = []; $("#nm").value = ""; $("#ph").value = ""; renderItems(); calc(); fillDetails();
  } catch(err) { $("#ferr").textContent = orderErr(err); console.error(err); }
  b.disabled = false; bt.textContent = t("send");
});
// When the shop turns an order down (an item was taken off, a size sold out), say why instead of "please try again".
function orderErr(err){
  const m = String(err && err.message || "");
  if (/no longer in the shop/.test(m)) return t("goneItem");
  if (/^Please pick a (colour|size) for /.test(m) || /is not sold wholesale$/.test(m)) return m;
  return t("fail");
}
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
// After delivery, the buyer can rate each shop item in the order. It shows on that item after staff approve it.
let tpItems = [];
async function loadOrderItems(code){
  try { tpItems = await W.orderProducts(code); } catch(e) { console.error(e); tpItems = []; }
  if (!lastTrack || lastTrack.code !== code) return;
  drawOrderItems(code);
}
function drawOrderItems(code, edit){
  $("#tprev").classList.toggle("hide", !tpItems.length);
  $("#tprev").innerHTML = tpItems.length ? `<h2>${esc(t("tprT"))}</h2><p class="small">${esc(t("tprD"))}</p>` + tpItems.map(p => {
    const r = p.review, nm = L(p.en || "", p.am || p.en || "");
    const top = `<div class="tpr-h"><img src="${esc(p.img || "")}" alt="" width="56" height="56" loading="lazy"><b>${esc(nm)}</b></div>`;
    if (r && edit !== p.id) return `<div class="tpr">${top}<p style="margin:6px 0 0"><span class="stars" aria-label="${r.stars} ${esc(t("rvStars"))}">${starLine(r.stars)}</span>${FIT[r.fit] ? ` <span class="fittag">${esc(t(FIT[r.fit]))}</span>` : ""} ${esc(t(r.approved ? "rvDone" : "rvWait"))}</p>${r.approved ? "" : `<button type="button" class="ghost" data-tpr-edit="${p.id}">${esc(t("rvEdit"))}</button>`}</div>`;
    return `<form class="tpr" data-tpr="${p.id}" data-code="${esc(code)}">${top}
      <div class="starpick" role="radiogroup" aria-label="${esc(t("rvStars"))}">${[1,2,3,4,5].map(n => `<label><input type="radio" name="tps${p.id}" value="${n}"${r && r.stars === n ? " checked" : ""}><span aria-hidden="true">★</span><span class="vh">${n} ${esc(t("rvStars"))}</span></label>`).join("")}</div>
      ${(p.sizes || []).length ? `<fieldset class="fitpick"><legend class="small">${esc(t("fitQ"))}</legend>${Object.keys(FIT).map(k => `<label><input type="radio" name="tpf${p.id}" value="${k}"${r && r.fit === k ? " checked" : ""}><span>${esc(t(FIT[k]))}</span></label>`).join("")}</fieldset>` : ""}
      <textarea maxlength="300" rows="2" aria-label="${esc(t("rvBody"))}" placeholder="${esc(t("rvBody"))}"></textarea>
      <p class="err"></p><button class="p" type="submit">${esc(t("tprSend"))}</button></form>`;
  }).join("") : "";
}
$("#tprev").addEventListener("submit", async e => {
  const f = e.target.closest("form[data-tpr]"); if (!f) return; e.preventDefault();
  const id = +f.dataset.tpr, stars = +(f.querySelector(`input[name="tps${id}"]:checked`) || {}).value || 0, fit = (f.querySelector(`input[name="tpf${id}"]:checked`) || {}).value || "", err = f.querySelector(".err"), b = f.querySelector("button[type=submit]");
  if (!stars) { err.textContent = t("rvPick"); return; }
  b.disabled = true; err.textContent = "";
  try { await W.submitProductReview(f.dataset.code, id, stars, f.querySelector("textarea").value.trim(), "", fit); await loadOrderItems(f.dataset.code); }
  catch(x) { err.textContent = t("fail"); b.disabled = false; console.error(x); }
});
$("#tprev").addEventListener("click", e => { const b = e.target.closest("[data-tpr-edit]"); if (b && lastTrack) drawOrderItems(lastTrack.code, +b.dataset.tprEdit); });
// Messages about an order, between the buyer, its shops and the WIZ team. The database decides who may read and write:
// only the signed-in buyer who placed the order (plus the shop each message is with, and staff on the desk).
// Everyone else gets the Telegram line, so nobody is left without a way to ask.
let thread = null;
async function loadThread(code){
  let acc = null, d = null;
  try { acc = await W.account(); if (acc) d = await W.orderThread(code); } catch(e) { console.error(e); }
  if (!lastTrack || lastTrack.code !== code) return;
  thread = d && d.as === "buyer" ? {...d, code} : null;
  drawThread(code, acc);
}
const tgLine = code => `<p class="small mtg"><a href="https://t.me/${esc(W.tg)}" target="_blank" rel="noopener">${esc(t("msgTg")(code))}</a></p>`;
function msgList(msgs, me, nameOf){
  return msgs.length ? `<ol class="msgs">${msgs.map(m => `<li class="${m.from === me ? "me" : ""}"><span class="mwho">${esc(nameOf(m))} · ${esc(when(m.at))}</span><p>${esc(m.body)}</p></li>`).join("")}</ol>` : "";
}
function drawThread(code, acc){
  const box = $("#tmsg"); box.classList.remove("hide");
  if (!thread) {
    box.innerHTML = `<h2>${esc(t("msgT"))}</h2>${tgLine(code)}${acc ? "" : `<p class="small">${esc(t("msgSignIn"))} <a href="#account">${esc(t("msgSignB"))}</a></p>`}`;
    return;
  }
  const shops = (thread.shops || []).filter(x => !x.house);
  const who = m => m.from === "buyer" ? t("msgYou") : m.from === "seller" ? (m.shop || "") : t("msgWiz");
  box.innerHTML = `<div class="ch2"><h2>${esc(t("msgT"))}</h2><button type="button" class="ghost" id="mchk">${esc(t("msgCheck"))}</button></div>
    ${msgList(thread.msgs || [], "buyer", who) || `<p class="small">${esc(t("msgEmpty"))}</p>`}
    <form id="mform" class="mform">
      ${shops.length ? `<label class="small">${esc(t("msgTo"))} <select id="mto"><option value="">${esc(t("msgWiz"))}</option>${shops.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("")}</select></label>` : ""}
      <textarea id="mbody" maxlength="500" rows="2" aria-label="${esc(t("msgPh"))}" placeholder="${esc(t("msgPh"))}"></textarea>
      <p class="err" id="merr"></p><button class="p" type="submit">${esc(t("msgSend"))}</button>
      ${shops.length ? `<p class="small">${esc(t("msgHint"))}</p>` : ""}
    </form>${tgLine(code)}`;
  const l = box.querySelector(".msgs"); if (l) l.scrollTop = l.scrollHeight;
}
$("#tmsg").addEventListener("submit", async e => {
  const f = e.target.closest("#mform"); if (!f || !thread) return; e.preventDefault();
  const body = $("#mbody").value.trim(), b = f.querySelector("button[type=submit]"), to = $("#mto") ? $("#mto").value : "";
  if (!body) { $("#mbody").focus(); return; }
  b.disabled = true; $("#merr").textContent = "";
  try { await W.postMessage(thread.code, to, body); await loadThread(thread.code); const s = $("#mto"); if (s) s.value = to; }
  catch(x) { $("#merr").textContent = /Too many/.test(x && x.message) ? x.message : t("fail"); b.disabled = false; console.error(x); }
});
$("#tmsg").addEventListener("click", e => { if (e.target.closest("#mchk") && lastTrack) loadThread(lastTrack.code); });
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
  const local = !abroad(d.market), STP = W.stepsFor(local ? "et" : d.market), st = STP[d.step], shops = [...new Set((d.items||[]).map(i => ALIAS[i.shop]||i.shop))].join(", "), times = d.step_times || {};
  // 1. Big title and the line under it
  $("#ttitle").textContent = D()[local ? "titleL" : "titleS"][d.step] || L(st.en[0], st.am[0]);
  $("#tmeta").textContent = `${d.item_count || ""} ${t(d.item_count==1?"item1":"items")} · ${shops}${d.final_price ? ` · ${t("price")}: ${fmt(d.final_price)} ${t("birr")}` : ""}`;
  $("#tcode").textContent = d.code; $("#tcode").classList.remove("hide");
  // 2. Navy card: status, the route from the shop to the buyer, the next shipment date
  $("#tstatus").textContent = L(st.en[0], st.am[0]);
  $("#rfrom").innerHTML = local ? `<b>${esc(t("rShop"))}</b><span>${esc(shops)}</span>` : `<b>BKK</b><span>Bangkok</span>`;
  $("#rto").innerHTML = local ? `<b>${esc(t("rYou"))}</b><span></span>` : `<b>ADD</b><span>Addis Ababa</span>`;
  $("#tbagrow").classList.toggle("hide", local);
  const p = d.step / (STP.length - 1), pos = `calc(${p} * (100% - 30px) + 15px)`;
  $("#tbar").style.width = pos; $("#tplane").style.left = pos;
  const bc = S.bag_close ? new Date(S.bag_close + "T23:59:59") : null, day = x => x.toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {weekday:"short", day:"numeric", month:"short"});
  if (d.step >= 3) { $("#tbagL").textContent = t("arrL"); $("#tbag").textContent = times[3] ? day(new Date(times[3])) : "✓"; }
  else { $("#tbagL").textContent = t("bagL"); $("#tbag").textContent = bc && bc >= new Date() ? day(bc) : t("bagTbc"); }
  $("#tnext").textContent = t(local ? "nextL" : "nextS")[d.step] || "";
  $("#tupd").textContent = d.updated_at ? `${t("upd")}: ${when(d.updated_at)}` : "";
  $("#tnote").textContent = d.note || ""; $("#tnote").classList.toggle("hide", !d.note);
  $("#tpay").innerHTML = d.deposit_paid === false ? payBox(d.final_price, d.estimate, d.code, d.pay_ref) : d.deposit_paid ? `<p style="margin:0">${esc(t("payDone"))}</p>` : "";
  $("#tpay").classList.toggle("hide", d.deposit_paid == null);
  $("#tcopy").dataset.code = d.code;
  const delivered = d.step === STP.length - 1;
  $("#trev").innerHTML = delivered ? revBox(d) : ""; $("#trev").classList.toggle("hide", !delivered);
  $("#tprev").innerHTML = ""; $("#tprev").classList.add("hide");
  if (delivered) loadOrderItems(d.code);
  loadThread(d.code);
  // 3. Activity, newest first: the step now, then the done steps, and at the bottom where it ends (Ready in Addis)
  const last = STP.length - 1, order = [d.step, ...Array.from({length: d.step}, (_, k) => d.step - 1 - k)];
  if (d.step < last) order.push(last);
  $("#steps").innerHTML = order.map(i => {
    const s = STP[i], ps = d.photos.filter(p => p.step === i), cls = i < d.step ? "done" : i === d.step ? "now" : "up";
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
  drawOrders();
}
$("#recent").addEventListener("click", e => { const b = e.target.closest("button[data-code]"); if (b) location.hash = "#" + b.dataset.code; });
$("#tcopy").addEventListener("click", () => {
  const url = location.href.split("#")[0].split("?")[0] + "#" + $("#tcopy").dataset.code;
  navigator.clipboard.writeText(url).then(() => { $("#tcn").textContent = t("copied"); }, () => { $("#tcn").textContent = url; });
});
async function track(code){
  code = (code||"").trim().toUpperCase(); if (!code) return;
  $("#code").value = code;
  try { showTrack(await W.track(code)); } catch(e) { $("#tinfo").innerHTML = `<p class="err">${esc(t("fail"))}</p>`; console.error(e); }
}
$("#tf").addEventListener("submit", e => { e.preventDefault(); const c = $("#code").value.trim().toUpperCase(); if (!c) return; if (location.hash === "#" + c) track(c); else location.hash = "#" + c; });

// The screens. The part of the address after # says which screen shows:
// #shop (the store, also #products), #wholesale, #estimate (the bag and checkout), #track, #account,
// or an order code like #WIZ-AB12C (opens Track with that order).
const VIEWS = {item:"v-item", shop:"v-shop", products:"v-shop", wholesale:"v-bulk", estimate:"v-est", track:"v-track", account:"v-acc"};
const TABS = {item:"shop", shop:"shop", products:"shop", wholesale:"ws", estimate:"shop", track:"track", account:"acc"};
let view = "shop";
const go = v => { if (location.hash === "#" + v) route(); else location.hash = "#" + v; };
function route(){
  let h = decodeURIComponent(location.hash.slice(1)); const q = new URLSearchParams(location.search).get("track");
  if (/(^|&)(access_token|error_code|error)=/.test(h)) h = "account";  // an email link from sign-up or "forgot password"
  if (h === "link") h = "shop";  // the old "By link" screen is gone; old links open the shop
  let v = "shop", code = "", spot = null;
  const sm = /^store\/([a-z0-9-]+)$/.exec(h);
  const was = storeSel; storeSel = sm ? sm[1] : "";
  if (sm && storeSel !== was) { catSel = "all"; brandSel = ""; query = ""; $("#q").value = ""; storeTab = "p"; }
  if (storeSel !== was) renderCat();
  const im = /^item\/([0-9]+)(#rv)?$/.exec(h);
  if (im) { v = "item"; if (!/^item\//.test(lastHash)) itemFrom = lastHash; itemSel = im[1]; if (im[2]) spot = "rv"; }
  else if (h === "item") v = "shop";
  else if (VIEWS[h]) v = h;
  else if (sm) v = "shop";
  else if (/^WIZ-/i.test(h)) { v = "track"; code = h; }
  else if (!h && q) { v = "track"; code = q; }
  else if (h) {  // a link to a part of a screen, like #shops: open that screen and scroll to it
    const el = document.getElementById(h), box = el && el.closest("main.view");
    if (box) { spot = el; v = Object.keys(VIEWS).find(k => VIEWS[k] === box.id) || "shop"; }
  }
  if (v === "products") { v = "shop"; spot = spot || $("#products"); }
  view = v; lastHash = h;
  if (v === "item") { renderItem(); if (spot === "rv") spot = $("#rv"); }
  const show = VIEWS[v];
  Object.values(VIEWS).forEach(id => $("#" + id).classList.toggle("hide", id !== show));
  document.querySelectorAll("nav.tabs a").forEach(a => { if (a.dataset.v === TABS[v]) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  calc();
  if (v === "wholesale") { if (bulk.length) { $("#wdone").classList.add("hide"); $("#wf").classList.remove("hide"); } renderBulk(); }
  if (spot) spot.scrollIntoView(); else scrollTo(0, 0);
  if (code) track(code);
}
addEventListener("hashchange", route);

// WIZ as a phone app. The browser reads manifest.json (name and icon) and sw.js (opens fast, works with weak internet).
// sw.js runs only on the real https site; anywhere else this quietly does nothing.
if ("serviceWorker" in navigator && location.protocol === "https:") {
  addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}
// The "Add WIZ to your phone" card in Account: a button on Android/Chrome, steps on iPhone, hidden inside the app itself.
let installAsk = null;
function drawAppCard(){
  const card = $("#appcard"); if (!card) return;
  const inApp = navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  const ua = navigator.userAgent || "", ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  card.classList.toggle("hide", inApp);
  $("#appbtn").classList.toggle("hide", !installAsk);
  $("#appios").classList.toggle("hide", !!installAsk || !ios);
  $("#appand").classList.toggle("hide", !!installAsk || ios);
}
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installAsk = e; drawAppCard(); });
addEventListener("appinstalled", () => { installAsk = null; const c = $("#appcard"); if (c) c.classList.add("hide"); });
$("#appbtn").addEventListener("click", async () => {
  if (!installAsk) return;
  const ask = installAsk; installAsk = null;
  ask.prompt(); try { await ask.userChoice; } catch(e) {}
  drawAppCard();
});
drawAppCard();
$("#cchips").addEventListener("click", e => { const b = e.target.closest("button[data-c]"); if (b) { catSel = b.dataset.c; brandSel = ""; renderCat(); } });
$("#bchips").addEventListener("click", e => { const b = e.target.closest("button[data-b]"); if (b) { brandSel = b.dataset.b; renderCat(); } });
$("#q").addEventListener("input", () => { query = $("#q").value; renderCat(); });
$("#mode").addEventListener("click", e => {
  const b = e.target.closest("[data-m]"); if (!b || b.dataset.m === mode) return;
  mode = b.dataset.m; try { localStorage.setItem("wiz-mode", mode); } catch(x){}
  renderCat();
});
// A product's button. For me: put it in the bag (the order form). Wholesale: put it in the quote list.
$("#cgrid").addEventListener("click", e => {
  const b = e.target.closest("button[data-p]"); if (!b) return;
  const p = prods()[+b.dataset.p]; if (!p) return;
  if (mode === "ws") {
    if (b.dataset.in) { go("wholesale"); return; }
    addBulk({pid: p.id || null, market: p.market || "th", shop: p.shop, link: refOf(p), name: p.en || "", img: p.img || "", birr: birrOne(p), size: p.size || "s", qty: wsMin()});
    renderCat(); return;
  }
  // Items with colours or sizes open the chooser first; the rest go straight in the bag.
  if ((p.colors||[]).length || (p.sizes||[]).length) { openPick(p, b); return; }
  if (addToBag(p, "", "", 1)) flashAdded(b);
});
function flashAdded(b){
  if (!b) return;
  if (b.classList.contains("pqa")) {  // the small round button on a card: a tick for a moment, then the plus again
    const ic = b.querySelector("use"); ic.setAttribute("href", "#i-check"); b.classList.add("ok"); b.setAttribute("aria-label", t("catAdded"));
    setTimeout(() => { ic.setAttribute("href", "#i-plus"); b.classList.remove("ok"); b.setAttribute("aria-label", t("catBtn2")); }, 1400);
    return;
  }
  b.textContent = t("catAdded"); b.classList.add("ok");
  setTimeout(() => { b.textContent = t("catBtn2"); b.classList.remove("ok"); }, 1400);
}
// Put a shop item in the bag. The same item in the same colour and size only raises the quantity.
function addToBag(p, color, fit, qty){
  const same = items.find(it => it.link === refOf(p) && it.color === color && it.fit === fit);
  if (same) same.qty = Math.min(99, (Math.floor(+same.qty) || 1) + qty);
  else {
    if (items.length >= 30) return false;
    items.push({pid: p.id || null, market: p.market || "th", shop: p.shop, link: refOf(p), birr: birrOne(p), qty, size: p.size || "s", name: p.en || "", am: p.am || "", img: p.img || "", color, fit});
  }
  $("#done").classList.add("hide");
  renderItems(); calc();
  return true;
}

// The colour and size chooser: a sheet over the shop. Sizes the shop had run out of are shown but can't be picked.
let pk = null;
const pkOpts = p => ({colors: p.colors || [], sizes: p.sizes || [], sold: new Set(p.soldout || [])});
const pkNeed = () => { const o = pkOpts(pk.p); return {color: o.colors.length > 0 && !pk.color, fit: o.sizes.length > 0 && !pk.fit}; };
function openPick(p, from){
  const o = pkOpts(p), open = o.sizes.filter(x => !o.sold.has(x));
  pk = {p, from, color: o.colors.length === 1 ? o.colors[0] : "", fit: o.sizes.length === 1 && open.length === 1 ? open[0] : ""};
  $("#pki").src = p.img || "";
  $("#pkn").textContent = L(p.en || "", p.am || p.en || "");
  $("#pkb").innerHTML = p.brand ? badge() + `<span>${esc(t("brandOff")(p.brand))}</span>` : "";
  $("#pkb").classList.toggle("hide", !p.brand);
  $("#pkp").textContent = `${fmt(birrOne(p))} ${t("birr")}`;
  $("#pkd").innerHTML = dayLine(p);
  $("#pkqty").value = 1; $("#pkerr").textContent = "";
  $("#pkx").setAttribute("aria-label", t("pkClose"));
  renderPick();
  $("#pick").classList.remove("hide"); document.body.classList.add("noscroll");
  setTimeout(() => ($("#pkopts button[aria-pressed=false]:not([disabled])") || $("#pkgo")).focus(), 30);
}
function renderPick(){
  const o = pkOpts(pk.p), need = pkNeed();
  const grp = (k, label, list, sel, sold) => list.length < 1 ? "" : `<fieldset class="pkg"><legend>${esc(t(label))}${sel ? `: <b>${esc(sel)}</b>` : ""}</legend><div class="pko">${list.map(v => {
    const out = sold && sold.has(v);
    return `<button type="button" data-k="${k}" data-v="${esc(v)}" aria-pressed="${v === sel}"${out ? " disabled" : ""}>${esc(v)}${out ? ` <small>${esc(t("pkSold"))}</small>` : ""}</button>`;
  }).join("")}</div></fieldset>`;
  $("#pkopts").innerHTML = grp("color", "pkColor", o.colors, pk.color) + grp("fit", "pkSize", o.sizes, pk.fit, o.sold) + (o.sizes.length ? `<p class="small">${esc(t(pk.p.brand ? "pkChart" : "pkChart2"))}</p>` : "");
  $("#pkgo").textContent = t(need.color && need.fit ? "pkPick" : need.color ? "pkPickC" : need.fit ? "pkPickS" : "catBtn2");
  $("#pkgo").setAttribute("aria-disabled", need.color || need.fit);
}
function closePick(){
  if (!pk) return;
  const from = pk.from; pk = null;
  $("#pick").classList.add("hide"); document.body.classList.remove("noscroll");
  if (from && document.body.contains(from)) from.focus();
}
$("#pkopts").addEventListener("click", e => {
  const b = e.target.closest("button[data-k]"); if (!b || b.disabled || !pk) return;
  pk[b.dataset.k] = b.dataset.v; $("#pkerr").textContent = "";
  renderPick();
  [...$("#pkopts").querySelectorAll("button[data-k]")].find(x => x.dataset.k === b.dataset.k && x.dataset.v === b.dataset.v)?.focus();
});
$("#pkf").addEventListener("click", e => {
  const q = e.target.closest("[data-q]"); if (!q) return;
  $("#pkqty").value = Math.min(99, Math.max(1, (Math.floor(+$("#pkqty").value) || 1) + +q.dataset.q));
});
$("#pkf").addEventListener("submit", e => {
  e.preventDefault(); if (!pk) return;
  const need = pkNeed();
  if (need.color || need.fit) {
    $("#pkerr").textContent = t(need.color && need.fit ? "pkPick" : need.color ? "pkPickC" : "pkPickS");
    $("#pkopts").querySelector(`button[data-k="${need.color ? "color" : "fit"}"]:not([disabled])`)?.focus();
    return;
  }
  const qty = Math.min(99, Math.max(1, Math.floor(+$("#pkqty").value) || 1)), from = pk.from;
  if (!addToBag(pk.p, pk.color, pk.fit, qty)) return;
  closePick(); flashAdded(from);
});
$("#pkx").addEventListener("click", closePick);
$("#pick").addEventListener("click", e => { if (e.target === $("#pick")) closePick(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && pk) closePick(); });

// Wholesale quote list. Saved on this phone, so it is still there when the buyer comes back.
let bulk = [];
try { bulk = (JSON.parse(localStorage.getItem("wiz-bulk")) || []).filter(x => x && x.name); } catch(e){}
const saveBulk = () => { try { localStorage.setItem("wiz-bulk", JSON.stringify(bulk)); } catch(e){} };
function addBulk(x){
  const same = x.link && bulk.find(b => b.link === x.link);
  if (same) same.qty = Math.min(9999, (+same.qty || 0) + x.qty);
  else if (bulk.length < 30) bulk.push(x);
  saveBulk();
}
function renderBulk(){
  $("#wsl").textContent = t("wsLead")(wsMin());
  $("#wlist").innerHTML = !bulk.length ? `<p class="empty">${esc(t("wsEmpty"))}</p>` : bulk.map((x, i) => `<div class="witem" data-i="${i}">
    ${x.img ? `<img src="${esc(x.img)}" alt="" width="64" height="64">` : `<span class="wph"><svg class="ic" aria-hidden="true"><use href="#i-bag"/></svg></span>`}
    <div class="wbody"><b>${esc(x.name || x.link || "")}</b>${+x.birr ? `<span class="small">${esc(t("wsEach")(fmt(+x.birr)))}</span>` : ""}
    <div class="wrow"><div class="step"><button type="button" data-a="dec" aria-label="${esc(t("less"))}">−</button><input data-k="qty" type="number" min="1" step="1" inputmode="numeric" aria-label="${esc(t("lQty"))}" value="${esc(x.qty)}"><button type="button" data-a="inc" aria-label="${esc(t("more"))}">+</button></div>
    <button type="button" class="ghost" data-a="rm">${esc(t("remove"))}</button></div></div></div>`).join("");
  bulkSum();
}
// What the quote list costs at the sellers' normal prices. The wholesale price is lower.
const bulkUsual = () => bulk.reduce((a, x) => a + (+x.birr || 0) * Math.max(1, Math.floor(+x.qty) || 1), 0);
function bulkSum(){
  const n = bulk.reduce((a, x) => a + (+x.qty || 0), 0), usual = bulkUsual();
  const lines = [];
  if (n && n < wsMin()) lines.push(t("wsNeed")(wsMin(), n));
  else if (n) lines.push(t("wsCount")(n) + ".");
  if (usual) lines.push(t("wsUsual2")(fmt(usual)));
  $("#wsum").textContent = lines.join(" ");
}
$("#wlist").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]"); if (!b) return;
  const i = +b.closest("[data-i]").dataset.i, x = bulk[i], step = 1;
  if (b.dataset.a === "rm") bulk.splice(i, 1);
  if (b.dataset.a === "inc") x.qty = Math.min(9999, (Math.floor(+x.qty) || 0) + step);
  if (b.dataset.a === "dec") x.qty = Math.max(1, (Math.floor(+x.qty) || 1) - step);
  saveBulk(); renderBulk();
});
$("#wlist").addEventListener("input", e => {
  const f = e.target.closest('input[data-k="qty"]'); if (!f) return;
  bulk[+f.closest("[data-i]").dataset.i].qty = Math.max(1, Math.min(9999, Math.floor(+f.value) || 1)); saveBulk(); bulkSum();
});
$("#wpick").addEventListener("click", () => { mode = "ws"; try { localStorage.setItem("wiz-mode", mode); } catch(x){} renderCat(); });
$("#wf").addEventListener("submit", async e => {
  e.preventDefault(); $("#werr").textContent = "";
  const n = bulk.reduce((a, x) => a + (Math.floor(+x.qty) || 0), 0), phone = $("#wph").value.trim();
  if (!bulk.length) { $("#werr").textContent = t("wsEmpty"); return; }
  if (n < wsMin()) { $("#werr").textContent = t("wsNeed")(wsMin(), n); return; }
  if (phone.replace(/\D/g,"").length < 9) { $("#werr").textContent = t("needPhone"); return; }
  const b = $("#wsend"), bt = b.querySelector("span"); b.disabled = true; bt.textContent = t("sending");
  try {
    const clean = bulk.map(x => ({pid: x.pid, name: String(x.name || ""), qty: Math.max(1, Math.floor(+x.qty) || 1)}));
    const note = $("#wnote").value.trim().slice(0, 500);
    const o = {kind: "wholesale", items: clean.map(x => ({pid: x.pid, qty: x.qty})), name: $("#wnm").value.trim(), phone, city: $("#wcity").value.trim(), buyer_note: note};
    const code = await W.createOrder(o);
    const site = location.href.split("#")[0].split("?")[0];
    $("#wcode").textContent = code;
    $("#wmsg").textContent = `WIZ ${t("wsMsg")} ${code} (${n} ${t("wsPieces")})\n` + clean.map((x, i) => `${i+1}. ${x.name} × ${x.qty}`).join("\n")
      + (note ? `\n${t("wsNoteL")}: ${note}` : "") + `\n${o.name || "-"} · ${phone}\n${L("Track","ይከታተሉ")}: ${site}#${code}`;
    $("#wtg").href = "https://t.me/" + encodeURIComponent(W.tg);
    $("#wtrack").href = "#" + code;
    $("#wdone").classList.remove("hide"); $("#wf").classList.add("hide");
    remember(code); keepDetails(o); bulk = []; saveBulk(); renderCat(); scrollTo(0, 0);
  } catch(err) { $("#werr").textContent = orderErr(err); console.error(err); }
  b.disabled = false; bt.textContent = t("wsSend");
});
$("#wcp").addEventListener("click", () => {
  navigator.clipboard.writeText($("#wmsg").textContent).then(() => { $("#wcpn").textContent = t("copied"); }, () => { $("#wcpn").textContent = t("copyFail"); });
});
// ACCOUNT (the "Account" tab). Sign in with email and password, like other shopping apps.
// Signed in, a buyer sees all their orders on any phone and checkout fills in their details.
// Ordering without an account still works: codes ordered on this phone stay in the list too.
let acct = null, prof = null, accOrders = [], accMode = "in", accMsg = "";
const SITE = location.href.split("#")[0].split("?")[0];
const AE = {
  "Invalid login credentials": ["Wrong email or password.", "ኢሜይሉ ወይም የይለፍ ቃሉ ትክክል አይደለም።"],
  "User already registered": ["This email already has an account. Sign in instead.", "ይህ ኢሜይል መለያ አለው። ይግቡ።"],
  "Email not confirmed": ["Please open the link we emailed you first.", "መጀመሪያ በኢሜይል የላክንልዎትን ሊንክ ይክፈቱ።"],
  "Password should be at least 8 characters": ["Use at least 8 characters for the password.", "የይለፍ ቃሉ ቢያንስ 8 ፊደል ይሁን።"]
};
const accErr = e => { const m = String(e && e.message || ""), k = Object.keys(AE).find(x => m.includes(x));
  if (k) return L(AE[k][0], AE[k][1]);
  if (/rate limit|too many/i.test(m)) return L("Too many tries. Please wait a few minutes.", "ብዙ ሙከራ ሆኗል። ጥቂት ደቂቃ ይጠብቁ።");
  return L("Something went wrong. Please try again.", "ችግር ተፈጥሯል። እንደገና ይሞክሩ።"); };
const fld = (id, en, am, type, ac, val, extra) => `<label for="${id}">${esc(L(en, am))}</label><input id="${id}" type="${type}" autocomplete="${ac}" value="${esc(val || "")}"${extra || ""}>`;

function drawAcc(){
  const box = $("#accbox"); if (!box) return;
  if (accMode === "newpw") {
    box.innerHTML = `<section class="card acc"><h1>${esc(L("Choose a new password", "አዲስ የይለፍ ቃል ያስገቡ"))}</h1>
      <form id="af" novalidate>${fld("apw", "New password (8 or more characters)", "አዲስ የይለፍ ቃል (8 ወይም ከዚያ በላይ ፊደል)", "password", "new-password", "", ' minlength="8"')}
      <p class="err" id="aerr" role="alert">${esc(accMsg)}</p><button class="p go" type="submit">${esc(L("Save password", "የይለፍ ቃሉን አስቀምጥ"))}</button></form></section>`;
    return;
  }
  if (acct) {
    const nm = prof && prof.name || "";
    box.innerHTML = `<section class="card acc">
      <div class="sth sm"><span class="sav wiz" aria-hidden="true">${esc(initials(nm || acct.email))}</span><div class="stn"><h2>${esc(nm || L("Your account", "መለያዎ"))}</h2><span class="small">${esc(acct.email || "")}</span></div></div>
      <form id="pf" novalidate>
        <p class="small">${esc(L("We fill these in for you at checkout.", "ሲያዝዙ እነዚህን እኛ እንሞላልዎታለን።"))}</p>
        ${fld("pnm", "Name", "ስም", "text", "name", nm, ' maxlength="60"')}
        ${fld("pph", "Phone (Telegram)", "ስልክ (ቴሌግራም)", "tel", "tel", prof && prof.phone, ' maxlength="30" inputmode="tel"')}
        ${fld("pcity", "City or area", "ከተማ ወይም አካባቢ", "text", "address-level2", prof && prof.city, ' maxlength="60"')}
        <div class="acts"><button class="p" type="submit">${esc(L("Save", "አስቀምጥ"))}</button><span class="small" id="pok" role="status">${esc(accMsg)}</span></div>
      </form>
      <button type="button" class="ghost" id="aout">${esc(L("Sign out", "ውጣ"))}</button>
    </section>`;
    return;
  }
  const up = accMode === "up", fg = accMode === "forgot";
  box.innerHTML = `<section class="card acc">
    <h1>${esc(fg ? L("Reset your password", "የይለፍ ቃልዎን ይቀይሩ") : L("Sign in to WIZ", "ወደ WIZ ይግቡ"))}</h1>
    <p class="sub">${esc(fg ? L("We email you a link to choose a new password.", "አዲስ የይለፍ ቃል ለማስገባት ሊንክ በኢሜይል እንልክልዎታለን።") : L("See all your orders on any phone, and check out faster.", "ትዕዛዞችዎን በየትኛውም ስልክ ይመልከቱ፣ በፍጥነት ያዝዙ።"))}</p>
    ${fg ? "" : `<div class="amode" role="tablist" aria-label="${esc(L("Sign in or create an account", "ይግቡ ወይም መለያ ይክፈቱ"))}">${[["in", L("Sign in", "ግባ")], ["up", L("Create account", "መለያ ክፈት")]].map(([k, n]) => { const on = (k === "up") === up;
      return `<button type="button" role="tab" id="at-${k}" data-am="${k}" aria-selected="${on}" aria-controls="af" tabindex="${on ? 0 : -1}">${esc(n)}</button>`; }).join("")}</div>`}
    <form id="af" novalidate${fg ? "" : ` role="tabpanel" aria-labelledby="at-${up ? "up" : "in"}"`}>
      ${up ? fld("anm", "Your name", "ስምዎ", "text", "name", "", ' maxlength="60"') : ""}
      ${fld("aem", "Email", "ኢሜይል", "email", "email", "", ' inputmode="email" autocapitalize="off"')}
      ${fg ? "" : fld("apw", up ? "Password (8 or more characters)" : "Password", up ? "የይለፍ ቃል (8 ወይም ከዚያ በላይ ፊደል)" : "የይለፍ ቃል", "password", up ? "new-password" : "current-password", "", up ? ' minlength="8"' : "")}
      <p class="err" id="aerr" role="alert">${esc(accMsg)}</p>
      <button class="p go" type="submit">${esc(fg ? L("Send the link", "ሊንኩን ላክ") : up ? L("Create account", "መለያ ክፈት") : L("Sign in", "ግባ"))}</button>
      ${up ? "" : `<button type="button" class="lnk" data-am="${fg ? "in" : "forgot"}">${esc(fg ? L("Back to sign in", "ወደ መግቢያ ተመለስ") : L("Forgot password?", "የይለፍ ቃል ረሱ?"))}</button>`}
    </form>
    <p class="note guest"><svg class="ic" aria-hidden="true"><use href="#i-info"/></svg><span><b>${esc(L("No account needed to order.", "ለማዘዝ መለያ አያስፈልግም።"))}</b> ${esc(L("Check out as a guest and follow your order with its code on Track.", "እንደ እንግዳ ያዝዙ፣ ትዕዛዝዎን በኮዱ ‘መከታተያ’ ላይ ይከታተሉ።"))}</span></p>
  </section>`;
}
// The order list: orders on the account, then codes this phone ordered or tracked.
function drawOrders(){
  if (!$("#accl")) return;
  const seen = new Set(), row = (c, line) => `<a class="acco" href="#${esc(c)}"><span class="ici"><svg class="ic" aria-hidden="true"><use href="#i-box"/></svg></span><span><b>${esc(c)}</b><span class="small">${esc(line)}</span></span><svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg></a>`;
  const rows = accOrders.map(o => { seen.add(o.code); const STP = W.stepsFor(o.market), st = STP[o.step] || STP[0];
    return row(o.code, [new Date(o.created_at).toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {day: "numeric", month: "short"}), L(st.en[0], st.am[0]), o.final_price ? fmt(o.final_price) + " " + t("birr") : ""].filter(Boolean).join(" · ")); })
    .concat(mine().filter(c => !seen.has(c)).map(c => row(c, t("tapTrack"))));
  // before sign-in the list is this phone's orders; after sign-in it is the account's orders on any phone, plus this phone's
  $("#accwhy").textContent = acct ? L("Orders on your account show on any phone you sign in on. Orders placed on this phone as a guest are here too.", "በመለያዎ የታዘዙ ትዕዛዞች በገቡበት ማንኛውም ስልክ ላይ ይታያሉ። በዚህ ስልክ እንደ እንግዳ ያዘዙትም እዚህ አሉ።")
    : L("These are orders placed on this phone. Sign in to keep them with your account and see them on any phone.", "እነዚህ በዚህ ስልክ የታዘዙ ትዕዛዞች ናቸው። በመለያዎ እንዲቀመጡና በማንኛውም ስልክ እንዲያዩዋቸው ይግቡ።");
  $("#accl").innerHTML = rows.length ? rows.join("") : `<div class="empty"><p>${esc(t("accNone"))}</p><div class="eacts"><a class="btn p" href="#shop">${esc(L("Start shopping", "መሸመት ይጀምሩ"))}</a><a class="btn" href="#track">${esc(L("Track an order", "ትዕዛዝ ይከታተሉ"))}</a></div></div>`;
}
async function loadAcc(){
  try { acct = await W.account(); } catch(e) { acct = null; }
  prof = null; accOrders = [];
  if (acct) { try { [prof, accOrders] = await Promise.all([W.profile(), W.myOrders()]); } catch(e) { console.error(e); } }
  drawAcc(); drawOrders(); fillDetails();
}
// Checkout fields start with the account's name, phone and city (only empty fields, so nothing typed is lost).
function fillDetails(){
  if (!prof) return;
  [["#nm", "name"], ["#ph", "phone"], ["#city", "city"], ["#wnm", "name"], ["#wph", "phone"], ["#wcity", "city"]].forEach(([id, k]) => { const el = $(id); if (el && !el.value.trim() && prof[k]) el.value = prof[k]; });
}
// After an order, the account keeps the details the buyer typed, if it had none yet.
function keepDetails(o){
  if (!acct) return;
  const p = prof || {}, add = {};
  if (!p.name && o.name) add.name = o.name.slice(0, 60);
  if (!p.phone && o.phone) add.phone = o.phone.slice(0, 30);
  if (!p.city && o.city) add.city = o.city.slice(0, 60);
  (Object.keys(add).length ? W.saveProfile(add) : Promise.resolve()).catch(e => console.error(e)).then(loadAcc);
}
function startAcc(){
  W.onAccount(ev => {
    if (ev === "PASSWORD_RECOVERY") { accMode = "newpw"; accMsg = ""; go("account"); }
    if (ev === "SIGNED_IN" || ev === "SIGNED_OUT" || ev === "PASSWORD_RECOVERY") setTimeout(loadAcc, 0);
  });
  loadAcc();
}
$("#v-acc").addEventListener("click", async e => {
  const m = e.target.closest("[data-am]");
  if (m) { accMode = m.dataset.am; accMsg = ""; drawAcc(); const f = $("#aem") || $("#anm"); if (f) f.focus(); return; }
  if (e.target.closest("#aout")) { await W.signOut(); acct = null; prof = null; accOrders = []; accMode = "in"; accMsg = ""; loadAcc(); }
});
$("#v-acc").addEventListener("keydown", e => {
  const b = e.target.closest(".amode [role=tab]"); if (!b || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
  e.preventDefault(); accMode = accMode === "up" ? "in" : "up"; accMsg = ""; drawAcc(); $("#at-" + accMode).focus();
});
$("#v-acc").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, b = f.querySelector("button[type=submit]"), v = id => ($(id) && $(id).value || "").trim();
  const err = m => { accMsg = m; const x = $("#aerr") || $("#pok"); if (x) x.textContent = m; };
  if (f.id === "pf") {
    if (v("#pph") && v("#pph").replace(/\D/g, "").length < 9) { err(t("needPhone")); return; }
    b.disabled = true;
    try { await W.saveProfile({name: v("#pnm"), phone: v("#pph"), city: v("#pcity")}); prof = {name: v("#pnm"), phone: v("#pph"), city: v("#pcity")}; fillDetails(); accMsg = L("Saved ✓", "ተቀምጧል ✓"); drawAcc(); accMsg = ""; }
    catch(x) { err(accErr(x)); b.disabled = false; }
    return;
  }
  const em = v("#aem"), pw = $("#apw") ? $("#apw").value : "";
  if (accMode !== "newpw" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { err(L("Please type your email.", "ኢሜይልዎን ያስገቡ።")); return; }
  if ((accMode === "up" || accMode === "newpw") && pw.length < 8) { err(L("Use at least 8 characters for the password.", "የይለፍ ቃሉ ቢያንስ 8 ፊደል ይሁን።")); return; }
  if (accMode === "in" && !pw) { err(L("Please type your password.", "የይለፍ ቃልዎን ያስገቡ።")); return; }
  b.disabled = true; err("");
  try {
    if (accMode === "forgot") { await W.resetPassword(em, SITE); accMode = "in"; accMsg = L("If that email has an account, a link is on its way. Check your inbox.", "ኢሜይሉ መለያ ካለው ሊንኩ ይደርስዎታል። ኢሜይልዎን ይመልከቱ።"); drawAcc(); return; }
    if (accMode === "newpw") { await W.setPassword(pw); accMode = "in"; accMsg = ""; await loadAcc(); return; }
    if (accMode === "up") {
      const r = await W.signUp(em, pw, v("#anm"), SITE);
      if (r.confirm) { accMode = "in"; accMsg = L("Almost done: open the link we emailed you, then sign in.", "ሊጨርሱ ነው፦ በኢሜይል የላክንልዎትን ሊንክ ይክፈቱ፣ ከዚያ ይግቡ።"); drawAcc(); return; }
    } else await W.signIn(em, pw);
    accMsg = ""; await loadAcc();
  } catch(x) { err(accErr(x)); b.disabled = false; }
});

// Scrolling: the top bar gets a thin line once the page moves, the category bar sticks just under it,
// and a "Back to top" button shows after you scroll far down the shop.
const hd = $("#top"), totop = $("#totop");
const setHd = () => document.documentElement.style.setProperty("--hh", hd.offsetHeight + "px");
function onScroll(){
  hd.classList.toggle("scrolled", scrollY > 4);
  totop.classList.toggle("hide", view !== "shop" || scrollY < 1200);
}
addEventListener("scroll", onScroll, {passive:true});
addEventListener("hashchange", onScroll);
if ("ResizeObserver" in window) new ResizeObserver(setHd).observe(hd); else addEventListener("resize", setHd);
setHd();
totop.addEventListener("click", () => {
  scrollTo({top:0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  hd.querySelector(".logo").focus({preventScroll:true});
});

(async () => {
  if (!W.live) $("#demo").classList.remove("hide");
  const loading = W.loadProducts(); // starts now, while the settings load
  try { S = await W.settings(); } catch(e) { console.error(e); }
  if (!S || !S.markets) { $("#ferr").textContent = t("fail"); S = {service:700, fee_s:0, fee_m:800, fee_l:2300, bulk:[], partners:[], markets:[{id:"th",name:"Thailand",am:"ታይላንድ",cur:"THB",mult:7.75,delivery:500,open:true,shops:["Lazada","Shopee","Shein","Temu"]}]}; }
  await loading;
  items = [];
  applyLang(); renderMine(); route(); loadReviews(); loadRatings(); startAcc();
})();
}
