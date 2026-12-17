import { directedAbuse } from '../../cloudflare-worker/language.js';

export interface DialCode {
  name: string;
  dial: string;
}

export const COMMON_DIAL_CODES: DialCode[] = [
  { name: 'India', dial: '+91' },
  { name: 'United States / Canada', dial: '+1' },
  { name: 'United Kingdom', dial: '+44' },
  { name: 'Australia', dial: '+61' },
  { name: 'United Arab Emirates', dial: '+971' },
  { name: 'Singapore', dial: '+65' },
  { name: 'Germany', dial: '+49' },
  { name: 'Bangladesh', dial: '+880' },
];

export const ALL_DIAL_CODES: DialCode[] = [
  { name: 'Afghanistan', dial: '+93' },
  { name: 'Albania', dial: '+355' },
  { name: 'Algeria', dial: '+213' },
  { name: 'Andorra', dial: '+376' },
  { name: 'Angola', dial: '+244' },
  { name: 'Antigua & Barbuda', dial: '+1-268' },
  { name: 'Argentina', dial: '+54' },
  { name: 'Armenia', dial: '+374' },
  { name: 'Australia', dial: '+61' },
  { name: 'Austria', dial: '+43' },
  { name: 'Azerbaijan', dial: '+994' },
  { name: 'Bahamas', dial: '+1-242' },
  { name: 'Bahrain', dial: '+973' },
  { name: 'Bangladesh', dial: '+880' },
  { name: 'Barbados', dial: '+1-246' },
  { name: 'Belarus', dial: '+375' },
  { name: 'Belgium', dial: '+32' },
  { name: 'Belize', dial: '+501' },
  { name: 'Benin', dial: '+229' },
  { name: 'Bhutan', dial: '+975' },
  { name: 'Bolivia', dial: '+591' },
  { name: 'Bosnia & Herzegovina', dial: '+387' },
  { name: 'Botswana', dial: '+267' },
  { name: 'Brazil', dial: '+55' },
  { name: 'Brunei', dial: '+673' },
  { name: 'Bulgaria', dial: '+359' },
  { name: 'Burkina Faso', dial: '+226' },
  { name: 'Burundi', dial: '+257' },
  { name: 'Cambodia', dial: '+855' },
  { name: 'Cameroon', dial: '+237' },
  { name: 'Canada', dial: '+1' },
  { name: 'Cape Verde', dial: '+238' },
  { name: 'Central African Republic', dial: '+236' },
  { name: 'Chad', dial: '+235' },
  { name: 'Chile', dial: '+56' },
  { name: 'China', dial: '+86' },
  { name: 'Colombia', dial: '+57' },
  { name: 'Comoros', dial: '+269' },
  { name: 'Congo (DRC)', dial: '+243' },
  { name: 'Congo (Republic)', dial: '+242' },
  { name: 'Costa Rica', dial: '+506' },
  { name: "Cote d'Ivoire", dial: '+225' },
  { name: 'Croatia', dial: '+385' },
  { name: 'Cuba', dial: '+53' },
  { name: 'Cyprus', dial: '+357' },
  { name: 'Czechia', dial: '+420' },
  { name: 'Denmark', dial: '+45' },
  { name: 'Djibouti', dial: '+253' },
  { name: 'Dominica', dial: '+1-767' },
  { name: 'Dominican Republic', dial: '+1-809' },
  { name: 'Ecuador', dial: '+593' },
  { name: 'Egypt', dial: '+20' },
  { name: 'El Salvador', dial: '+503' },
  { name: 'Equatorial Guinea', dial: '+240' },
  { name: 'Eritrea', dial: '+291' },
  { name: 'Estonia', dial: '+372' },
  { name: 'Eswatini', dial: '+268' },
  { name: 'Ethiopia', dial: '+251' },
  { name: 'Fiji', dial: '+679' },
  { name: 'Finland', dial: '+358' },
  { name: 'France', dial: '+33' },
  { name: 'Gabon', dial: '+241' },
  { name: 'Gambia', dial: '+220' },
  { name: 'Georgia', dial: '+995' },
  { name: 'Germany', dial: '+49' },
  { name: 'Ghana', dial: '+233' },
  { name: 'Greece', dial: '+30' },
  { name: 'Grenada', dial: '+1-473' },
  { name: 'Guatemala', dial: '+502' },
  { name: 'Guinea', dial: '+224' },
  { name: 'Guinea-Bissau', dial: '+245' },
  { name: 'Guyana', dial: '+592' },
  { name: 'Haiti', dial: '+509' },
  { name: 'Honduras', dial: '+504' },
  { name: 'Hong Kong', dial: '+852' },
  { name: 'Hungary', dial: '+36' },
  { name: 'Iceland', dial: '+354' },
  { name: 'India', dial: '+91' },
  { name: 'Indonesia', dial: '+62' },
  { name: 'Iran', dial: '+98' },
  { name: 'Iraq', dial: '+964' },
  { name: 'Ireland', dial: '+353' },
  { name: 'Israel', dial: '+972' },
  { name: 'Italy', dial: '+39' },
  { name: 'Jamaica', dial: '+1-876' },
  { name: 'Japan', dial: '+81' },
  { name: 'Jordan', dial: '+962' },
  { name: 'Kazakhstan', dial: '+7' },
  { name: 'Kenya', dial: '+254' },
  { name: 'Kiribati', dial: '+686' },
  { name: 'Kuwait', dial: '+965' },
  { name: 'Kyrgyzstan', dial: '+996' },
  { name: 'Laos', dial: '+856' },
  { name: 'Latvia', dial: '+371' },
  { name: 'Lebanon', dial: '+961' },
  { name: 'Lesotho', dial: '+266' },
  { name: 'Liberia', dial: '+231' },
  { name: 'Libya', dial: '+218' },
  { name: 'Liechtenstein', dial: '+423' },
  { name: 'Lithuania', dial: '+370' },
  { name: 'Luxembourg', dial: '+352' },
  { name: 'Macau', dial: '+853' },
  { name: 'Madagascar', dial: '+261' },
  { name: 'Malawi', dial: '+265' },
  { name: 'Malaysia', dial: '+60' },
  { name: 'Maldives', dial: '+960' },
  { name: 'Mali', dial: '+223' },
  { name: 'Malta', dial: '+356' },
  { name: 'Marshall Islands', dial: '+692' },
  { name: 'Mauritania', dial: '+222' },
  { name: 'Mauritius', dial: '+230' },
  { name: 'Mexico', dial: '+52' },
  { name: 'Micronesia', dial: '+691' },
  { name: 'Moldova', dial: '+373' },
  { name: 'Monaco', dial: '+377' },
  { name: 'Mongolia', dial: '+976' },
  { name: 'Montenegro', dial: '+382' },
  { name: 'Morocco', dial: '+212' },
  { name: 'Mozambique', dial: '+258' },
  { name: 'Myanmar', dial: '+95' },
  { name: 'Namibia', dial: '+264' },
  { name: 'Nauru', dial: '+674' },
  { name: 'Nepal', dial: '+977' },
  { name: 'Netherlands', dial: '+31' },
  { name: 'New Zealand', dial: '+64' },
  { name: 'Nicaragua', dial: '+505' },
  { name: 'Niger', dial: '+227' },
  { name: 'Nigeria', dial: '+234' },
  { name: 'North Macedonia', dial: '+389' },
  { name: 'Norway', dial: '+47' },
  { name: 'Oman', dial: '+968' },
  { name: 'Pakistan', dial: '+92' },
  { name: 'Palau', dial: '+680' },
  { name: 'Palestine', dial: '+970' },
  { name: 'Panama', dial: '+507' },
  { name: 'Papua New Guinea', dial: '+675' },
  { name: 'Paraguay', dial: '+595' },
  { name: 'Peru', dial: '+51' },
  { name: 'Philippines', dial: '+63' },
  { name: 'Poland', dial: '+48' },
  { name: 'Portugal', dial: '+351' },
  { name: 'Qatar', dial: '+974' },
  { name: 'Romania', dial: '+40' },
  { name: 'Russia', dial: '+7' },
  { name: 'Rwanda', dial: '+250' },
  { name: 'Saint Kitts & Nevis', dial: '+1-869' },
  { name: 'Saint Lucia', dial: '+1-758' },
  { name: 'Saint Vincent & Grenadines', dial: '+1-784' },
  { name: 'Samoa', dial: '+685' },
  { name: 'San Marino', dial: '+378' },
  { name: 'Sao Tome & Principe', dial: '+239' },
  { name: 'Saudi Arabia', dial: '+966' },
  { name: 'Senegal', dial: '+221' },
  { name: 'Serbia', dial: '+381' },
  { name: 'Seychelles', dial: '+248' },
  { name: 'Sierra Leone', dial: '+232' },
  { name: 'Singapore', dial: '+65' },
  { name: 'Slovakia', dial: '+421' },
  { name: 'Slovenia', dial: '+386' },
  { name: 'Solomon Islands', dial: '+677' },
  { name: 'Somalia', dial: '+252' },
  { name: 'South Africa', dial: '+27' },
  { name: 'South Korea', dial: '+82' },
  { name: 'South Sudan', dial: '+211' },
  { name: 'Spain', dial: '+34' },
  { name: 'Sri Lanka', dial: '+94' },
  { name: 'Sudan', dial: '+249' },
  { name: 'Suriname', dial: '+597' },
  { name: 'Sweden', dial: '+46' },
  { name: 'Switzerland', dial: '+41' },
  { name: 'Syria', dial: '+963' },
  { name: 'Taiwan', dial: '+886' },
  { name: 'Tajikistan', dial: '+992' },
  { name: 'Tanzania', dial: '+255' },
  { name: 'Thailand', dial: '+66' },
  { name: 'Timor-Leste', dial: '+670' },
  { name: 'Togo', dial: '+228' },
  { name: 'Tonga', dial: '+676' },
  { name: 'Trinidad & Tobago', dial: '+1-868' },
  { name: 'Tunisia', dial: '+216' },
  { name: 'Turkey', dial: '+90' },
  { name: 'Turkmenistan', dial: '+993' },
  { name: 'Tuvalu', dial: '+688' },
  { name: 'Uganda', dial: '+256' },
  { name: 'Ukraine', dial: '+380' },
  { name: 'United Arab Emirates', dial: '+971' },
  { name: 'United Kingdom', dial: '+44' },
  { name: 'United States', dial: '+1' },
  { name: 'Uruguay', dial: '+598' },
  { name: 'Uzbekistan', dial: '+998' },
  { name: 'Vanuatu', dial: '+678' },
  { name: 'Vatican City', dial: '+379' },
  { name: 'Venezuela', dial: '+58' },
  { name: 'Vietnam', dial: '+84' },
  { name: 'Yemen', dial: '+967' },
  { name: 'Zambia', dial: '+260' },
  { name: 'Zimbabwe', dial: '+263' },
];

