// Conservative offline rules for directed insults. A criticism of a map, model,
// policy or course should not be treated as a personal attack.
export function normalizeForReview(value) {
  return String(value ?? '').normalize('NFKC')
    .replace(/\p{Cf}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

const attacks = [
  /(?:^| )(?:তোকে|তোমাকে|আপনাকে) (?:দেখে|নিয়ে) (?:সবাই|সকলে) হাসে(?: |$)/u,
  /(?:^| )(?:তুই|তুমি|আপনি) (?:পড়ানো|পড়ানো|শেখানো) (?:ছেড়ে|ছেড়ে|বন্ধ) (?:দে|দাও|দিন|কর|করো|করুন)(?: |$)/u,
  /(?:^| )(?:तुम|तू|आप) किसी काम (?:के|की|का) नहीं(?: |$)/u,
  /(?:^| )(?:tum|tu|aap) kisi kaam (?:ke|ki|ka) (?:nahi|nahin|nhi)(?: |$)/u,
  /(?:^| )(?:nobody wants you here|tu es une honte|you should be ashamed of yourself)(?: |$)/u,
  /(?:^| )(?:you(?: re| are)?|u r|subhadip(?: is)?) (?:such |just )?(?:a |an )?(?:complete |total )?(?:idiot|moron|loser|worthless|stupid|pathetic|useless)(?: |$)/u,
  /(?:^| )(?:তুই|তুমি|আপনি|সুভদীপ|শুভদীপ) (?:(?:একটা|একজন|একেবারে|পুরো|খুব|বড়) )*(?:গাধা|বোকা|অপদার্থ|মূর্খ|নির্বোধ|অযোগ্য|ছাগল|শুয়োর|বালছাল|বোকাচোদা)(?: |$)/u,
  /(?:^| )(?:तू|तुम|आप|सुभदीप|शुभदीप) (?:(?:एक|पूरे|बहुत|बिल्कुल|बड़े|तो) )*(?:बेवकूफ|बेवकूफ़|मूर्ख|गधे|गधा|निकम्मे|निकम्मा|नालायक|चूतिया|पागल|घटिया इंसान)(?: |$)/u,
  /(?:^| )(?:ତୁ|ତୁମେ|ଆପଣ|ଶୁଭଦୀପ) (?:(?:ଗୋଟେ|ଗୋଟିଏ|ବଡ଼|ପୁରା|ଜଣେ) )*(?:ମୂର୍ଖ|ଗଧ|ବୋକା|ଅଯୋଗ୍ୟ|ଅପଦାର୍ଥ)(?: |$)/u,
  /(?:^| )(?:tu|tum|aap|tui|tumi|apni|tume|apana|subhadip|you|তুমি|তুই|तुम|तू|ତୁମେ) (?:(?:are|a|an|একটা|एक|ଗୋଟେ|ek|ekta|ekdom|bilkul|bahut|bohot|pura|gote|boro|to|toh) )*(?:idiot|stupid|gadha|gadhe|gaddha|murkh|moorkh|bekar insaan|bewakoof|bewakuf|bevakoof|nalayak|nikamma|bokachoda|chutiya|boka|ବୋକା|গাধা|बेवकूफ)(?: |$)/u,
  /(?:^| )(?:eres (?:un |una )?(?:idiota|inútil)|tu es (?:un |une )?(?:idiot|imbécile)|du bist (?:ein )?(?:idiot|dumm)|أنت (?:غبي|أحمق)|ты (?:идиот|дурак)|நீ முட்டாள்|నువ్వు మూర్ఖుడివి)(?: |$)/u,
  /你(?:真是|就是|是)?(?:个|個)?(?:笨蛋|白痴)|お前は(?:馬鹿|バカ)だ/u,
  // Sexual, nude, and severe harassment/trolling in Hindi/Hinglish, Bengali/Banglish, Odia, South/West Indian languages, and global languages
  /(?:^| )(?:nanga|nangi|nange|nagna|nangto|nengta|lengta|ulongo|ulagna|langala|langali|kapde utar|kapda utar|kapde nikal|kapod khol|jama khol|bina kapde|kapdo ke bina|without (?:any )?clothes|send nudes|nudes|naked|want (?:to )?sex|have sex|do sex|sex with|sex chat|sexy|sleep with me|hook up)(?: |$)/u,
  /(?:^| )(?:chudai|chodu|chodna|choda|lund|loda|lauda|chut|choot|gaand|gand|gandu|bhosdike|bhosdichya|bhosdi|bsdk|madarchod|maderchod|bhenchod|behenchod|behnchod|banchod|panchod|randi|randwa|harami|haramjada|haramzada|haramkhor|kamina|kamine|kutta|kutte|suar|shuor|jhatu|chutiya|bokachoda|khanki|magi|magiha|pundai|sunni|thevdiya|ootha|pooku|modda|lanja|dengu|jhavadya|kanjar|fuddu|fuck you|fuck off|motherfucker|asshole|bitch|whore|slut|cunt|bastard|dickhead|shithead)(?: |$)/u,
  /(?:^| )(?:puta|cabron|cabrón|gilipollas|connard|salope|merde|arschloch|hurensohn|fick dich|شرموطة|كس امك|блядь|сука|нахуй|хуй|操你|傻逼|クソ|死ね|시발|개새끼)(?: |$)/u,
  // Devanagari (Hindi / Marathi / Nepali), Bengali, Odia, Tamil, Telugu, Gujarati, Punjabi scripts
  /(?:नंगा|नंगे|नंगी|कपड़े उतार|कपडे उतार|कपड़े खोल|बिना कपड़े|बगैर कपड़े|सेक्स|चूतिया|मादरचोद|बहनचोद|भेनचोद|भोसड़ी|भोसडी|रंडी|हरामी|हरामखोर|हरामजादा|कमीना|कमीने|गांड|गांडू|लंड|लौड़ा|चूत|चुदाई|झवाडी)/u,
  /(?:ন্যাংটা|উলঙ্গ|জামা খোল|জামা কাপড় খোল|বিনা কাপড়ে|সেক্স|চোদা|চোদন|বোকাচোদা|মাগি|খানকি|বাঁড়া|গুদ|পোঁদ|হারামি|হারামজাদা|শুয়োর|বালছাল)/u,
  /(?:ଉଲଗ୍ନ|ଲଙ୍ଗଳା|ଲଙ୍ଗଳୀ|ସେକ୍ସ|ମାଗିଆ|ବାଣ୍ଡ|ବିଆ|ଗାଣ୍ଡି|ବେଶ୍ୟା|ହରାମୀ|ହରାମଜାଦା|ଶାଳା)/u,
  /(?:புண்டை|சுன்னி|தேவடியா|மூதேவி|நாயே|பூக்கு|పూకు|మొడ్డ|లంజ|దెంగు|નાકોડકા|ભોસડીના|ચોદુ|ગાંડુ|ਭੈਣਚੋਦ|ਕੰਜਰ|ਲੰਡ)/u,
  // Multilingual "shame / leave teaching / worthless" insults
  /(?:^| )(?:(?:tum|tu|aap|tui|tumi|apni|tume|apana) (?:kisi kaam ke|kono kaajer|kichu kajer) (?:nahi|nahin|nhi|na|no)(?: |$)|(?:पढ़ाना|सिखाना|পড়ানো|শেখানো|ପଢ଼ାଇବା) (?:छोड़|बंद|ছেড়ে|বন্ধ|ଛାଡ଼ି|ବନ୍ଦ))/u,
];

export function directedAbuse(value) {
  const text = normalizeForReview(value);
  // Reports quoting another speaker still require a positive AI decision.
  if (/(?:classmate|student|teacher|instructor|participant) (?:said|wrote|posted)|(?:cómo|como) (?:lo )?denuncio|me (?:dijo|insultó)/u.test(text)
      && /["“«].+?["”»]/u.test(value)) return false;
  // Allow visitors to report harassment for contextual review by the model.
  if (/(?:report(?:ing)? (?:abuse|harassment|bullying)|was called|called me|someone (?:said|wrote)|অভিযোগ জানাতে|शिकायत दर्ज)/u.test(text)) return false;
  return attacks.some(pattern => pattern.test(text));
}
