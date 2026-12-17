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
  sH1a:"ኦሪጅናል ብራንዶችና የታመኑ ሱቆች።", sH1b:"በብር ይክፈሉ።", sLead:"ዋጋዎቹ እስከ አዲስ አበባ ማድረሻን ያካትታሉ። ከመክፈልዎ በፊት የመጨረሻውን ዋጋ እናረጋግጥልዎታለን።",
  mMe:"ለራሴ", mMeD:"አንድ ወይም ጥቂት እቃ", mWs:"በጅምላ", wsMinD:n=>`ለመሸጥ ${n} እና ከዚያ በላይ`,
  wsNote:"ለመሸጥ የሚፈልጉትን እቃዎች ይጨምሩ፣ ከዚያ ዋጋ ይጠይቁ። በቴሌግራም በአንድ እቃ ዝቅ ያለ ዋጋ እንልክልዎታለን።",
  qL:"እቃ ይፈልጉ", qPh2:"Nike፣ ቀሚስ ይፈልጉ ወይም የShopee/Shein ሊንክ ያስገቡ…", toTop:"ወደ ላይ ይመለሱ", catNone2:"እስካሁን የሚመሳሰል የለም። ሌላ ቃል ይሞክሩ ወይም በሊንክ ያዝዙ።",
  lnCardT:"እዚህ አላገኙትም?", lnCardD:"ከShopee፣ Lazada፣ Shein ወይም Temu ሊንክ ይላኩ፣ ዋጋውን በብር ይመልከቱ።",
  lnT:"በሊንክ ይዘዙ", lnL:"እኛ ያልዘረዘርነው እቃ አገኙ? ሊንኩን ይለጥፉ፣ አዲስ አበባ ድረስ ያለውን ሙሉ ዋጋ በብር ይመልከቱ።",
  tShop2:"ሱቅ", tWs:"ጅምላ", tLink:"በሊንክ", sgo3:"ይዘዙ", catBtn2:"ወደ ቦርሳ ጨምር", catAdded:"ተጨምሯል ✓",
  wsT:"የጅምላ ዋጋ ጥያቄ", wsH:"ለመሸጥ ነው የሚገዙት?", wsLead:n=>`${n} ወይም ከዚያ በላይ እቃ ሲያዙ የአንዱ ዋጋ ይቀንሳል። ከሱቁ እቃ ይምረጡ ወይም ሊንክ ይለጥፉ፣ ከዚያ ይህንን ጥያቄ ይላኩ። ዋጋዎን በቴሌግራም እንልክልዎታለን።`,
  wsPick:"ከሱቁ ይምረጡ", wsPasteL:"ወይም ከShopee፣ Lazada፣ Shein ወይም Temu ሊንኮችን ይለጥፉ", wsAdd:"ሊንኮቹን ጨምር", wsBiz:"የንግድዎ መረጃ",
  lBiz:"የሱቅ ወይም የንግድ ስም", lWNote:"የሚፈልጉት (መጠን፣ ቀለም፣ መቼ)", wsSend:"የጅምላ ዋጋዬን ጠይቅ", wsNoPay:"አሁን ክፍያ የለም። መጀመሪያ ዋጋ እንልክልዎታለን።",
  wDoneB:"ጥያቄዎ ደርሷል", wDoneT:"ጥያቄዎ ደርሶናል። ኮድዎ፦", wDoneL:"ይህንን መልዕክት ኮፒ አድርገው በቴሌግራም ለ @WIZ_MARKET ይላኩ። በአንድ እቃ ያለውን ዋጋ እዚያ እንልክልዎታለን።",
  wsBtn:"ወደ ጥያቄ ጨምር", wsIn:"በጥያቄዎ ውስጥ አለ ✓", wsEach:(n,b)=>`መደበኛ ዋጋ በ${n} እቃ፦ አንዱ ወደ ${b} ብር`, wsAsk:"የጅምላ ዋጋውን ይጠይቁን",
  wsCount:n=>`በጥያቄዎ ውስጥ ${n} እቃ`, wsGo:"ዋጋ ጠይቅ", wsNeed:(n,h)=>`ጅምላ ከ${n} እቃ ይጀምራል። አሁን ${h} አለዎት።`,
  wsEmpty:"የጥያቄ ዝርዝርዎ ባዶ ነው። ከሱቁ እቃ ይምረጡ ወይም ከታች ሊንክ ይለጥፉ።", wsLinkItem:"ከሊንክዎ የመጣ እቃ",
  wsUsual:(a,e)=>`በመደበኛ ዋጋ ወደ ${a} ብር ይሆናል (አንዱ ${e} ብር)። የጅምላ ዋጋዎ ከዚህ ያንሳል።`, wsPasteOk:n=>`${n} ሊንክ ተጨምሯል። ብዛቱን ያስተካክሉ።`,
  wsMsg:"የጅምላ ጥያቄ", wsPieces:"እቃ", wsNoteL:"ማስታወሻ",
  revT:"የገዢዎች አስተያየት", rvAsk:"እቃዎ ደርሷል። እንዴት ነበር?", rvStars:"ኮከቦች", rvBody:"አጭር አስተያየት (አማራጭ)", rvName:"ስምዎ (አማራጭ፣ የመጀመሪያ ስም ብቻ)", rvSend:"አስተያየት ላክ", rvPick:"እባክዎ ኮከብ ይምረጡ።", rvWait:"እናመሰግናለን! አስተያየትዎ ካየነው በኋላ ይታያል።", rvDone:"እናመሰግናለን! አስተያየትዎ በገጹ ላይ ይታያል።", rvEdit:"አስተያየቴን ልቀይር", rvAnon:"የWIZ ገዢ", termsL:"ደንቦችና ግላዊነት", termsL2:"ትዕዛዝ እንዴት እንደሚሰራ", proofT:"የደረሱ እውነተኛ ትዕዛዞች", catT:"ለማዘዝ ዝግጁ", catD:"WIZ ከይፋዊና ከታመኑ ሱቆች የመረጣቸው። ዋጋው እስከ አዲስ አበባ ማድረሻን ያካትታል።", catAll:"ሁሉንም ይመልከቱ", catSold:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} ተሽጧል`, catRev:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} ግምገማዎች`, catPhotos:"የገዢዎች ፎቶ አለው", catAddis:"አዲስ አበባ ሱቆች፦ ወደ", tProd:"እቃዎች", catNone:"ተጨማሪ እቃዎች በቅርቡ ይመጣሉ። በመነሻ ገጹ ላይ ማንኛውንም ሊንክ መለጠፍ ይችላሉ።", cAll:"ሁሉም", cDress:"ቀሚሶች", cSet:"ሙሉ ልብሶች", cSleep:"የመኝታ ልብስ", cBeauty:"ውበት", cBag:"ቦርሳዎች", cShoes:"ጫማዎች", cSport:"የስፖርት ልብስ", cBrands:"ብራንዶች", cBrandAll:"ሁሉም ብራንዶች", storeD:(b,s)=>`የ${b} ይፋዊ ሱቅ በ${s} ላይ። WIZ ከዚህ ሱቅ እቃዎችን መርጦ ወደ አዲስ አበባ ያመጣል። WIZ የ${b} አካል አይደለም።`, storeAll:"ሁሉም ሱቆች", stTabP:"እቃዎች", stTabR:n=>`አስተያየቶች (${n})`, stI:"እቃዎች", stS:s=>`የ${s} ደረጃ`, stW:"የWIZ አስተያየቶች", stNew:"እስካሁን የለም", stRvNone:"ለዚህ ሱቅ እስካሁን የWIZ ገዢዎች አስተያየት የለም። ገዢዎች እቃው ከደረሳቸው በኋላ አስተያየት መስጠት ይችላሉ።", stShopSum:(s,a,n)=>`በ${s} ላይ፦ ${a} ኮከብ ከ${n} ደረጃዎች። እያንዳንዱ የእቃ ገጽ ወደ አስተያየቶቹ ይወስዳል።`, stWizD:"WIZ እነዚህን እቃዎች በታይላንድ ካሉ የታመኑ ሱቆች ይመርጣል።", stQ:"በዚህ ሱቅ ውስጥ ይፈልጉ", itBack:"ተመለስ", itSold:"ሻጭ", itVisit:"ሱቁን ይጎብኙ", itMore:"ከዚህ ሱቅ ተጨማሪ", itNone:"ይህ እቃ አሁን በሱቁ ውስጥ የለም።", itShopRevT:s=>`የ${s} ገዢዎች አስተያየት`, itShopRevD:s=>`እነዚህ WIZ እቃውን ከሚገዛበት ከ${s} የመጡ ናቸው።`, itRead:s=>`አስተያየቶቹን በ${s} ላይ ያንብቡ`, itWiz:"WIZ Market", itWizD:"WIZ ይህን እቃ ከታመነ ሱቅ ይገዛል።", wizRev:(a,n)=>`${a} · ${n} የWIZ ገዢዎች አስተያየት`, pkrvT:"የWIZ ገዢዎች አስተያየት", pkrvNone:"እስካሁን የWIZ ገዢዎች አስተያየት የለም። ገዢዎች እቃው ከደረሳቸው በኋላ አስተያየት መስጠት ይችላሉ።", tprT:"እያንዳንዱን እቃ ይገምግሙ", tprD:"ኮከቦችዎ ሌሎች ገዢዎችን ይረዳሉ። WIZ ካየው በኋላ በእቃው ላይ ይታያሉ።", tprSend:"ላክ", storeN:n=>`${n} እቃዎች`, brandOff:b=>`ይፋዊ የ${b} ሱቅ`, orig:"ኦሪጅናል", brandD:"ከብራንዱ ይፋዊ ሱቅ ብቻ። ኦሪጅናል ነው።", catBtn:"ይህን እዘዝ", catSeen:"ዋጋ የታየው", catOpen:"በሱቁ ይመልከቱ", promT2:"WIZ ቃል የሚገባው", pr1:"በሊንክዎ ያለውን እቃ ብቻ በትክክል እንገዛለን።", pr2:"ምንም ከመክፈልዎ በፊት የመጨረሻውን ዋጋ ያያሉ።", pr3:"በየደረጃው የእቃዎን እውነተኛ ፎቶ ያገኛሉ።", pr4:"በቴሌግራም @WIZ_MARKET እውነተኛ ሰዎች ይመልሱልዎታል።",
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
  pkColor:"ቀለም", pkSize:"መጠን", pkSold:"አልቋል", pkPick:"ቀለምና መጠን ይምረጡ", pkPickC:"ቀለም ይምረጡ", pkPickS:"መጠን ይምረጡ", pkChart:"መጠኖቹ የብራንዱን ሰንጠረዥ ይከተላሉ (US፣ UK ወይም EU)። ሲደርሰን እናረጋግጣለን።", pkChart2:"መጠኖቹ የሻጩ ናቸው። ሲያዝዙ ክምችቱን እንደገና እናረጋግጣለን።", pkClose:"ዝጋ", myBagT:"ቦርሳዎ", myBagL:"ቀለሙንና መጠኑን አይተው ትዕዛዝዎን ያስገቡ።", moreShop:"ከሱቁ ተጨማሪ ይምረጡ", each:"አንዱ",
  ceT:"ዋጋዎ በብር", doneB:"ትዕዛዝ ደርሷል", knowT:"ሙሉ ዋጋዎን ይወቁ።", knowL:"አዲስ አበባ ድረስ የሚደርስበትን ሙሉ ዋጋ በብር ይመልከቱ።", add2:"ሌላ እቃ ይጨምሩ",
  totL:"ግምታዊ ጠቅላላ ዋጋ፣ አዲስ አበባ ድረስ", estB:"ግምት", brkT:"ዋጋው እንዴት እንደተሰላ", birrU:"ብር", obTot:"ጠቅላላ", obarN:"ከመክፈልዎ በፊት የመጨረሻውን ዋጋ እናረጋግጥልዎታለን።",
  trT:"ትዕዛዝ መከታተያ", bagL:"ቀጣዩ ሻንጣ ወደ አዲስ አበባ", arrL:"አዲስ አበባ የደረሰው", bagTbc:"ቀኑ በቅርቡ ይገለጻል", actT:"የትዕዛዙ ሂደት", localT:"የአካባቢ ሰዓት", helpT:"በዚህ ትዕዛዝ ላይ እርዳታ ይፈልጋሉ?",
  accT:"መለያ", sellT:"በWIZ ይሽጡ", sellL:"የራስዎን ሱቅ ይክፈቱ። እያንዳንዱን ሱቅና እቃ አስቀድመን እናረጋግጣለን።", myT:"ትዕዛዞችዎ", accL:"የትዕዛዝ ኮዶችዎ በዚህ ስልክ ላይ ተቀምጠዋል። ለመከታተል አንዱን ይንኩ።", accSoon:"በስም መግቢያ ያለው የገዢ መለያ በቅርቡ ይመጣል።", accNone:"በዚህ ስልክ ላይ እስካሁን ትዕዛዝ የለም።", sellH:"በWIZ መሸጥ", deskD:"ለWIZ ቡድን፦ ትዕዛዞችን ያረጋግጡ፣ እያንዳንዱን ደረጃ በፎቶ ያሳውቁ፣ አዲስ ሱቆችንና እቃዎችን ያረጋግጡ።", tapTrack:"ለመከታተል ይንኩ",
  deskL:"የሱቅ ባለቤት ነዎት? የትዕዛዝ ዴስኩን ይክፈቱ", tShop:"መነሻ", tEst:"ዋጋ", tTrack:"መከታተያ", tAcc:"መለያ", sgo2:"ዋጋዬን አሳዩኝ",
  mktOpenL:"አሁን ክፍት ነው። አፑን ይክፈቱ፣ እቃዎችዎን ይምረጡ፣ ሊንካቸውን ኮፒ ያድርጉ።", mktSoonL:"በቅርቡ ይከፈታል። ሊንኩን ለ @WIZ_MARKET ይላኩ፤ ልናመጣው እንደምንችል እንነግርዎታለን።",
  mktApps:n=>`በ${n} ያሉ የሸመታ አፖች`, openApp:n=>`${n} ይክፈቱ`,
  titleS:["ትዕዛዝዎ ደርሶናል።","እቃዎችዎ ባንኮክ ደርሰዋል።","እቃዎችዎ ታሽገዋል።","እቃዎችዎ አዲስ አበባ ደርሰዋል።","ትዕዛዝዎ ዝግጁ ነው።"],
  bulk:(tiers,w)=>tiers.map(t=>`${t.min}+ እቃዎች፦ ${t.off}% ቅናሽ`).join(" · ") + (w?` · ሱቆችና ነጋዴዎች ${w}+ እቃ ሲያዙ ለጅምላ ዋጋ @WIZ_MARKET ያናግሩ።`:"")
 },
 en: {
  wsMinD:n=>`${n}+ pieces to resell`, wsLead:n=>`Order ${n} or more pieces and pay less for each one. Pick items in the shop or paste links, then send this request. We reply on Telegram with your price.`,
  pkColor:"Colour", pkSize:"Size", pkSold:"sold out", pkPick:"Choose a colour and size", pkPickC:"Choose a colour", pkPickS:"Choose a size", pkChart:"Sizes follow the brand's chart (US, UK or EU). We check stock again when you order.", pkChart2:"Sizes are the seller's own. We check stock again when you order.", pkClose:"Close", myBagT:"Your bag", myBagL:"Check the colour and size, then place your order.", each:"each",
  catBtn2:"Add to bag", catAdded:"Added ✓", wsBtn:"Add to quote", wsIn:"In your quote ✓", wsEach:(n,b)=>`Normal price at ${n}: about ${b} birr each`, wsAsk:"Ask us for the wholesale price",
  wsCount:n=>`${n} piece${n==1?"":"s"} in your quote`, wsGo:"Ask for price", wsNeed:(n,h)=>`Wholesale starts at ${n} pieces. You have ${h}.`,
  wsEmpty:"Your quote list is empty. Pick items in the shop or paste links below.", wsLinkItem:"Item from your link",
  wsUsual:(a,e)=>`At normal prices these come to about ${a} birr (${e} birr each). Your wholesale price will be lower.`, wsPasteOk:n=>`Added ${n} link${n>1?"s":""}. Set how many of each.`,
  wsMsg:"wholesale request", wsPieces:"pieces", wsNoteL:"Note",
  arrL:"Arrived in Addis", bagTbc:"Date coming soon", accNone:"No orders on this phone yet.", tapTrack:"Tap to track",
  mktOpenL:"Open now. Tap an app, pick your items and copy their links.", mktSoonL:"Coming soon. Send links to @WIZ_MARKET and we'll tell you if we can take them.",
  mktApps:n=>`Shopping apps in ${n}`, openApp:n=>`Open ${n}`,
  titleS:["We got your order.","Your items are in Bangkok.","Your items are packed.","Your items are in Addis.","Your order is ready."],
  soon:"Coming soon", open:"Open now", light:"Light", lightD:"Clothes, makeup", med:"Medium", medD:"Shoes, heavy dress", heavy:"Heavy", heavyD:"Bag, boots",
  remove:"Remove", item:"Item", noItems:"Your items show here. Type each price as the shop shows it.", pasteHint:"Tap and hold in the box, then tap Paste.", less:"Less", more:"More", mineT:"Your orders:", upd:"Last updated",
  nextS:["Next: we buy your items and they travel to WIZ in Bangkok.","Next: we check them and pack them for the next bag to Addis.","Next: your items fly to Addis Ababa.","Next: we contact you to pick up or deliver.","Your order is ready. Message @WIZ_MARKET to pick it up or get it delivered."], lShop:"Shop", lLink:"Product link", lPrice:"Price at the shop", lQty:"Quantity", lSize:"How heavy is it?", lNote:"Size and colour", notePh:"e.g. M, black",
  bItem:"Items, bought for you", bServ:"WIZ service (once per order)", bDel:"Delivery to Addis (once per order)", bSize:"Weight fee", bOff:"Bigger order discount", catSold:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} sold`, catRev:n=>`${n>=1000 ? (Math.floor(n/100)/10)+"k" : n} reviews`, catPhotos:"Buyer photos in reviews", catAddis:"In Addis shops: about", cAll:"All", cDress:"Dresses", cSet:"Sets", cSleep:"Sleepwear", cBeauty:"Beauty", cBag:"Bags", cShoes:"Shoes", cSport:"Sportswear", cBrands:"Brands", cBrandAll:"All brands", storeD:(b,s)=>`${b}'s own official store on ${s}. WIZ picks items from it and brings them to Addis. WIZ is not part of ${b}.`, storeAll:"All stores", stTabP:"Products", stTabR:n=>`Reviews (${n})`, stI:"Items", stS:s=>`${s} rating`, stW:"WIZ reviews", stNew:"None yet", stRvNone:"No WIZ buyer reviews for this store yet. Buyers can review an item after it reaches them.", stShopSum:(s,a,n)=>`On ${s}: ${a} stars from ${n} ratings. Each product page links to its reviews there.`, stWizD:"WIZ picks these items from trusted shops in Thailand.", stQ:"Search in this store", itBack:"Back", itSold:"Sold by", itVisit:"Visit store", itMore:"More from this store", itNone:"This item is no longer in the shop.", itShopRevT:s=>`${s} buyer reviews`, itShopRevD:s=>`These are from ${s}, where WIZ buys this item.`, itRead:s=>`Read the reviews on ${s}`, itWiz:"WIZ Market", itWizD:"WIZ buys this item from a trusted shop.", wizRev:(a,n)=>`${a} · ${n} WIZ buyer review${n===1?"":"s"}`, pkrvT:"WIZ buyer reviews", pkrvNone:"No WIZ buyer reviews yet. Buyers can review an item after it reaches them.", tprT:"Rate each item", tprD:"Your stars help other buyers. They show on the item after WIZ checks them.", tprSend:"Send", storeN:n=>`${n} item${n===1?"":"s"}`, brandOff:b=>`Official ${b} store`, orig:"Original", brandD:"Only from the brand's own official store, so it's original.", catBtn:"Order this", catSeen:"Price checked", catOpen:"See it in the shop", bEach:"Average per item",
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
document.querySelectorAll("[data-ta]").forEach(e => { EN[e.dataset.ta] = e.getAttribute("aria-label"); });
const D = () => T[lang === "am" ? "am" : "en"];
const t = k => (lang === "am" ? T.am[k] : (T.en[k] ?? EN[k])) ?? T.en[k] ?? EN[k] ?? k;
const L = (en, am) => lang === "am" ? am : en;
let S, items = [], lastTrack = null;
const newItem = () => ({shop: curMkt().shops[0], link:"", price:"", qty:1, size:"s", note:""});