const BLOCKED_DOMAINS = new Set([
  'test.com', 'test.org', 'test.net', 'test.in', 'test.io', 'testing.com',
  'example.com', 'example.org', 'example.net', 'example.edu',
  'fake.com', 'fake.org', 'dummy.com', 'sample.com', 'invalid.com', 'invalid',
  'localhost', 'none.com', 'noemail.com', 'nomail.com', 'null.com', 'na.com',
  'abc.com', 'xyz.com', 'asdf.com', 'qwerty.com', '123.com',
  'mailinator.com', 'mailinator.net', 'mailinator2.com',
  '10minutemail.com', '10minutemail.net', '10minmail.com',
  'guerrillamail.com', 'guerrillamail.org', 'guerrillamail.net', 'guerrillamail.de', 'guerrillamailblock.com',
  'sharklasers.com', 'grr.la', 'pokemail.net', 'spam4.me',
  'yopmail.com', 'yopmail.fr', 'yopmail.net', 'cool.fr.nf', 'jetable.fr.nf',
  'tempmail.com', 'tempmail.net', 'tempmail.org', 'temp-mail.org', 'temp-mail.io',
  'tempmailo.com', 'tempail.com', 'tempr.email', 'tmpmail.org', 'tmpmail.net',
  'emailtemp.org', 'mytemp.email', 'crazymailing.com', 'dropmail.me', 'internxt.com',
  'throwawaymail.com', 'dispostable.com', 'getnada.com', 'nada.email',
  'trashmail.com', 'trashmail.net', 'trashmail.org', 'mintemail.com', 'mohmal.com',
  'maildrop.cc', 'fakeinbox.com', 'burner.kiwi', 'emailondeck.com', 'inboxbear.com',
  'mailnesia.com', 'spamgourmet.com', 'discard.email', 'harakirimail.com',
  'mailcatch.com', 'anonymbox.com', 'instantemailaddress.com', 'getairmail.com',
  '33mail.com', 'mailexpire.com', 'mailnull.com', 'spambox.us', 'tempinbox.com',
]);

