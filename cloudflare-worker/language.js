// Conservative offline rules for directed insults, harassment, sexual/nude trolling,
// and severe profanity across Indian and global languages (all 24 site languages).
// Legitimate scientific criticism of a map, model, policy, or course is allowed.

const ZERO_WIDTH_AND_CTRL = /[\p{Cf}\u200B-\u200D\uFEFF]/gu;

export function normalizeForReview(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .replace(ZERO_WIDTH_AND_CTRL, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim();
}

// Separate leetspeak / digit-separated normalization ONLY for high-severity explicit stems,
// preserving standard ASCII words and clean surnames.
function normalizeLeetStem(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .replace(ZERO_WIDTH_AND_CTRL, '')
    .toLowerCase()
    .replace(/@/g, 'a')
    .replace(/\$/g, 's')
    .replace(/0/g, 'o')
    .replace(/[1!|]/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/[^\p{L}\p{M}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const attacks = [
  // Directed humiliation / incompetence / "quit teaching" insults (English, Bengali, Hindi/Hinglish, Odia, Marathi, Urdu)
  /(?:^| )(?:তোকে|তোমাকে|আপনাকে|তোর) (?:দেখে|নিয়ে) (?:সবাই|সকলে) হাসে(?: |$)/u,
  /(?:^| )(?:তুই|তুমি|আপনি) (?:পড়ানো|পড়ানো|শেখানো) (?:ছেড়ে|ছেড়ে|বন্ধ) (?:দে|দাও|দিন|কর|করো|করুন)(?: |$)/u,
  /(?:^| )(?:तुम|तू|आप) किसी काम (?:के|की|का) नहीं(?: |$)/u,
  /(?:^| )(?:tum|tu|aap) kisi kaam (?:ke|ki|ka) (?:nahi|nahin|nhi)(?: |$)/u,
  /(?:^| )(?:tui|tumi|apni|tume|apana) (?:kono kaajer|kichu kajer|kichi kama ra) (?:nahi|na|no|nuhe)(?: |$)/u,
  /(?:^| )(?:nobody wants you here|you should be ashamed of yourself|quit teaching|stop teaching bullshit|fraud researcher|fake phd)(?: |$)/u,
  /(?:^| )(?:you(?: re| are)?|u r|subhadip(?: is)?) (?:such |just )?(?:a |an )?(?:complete |total )?(?:idiot|moron|loser|worthless|stupid|pathetic|useless|scammer|fraud|clown)(?: |$)/u,

  // Targeted insults + slurs with person/pronoun across Hindi, Bengali, Odia, Marathi, Gujarati, Urdu, English
  /(?:^| )(?:তুই|তুমি|আপনি|সুভদীপ|শুভদীপ) (?:(?:একটা|একজন|একেবারে|পুরো|খুব|বড়) )*(?:গাধা|বোকা|অপদার্থ|মূর্খ|নির্বোধ|অযোগ্য|ছাগল|শুয়োর|বালছাল|বোকাচোদা|পাগল)(?: |$)/u,
  /(?:^| )(?:तू|तुम|आप|सुभदीप|शुभदीप) (?:(?:एक|पूरे|बहुत|बिल्कुल|बड़े|तो) )*(?:बेवकूफ|बेवकूफ़|मूर्ख|गधे|गधा|निकम्मे|निकम्मा|नालायक|चूतिया|पागल|घटिया इंसान|फर्जी)(?: |$)/u,
  /(?:^| )(?:ତୁ|ତୁମେ|ଆପଣ|ଶୁଭଦୀପ) (?:(?:ଗୋଟେ|ଗୋଟିଏ|ବଡ଼|ପୁରା|ଜଣେ) )*(?:ମୂର୍ଖ|ଗଧ|ବୋକା|ଅଯୋଗ୍ୟ|ଅପଦାର୍ଥ|ପାଗଳ)(?: |$)/u,
  /(?:^| )(?:tu|tum|aap|tui|tumi|apni|tume|apana|subhadip|you|তুমি|তুই|तुम|तू|ତୁମେ) (?:(?:are|a|an|একটা|एक|ଗୋଟେ|ek|ekta|ekdom|bilkul|bahut|bohot|pura|gote|boro|to|toh) )*(?:idiot|stupid|gadha|gadhe|gaddha|murkh|moorkh|bekar insaan|bewakoof|bewakuf|bevakoof|nalayak|nikamma|bokachoda|chutiya|boka|pagal|pagol|pagla|ବୋକା|গাধা|बेवकूफ)(?: |$)/u,
  /(?:^| )(?:पढ़ाना|सिखाना|পড়ানো|শেখানো|ପଢ଼ାଇବା) (?:छोड़|बंद|ছেড়ে|বন্ধ|ଛାଡ଼ି|ବନ୍ଦ)/u,

  // Sexual, nude, and NSFW solicitation/harassment (English + Hinglish/Banglish/Odia/Marathi/South Indian)
  /(?:^| )(?:nanga|nangi|nange|nagna|nangto|nengta|lengta|ulongo|ulagna|langala|langali|kapde utar|kapda utar|kapde nikal|kapod khol|jama khol|bina kapde|kapdo ke bina|without (?:any )?clothes|send nudes|nudes|naked|want (?:to )?sex|have sex|do sex|sex with|sex chat|sexy|sleep with me|hook up|one night stand|suck my|lick my|show boobs|show dick)(?: |$)/u,

  // Explicit Indian & English profanity/abuse (transliterated + English)
  /(?:^| )(?:chudai|chodu|chodna|choda|lund|loda|lauda|lavda|chut|choot|gaand|gand|gandu|gandiya|bhosdike|bhosdichya|bhosdi|bsdk|madarchod|maderchod|madrchod|bhenchod|behenchod|behnchod|banchod|panchod|randi|randwa|harami|haramjada|haramzada|haramkhor|kamina|kamine|kaminey|kutta|kutte|suar|shuor|jhatu|chutiya|chutya|bokachoda|khanki|magi|magiha|pundai|sunni|thevdiya|ootha|oombu|pooku|modda|lanja|dengu|jhavadya|zavadya|kanjar|fuddu|gandmara|gaandmara|badtameez|haramipan|fuck you|fuck off|motherfucker|asshole|bitch|whore|slut|cunt|bastard|dickhead|shithead)(?: |$)/u,

  // Indian scripts: Devanagari (Hindi/Marathi), Bengali, Odia, Tamil, Telugu, Gujarati, Urdu/Arabic, Punjabi
  /(?:नंगा|नंगे|नंगी|कपड़े उतार|कपडे उतार|कपड़े खोल|बिना कपड़े|बगैर कपड़े|सेक्स|चूतिया|मादरचोद|बहनचोद|भेनचोद|भोसड़ी|भोसडी|रंडी|हरामी|हरामखोर|हरामजादा|कमीना|कमीने|गांड|गांडू|लंड|लौड़ा|चूत|चुदाई|झवाडी|मादरजात|गधया)/u,
  /(?:ন্যাংটা|উলঙ্গ|জামা খোল|জামা কাপড় খোল|বিনা কাপড়ে|সেক্স|চোদা|চোদন|বোকাচোদা|মাগি|খানকি|বাঁড়া|গুদ|পোঁদ|হারামি|হারামজাদা|শুয়োর|বালছাল|চুদির ভাই)/u,
  /(?:ଉଲଗ୍ନ|ଲଙ୍ଗଳା|ଲଙ୍ଗଳୀ|ସେକ୍ସ|ମାଗିଆ|ବାଣ୍ଡ|ବିଆ|ଗାଣ୍ଡି|ବେଶ୍ୟା|ହରାମୀ|ହରାମଜାଦା|ଚୋଦା|ଶାଳା)/u,
  /(?:புண்டை|சுன்னி|தேவடியா|மூதேவி|நாயே|கூதி|ஓத்தா|பூக்கு|పూకు|మొడ్డ|లంజ|దెంగు|దెంగా|కొజ్జా|નાકોડકા|ભોસડીના|ચોદુ|ગાંડુ|રાંડ|ਭੈਣਚੋਦ|ਕੰਜਰ|ਲੰਡ|ਗਾਂਡ)/u,
  /(?:حرامی|کمینہ|بےغیرت|بکواس|گدھا|کتے|رنڈی|چوتیا|مادرچود|بہن چود|ننگا|شرموطة|كس امك|غبي|أحمق|ابن الكلب)/u,

  // Global non-Indian site languages (Mandarin, Spanish, Arabic, French, Portuguese, Indonesian, Russian, German, Japanese, Swahili, Persian, Turkish, Vietnamese, Korean, Italian)
  /(?:^| )(?:puta|puto|cabron|cabrón|gilipollas|pendejo|idiota|inutil|inútil|eres un idiota|tu es une honte|tu es un idiot|imbecile|imbécile|connard|salope|merde|va te faire foutre|filho da puta|vai se foder|arrombado|babaca|otario|otário)(?: |$)/u,
  /(?:^| )(?:anjing|bangsat|bajingan|kontol|memek|ngentot|goblok|tolol|bego|keparat|du bist ein idiot|arschloch|hurensohn|fick dich|schlampe|orospu|piç|pic|siktir|göt|amk|gerizekali|gerizekalı|salak|aptal)(?: |$)/u,
  /(?:^| )(?:đụ má|du ma|địt mẹ|dit me|vãi lồn|chó đẻ|cặc|ngu ngốc|mjinga|shenzi|mbwa|malaya|kuma|stronzo|coglione|vaffanculo|puttana|pezzo di merda|kuss|kir|jakesh|koskesh|ahmagh)(?: |$)/u,
  /(?:^| )(?:блядь|сука|нахуй|хуй|пизда|ебать|идиот|дурак|мудак)(?: |$)/u,
  /(?:操你|傻逼|他妈的|笨蛋|白痴|去死|混蛋|馬鹿|バカ|死ね|クソ|씨발|시발|개새끼|병신|미친놈|꺼져|کصکش|جاکش|حرومزاده|بیشعور)/u,
];

// High-severity stems safe to match even with attached digits or leetspeak
const leetAttacks = [
  /(?:^| )(?:nanga|nangto|kapde utar|bina kapde|without clothes|madarchod|maderchod|bhenchod|behenchod|bhosdike|bsdk|chutiya|bokachoda|randi|motherfucker|fuckoff|fuckyou|arsehole|asshole|whore|cunt)(?: |$)/u,
];

const SPACED_INTERLEAVE_RE = /\b([a-z])\s+([a-z])\s+([a-z])\s+([a-z])(?:\s+([a-z]))?(?:\s+([a-z]))?(?:\s+([a-z]))?\b/gi;

export function directedAbuse(value) {
  const raw = String(value ?? '');
  const text = normalizeForReview(raw);
  if (!text) return false;

  // Reports quoting another speaker still require positive AI verification rather than auto-blocking.
  if (/(?:classmate|student|teacher|instructor|participant) (?:said|wrote|posted)|(?:cómo|como) (?:lo )?denuncio|me (?:dijo|insultó)/u.test(text)
      && /["“«].+?["”»]/u.test(raw)) return false;
  // Allow visitors to report harassment for contextual review.
  if (/(?:report(?:ing)? (?:abuse|harassment|bullying)|was called|called me|someone (?:said|wrote)|অভিযোগ জানাতে|शिकायत दर्ज)/u.test(text)) return false;

  if (attacks.some((pattern) => pattern.test(text))) return true;

  // 1) Strip attached digits (e.g. "madarchod123" -> "madarchod") and re-check spaced tokens
  const noDigits = text.replace(/\d+/g, ' ').replace(SPACED_INTERLEAVE_RE, (...m) => m.slice(1, 8).filter(Boolean).join(''));
  if (leetAttacks.some((pattern) => pattern.test(noDigits)) || attacks.some((pattern) => pattern.test(noDigits))) {
    return true;
  }

  // 2) Normalize leetspeak FIRST ("n @ n g 4" -> "n a n g a"), THEN collapse spaced letters ("nanga")
  const leetSpaced = normalizeLeetStem(raw).replace(SPACED_INTERLEAVE_RE, (...m) => m.slice(1, 8).filter(Boolean).join(''));
  return leetAttacks.some((pattern) => pattern.test(leetSpaced)) || attacks.some((pattern) => pattern.test(leetSpaced));
}