function applyLang(){
  document.documentElement.lang = lang === "am" ? "am" : "en";
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll("[data-tp]").forEach(e => { e.placeholder = t(e.dataset.tp); });
  document.querySelectorAll("[data-ta]").forEach(e => { e.setAttribute("aria-label", t(e.dataset.ta)); });
  document.querySelectorAll("#lang [data-l]").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  renderMarkets(); renderItems(); renderInfo(); calc();
  if (lastTrack !== null) showTrack(lastTrack);
  drawReviews(); drawAcc(); drawOrders();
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
  $("#items").innerHTML = !items.length ? `<p class="empty">${esc(t("noItems"))}</p>` : items.map((it,i) => it.cat ? shopRow(it, i) : `<div class="item" data-i="${i}">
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
  // A bag of shop items only: call it "Your bag" and offer the shop instead of an empty link form.
  const allCat = items.length > 0 && items.every(it => it.cat);
  [["#knowH", allCat ? "myBagT" : "knowT"], ["#knowP", allCat ? "myBagL" : "knowL"]].forEach(([id, k]) => { $(id).dataset.t = k; $(id).textContent = t(k); });
  $("#add").classList.toggle("hide", allCat);
  $("#more").classList.toggle("hide", !items.some(it => it.cat));
}
// The colour and size the buyer chose, as one line: "Colour: Black · Size: UK 8"
const optLine = it => [it.color && `${t("pkColor")}: ${it.color}`, it.fit && `${t("pkSize")}: ${it.fit}`].filter(Boolean).join(" · ");
// A shop item in the bag: photo, name, colour and size, price, quantity. No link or shop price to fill in.
function shopRow(it, i){
  const each = W.price(SC(), $("#market").value, [{price: it.price, qty: 1, size: it.size}]).total;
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

// The shop: products picked from trusted sellers, with search, categories and a Brands section.
// Two modes: "For me" adds items to the bag; "Wholesale" adds them to a quote list for 10+ pieces.
let catSel = "all", brandSel = "", storeSel = "", query = "", mode = "me";
try { mode = localStorage.getItem("wiz-mode") === "ws" ? "ws" : "me"; } catch(e){}
const CATS = [["all","cAll"],["dress","cDress"],["set","cSet"],["sleep","cSleep"],["beauty","cBeauty"],["bag","cBag"],["shoes","cShoes"],["sport","cSport"]];
const prods = () => W.products ? W.products() : [];
// how many bought it: the sold count when we know it, otherwise the number of reviews (a lower bound)
const cnt = p => +p.sold ? t("catSold")(+p.sold) : +p.reviews ? t("catRev")(+p.reviews) : "";
const birrOne = p => W.price(S, p.market || "th", [{price:p.price, qty:1, size:p.size || "s"}]).total;
const wsMin = () => +S.wholesale_min > 1 ? +S.wholesale_min : 10;
// birr for one piece when you take wsMin() of them at normal prices (the wholesale price we quote is lower)
const birrBulk = p => W.price(S, p.market || "th", [{price:p.price, qty:wsMin(), size:p.size || "s"}]).each;
// search matches the name in both languages, the brand, the shop and the category
const fold = x => String(x || "").toLowerCase();
// Each item's reference in an order and in the quote list: its shop link, or for items from WIZ sellers (no outside link) its own page here.
const refOf = p => p.link || location.href.split("#")[0].split("?")[0] + "#item/" + p.id;
const hit = (p, q) => !q || q.split(/\s+/).every(w => [p.en, p.am, p.brand, p.seller, p.shop, p.cat, t(((CATS.find(c => c[0] === p.cat)) || [])[1] || "")].some(v => fold(v).includes(w)));
// WIZ buyer reviews per product: star average and count, from approved reviews only
let RT = {};
async function loadRatings(){ try { RT = Object.fromEntries((await W.productRatings()).map(r => [r.id, r])); } catch(e) { console.error(e); } renderCat(); }
const wizLine = p => { const r = RT[p.id]; return r && +r.n ? t("wizRev")((+r.avg).toFixed(1), +r.n) : ""; };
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
    const seen = p.checked ? new Date(p.checked + "T12:00:00").toLocaleDateString(lang==="am" ? "am-ET" : "en-GB", {day:"numeric", month:"short"}) : "";
    const added = ws && inQuote.has(refOf(p));
    const price = ws ? `<span class="pp">${esc(t("wsEach")(wsMin(), fmt(birrBulk(p))))}</span><span class="pws">${esc(t("wsAsk"))}</span>`
      : `<span class="pp">${fmt(birrOne(p))} <small>${esc(t("birr"))}</small></span>${+p.addis > birrOne(p) ? `<span class="pad">${esc(t("catAddis"))} ${fmt(+p.addis)} ${esc(t("birr"))}</span>` : ""}`;
    // A card, top to bottom: a clean photo, the badge, the name (2 lines at most), the price,
    // small grey details, then the button with the shop link under it. Buttons line up at the bottom of each row.
    return `<article class="pc${ws ? " ws" : ""}" id="p${i}"><a class="pim" href="#item/${esc(p.id)}" tabindex="-1" aria-hidden="true"><img src="${esc(p.img||"")}" alt="" loading="lazy" decoding="async" width="300" height="300"></a><div class="pb">
      <div class="ptop">
      ${p.brand ? badge() : ""}
      <a class="pn" href="#item/${esc(p.id)}">${esc(L(p.en||"", p.am||p.en||""))}</a>
      ${price}
      <div class="pmeta">
      ${wizLine(p) ? `<a class="pwz" href="#item/${esc(p.id)}#rv"><svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc(wizLine(p))}</a>` : ""}
      ${+p.rating || cnt(p) ? `<span class="prs">${esc(p.shop || "")} ${+p.rating ? `<svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc((+p.rating).toFixed(1))}` : ""}${+p.rating && cnt(p) ? " · " : ""}${esc(cnt(p))}</span>` : ""}
      ${p.brand ? (p.storeKind === "official" && !sp ? `<a class="pof" href="#store/${esc(encodeURIComponent(p.storeSlug))}"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("brandOff")(p.brand))}</a>` : `<span class="pof"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("brandOff")(p.brand))}</span>`) : ""}
      ${p.photos ? `<span class="pph"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("catPhotos"))}</span>` : ""}
      ${p.storeKind === "shop" && !sp ? `<a class="pst" href="#store/${esc(encodeURIComponent(p.storeSlug))}">${esc(p.storeName)}</a>` : `<span class="pst">${esc(p.seller||p.shop)}</span>`}
      ${seen ? `<span class="pck">${esc(t("catSeen"))} ${esc(seen)}</span>` : ""}
      </div>
      </div>
      <div class="pact">
      <button type="button" class="${added ? "ghost" : "p"}" data-p="${i}"${added ? ` data-in="1"` : ""}>${esc(t(ws ? (added ? "wsIn" : "wsBtn") : "catBtn2"))}</button>
      ${/^https:\/\//.test(p.link||"") ? `<a class="pln" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t("catOpen"))}</a>` : ""}
      </div>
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
  $("#q").placeholder = on ? t("stQ") : t("qPh2");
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
function renderItem(){
  const p = findItem(itemSel), box = $("#itbox");
  if (!p) { box.innerHTML = `<div class="bar2"><a class="back" href="#shop" aria-label="${esc(t("itBack"))}"><svg class="ic" aria-hidden="true"><use href="#i-back"/></svg></a><b></b><span></span></div><p class="empty">${esc(t("itNone"))}</p>`; return; }
  const ws = mode === "ws" && p.ws, nm = L(p.en || "", p.am || p.en || ""), off = p.storeKind === "official";  // items a seller doesn't sell wholesale show the normal price
  const mine = prods().filter(x => x !== p && x.storeSlug && x.storeSlug === p.storeSlug);
  const added = ws && bulk.some(x => x.link === refOf(p));
  const price = ws ? `<span class="pp">${esc(t("wsEach")(wsMin(), fmt(birrBulk(p))))}</span><span class="pws">${esc(t("wsAsk"))}</span>`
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
      ${r && +r.n ? `<a class="pwz" href="#rv"><svg class="ic" aria-hidden="true"><use href="#i-star"/></svg>${esc(wizLine(p))}</a>` : ""}
      ${shopLine ? `<span class="prs">${esc(p.shop || "")} ${shopLine}</span>` : ""}
      ${p.photos ? `<span class="pph"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${esc(t("catPhotos"))}</span>` : ""}
      ${seen ? `<span class="pck">${esc(t("catSeen"))} ${esc(seen)}</span>` : ""}
      <button type="button" class="${added ? "ghost" : "p"} go" id="itadd">${esc(t(ws ? (added ? "wsIn" : "wsBtn") : "catBtn2"))}</button>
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
  if (r && +r.n && itemRvFor !== p.id) {
    itemRvFor = p.id; itemRv = [];
    W.productReviews(p.id).then(rs => { itemRv = rs || []; if (itemSel != null && String(itemSel) === String(p.id)) drawItemReviews(p); }).catch(e => console.error(e));
  }
}
function drawItemReviews(p){
  if (itemRvFor !== p.id || !itemRv.length) return;
  $("#itrvl").innerHTML = itemRv.map(r => `<figure class="rv"><div class="stars" aria-label="${r.stars} ${esc(t("rvStars"))}">${starLine(r.stars)}</div>${r.body ? `<p>${esc(r.body)}</p>` : ""}<figcaption>${esc(r.name || t("rvAnon"))}</figcaption></figure>`).join("");
}
$("#itbox").addEventListener("click", e => {
  const b = e.target.closest("#itadd"); if (!b) return;
  const p = findItem(itemSel); if (!p) return;
  if (mode === "ws") {
    if (bulk.some(x => x.link === refOf(p))) { go("wholesale"); return; }
    addBulk({shop: p.shop, link: refOf(p), name: p.en || "", img: p.img || "", price: +p.price || 0, size: p.size || "s", qty: wsMin()});
    renderCat(); return;
  }
  if ((p.colors||[]).length || (p.sizes||[]).length) { openPick(p, b); return; }
  if (addToBag(p, "", "", 1)) flashAdded(b);
});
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
  renderBar(r);
  const nt = W.nextTier(S, r.n), D = T[lang==="am"?"am":"en"];
  $("#nudge").textContent = !r.n ? "" : nt ? D.nudgeMore({need: nt.min - r.n, off: nt.off}) : D.nudgeEach(fmt(r.each));
  return r;
}

// The bar at the bottom of the shop. For me: the bag total and Check out. Wholesale: the pieces in the quote and Ask for price.
function renderBar(r){
  if (!S) return;
  const ws = mode === "ws", onShop = view === "shop" || view === "link";
  if (ws) {
    const n = bulk.reduce((a, x) => a + (+x.qty || 0), 0);
    $("#sbar").innerHTML = `<div><span class="small">${esc(t("wsT"))}</span><b>${esc(t("wsCount")(n))}</b></div><button type="button" class="p" data-go="wholesale"><span>${esc(t("wsGo"))}</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>`;
    $("#sbar").classList.toggle("hide", !n || view !== "shop");
    return;
  }
  r = r || W.price(SC(), $("#market").value, items);
  $("#sbar").innerHTML = `<div><span class="small">${esc(t("tot"))}</span><b>${fmt(r.total)} ${esc(t("birr"))}</b></div><button type="button" class="p" data-go="estimate"><span>${esc(t("sgo3"))}</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></button>`;
  $("#sbar").classList.toggle("hide", !r.total || !onShop);
}
$("#sbar").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });

$("#f").addEventListener("submit", async e => {
  e.preventDefault(); $("#ferr").textContent = "";
  const m = curMkt(), r = calc(), phone = $("#ph").value.trim();
  if (!m.open) { $("#ferr").textContent = t("soonMsg"); return; }
  // Shop items carry their name, and their colour and size go in the note the desk shows (always in English for staff).
  const clean = items.map(it => ({shop: it.shop, link: String(it.link||"").trim(), price: +it.price || 0, qty: Math.max(1, Math.floor(+it.qty || 1)), size: it.size,
    ...(it.cat ? {name: it.name || "", from_shop: true, ...(it.pid ? {pid: it.pid} : {})} : {}),
    note: (it.cat ? [it.color && `Colour: ${it.color}`, it.fit && `Size: ${it.fit}`].filter(Boolean).join(" · ") : String(it.note||"").trim()).slice(0,120)}));
  if (!clean.length || clean.some(it => !it.link || !it.price)) { $("#ferr").textContent = t("needLink"); return; }
  if (phone.replace(/\D/g,"").length < 9) { $("#ferr").textContent = t("needPhone"); return; }
  const b = $("#send"), bt = b.querySelector("span"); b.disabled = true; bt.textContent = t("sending");
  try {
    const o = {market:m.id, items:clean, item_count:r.n, currency:m.cur, estimate:r.total, name:$("#nm").value.trim(), phone, city:$("#city").value.trim()};
    const code = await W.createOrder(o);
    const site = location.href.split("#")[0].split("?")[0];
    $("#dcode").textContent = code;
    // Shop items are named with their colour and size; only items sent by link show the link.
    const lines = clean.map((it,i) => it.from_shop ? `${i+1}. ${it.name} × ${it.qty}${it.note ? ` · ${it.note}` : ""}`
      : `${i+1}. ${ALIAS[it.shop]||it.shop} · ${it.price} ${m.cur} × ${it.qty}${it.note ? ` · ${it.note}` : ""}\n   ${it.link}`).join("\n");
    $("#dmsg").textContent = `WIZ order ${code} (${[...new Set(clean.map(i => ALIAS[i.shop]||i.shop))].join(", ")}, ${r.n} ${t(r.n==1?"item1":"items")})\n${lines}\n${L("Estimate","ግምታዊ ዋጋ")}: ${fmt(r.total)} ${t("birr")}\n${o.name || "-"} · ${phone}\n${L("Track","ይከታተሉ")}: ${site}#${code}`;
    $("#tglink").href = "https://t.me/" + encodeURIComponent(W.tg);
    $("#dtrack").href = "#" + code;
    $("#payinfo").innerHTML = payBox(null, r.total); $("#payinfo").classList.remove("hide");
    $("#done").classList.remove("hide");
    scrollTo(0, 0);
    remember(code); keepDetails(o); items = []; $("#nm").value = ""; $("#ph").value = ""; renderItems(); calc(); fillDetails();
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
    if (r && edit !== p.id) return `<div class="tpr">${top}<p style="margin:6px 0 0"><span class="stars" aria-label="${r.stars} ${esc(t("rvStars"))}">${starLine(r.stars)}</span> ${esc(t(r.approved ? "rvDone" : "rvWait"))}</p>${r.approved ? "" : `<button type="button" class="ghost" data-tpr-edit="${p.id}">${esc(t("rvEdit"))}</button>`}</div>`;
    return `<form class="tpr" data-tpr="${p.id}" data-code="${esc(code)}">${top}
      <div class="starpick" role="radiogroup" aria-label="${esc(t("rvStars"))}">${[1,2,3,4,5].map(n => `<label><input type="radio" name="tps${p.id}" value="${n}"${r && r.stars === n ? " checked" : ""}><span aria-hidden="true">★</span><span class="vh">${n} ${esc(t("rvStars"))}</span></label>`).join("")}</div>
      <textarea maxlength="300" rows="2" aria-label="${esc(t("rvBody"))}" placeholder="${esc(t("rvBody"))}"></textarea>
      <p class="err"></p><button class="p" type="submit">${esc(t("tprSend"))}</button></form>`;
  }).join("") : "";
}
$("#tprev").addEventListener("submit", async e => {
  const f = e.target.closest("form[data-tpr]"); if (!f) return; e.preventDefault();
  const id = +f.dataset.tpr, stars = +(f.querySelector("input[type=radio]:checked") || {}).value || 0, err = f.querySelector(".err"), b = f.querySelector("button[type=submit]");
  if (!stars) { err.textContent = t("rvPick"); return; }
  b.disabled = true; err.textContent = "";
  try { await W.submitProductReview(f.dataset.code, id, stars, f.querySelector("textarea").value.trim(), ""); await loadOrderItems(f.dataset.code); }
  catch(x) { err.textContent = t("fail"); b.disabled = false; console.error(x); }
});
$("#tprev").addEventListener("click", e => { const b = e.target.closest("[data-tpr-edit]"); if (b && lastTrack) drawOrderItems(lastTrack.code, +b.dataset.tprEdit); });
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
  $("#tprev").innerHTML = ""; $("#tprev").classList.add("hide");
  if (delivered) loadOrderItems(d.code);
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
// #shop (the store, also #products), #wholesale, #link, #estimate (the bag and checkout), #track, #account,
// or an order code like #WIZ-AB12C (opens Track with that order).
const VIEWS = {item:"v-item", shop:"v-shop", products:"v-shop", wholesale:"v-bulk", link:"v-link", estimate:"v-est", track:"v-track", account:"v-acc"};
const TABS = {item:"shop", shop:"shop", products:"shop", wholesale:"ws", link:"link", estimate:"shop", track:"track", account:"acc"};
let view = "shop";
const go = v => { if (location.hash === "#" + v) route(); else location.hash = "#" + v; };
function route(){
  let h = decodeURIComponent(location.hash.slice(1)); const q = new URLSearchParams(location.search).get("track");
  if (/(^|&)(access_token|error_code|error)=/.test(h)) h = "account";  // an email link from sign-up or "forgot password"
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
$("#cchips").addEventListener("click", e => { const b = e.target.closest("button[data-c]"); if (b) { catSel = b.dataset.c; brandSel = ""; renderCat(); } });
$("#bchips").addEventListener("click", e => { const b = e.target.closest("button[data-b]"); if (b) { brandSel = b.dataset.b; renderCat(); } });
$("#q").addEventListener("input", () => { query = $("#q").value; renderCat(); });
// A shop link pasted (or typed, then Enter) in the search box goes to "By link", which works out its price in birr.
function searchLink(){
  const v = $("#q").value; if (!/https?:\/\/\S/.test(v)) return false;
  $("#q").value = ""; query = ""; renderCat();
  $("#paste").value = v; $("#pasteB").click();
  if (location.hash !== "#estimate") go("link");  // nothing it could read: show the message on the By link screen
  return true;
}
$("#q").addEventListener("paste", () => setTimeout(searchLink, 0));
$("#q").addEventListener("keydown", e => { if (e.key === "Enter" && searchLink()) e.preventDefault(); });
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
    addBulk({shop: p.shop, link: refOf(p), name: p.en || "", img: p.img || "", price: +p.price || 0, size: p.size || "s", qty: wsMin()});
    renderCat(); return;
  }
  // Items with colours or sizes open the chooser first; the rest go straight in the bag.
  if ((p.colors||[]).length || (p.sizes||[]).length) { openPick(p, b); return; }
  if (addToBag(p, "", "", 1)) flashAdded(b);
});
function flashAdded(b){
  if (!b) return;
  b.textContent = t("catAdded"); b.classList.add("ok");
  setTimeout(() => { b.textContent = t("catBtn2"); b.classList.remove("ok"); }, 1400);
}
// Put a shop item in the bag. The same item in the same colour and size only raises the quantity.
function addToBag(p, color, fit, qty){
  if ($("#market").value !== (p.market || "th")) { $("#market").value = p.market || "th"; $("#market").dispatchEvent(new Event("change")); }
  items = items.filter(it => it.link || it.price);
  const same = items.find(it => it.cat && it.link === refOf(p) && it.color === color && it.fit === fit);
  if (same) same.qty = Math.min(99, (Math.floor(+same.qty) || 1) + qty);
  else {
    if (items.length >= 30) return false;
    items.push({cat: 1, pid: p.id || null, shop: p.shop, link: refOf(p), price: String(p.price), qty, size: p.size || "s", note: "", name: p.en || "", am: p.am || "", img: p.img || "", color, fit});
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
try { bulk = JSON.parse(localStorage.getItem("wiz-bulk")) || []; } catch(e){}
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
    ${x.img ? `<img src="${esc(x.img)}" alt="" width="64" height="64">` : `<span class="wph"><svg class="ic" aria-hidden="true"><use href="#i-link"/></svg></span>`}
    <div class="wbody"><b>${esc(x.name || t("wsLinkItem"))}</b><span class="small">${esc(ALIAS[x.shop] || x.shop || "")}${x.price ? ` · ${esc(x.price)} THB` : ""}</span>
    ${!x.name && x.link ? `<span class="small wl">${esc(x.link)}</span>` : ""}
    <div class="wrow"><div class="step"><button type="button" data-a="dec" aria-label="${esc(t("less"))}">−</button><input data-k="qty" type="number" min="1" step="1" inputmode="numeric" aria-label="${esc(t("lQty"))}" value="${esc(x.qty)}"><button type="button" data-a="inc" aria-label="${esc(t("more"))}">+</button></div>
    <button type="button" class="ghost" data-a="rm">${esc(t("remove"))}</button></div></div></div>`).join("");
  bulkSum();
}
function bulkSum(){
  const n = bulk.reduce((a, x) => a + (+x.qty || 0), 0), priced = bulk.filter(x => +x.price > 0);
  const lines = [];
  if (n && n < wsMin()) lines.push(t("wsNeed")(wsMin(), n));
  else if (n) lines.push(t("wsCount")(n) + ".");
  if (priced.length) {
    const r = W.price(S, "th", priced.map(x => ({price: x.price, qty: Math.max(1, Math.floor(+x.qty) || 1), size: x.size})));
    lines.push(t("wsUsual")(fmt(r.total), fmt(r.each)));
  }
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
$("#wadd").addEventListener("click", () => {
  const links = [...new Set(($("#wpaste").value.match(/https?:\/\/[^\s<>"']+/g) || []).map(u => u.replace(/[).,;!?]+$/, "")))];
  if (!links.length) { $("#wpmsg").textContent = t("pasteNone"); return; }
  let added = 0;
  for (const u of links) { const st = storeOf(u); addBulk({shop: st ? st.name : "", link: u, name: "", img: "", price: 0, size: "s", qty: 1}); added++; }
  $("#wpaste").value = ""; $("#wpmsg").textContent = t("wsPasteOk")(added); renderBulk();
});
$("#wf").addEventListener("submit", async e => {
  e.preventDefault(); $("#werr").textContent = "";
  const n = bulk.reduce((a, x) => a + (Math.floor(+x.qty) || 0), 0), phone = $("#wph").value.trim();
  if (!bulk.length) { $("#werr").textContent = t("wsEmpty"); return; }
  if (n < wsMin()) { $("#werr").textContent = t("wsNeed")(wsMin(), n); return; }
  if (phone.replace(/\D/g,"").length < 9) { $("#werr").textContent = t("needPhone"); return; }
  const b = $("#wsend"), bt = b.querySelector("span"); b.disabled = true; bt.textContent = t("sending");
  try {
    const clean = bulk.map(x => ({shop: x.shop || "", link: String(x.link || ""), name: String(x.name || "").slice(0, 120), price: +x.price || 0, qty: Math.max(1, Math.floor(+x.qty) || 1), size: x.size || "s", note: ""}));
    const priced = clean.filter(x => x.price > 0), est = priced.length ? W.price(S, "th", priced).total : 0;
    const note = $("#wnote").value.trim().slice(0, 500);
    const o = {market: "th", kind: "wholesale", items: clean, item_count: n, currency: "THB", estimate: est, name: $("#wnm").value.trim(), phone, city: $("#wcity").value.trim(), buyer_note: note};
    const code = await W.createOrder(o);
    const site = location.href.split("#")[0].split("?")[0];
    $("#wcode").textContent = code;
    $("#wmsg").textContent = `WIZ ${t("wsMsg")} ${code} (${n} ${t("wsPieces")})\n` + clean.map((x, i) => `${i+1}. ${x.name || t("wsLinkItem")} × ${x.qty}${x.link ? `\n   ${x.link}` : ""}`).join("\n")
      + (note ? `\n${t("wsNoteL")}: ${note}` : "") + `\n${o.name || "-"} · ${phone}\n${L("Track","ይከታተሉ")}: ${site}#${code}`;
    $("#wtg").href = "https://t.me/" + encodeURIComponent(W.tg);
    $("#wtrack").href = "#" + code;
    $("#wdone").classList.remove("hide"); $("#wf").classList.add("hide");
    remember(code); keepDetails(o); bulk = []; saveBulk(); renderCat(); scrollTo(0, 0);
  } catch(err) { $("#werr").textContent = t("fail"); console.error(err); }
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
  const rows = accOrders.map(o => { seen.add(o.code); const st = W.STEPS[o.step] || W.STEPS[0];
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
    try { await W.saveProfile({name: v("#pnm"), phone: v("#pph"), city: v("#pcity")}); prof = {name: v("#pnm"), phone: v("#pph"), city: v("#pcity")}; accMsg = L("Saved ✓", "ተቀምጧል ✓"); drawAcc(); accMsg = ""; }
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

// Fix 4: "See the 6 quick checks" opens the checks box and scrolls to it
$("#toGuide").addEventListener("click", e => { e.preventDefault(); const g = $("#guide"); g.open = true; if (view !== "link") go("link"); setTimeout(() => g.scrollIntoView({behavior:"smooth", block:"start"}), 30); });

(async () => {
  if (!W.live) $("#demo").classList.remove("hide");
  const loading = W.loadProducts(); // starts now, while the settings load
  try { S = await W.settings(); } catch(e) { console.error(e); }
  if (!S || !S.markets) { $("#ferr").textContent = t("fail"); S = {service:700, fee_s:0, fee_m:800, fee_l:2300, bulk:[], partners:[], markets:[{id:"th",name:"Thailand",am:"ታይላንድ",cur:"THB",mult:7.75,delivery:500,open:true,shops:["Lazada","Shopee","Shein","Temu"]}]}; }
  await loading;
  $("#market").innerHTML = ""; renderMarkets();
  items = [];
  applyLang(); renderMine(); route(); loadReviews(); loadRatings(); startAcc();
})();
}