const FAKE_LOCAL_RE = /^(test|testing|fake|dummy|asdf+|qwerty|noreply|no-reply|donotreply|do-not-reply|invalid|null|none|brazzers|pornhub|xvideos|onlyfans|xnxx|spam|troll)\d*$/i;

function isBlockedDomain(domain: string): boolean {
  if (BLOCKED_DOMAINS.has(domain)) return true;
  for (const bad of BLOCKED_DOMAINS) {
    if (domain.endsWith('.' + bad)) return true;
  }
  return false;
}

async function fetchJsonWithTimeout(url: string, ms = 3000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function verifyPortfolioEmail(rawEmail: string, localOnly = false): Promise<{ valid: boolean; reason: string }> {
  const email = rawEmail.trim().toLowerCase();
  const parts = email.split('@');
  if (parts.length !== 2) {
    return { valid: false, reason: 'Please enter a valid personal or work email address.' };
  }
  const [local, domain] = parts;
  const validSyntax = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}$/i.test(local)
    && !local.startsWith('.') && !local.endsWith('.') && !local.includes('..')
    && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i.test(domain);
  if (!validSyntax) {
    return { valid: false, reason: 'Please enter a valid personal or work email address.' };
  }

  if (isBlockedDomain(domain) || FAKE_LOCAL_RE.test(local) || directedAbuse(local)) {
    return {
      valid: false,
      reason: 'Fake, placeholder, or abusive email addresses are not accepted. Please enter a real personal or work email.',
    };
  }

  // The Worker performs the external checks once, after local validation.
  if (localOnly) return { valid: true, reason: '' };

  const [dispRes, dnsRes] = await Promise.all([
    fetchJsonWithTimeout(`https://disposable.debounce.io/?email=${encodeURIComponent(email)}`),
    fetchJsonWithTimeout(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`),
  ]);

  if (dispRes && (dispRes.disposable === true || dispRes.disposable === 'true')) {
    return {
      valid: false,
      reason: 'Temporary or disposable emails are not accepted. Please enter a real personal or work email.',
    };
  }

  if (dnsRes && [0, 3].includes(dnsRes.Status)) {
    const answers = Array.isArray(dnsRes.Answer) ? dnsRes.Answer : [];
    const hasValidMx = dnsRes.Status === 0 && answers.some((a: any) =>
      a && a.type === 15 && typeof a.data === 'string' && !/^\d+\s+\.?$/.test(a.data.trim())
    );
    if (!hasValidMx) {
      return {
        valid: false,
        reason: 'This email domain cannot receive emails. Please check for typos or use a valid personal or work email.',
      };
    }
  }

  return { valid: true, reason: '' };
}

// Balanced / Safe Relevance & Anti-Spam Policy (Option A)
const GREETING_RE = /^(?:hi+|he+y+|hello+|hlo|namaste|hola|greetings|good\s+(?:morning|afternoon|evening|night)|ok|okay|k+|thanks?|thank\s+you|thx|ty|bye|goodbye|how\s+are\s+you|whats\s*up|what's\s+up|sup|yo+)(?:\s+(?:there|all|everyone|sir|madam|ma'am|friend|buddy|bot|mate|team|subhadip))?[!.,?\s]*$/i;
const JUNK_TOKEN_RE = /^(?:test|testing|asdf+|qwerty|zxcv+|hjkl+|abc+|xyz+|sample|dummy|fake|check|checking|ping|ok|okay|blah|foo|bar|baz|lorem|ipsum|na|nil|none|\d+)$/i;
const SPAM_PHRASE_RE = /(?:seo\s+backlink|guest\s+post|casino|betting|poker|crypto\s+pump|forex\s+signal|earn\s+\$?\d+|make\s+money\s+fast|viagra|cialis|porn|xxx|nude|naked|without\s+(?:any\s+)?clothes|hot\s+scenes|romantic\s+movie|erotic|sex\s+chat|loan\s+offer|telegram\s+channel|whatsapp\s+group\s+link)/i;
const OBVIOUS_TRIVIA_RE = /\b(?:recipe|pizza|pasta|biryani|burger|noodles|cooking|cricket\s+score|ipl\s+(?:match|score)?|football\s+(?:score|team|club)|moview?s?|films?|cinema|bollywood|hollywood|actor|actress|song\s+lyrics|horoscope|zodiac|lottery|boyfriend|girlfriend|dating|monthly\s+salary|salary|tell\s+me\s+a\s+joke|joke|riddle|write\s+(?:a\s+)?(?:poem|short\s+story|story|essay|song)|capital\s+of\s+[a-z]+|prime\s+minister\s+of|president\s+of|weather\s+(?:in|today|tomorrow)|favou?rite\s+(?:moview?|film|food|dish|song|actor|actress|colou?r|sport|team|book|game|hero|cricketer)|best\s+(?:moview?|film|food|restaurant|song|game))\b/i;
const DOMAIN_OR_INQUIRY_RE = /\b(?:subhadip|bhucognito|research|phd|iit|lake|lentic|cooling|urban|heat|uhi|lst|climate|gis|qgis|qgs|geoinformatics|geospatial|remote\s+sensing|satell?ite|sar|insar|sentinel|landsat|modis|ndvi|lulc|gee|earth\s+engine|wrf|ai|ml|machine\s+learning|geoai|pyth?o?n|r\s+package|spatial|monte\s+carlo|flood|water|forestry|mangrove|bathymetr\w*|gate|cv|resume|publication|paper|manuscript|journal|review|training|course|workshop|bc-?10[1-4]|consulting|project|collaborat\w*|co-?author|data|map|analysis|metrics?|statistical|validation|accuracy|rmse|version|supervisor|advisor|guide|methodology|algorithm|proposal|tender|government|policy|meeting|call|schedule|discuss|mentor|speak|lecture|quote|fee|price|cost|service|hire|internship|help|question|contact|email|whatsapp)\b/i;

export function isDomainQuery(text: string): boolean {
  const clean = (text || '').trim();
  if (!clean || directedAbuse(clean) || isTrivia(clean)) return false;
  return DOMAIN_OR_INQUIRY_RE.test(clean);
}

function isTrivia(text: string) {
  // A name alone does not make personal trivia relevant to the portfolio.
  const subject = text.replace(/\b(?:subhadip|datta|bhucognito)\b/gi, '');
  return /\b(?:favou?rite|best)\s+(?:movie|film|actor|song)\b/i.test(text)
    || (OBVIOUS_TRIVIA_RE.test(text) && !DOMAIN_OR_INQUIRY_RE.test(subject));
}

function isAllJunkOrRepeated(words: string[]): boolean {
  const cleaned = words.map((w) => w.replace(/[^\p{L}\p{M}\p{N}]/gu, '').toLowerCase()).filter(Boolean);
  if (cleaned.length === 0) return true;
  if (cleaned.every((w) => JUNK_TOKEN_RE.test(w))) return true;
  if (cleaned.length >= 2 && new Set(cleaned).size === 1 && (cleaned[0].length <= 5 || JUNK_TOKEN_RE.test(cleaned[0]))) {
    return true;
  }
  return false;
}

export type QuickGuideCategory = 'abuse' | 'greeting' | 'spam_or_junk' | 'off_topic' | 'valid';

export function classifyQuickGuideQuery(rawText: string): QuickGuideCategory {
  const clean = (rawText || '').trim();
  if (!clean) return 'spam_or_junk';
  if (directedAbuse(clean)) return 'abuse';

  const hasDomainTerm = DOMAIN_OR_INQUIRY_RE.test(clean);
  if (GREETING_RE.test(clean) && !hasDomainTerm) {
    return 'greeting';
  }
  const words = clean.split(/\s+/).filter(Boolean);
  if (isAllJunkOrRepeated(words)) {
    return 'spam_or_junk';
  }
  if (SPAM_PHRASE_RE.test(clean) || /(.)\1{4,}/.test(clean)) {
    return 'spam_or_junk';
  }

  const urlCount = (clean.match(/https?:\/\/|www\./gi) || []).length;
  if (urlCount >= 2) {
    return 'spam_or_junk';
  }

  if (isTrivia(clean)) {
    return 'off_topic';
  }

  const meaningfulWords = words.filter((w) => /\p{L}[\p{L}\p{M}]+/u.test(w) || /^(?:r|c)$/i.test(w));
  if (meaningfulWords.length === 0) {
    return 'spam_or_junk';
  }
  // Allow single-word domain acronyms like "GATE", "CV", "GEE", "QGIS", "BhuCognito"
  if (meaningfulWords.length === 1 && !hasDomainTerm && !/[^\x00-\x7F]/.test(clean) && !/^(tools|courses|services|publications|testimonials|reviews)$/i.test(clean)) {
    return 'spam_or_junk';
  }

  return 'valid';
}

export function validateInquiryMessage(rawText: string): { valid: boolean; reason: string } {
  const clean = (rawText || '').trim();
  if (directedAbuse(clean)) {
    return { valid: false, reason: 'Please remove personal attacks. Constructive criticism is welcome.' };
  }
  if (clean.length < 15) {
    return {
      valid: false,
      reason: 'Please write a brief message (at least 15 characters) explaining your inquiry, project, or collaboration.',
    };
  }

  const words = clean.split(/\s+/).filter(Boolean);
  const alphaWords = words.filter((w) => /\p{L}[\p{L}\p{M}]+/u.test(w));
  const unspacedScript = /[\p{Script=Han}\p{Script=Thai}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u.test(clean);
  if (alphaWords.length < 3 && !unspacedScript) {
    return {
      valid: false,
      reason: 'Your message is too short or unclear. Please rewrite it with a few words about your inquiry or topic.',
    };
  }

  const hasDomainTerm = DOMAIN_OR_INQUIRY_RE.test(clean);
  if (GREETING_RE.test(clean) && !hasDomainTerm) {
    return {
      valid: false,
      reason: 'Please include your actual inquiry or collaboration details rather than just a greeting.',
    };
  }
  if (isAllJunkOrRepeated(words)) {
    return {
      valid: false,
      reason: 'Test, repeated, or placeholder text is not accepted. Please rewrite your message with a genuine inquiry.',
    };
  }
  if (/(.)\1{4,}/.test(clean)) {
    return {
      valid: false,
      reason: 'Please rewrite your message clearly without repeated placeholder characters.',
    };
  }
  if (SPAM_PHRASE_RE.test(clean) || (clean.match(/https?:\/\/|www\./gi) || []).length >= 2) {
    return {
      valid: false,
      reason: 'Promotional or link-heavy messages are not accepted. Please describe your specific inquiry in plain text.',
    };
  }
  if (isTrivia(clean)) {
    return {
      valid: false,
      reason: "Your message doesn't appear related to Subhadip's research, geospatial/AI work, consulting, or training. Please rewrite it with your inquiry.",
    };
  }

  return { valid: true, reason: '' };
}

export function normalizeWhatsappNumber(
  countryCode: string,
  rawPhone: string
): { valid: boolean; formatted: string; reason: string } {
  const trimmed = (rawPhone || '').trim();
  if (!trimmed) {
    return { valid: true, formatted: 'Not provided', reason: '' };
  }
  const dialDigits = (countryCode || '+91').replace(/[^0-9]/g, '');
  let localDigits = trimmed.replace(/[^0-9]/g, '');

  if (trimmed.startsWith('+')) {
    if (dialDigits && localDigits.startsWith(dialDigits)) {
      const stripped = localDigits.slice(dialDigits.length);
      if (stripped.length >= 6 && stripped.length <= 15) {
        return { valid: true, formatted: `${countryCode} ${stripped}`, reason: '' };
      }
    }
    return {
      valid: false,
      formatted: '',
      reason: 'Please select the country code from the dropdown and enter only your WhatsApp number without repeating "+".',
    };
  }

  if (dialDigits && localDigits.startsWith(dialDigits) && localDigits.length - dialDigits.length === 10) {
    localDigits = localDigits.slice(dialDigits.length);
  }

  if (localDigits.length < 6 || localDigits.length > 15) {
    return {
      valid: false,
      formatted: '',
      reason: 'Please enter a valid WhatsApp number (6–15 digits) without repeating the country code.',
    };
  }

  const isDummyPhone =
    /^(\d)\1+$/.test(localDigits) ||
    /^(\d{2})\1{3,}$/.test(localDigits) ||
    '0123456789012345'.includes(localDigits) ||
    '9876543210987654'.includes(localDigits);
  if (isDummyPhone) {
    return {
      valid: false,
      formatted: '',
      reason: 'Please enter a real WhatsApp number (placeholder or sequential digits are not accepted).',
    };
  }

  return { valid: true, formatted: `${countryCode} ${localDigits}`, reason: '' };
}

const NON_NAME_WORDS = new Set([
  'dog', 'cat', 'cow', 'goat', 'pig', 'rat', 'mouse', 'bird', 'fish', 'lion', 'tiger',
  'monkey', 'donkey', 'horse', 'elephant', 'frog', 'snake', 'duck', 'chicken', 'hen',
  'wolf', 'fox', 'bear', 'deer', 'rabbit', 'sheep', 'camel', 'crow', 'owl',
  'test', 'testing', 'tester', 'fake', 'dummy', 'sample', 'user', 'admin', 'guest',
  'nobody', 'someone', 'anyone', 'everyone', 'anonymous', 'unknown', 'noname', 'name',
  'fullname', 'firstname', 'lastname', 'yourname', 'asdf', 'qwerty', 'zxcv', 'hjkl',
  'null', 'none', 'nil', 'na', 'xyz', 'abc', 'spam', 'bot', 'robot', 'pizza', 'burger',
  'hello', 'hi', 'hey', 'ok', 'okay', 'check', 'checking', 'ping', 'foo', 'bar', 'baz',
  'lorem', 'ipsum', 'blah', 'demo', 'example', 'invalid', 'nothing', 'jhonny', 'sins',
  'brazzers', 'pornhub', 'xvideos', 'onlyfans', 'khalifa'
]);

export function validateFullName(rawName: string): { valid: boolean; reason: string } {
  const clean = (rawName || '').trim().replace(/\s+/g, ' ');
  if (!clean) {
    return { valid: false, reason: 'Please enter your full name.' };
  }
  if (/[0-9]/.test(clean)) {
    return { valid: false, reason: 'Full name should not contain numbers.' };
  }
  if (directedAbuse(clean)) return {valid:false, reason:'Please enter your full name.'};
  if (!/^[\p{L}\p{M}.'\-\s]+$/u.test(clean)) {
    return { valid: false, reason: 'Please enter a valid full name using letters only.' };
  }
  if (/(.)\1{3,}/u.test(clean)) {
    return { valid: false, reason: 'Please enter a real full name without repeated placeholder characters.' };
  }

  const words = clean.split(' ').filter(Boolean);
  if (words.length < 2) {
    return {
      valid: false,
      reason: 'Please enter your full name (at least first and last name separated by a space).',
    };
  }

  const letterCount = (clean.match(/\p{L}/gu) || []).length;
  if (letterCount < 4) {
    return { valid: false, reason: 'Please enter your complete full name.' };
  }

  for (const w of words) {
    const bare = w.replace(/[.'\-]/g, '').toLowerCase();
    if (!bare || NON_NAME_WORDS.has(bare)) {
      return {
        valid: false,
        reason: 'Please enter a real full name; placeholder or non-name words are not accepted.',
      };
    }
  }

  const uniqueLower = new Set(words.map((w) => w.replace(/[.'\-]/g, '').toLowerCase()));
  if (uniqueLower.size === 1 && words[0].replace(/[.'\-]/g, '').length <= 4) {
    return { valid: false, reason: 'Please enter your real first and last name.' };
  }

  return { valid: true, reason: '' };
}

export async function validateAllContactFields(input: {
  name: string;
  email: string;
  countryCode: string;
  whatsapp: string;
  message: string;
}): Promise<{
  valid: boolean;
  fieldErrors: { name: string; email: string; whatsapp: string; message: string };
  combinedError: string;
  whatsappFormatted: string;
}> {
  const fieldErrors = { name: '', email: '', whatsapp: '', message: '' };
  const issues: { label: string; msg: string }[] = [];

  const nameRes = validateFullName(input.name);
  if (!nameRes.valid) {
    fieldErrors.name = nameRes.reason;
    issues.push({ label: 'Name', msg: nameRes.reason });
  }

  const emailTrimmed = (input.email || '').trim();
  const emailRes = emailTrimmed
    ? await verifyPortfolioEmail(emailTrimmed, true)
    : { valid: false, reason: 'Please enter a valid personal or work email address.' };
  if (!emailRes.valid) {
    fieldErrors.email = emailRes.reason;
    issues.push({ label: 'Email', msg: emailRes.reason });
  }

  const waRes = normalizeWhatsappNumber(input.countryCode, input.whatsapp);
  if (!waRes.valid) {
    fieldErrors.whatsapp = waRes.reason;
    issues.push({ label: 'WhatsApp', msg: waRes.reason });
  }

  const msgRes = validateInquiryMessage(input.message);
  if (!msgRes.valid) {
    fieldErrors.message = msgRes.reason;
    issues.push({ label: 'Message', msg: msgRes.reason });
  }

  const combinedError =
    issues.length === 0
      ? ''
      : issues.length === 1
        ? issues[0].msg
        : issues.map((i) => `${i.label}: ${i.msg}`).join(' | ');

  return {
    valid: issues.length === 0,
    fieldErrors,
    combinedError,
    whatsappFormatted: waRes.formatted,
  };
}

// Per-page cooldown only. No prompts or visitor details are persisted.
let chatRetryAfter = 0;
function unavailableChat() {
  chatRetryAfter = Date.now() + 8000;
  return { ok: false };
}

export async function askWorkerQuickGuide(
  workerUrl: string,
  query: string,
  snippets: Array<{ title: string; reply: string; href: string; linkLabel: string }>
): Promise<{
  ok: boolean;
  text?: string;
  link?: { label: string; href: string } | null;
  askContact?: boolean;
}> {
  if (!workerUrl || Date.now() < chatRetryAfter) return { ok: false };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const res = await fetch(`${workerUrl.replace(/\/$/, '')}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: ctrl.signal,
      body: JSON.stringify({ query, snippets }),
    });
    if (!res.ok) return unavailableChat();
    const data = await res.json();
    if (!data || data.fallback || typeof data.text !== 'string' || !data.text.trim()) return unavailableChat();
    // Use a known destination and label from the local index.
    const href = data.link?.href;
    const match = snippets.find(item => item.href === href);
    return {
      ok: true,
      text: data.text,
      link: href === '/contact' ? { href, label: 'Contact Subhadip' }
        : match && /^\/(?!\/)[a-zA-Z0-9_/#-]*$/.test(match.href) ? { href: match.href, label: match.linkLabel } : null,
      askContact: data.askContact === true,
    };
  } catch {
    return unavailableChat();
  } finally {
    clearTimeout(timer);
  }
}

export async function submitViaWorker(
  workerUrl: string,
  payload: {
    name: string;
    email: string;
    countryCode: string;
    whatsapp: string;
    whatsappFormatted: string;
    topic: string;
    message: string;
    source: string;
    elapsedMs: number;
  }
): Promise<{
  handled: boolean;
  ok: boolean;
  fieldErrors?: { name: string; email: string; whatsapp: string; message: string };
  combinedError?: string;
}> {
  if (!workerUrl) return { handled: false, ok: false };
  const ctrl = new AbortController();
  // A timeout can happen after delivery. Avoid silently posting a second copy.
  const uncertain = { handled: true, ok: false, combinedError: 'Delivery could not be confirmed. Your message may have been sent. Please wait before retrying.' };
  const timer = setTimeout(() => ctrl.abort(), 19000);
  try {
    const res = await fetch(`${workerUrl.replace(/\/$/, '')}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: ctrl.signal,
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!data) return uncertain;
    if (res.ok && data.status === 'success') {
      return { handled: true, ok: true };
    }
    if (res.status === 422 && data.fieldErrors) {
      return {
        handled: true,
        ok: false,
        fieldErrors: data.fieldErrors,
        combinedError: data.combinedError || 'Please review the highlighted fields.',
      };
    }
    if (data.fallback === true) return { handled: true, ok: false, combinedError: 'Message checks are unavailable. Please retry later.' };
    return {
      handled: true,
      ok: false,
      combinedError: data.message || 'Could not send your message right now. Please try again.',
    };
  } catch {
    return uncertain;
  } finally {
    clearTimeout(timer);
  }
}

export function registerPortfolioHelpers() {
  const win = window as any;
  if (!win.__verifyPortfolioEmail) win.__verifyPortfolioEmail = verifyPortfolioEmail;
  if (!win.__validateFullName) win.__validateFullName = validateFullName;
  if (!win.__validateAllContactFields) win.__validateAllContactFields = validateAllContactFields;
  if (!win.__classifyQuickGuideQuery) win.__classifyQuickGuideQuery = classifyQuickGuideQuery;
  if (!win.__isDomainQuery) win.__isDomainQuery = isDomainQuery;
  if (!win.__validateInquiryMessage) win.__validateInquiryMessage = validateInquiryMessage;
  if (!win.__normalizeWhatsappNumber) win.__normalizeWhatsappNumber = normalizeWhatsappNumber;
  if (!win.__askWorkerQuickGuide) win.__askWorkerQuickGuide = askWorkerQuickGuide;
  if (!win.__submitViaWorker) win.__submitViaWorker = submitViaWorker;
}
