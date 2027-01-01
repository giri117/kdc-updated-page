import chilliPowderImg from '../assets/images/export_guntur_chilli_powder_1797348264925.jpg';
import panduMirchiHdImg from '../assets/images/pandu_mirchi_hd_1798812445410.jpg';
import chickenKeemaHdImg from '../assets/images/hd_chicken_keema_pickle_1798811500859.jpg';
import chickenThokkuHdImg from '../assets/images/hd_chicken_thokku_pickle_1798811502805.jpg';
import velluliKaaramHdImg from '../assets/images/velluli_kaaram_hd_1798812443537.jpg';
import kobbariKaaramHdImg from '../assets/images/kobbari_kaaram_hd_1798812445915.jpg';
import podhinaKaaramHdImg from '../assets/images/podhina_kaaram_hd_1798812445872.jpg';
import kothimeeraKaaramHdImg from '../assets/images/kothimeera_kaaram_hd_1798812447983.jpg';
import minapaSunnundaHdImg from '../assets/images/minapa_sunnunda_hd_1798812447647.jpg';
import desiGheeImg from '../assets/images/export_organic_desi_ghee_1797348264862.jpg';
import airtightParcelImg from '../assets/images/export_airtight_parcel_box_1797348265311.jpg';
import nimmakayaImg from '../assets/images/export_nimmakaya_pickle_1798806667502.jpg';
import mangoThokkuImg from '../assets/images/export_mango_thokku_1798806667899.jpg';
import chinthakayaImg from '../assets/images/export_chinthakaya_pickle_1798806680246.jpg';
import munagakayaImg from '../assets/images/export_munagakaya_pickle_1798806681979.jpg';
import kajikayaluImg from '../assets/images/export_kajikayalu_1798806667629.jpg';
import sweetGavvaluImg from '../assets/images/export_sweet_gavvalu_1798806667894.jpg';
import nuvvulaUndaluImg from '../assets/images/export_nuvvula_undalu_1798806669272.jpg';
import jeediPappuPaakamImg from '../assets/images/export_jeedi_pappu_paakam_1798806682965.jpg';
import palliPaakamImg from '../assets/images/export_palli_paakam_1798806682509.jpg';
import pootharekuluImg from '../assets/images/export_pootharekulu_1798809034929.jpg';
import chalimidiImg from '../assets/images/export_chalimidi_1798809036197.jpg';
import janthikaluImg from '../assets/images/export_janthikalu_1798809036463.jpg';
import pappuChekkaluImg from '../assets/images/export_pappu_chekkalu_1798809035778.jpg';
import chekodiluImg from '../assets/images/export_chekodilu_1798809035572.jpg';
import kaarapuGavvaluImg from '../assets/images/export_kaarapu_gavvalu_1798809037272.jpg';
import { Language } from './translations';

export type ExportCategoryId =
  | 'all'
  | 'spices-ghee'
  | 'veg-pickles'
  | 'nonveg-pickles'
  | 'powders'
  | 'sweets'
  | 'hot-items';

export type ExportPackSize = '250g' | '500g' | '1kg';

export const EXPORT_PACK_OPTIONS: ExportPackSize[] = ['250g', '500g', '1kg'];

export const BULK_DISCOUNT_THRESHOLD_KG = 2;

export function getPackWeightKg(pack: string): number {
  const normalized = pack.trim().toLowerCase();
  if (normalized === '250g' || normalized === '250ml') return 0.25;
  if (normalized === '500g' || normalized === '500ml') return 0.5;
  if (normalized === '1kg' || normalized === '1l') return 1;
  if (normalized === '2kg' || normalized === '2l') return 2;
  const num = parseFloat(normalized);
  if (!Number.isFinite(num) || num <= 0) return 0.5;
  return normalized.includes('kg') || normalized.includes('l') ? num : num / 1000;
}

export function getPackPrice(pricePerKg: number, pack: string): number {
  return Math.round(pricePerKg * getPackWeightKg(pack));
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export interface ExportProduct {
  id: string;
  category: Exclude<ExportCategoryId, 'all'>;
  name: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string[]>;
  pricePerKg: number;
  packSizes: ExportPackSize[];
  image: string;
  isVeg: boolean;
  preOrderOnly?: boolean;
  preOrderNote?: Record<Language, string>;
  shelfLife: Record<Language, string>;
}

export const EXPORT_HERO_PARCEL_IMAGE = airtightParcelImg;

export const EXPORT_CATEGORIES: {
  id: ExportCategoryId;
  label: Record<Language, string>;
}[] = [
  { id: 'all', label: { en: 'All Export Products', te: 'అన్ని ఎగుమతి వస్తువులు', hi: 'सभी एक्सपोर्ट आइटम', ta: 'அனைத்து ஏற்றுமதி பொருட்களும்', ml: 'എല്ലാ എക്സ്പോർട്ട് ഇനങ്ങളും', kn: 'ಎಲ್ಲಾ ರಫ್ತು ವಸ್ತುಗಳು' } },
  { id: 'spices-ghee', label: { en: 'Chilli Powder & Desi Cow Ghee', te: 'కారం & ఆర్గానిక్ నెయ్యి', hi: 'मिर्च पाउडर व देसी घी', ta: 'மிளகாய்த்தூள் & ஆர்கானிக் நெய்', ml: 'മുളകുപൊടി & ഓർഗാനിക് നെയ്യ്', kn: 'ಮೆಣಸಿನ ಪುಡಿ & ಸಾವಯವ ತುಪ್ಪ' } },
  { id: 'veg-pickles', label: { en: 'Vegetarian Pickles', te: 'శాకాహార పచ్చళ్ళు', hi: 'वेज अचार', ta: 'சைவ ஊறுகாய்கள்', ml: 'വെജ് അച്ചാറുകൾ', kn: 'ಸಸ್ಯಹಾರಿ ಉಪ್ಪಿನಕಾಯಿ' } },
  { id: 'nonveg-pickles', label: { en: 'Non-Vegetarian Pickles', te: 'నాన్-వెజ్ పచ్చళ్ళు', hi: 'नॉन-वेज अचार', ta: 'அசைவ ஊறுகாய்கள்', ml: 'നോൺ-വെജ് അച്ചാറുകൾ', kn: 'ಮಾಂಸಾಹಾರಿ ಉಪ್ಪಿನಕಾಯಿ' } },
  { id: 'powders', label: { en: 'Traditional Podis (Spice Powders)', te: 'కారం పొడులు', hi: 'मसाला पाउडर (पोडु)', ta: 'பொடிகள் (பொடுலு)', ml: 'പൊടികൾ (പൊഡുലു)', kn: 'ಖಾರದ ಪುಡಿಗಳು (ಪೊಡುಲು)' } },
  { id: 'sweets', label: { en: 'Traditional Andhra Sweets', te: 'సంప్రదాయ స్వీట్లు', hi: 'पारंपरिक मिठाइयाँ', ta: 'பாரம்பரிய இனிப்புகள்', ml: 'പരമ്പരാഗത മധുരപലഹാരങ്ങൾ', kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಸಿಹಿತಿಂಡಿಗಳು' } },
  { id: 'hot-items', label: { en: 'Hot Items (Savouries)', te: 'హాట్ ఐటెమ్స్ (కారం తిండ్లు)', hi: 'हॉट आइटम्स (नमकीन)', ta: 'ஹாட் ஐட்டம்ஸ் (காரப் பலகாரம்)', ml: 'ഹോട്ട് ഐറ്റംസ് (പലഹാരങ്ങൾ)', kn: 'ಹಾಟ್ ಐಟಮ್ಸ್ (ಖಾರ ತಿಂಡಿಗಳು)' } },
];

const ALL_PACKS: ExportPackSize[] = ['250g', '500g', '1kg'];

const shelf = (en: string, te: string, hi: string, ta: string, ml: string, kn: string): Record<Language, string> => ({
  en, te, hi, ta, ml, kn,
});

const label = (en: string, te?: string, hi?: string, ta?: string, ml?: string, kn?: string): Record<Language, string> => ({
  en,
  te: te || en,
  hi: hi || en,
  ta: ta || en,
  ml: ml || en,
  kn: kn || en,
});

const hl = (items: string[]): Record<Language, string[]> => ({
  en: items, te: items, hi: items, ta: items, ml: items, kn: items,
});

export const exportProductsCatalog: ExportProduct[] = [
  // ======================== CHILLI POWDER & ORGANIC GHEE (2) ========================
  {
    id: 'exp-guntur-chilli-powder',
    category: 'spices-ghee',
    name: label(
      'Guntur Chilli Powder (No Added Preservatives)',
      'గుంటూరు మిరప కారం (ప్రిజర్వేటివ్స్ లేనిది)',
      'गुंटूर मिर्च पाउडर (बिना प्रिजर्वेटिव)',
      'குண்டூர் மிளகாய்த்தூள் (பதப்படுத்தி இல்லாதது)',
      'ഗുണ്ടൂർ മുളകുപൊടി (പ്രിസർവേറ്റീവുകളില്ലാത്തത്)',
      'ಗುಂಟೂರು ಮೆಣಸಿನ ಪುಡಿ (ಸಂರಕ್ಷಕ ಮುಕ್ತ)'
    ),
    description: label(
      'Made from carefully selected, sun-dried Guntur chillies, destemmed and freshly ground in small batches. No added preservatives, artificial colours or fillers.',
      'ఎలాంటి రసాయన రంగులు, కల్తీలు లేదా ప్రిజర్వేటివ్స్ లేకుండా ఎండలో ఆరబెట్టిన గుంటూరు మిరపతో తాజాగా ఆడించిన కారం.',
      'बिना किसी प्रिजर्वेटिव, कृत्रिम रंग या मिलावट के धूप में सुखाई गुंटूर लाल मिर्च से ताज़ा पिसा शुद्ध पाउडर।',
      'செயற்கை நிறமிகள் அல்லது பதப்படுத்திகள் இன்றி வெயிலில் உலர்த்திய குண்டூர் மிளகாயிலிருந்து புதிதாக அரைத்த தூய மிளகாய்த்தூள்.',
      'കൃത്രിമ നിറങ്ങളോ പ്രിസർവേറ്റീവുകളോ ചേർക്കാതെ വെയിലിൽ ഉണക്കിയ ഗുണ്ടൂർ മുളകിൽ നിന്ന് പുതുതായി പൊടിച്ചെടുത്ത ശുദ്ധമായ മുളകുപൊടി.',
      'ಯಾವುದೇ ಕೃತಕ ಬಣ್ಣ ಅಥವಾ ಸಂರಕ್ಷಕಗಳಿಲ್ಲದೆ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿದ ಗುಂಟೂರು ಮೆಣಸಿನಿಂದ ತಾಜಾವಾಗಿ ಬೀಸಿದ ಶುದ್ಧ ಮೆಣಸಿನ ಪುಡಿ.'
    ),
    highlights: {
      en: ['No Added Preservatives', 'No Artificial Colours', 'Vacuum-Sealed for Freshness'],
      te: ['100% ప్రిజర్వేటివ్-ఫ్రీ', 'కృత్రిమ రంగు లేదు', 'వాక్యూమ్ ప్యాకింగ్'],
      hi: ['100% प्रिजर्वेटिव मुक्त', 'कोई कृत्रिम रंग नहीं', 'वैक्यूम सील्ड'],
      ta: ['100% பதப்படுத்தி இல்லை', 'செயற்கை நிறமில்லை', 'வாக்கியூம் சீல்'],
      ml: ['100% പ്രിസർവേറ്റീവ് രഹിതം', 'കൃത്രിമ നിറങ്ങളില്ല', 'വാക്വം സീൽഡ്'],
      kn: ['100% ಸಂರಕ್ಷಕ ಮುಕ್ತ', 'ಕೃತಕ ಬಣ್ಣವಿಲ್ಲ', 'ವ್ಯಾಕ್ಯೂಮ್ ಸೀಲ್ಡ್'],
    },
    pricePerKg: 700,
    packSizes: ALL_PACKS,
    image: chilliPowderImg,
    isVeg: true,
    shelfLife: shelf('12 Months (Cool & Dry Storage)', '12 నెలలు', '12 महीने', '12 மாதங்கள்', '12 മാസം', '12 ತಿಂಗಳು'),
  },
  {
    id: 'exp-organic-desi-ghee',
    category: 'spices-ghee',
    name: label(
      'Pure Desi Cow Ghee (Vanaspati & Dalda-Free)',
      'ఆర్గానిక్ దేశీ ఆవు నెయ్యి (వనస్పతి / డాల్డా రహితం)',
      'ऑर्गेनिक देसी गाय का घी (वनस्पति / डालडा मुक्त)',
      'ஆர்கானிக் தேசி பசு நெய் (வனஸ்பதி / டால்டா இல்லாதது)',
      'ഓർഗാനിക് നാടൻ പശു നെയ്യ് (വനസ്പതി / ഡാൽഡ രഹിതം)',
      'ಸಾವಯವ ದೇಸಿ ಹಸುವಿನ ತುಪ್ಪ (ವನಸ್ಪತಿ / ಡಾಲ್ಡಾ ಮುಕ್ತ)'
    ),
    description: label(
      'Aromatic, traditionally bilona-churned cow ghee, prepared without Vanaspati, Dalda or palm oil. No preservatives are added.',
      'వనస్పతి, డాల్డా లేదా పామాయిల్ లేని 100% స్వచ్ఛమైన సంప్రదాయ దేశీ ఆవు నెయ్యి.',
      'वनस्पति, डालडा या पाम ऑयल से 100% मुक्त शुद्ध बिलोना दानेदार देसी गाय का घी।',
      'வனஸ்பதி, டால்டா அல்லது பாமாயில் இல்லாத 100% தூய பாரம்பரிய பசு நெய்.',
      'വനസ്പതി, ഡാൽഡ, പാമോയിൽ എന്നിവയിൽ നിന്ന് 100% മുക്തമായ ശുദ്ധമായ തനി നാടൻ പശു നെയ്യ്.',
      'ವನಸ್ಪತಿ, ಡಾಲ್ಡಾ ಅಥವಾ ಪಾಮ್ ಎಣ್ಣೆ ಇಲ್ಲದ 100% ಶುದ್ಧ ಸಾಂಪ್ರದಾಯಿಕ ದೇಸಿ ಹಸುವಿನ ತುಪ್ಪ.'
    ),
    highlights: {
      en: ['Vanaspati & Dalda-Free', 'Freshly Prepared to Order', 'Secure, Leak-Resistant Packaging'],
      te: ['వనస్పతి & డాల్డా లేనిది', 'ముందస్తు ఆర్డర్‌పై తయారీ', 'లీక్-ప్రూఫ్ జార్'],
      hi: ['वनस्पति व डालडा मुक्त', 'प्री-ऑर्डर पर ताज़ा तैयार', 'लीक-प्रूफ जार'],
      ta: ['வனஸ்பதி & டால்டா இல்லை', 'ஆர்டருக்கு ஏற்ப தயாரிப்பு', 'கசிவற்ற ஜார்'],
      ml: ['വനസ്പതി & ഡാൽഡ രഹിതം', 'ഓർഡർ അനുസരിച്ച് തയ്യാറാക്കുന്നത്', 'ലീക്ക്-പ്രൂഫ് ജാർ'],
      kn: ['ವನಸ್ಪತಿ ಮತ್ತು ಡಾಲ್ಡಾ ಮುಕ್ತ', 'ಮುಂಗಡ ಆರ್ಡರ್ ಮೇಲೆ ತಾಜಾ ತಯಾರಿ', 'ಲೀಕ್-ಪ್ರೂಫ್ ಜಾರ್'],
    },
    pricePerKg: 1800,
    packSizes: ALL_PACKS,
    image: desiGheeImg,
    isVeg: true,
    preOrderOnly: true,
    preOrderNote: label(
      'Advance Order Required – Freshly Prepared for Each Booking.',
      'ముందస్తు ఆర్డర్ మాత్రమే — ఆర్డర్ చేసిన తర్వాతే తాజాగా తయారు చేస్తాము.',
      'केवल प्री-ऑर्डर — बुकिंग के बाद ही ताज़ा तैयार किया जाता है।',
      'முன்-ஆர்டர் மட்டுமே — முன்பதிவுக்குப் பிறகே புதிதாகத் தயாரிக்கிறோம்.',
      'പ്രീ-ഓർഡർ മാത്രം — ബുക്കിംഗിന് ശേഷം മാത്രമേ പുതുതായി ഉണ്ടാക്കുകയുള്ളൂ.',
      'ಮುಂಗಡ ಆರ್ಡರ್ ಮಾತ್ರ — ಬುಕಿಂಗ್ ನಂತರವೇ ತಾಜಾವಾಗಿ ತಯಾರಿಸುತ್ತೇವೆ.'
    ),
    shelfLife: shelf('9 Months (Airtight Sealed)', '9 నెలలు', '9 महीने', '9 மாதங்கள்', '9 മാസം', '9 ತಿಂಗಳು'),
  },

  // ======================== VEG PICKLES (10) ========================
  {
    id: 'exp-avakaya-pickle',
    category: 'veg-pickles',
    name: label('Mango Pickle', 'మామిడి ఆవకాయ పచ్చడి', 'आम आवकाया अचार', 'மாங்காய் ஆவக்காய் ஊறுகாய்', 'മാങ്ങാ അച്ചാർ', 'ಮಾವಿನಕಾಯಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Tangy raw mango pieces cured with Guntur chilli powder, aromatic mustard powder, garlic and cold-pressed sesame oil.',
      'గుంటూరు కారం, ఆవపిండి, వెల్లుల్లి మరియు స్వచ్ఛమైన నువ్వుల నూనెతో చేసిన సంప్రదాయ మామిడి ఆవకాయ.'
    ),
    highlights: hl(['Cold-Pressed Sesame Oil', 'No Added Preservatives', 'Double-Sealed Packaging']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: '/assets/export-items/mango_pickle_jar.jpg',
    isVeg: true,
    shelfLife: shelf('12 Months', '12 నెలలు', '12 महीने', '12 மாதங்கள்', '12 മാസം', '12 ತಿಂಗಳು'),
  },
  {
    id: 'exp-gongura-pickle',
    category: 'veg-pickles',
    name: label('Gongura (Sorrel Leaf) Pickle', 'గోంగూర నిల్వ పచ్చడి', 'गोंगुरा (खट्टी भाजी) अचार', 'கோங்குரா ஊறுகாய்', 'ഗോംഗൂര അച്ചാർ', 'ಗೊಂಗೂರ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Gongura (sorrel) leaves gently cooked with roasted spices, garlic and cold-pressed sesame oil.',
      'ఎండలో ఆరబెట్టిన ఎర్ర గోంగూర, వేయించిన మసాలాలు & నువ్వుల నూనెతో చేసిన నిల్వ పచ్చడి.'
    ),
    highlights: hl(['Carefully Selected Gongura', 'Garlic Tempering', 'Secure Packaging']),
    pricePerKg: 400,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_gongura_pickle.webp',
    isVeg: true,
    shelfLife: shelf('9 Months', '9 నెలలు', '9 महीने', '9 மாதங்கள்', '9 മാസം', '9 ತಿಂಗಳು'),
  },
  {
    id: 'exp-usirikaya-pickle',
    category: 'veg-pickles',
    name: label('Usirikaya (Amla / Gooseberry) Pickle', 'ఉసిరికాయ ఆవకాయ', 'आंवला (उसिरिकाया) अचार', 'நெல்லிக்காய் ஊறுகாய்', 'നെല്ലിക്ക അച്ചാർ', 'ನೆಲ್ಲಿಕಾಯಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Whole Indian gooseberries, lightly steamed and marinated in spiced sesame oil, fenugreek and a Guntur chilli blend.',
      'నువ్వుల నూనె, మెంతి పొడి మరియు గుంటూరు కారంతో ఊరబెట్టిన ఉసిరికాయ పచ్చడి.'
    ),
    highlights: hl(['Indian Gooseberries', 'Sesame Oil Base', 'Traditional Spice Blend']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: '/assets/menu/pp_usirikaya_pickle.webp',
    isVeg: true,
    shelfLife: shelf('12 Months', '12 నెలలు', '12 महीने', '12 மாதங்கள்', '12 മാസം', '12 ತಿಂಗಳು'),
  },
  {
    id: 'exp-tomato-pickle',
    category: 'veg-pickles',
    name: label('Tomato Pickle', 'టమోటా నిల్వ పచ్చడి', 'टमाटर अचार', 'தக்காளி ஊறுகாய்', 'തക്കാളി അച്ചാർ', 'ಟೊಮೆಟೊ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Ripe tomatoes, gently dried and simmered with tamarind, roasted mustard, curry leaves and garlic.',
      'ఎండబెట్టిన దేశవాళీ టమోటాలు, చింతపండు మరియు వెల్లుల్లి పోపుతో చేసిన నిల్వ పచ్చడి.'
    ),
    highlights: hl(['Ripe Tomatoes', 'Slow-Simmered', 'No Artificial Preservatives']),
    pricePerKg: 400,
    packSizes: ALL_PACKS,
    image: '/assets/export-items/tomato_pickle_jar.jpg',
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-mango-thokku',
    category: 'veg-pickles',
    name: label('Mango Thokku Pickle', 'మామిడి తురుము (తొక్కు) పచ్చడి', 'मैंगो थोक्कू अचार', 'மாங்காய் தொக்கு ஊறுகாய்', 'മാങ്ങാ തൊക്കു അച്ചാർ', 'ಮಾವಿನ ತೊಕ್ಕು ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Grated raw mango slow-cooked with roasted fenugreek, mustard, Guntur chilli and cold-pressed sesame oil for a tangy, spicy flavour.',
      'తురిమిన పచ్చి మామిడికాయను నువ్వుల నూనె, మెంతి పొడి, గుంటూరు కారంతో చేసిన మామిడి తొక్కు పచ్చడి.'
    ),
    highlights: hl(['Grated Raw Mango', 'Smooth, Tangy Texture', 'Cold-Pressed Sesame Oil']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: mangoThokkuImg,
    isVeg: true,
    shelfLife: shelf('9 Months', '9 నెలలు', '9 महीने', '9 மாதங்கள்', '9 മാസം', '9 ತಿಂಗಳು'),
  },
  {
    id: 'exp-pandu-mirchi-pickle',
    category: 'veg-pickles',
    name: label('Pandu Mirchi Pickle', 'పండు మిర్చి పచ్చడి', 'पके लाल मिर्च अचार', 'பழுத்த மிளகாய் ஊறுகாய்', 'പഴുത്ത മുളക് അച്ചാർ', 'ಹಣ್ಣು ಮೆಣಸಿನಕಾಯಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Ripe Guntur red chillies ground with tamarind, garlic and fenugreek, then blended with sesame oil.',
      'ఎర్రటి పండు మిర్చి, చింతపండు, వెల్లుల్లి & నువ్వుల నూనెతో చేసిన ఘాటైన పండు మిర్చి పచ్చడి.'
    ),
    highlights: hl(['Ripe Guntur Chillies', 'Tamarind & Garlic', 'Securely Sealed Jar']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: panduMirchiHdImg,
    isVeg: true,
    shelfLife: shelf('12 Months', '12 నెలలు', '12 महीने', '12 மாதங்கள்', '12 മാസം', '12 ತಿಂಗಳು'),
  },
  {
    id: 'exp-chinthakaya-pickle',
    category: 'veg-pickles',
    name: label('Chinthakaya Pickle', 'చింతకాయ పచ్చడి', 'कच्ची इमली (चिंतकाया) अचार', 'புளிங்காய் ஊறுகாய்', 'പച്ചപ്പുളി അച്ചാർ', 'ಹಸಿ ಹುಣಸೆಕಾಯಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Green raw tamarind, traditionally pounded and tempered with roasted red chillies, garlic and sesame oil.',
      'పచ్చి చింతకాయలను ఎండుమిర్చి, వెల్లుల్లి, మెంతుల పోపుతో చేసిన సంప్రదాయ చింతకాయ పచ్చడి.'
    ),
    highlights: hl(['Seasonal Raw Tamarind', 'Bold, Tangy Flavour', 'No Added Preservatives']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: chinthakayaImg,
    isVeg: true,
    shelfLife: shelf('12 Months', '12 నెలలు', '12 महीने', '12 மாதங்கள்', '12 മാസം', '12 ತಿಂಗಳು'),
  },
  {
    id: 'exp-nimmakaya-pickle',
    category: 'veg-pickles',
    name: label('Nimmakaya Pickle', 'నిమ్మకాయ ఊరగాయ పచ్చడి', 'नींबू (निम्माकाया) अचार', 'எலுமிச்சை ஊறுகாய்', 'നാരങ്ങാ അച്ചാർ', 'ನಿಂಬೆಕಾಯಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Fresh lemons cured with salt and blended with turmeric, roasted fenugreek and Guntur red chilli.',
      'తాజా నిమ్మకాయలను ఉప్పు, పసుపు, మెంతి పొడి మరియు గుంటూరు కారంతో ఊరబెట్టిన సంప్రదాయ నిమ్మకాయ పచ్చడి.'
    ),
    highlights: hl(['Traditional Lemon Pickle', 'Salt-Cured', 'Classic Andhra Flavour']),
    pricePerKg: 350,
    packSizes: ALL_PACKS,
    image: nimmakayaImg,
    isVeg: true,
    shelfLife: shelf('12 Months', '12 నెలలు', '12 महीने', '12 மாதங்கள்', '12 മാസം', '12 ತಿಂಗಳು'),
  },
  {
    id: 'exp-munakaya-pickle',
    category: 'veg-pickles',
    name: label('Munakaya (Drumstick) Pickle', 'మునగకాయ ఆవకాయ పచ్చడి', 'सहजन (मुनगाकाया) अचार', 'முருங்கைக்காய் ஊறுகாய்', 'മുരിങ്ങക്കായ അച്ചാർ', 'ನುಗ್ಗೆಕಾಯಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Tender drumstick pieces marinated with mustard powder, lemon, tamarind, garlic and Guntur chilli oil.',
      'లేత మునగకాయ ముక్కలతో ఆవపిండి, వెల్లుల్లి, గుంటూరు కారం మరియు నువ్వుల నూనెతో చేసిన రుచికరమైన పచ్చడి.'
    ),
    highlights: hl(['Tender Drumstick Pieces', 'Mustard & Garlic Spices', 'Double-Sealed Jar']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: munagakayaImg,
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-dabbakaya-pickle',
    category: 'veg-pickles',
    name: label('Dabbakaya (Citron) Pickle', 'దబ్బకాయ పచ్చడి', 'दब्बकाया (सिट्रॉन) अचार', 'நார்த்தங்காய் ஊறுகாய்', 'വടുകപ്പുളി നാരങ്ങ അച്ചാർ', 'ದಬ್ಬೆಕಾಯಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Traditional citron (dabbakaya) pieces cured with roasted fenugreek, rock salt, turmeric and a spiced chilli tempering.',
      'సంప్రదాయ దబ్బకాయ ముక్కలను ఉప్పు, పసుపు, మెంతి పొడి & గుంటూరు కారంతో చేసిన ఆరోగ్యకరమైన నిల్వ పచ్చడి.'
    ),
    highlights: hl(['Traditional Citron', 'Andhra-Style Recipe', 'No Artificial Additives']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: nimmakayaImg,
    isVeg: true,
    shelfLife: shelf('12 Months', '12 నెలలు', '12 महीने', '12 மாதங்கள்', '12 മാസം', '12 ತಿಂಗಳು'),
  },

  // ======================== NON-VEG PICKLES (9) ========================
  {
    id: 'exp-bone-chicken-pickle',
    category: 'nonveg-pickles',
    name: label('Bone-In Chicken Pickle', 'బోన్ చికెన్ పచ్చడి', 'बोन चिकन अचार', 'எலும்பு சிக்கன் ஊறுகாய்', 'ബോൺ ചിക്കൻ അച്ചാർ', 'ಬೋನ್ ಚಿಕನ್ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Andhra-style bone-in chicken pieces, fried until golden and blended with freshly ground garam masala, garlic, lemon and sesame oil.',
      'బోన్-ఇన్ చికెన్ ముక్కలను గరం మసాలా, అల్లం-వెల్లుల్లి, నిమ్మరసం & నువ్వుల నూనెలో వేయించి చేసిన అసలైన ఆంధ్ర పచ్చడి.'
    ),
    highlights: hl(['Rich Bone-In Flavour', 'Prepared in Fresh Batches', 'Airtight Packaging']),
    pricePerKg: 1100,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_chicken_pickle.webp',
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-bone-mutton-pickle',
    category: 'nonveg-pickles',
    name: label('Bone Mutton Pickle', 'బోన్ మటన్ పచ్చడి', 'बोन मटन अचार', 'எலும்பு மட்டன் ஊறுகாய்', 'ബോൺ മട്ടൺ അച്ചാർ', 'ಬೋನ್ ಮಟನ್ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Tender bone-in goat pieces roasted with bold Guntur spices, cloves, cinnamon, garlic and cold-pressed sesame oil.',
      'బోన్-ఇన్ మటన్ ముక్కలను ప్రత్యేక గుంటూరు మసాలాలు & నువ్వుల నూనెతో నెమ్మదిగా వేయించి చేసిన పచ్చడి.'
    ),
    highlights: hl(['Bone-In Goat Pieces', 'Bold Guntur Masala', 'Double-Sealed Container']),
    pricePerKg: 1800,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_mutton_pickle.webp',
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-chicken-pickle',
    category: 'nonveg-pickles',
    name: label('Boneless Chicken Pickle (Non-Veg)', 'బోన్‌లెస్ చికెన్ పచ్చడి', 'बोनलेस चिकन अचार', 'போன்லெஸ் சிக்கன் ஊறுகாய்', 'ബോൺലെസ് ചിക്കൻ അച്ചാർ', 'ಬೋನ್‌ಲೆಸ್ ಚಿಕನ್ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Tender boneless chicken pieces, fried until golden and blended with freshly ground garam masala, ginger, garlic, lemon and sesame oil.',
      'తాజా బోన్‌లెస్ చికెన్ ముక్కలను గరం మసాలా, అల్లం-వెల్లుల్లి, నిమ్మరసం & నువ్వుల నూనెలో వేయించి చేసిన పచ్చడి.'
    ),
    highlights: hl(['Boneless Chicken Pieces', 'Prepared in Fresh Batches', 'Airtight Packaging']),
    pricePerKg: 1300,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_chicken_pickle.webp',
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-chicken-keema-pickle',
    category: 'nonveg-pickles',
    name: label('Chicken Keema Pickle', 'చికెన్ ఖీమా పచ్చడి', 'चिकन कीमा अचार', 'சிக்கன் கீமா ஊறுகாய்', 'ചിക്കൻ കീമ അച്ചാർ', 'ಚಿಕನ್ ಖೀಮಾ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Finely minced chicken cooked with ginger, garlic, aromatic Guntur spices, lemon zest and sesame oil.',
      'చికెన్ ఖీమాను అల్లం-వెల్లుల్లి, గుంటూరు మసాలాలు & నువ్వుల నూనెలో వేయించి చేసిన ప్రత్యేక పచ్చడి.'
    ),
    highlights: hl(['Finely Minced Chicken', 'Delicious with Hot Rice', 'Secure Vacuum Packaging']),
    pricePerKg: 1400,
    packSizes: ALL_PACKS,
    image: chickenKeemaHdImg,
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-chicken-thokku-pickle',
    category: 'nonveg-pickles',
    name: label('Chicken Thokku Pickle', 'చికెన్ తొక్కు పచ్చడి', 'चिकन थोक्कू अचार', 'சிக்கன் தொக்கு ஊறுகாய்', 'ചിക്കൻ തൊക്കു അച്ചാർ', 'ಚಿಕನ್ ತೊಕ್ಕು ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Shredded chicken blended into a thick, tangy and spicy masala thokku with garlic, curry leaves, red chillies and sesame oil.',
      'చిక్కటి మసాలా గ్రేవీతో వెల్లుల్లి, కరివేపాకు & గుంటూరు కారంతో చేసిన స్పైసీ చికెన్ తొక్కు పచ్చడి.'
    ),
    highlights: hl(['Thick Masala Thokku', 'Tender Shredded Chicken', 'Secure, Leak-Resistant Seal']),
    pricePerKg: 1400,
    packSizes: ALL_PACKS,
    image: chickenThokkuHdImg,
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-mutton-pickle',
    category: 'nonveg-pickles',
    name: label('Boneless Mutton Pickle (Non-Veg)', 'బోన్‌లెస్ మటన్ పచ్చడి', 'बोनलेस मटन अचार', 'போன்லெஸ் மட்டன் ஊறுகாய்', 'ബോൺലെസ് മട്ടൺ അച്ചാർ', 'ಬೋನ್‌ಲೆಸ್ ಮಟನ್ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Tender boneless goat pieces slow-roasted with traditional Guntur chilli paste, whole spices and cold-pressed sesame oil.',
      'లేత బోన్‌లెస్ మటన్ ముక్కలను ప్రత్యేక గుంటూరు మసాలాలతో నెమ్మదిగా వేయించి చేసిన పచ్చడి.'
    ),
    highlights: hl(['Tender Boneless Goat', 'Rich Guntur Spices', 'Double-Sealed Container']),
    pricePerKg: 2200,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_mutton_pickle.webp',
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-prawns-pickle',
    category: 'nonveg-pickles',
    name: label('Prawns Pickle (Non-Veg)', 'రొయ్యల పచ్చడి', 'प्रॉन्स (झींगा) अचार', 'இறால் ஊறுகாய்', 'ചെമ്മീൻ അച്ചാർ', 'ಸೀಗಡಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Fresh coastal prawns, cleaned and deveined, simmered with roasted coriander, curry leaves, cloves, garlic and sesame oil.',
      'శుభ్రం చేసిన తాజా కోస్తా రొయ్యలను ధనియాలు, కరివేపాకు & వెల్లుల్లి మసాలాలో చేసిన పచ్చడి.'
    ),
    highlights: hl(['Cleaned Coastal Prawns', 'Tangy Lemon Finish', 'Secure, Leak-Resistant Seal']),
    pricePerKg: 1900,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_prawns_pickle.webp',
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-fish-pickle',
    category: 'nonveg-pickles',
    name: label('Boneless Fish Pickle (Non-Veg)', 'బోన్‌లెస్ చేప పచ్చడి', 'बोनलेस फिश अचार', 'போன்லெஸ் மீன் ஊறுகாய்', 'ബോൺലെസ് ഫിഷ് അച്ചാർ', 'ಬೋನ್‌ಲೆಸ್ ಮೀನು ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Boneless freshwater fish pieces marinated with turmeric, fenugreek, garlic and Guntur red chillies.',
      'పసుపు, మెంతి, వెల్లుల్లి మరియు గుంటూరు కారంతో వేయించిన బోన్‌లెస్ చేప పచ్చడి.'
    ),
    highlights: hl(['Boneless Fish Pieces', 'Spiced Andhra Flavour', 'Secure Vacuum Packaging']),
    pricePerKg: 1800,
    packSizes: ALL_PACKS,
    image: '/assets/menu/pp_fish_pickle.webp',
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },
  {
    id: 'exp-natukodi-pickle',
    category: 'nonveg-pickles',
    name: label('Natukodi Pickle', 'నాటుకోడి పచ్చడి', 'नाटू कोड़ी (देसी मुर्ग़ा) अचार', 'நாட்டுக்கோழி ஊறுகாய்', 'നാടൻ കോഴി അച്ചാർ', 'ನಾಟಿ ಕೋಳಿ ಉಪ್ಪಿನಕಾಯಿ'),
    description: label(
      'Country chicken (natukodi) slow-cooked with bold Guntur spices, black pepper, garlic and cold-pressed sesame oil.',
      'నాటుకోడి ముక్కలను మిరియాలు, వెల్లుల్లి & గుంటూరు మసాలాలతో నెమ్మదిగా వేయించి చేసిన అసలైన నాటుకోడి పచ్చడి.'
    ),
    highlights: hl(['Country Chicken (Natukodi)', 'Bold Guntur Spices', 'Double-Sealed Jar']),
    pricePerKg: 2000,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_chicken_pickle.webp',
    isVeg: false,
    shelfLife: shelf('3 Months', '3 నెలలు', '3 महीने', '3 மாதங்கள்', '3 മാസം', '3 ತಿಂಗಳು'),
  },

  // ======================== POWDERS / PODULU (12) ========================
  {
    id: 'exp-karivepaku-podi',
    category: 'powders',
    name: label('Karivepaku (Curry Leaf) Podi', 'కరివేపాకు కారం పొడి', 'करी पत्ता पोडी पाउडर', 'கறிவேப்பிலைப் பொடி', 'കറിവേപ്പില പൊടി', 'ಕರಿಬೇವಿನ ಖಾರದ ಪುಡಿ'),
    description: label(
      'Aromatic curry leaves, shade-dried and roasted with chana dal, urad dal, coriander seeds, tamarind and garlic.',
      'నీడలో ఆరబెట్టిన కరివేపాకు, శనగపప్పు, మినప్పప్పు, ధనియాలు & వెల్లుల్లితో చేసిన రుచికరమైన పొడి.'
    ),
    highlights: hl(['Curry Leaf Flavour', 'Traditionally Ground', 'Pairs Well with Rice & Tiffin']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_karivepaku_kandi_podi.webp',
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-kandi-podi',
    category: 'powders',
    name: label('Kandi Podi', 'గుంటూరు కంది పొడి', 'कांडी पोडी (तूर दाल)', 'கந்தி பொடி (பருப்புப் பொடி)', 'കന്ദി പൊടി', 'ಕಂದಿ ಪುಡಿ'),
    description: label(
      'A traditional Andhra podi made with dry-roasted toor dal, chana dal, cumin and mild Guntur chillies. Enjoy with hot rice and ghee.',
      'దోరగా వేయించిన కందిపప్పు, శనగపప్పు, జీలకర్ర & గుంటూరు మిరపతో తయారైన అసలైన కంది పొడి.'
    ),
    highlights: hl(['Traditional Andhra Favourite', 'Dry-Roasted Lentils', 'Delicious with Rice & Ghee']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: '/assets/menu/chutney_karapodi.webp',
    isVeg: true,
    shelfLife: shelf('8 Months', '8 నెలలు', '8 महीने', '8 மாதங்கள்', '8 മാസം', '8 ತಿಂಗಳು'),
  },
  {
    id: 'exp-nalla-karam',
    category: 'powders',
    name: label('Nalla Karam (Black Spice Podi)', 'గుంటూరు నల్ల కారం పొడి', 'नल्ला कारम (ब्लैक स्पाइस) पोडी', 'நல்ல காரம் பொடி', 'നല്ല കാരം പൊടി', 'ನಲ್ಲ ಖಾರದ ಪುಡಿ'),
    description: label(
      'A bold roasted spice blend of urad dal, coriander, tamarind, garlic and deep-red Guntur chillies.',
      'మినప్పప్పు, ధనియాలు, చింతపండు, వెల్లుల్లి మరియు గుంటూరు మిరపతో చేసిన ఘాటైన నల్ల కారం.'
    ),
    highlights: hl(['Perfect with Idli & Dosa', 'Deep Roasted Aroma', 'Airtight Foil Pouch']),
    pricePerKg: 400,
    packSizes: ALL_PACKS,
    image: '/assets/menu/pp_nalla_karam_podi.webp',
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-flaxseed-podi',
    category: 'powders',
    name: label('Aviseganjala (Flaxseed) Spice Podi', 'అవిసె గింజల పొడి', 'अलसी (फ्लैक्ससीड) मसाला पोडी', 'ஆளி விதை பொடி', 'ഫ്ളാക്സ് സീഡ് പൊടി', 'ಅಗಸೆ ಬೀಜದ ಪುಡಿ'),
    description: label(
      'Roasted flaxseeds ground with garlic, cumin, curry leaves and a balanced blend of red chillies.',
      'దోరగా వేయించిన అవిసె గింజలు, వెల్లుల్లి, జీలకర్ర & కరివేపాకుతో చేసిన ఆరోగ్యకరమైన పొడి.'
    ),
    highlights: hl(['Flaxseed-Based Spice Blend', 'Freshly Ground in Batches', 'Resealable Pack']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: '/assets/menu/pp_flaxseed_podi.webp',
    isVeg: true,
    shelfLife: shelf('5 Months', '5 నెలలు', '5 महीने', '5 மாதங்கள்', '5 മാസം', '5 ತಿಂಗಳು'),
  },
  {
    id: 'exp-munagaku-podi',
    category: 'powders',
    name: label('Munagaku Podi', 'మునగాకు కారం పొడి', 'मुनगा (मोरिंगा) पोडी', 'முருங்கைக்கீரைப் பொடி', 'മുരിങ്ങയില പൊടി', 'ನುಗ್ಗೆಸೊಪ್ಪಿನ ಪುಡಿ'),
    description: label(
      'Shade-dried moringa (drumstick) leaves roasted with lentils, cumin, red chillies and garlic to make a flavourful podi.',
      'నీడలో ఆరబెట్టిన మునగాకు, పప్పులు, జీలకర్ర & వెల్లుల్లితో చేసిన పోషకాలు గల మునగాకు పొడి.'
    ),
    highlights: hl(['Moringa Leaf Podi', 'Pairs Well with Rice & Idli', 'No Added Preservatives']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_karivepaku_kandi_podi.webp',
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-kothimeera-podi',
    category: 'powders',
    name: label('Kothimeera Podi', 'కొత్తిమీర కారం పొడి', 'धनिया (कोथिमीरा) पोडी', 'கொத்தமல்லி பொடி', 'മല്ലിയില പൊടി', 'ಕೊತ್ತಂಬರಿ ಸೊಪ್ಪಿನ ಪುಡಿ'),
    description: label(
      'Aromatic coriander leaves, carefully dried and blended with roasted urad dal, tamarind, garlic and Guntur chillies.',
      'తాజా కొత్తిమీర ఆకులను ఆరబెట్టి పప్పులు, చింతపండు & వెల్లుల్లితో చేసిన సువాసన గల కొత్తిమీర పొడి.'
    ),
    highlights: hl(['Fresh Coriander Aroma', 'Traditionally Ground', 'Airtight Foil Pack']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: kothimeeraKaaramHdImg,
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-velluli-kaaram-podi',
    category: 'powders',
    name: label('Velluli Kaaram Podi', 'వెల్లుల్లి కారం పొడి', 'लहसुन (वेल्लुल्ली) कारम पोडी', 'பூண்டு காரப் பொடி', 'വെളുത്തുള്ളി കാരം പൊടി', 'ಬೆಳ್ಳುಳ್ಳಿ ಖಾರದ ಪುಡಿ'),
    description: label(
      'Garlic cloves roasted and ground with Guntur red chillies, cumin seeds and rock salt for a bold, savoury flavour.',
      'వెల్లుల్లి రెబ్బలు, జీలకర్ర & గుంటూరు కారంతో దంచిన ఘాటైన సంప్రదాయ వెల్లుల్లి కారం పొడి.'
    ),
    highlights: hl(['Bold Garlic Flavour', 'Delicious with Ghee & Hot Rice', 'No Artificial Colours']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: velluliKaaramHdImg,
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-palli-podi',
    category: 'powders',
    name: label('Palli Podi', 'పల్లీ (వేరుశనగ) కారం పొడి', 'मूंगफली (पल्ली) पोडी', 'வேர்க்கடலைப் பொடி', 'നിലക്കടല പൊടി', 'ಶೇಂಗಾ ಚಟ್ನಿ ಪುಡಿ'),
    description: label(
      'Dry-roasted peanuts coarsely ground with garlic, cumin, curry leaves and mild Guntur chilli powder.',
      'దోరగా వేయించిన వేరుశనగ పప్పులు, వెల్లుల్లి, జీలకర్ర & కారంతో చేసిన రుచికరమైన పల్లీ పొడి.'
    ),
    highlights: hl(['Roasted Peanut Flavour', 'Delicious with Idli, Dosa & Rice']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: '/assets/export-items/palli_podi.jpg',
    isVeg: true,
    shelfLife: shelf('5 Months', '5 నెలలు', '5 महीने', '5 மாதங்கள்', '5 മാസം', '5 ತಿಂಗಳು'),
  },
  {
    id: 'exp-putnala-pappula-podi',
    category: 'powders',
    name: label('Putnala Pappula Podi', 'పుట్నాల పప్పుల పొడి', 'भुनी चना दाल (पुटनाला) पोडी', 'பொட்டுக்கடலைப் பொடி', 'പൊട്ടുകടല പൊടി', 'ಹುರಿಗಡಲೆ ಚಟ್ನಿ ಪುಡಿ'),
    description: label(
      'Roasted gram (putnala pappu) ground with dry coconut, garlic, cumin and mild red chillies for an easy everyday accompaniment.',
      'పుట్నాల పప్పు, ఎండు కొబ్బరి, వెల్లుల్లి & జీలకర్రతో చేసిన సంప్రదాయ పప్పుల పొడి.'
    ),
    highlights: hl(['Light & Aromatic', 'Pairs Well with Upma & Dosa', 'Freshly Ground']),
    pricePerKg: 400,
    packSizes: ALL_PACKS,
    image: '/assets/menu/chutney_karapodi.webp',
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },
  {
    id: 'exp-nuvvula-karam-podi',
    category: 'powders',
    name: label('Nuvvula Karam Podi', 'నువ్వుల కారం పొడి', 'तिल (नुव्वुला) कारम पोडी', 'எள்ளு காரப் பொடி', 'എള്ള് കാരം പൊടി', 'ಎಳ್ಳಿನ ಖಾರದ ಪುಡಿ'),
    description: label(
      'Golden roasted sesame seeds ground with dried chillies, cumin, tamarind and garlic.',
      'దోరగా వేయించిన నువ్వులు, ఎండుమిర్చి, జీలకర్ర & వెల్లుల్లితో చేసిన పోషకాలు గల నువ్వుల కారం పొడి.'
    ),
    highlights: hl(['Nutty Roasted Sesame Flavour', 'Traditional Spice Blend', 'Airtight Packaging']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: '/assets/menu/pp_flaxseed_podi.webp',
    isVeg: true,
    shelfLife: shelf('5 Months', '5 నెలలు', '5 महीने', '5 மாதங்கள்', '5 മാസം', '5 ತಿಂಗಳು'),
  },
  {
    id: 'exp-kobbari-kaaram',
    category: 'powders',
    name: label('Kobbari Kaaram', 'కొబ్బరి కారం పొడి', 'नारियल (कोब्बारी) कारम पोडी', 'தேங்காய் காரப் பொடி', 'തേങ്ങാ കാരം പൊടി', 'ಕೊಬ್ಬರಿ ಖಾರದ ಪುಡಿ'),
    description: label(
      'Grated sun-dried coconut (copra), roasted with Guntur red chillies, cumin, garlic and salt. A flavourful accompaniment for rice and tiffin.',
      'ఎండు కొబ్బరి తురుము, గుంటూరు ఎండుమిర్చి, జీలకర్ర & వెల్లుల్లితో చేసిన కమ్మని కొబ్బరి కారం పొడి.'
    ),
    highlights: hl(['Sun-Dried Coconut', 'Fragrant Garlic Flavour', 'Traditionally Roasted']),
    pricePerKg: 400,
    packSizes: ALL_PACKS,
    image: kobbariKaaramHdImg,
    isVeg: true,
    shelfLife: shelf('5 Months', '5 నెలలు', '5 महीने', '5 மாதங்கள்', '5 മാസം', '5 ತಿಂಗಳು'),
  },
  {
    id: 'exp-podhina-kaaram',
    category: 'powders',
    name: label('Podhina Kaaram', 'పుదీనా కారం పొడి', 'पुदीना कारम पोडी', 'புதினா காரப் பொடி', 'പുതിന കാരം പൊടി', 'ಪುದೀನ ಖಾರದ ಪುಡಿ'),
    description: label(
      'Aromatic mint leaves, shade-dried and roasted with urad dal, chana dal, tamarind, garlic and a balanced Guntur spice blend.',
      'నీడలో ఆరబెట్టిన తాజా పుదీనా ఆకులు, పప్పులు & వెల్లుల్లితో చేసిన పుదీనా కారం పొడి.'
    ),
    highlights: hl(['Refreshing Mint Aroma', 'Traditional Spice Blend', 'Vacuum-Sealed Pouch']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: podhinaKaaramHdImg,
    isVeg: true,
    shelfLife: shelf('6 Months', '6 నెలలు', '6 महीने', '6 மாதங்கள்', '6 മാസം', '6 ತಿಂಗಳು'),
  },

  // ======================== HERITAGE SWEETS (24) ========================
  {
    id: 'exp-ariselu',
    category: 'sweets',
    name: label('Ghee Nuvvula Ariselu', 'నేతి నువ్వుల అరిసెలు', 'शुद्ध घी तिल अरिसेलु', 'நெய் எள்ளு அதிரசம்', 'നെയ്യ് എള്ള് അരിസെലു', 'ತುಪ್ಪದ ಎಳ್ಳು ಅರಿಸೆಲು'),
    description: label(
      'A traditional Telugu sweet made with soaked rice flour, jaggery, toasted sesame seeds and pure cow ghee.',
      'ఆర్గానిక్ బెల్లం, నానబెట్టిన బియ్యం పిండి, నువ్వులు & స్వచ్ఛమైన నెయ్యితో చేసిన సంప్రదాయ అరిసెలు.'
    ),
    highlights: hl(['Jaggery Sweetened', 'Prepared with Pure Ghee', 'No White Sugar Added']),
    pricePerKg: 1000,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_ariselu.webp',
    isVeg: true,
    shelfLife: shelf('25 Days', '25 రోజులు', '25 दिन', '25 நாட்கள்', '25 ദിവസം', '25 ದಿನಗಳು'),
  },
  {
    id: 'exp-pootharekulu',
    category: 'sweets',
    name: label('Bellam Dry Fruit Pootharekulu', 'బెల్లం డ్రై ఫ్రూట్ పూతరేకులు', 'गुड़ ड्राई फ्रूट पूथरेकुलु', 'வெல்லம் உலர் பழ பூதரேகுலு', 'ശർക്കര ഡ്രൈ ഫ്രൂട്ട് പൂതരേഖലു', 'ಬೆಲ್ಲದ ಡ್ರೈ ಫ್ರೂಟ್ ಪೂತರೇಕುಲು'),
    description: label(
      'Paper-thin Atreyapuram rice starch sheets hand-folded with organic jaggery or sugar powder, pure cow ghee, and dry fruits.',
      'ఆత్రేయపురం సంప్రదాయ పల్చని బియ్యపు రేకులు, స్వచ్ఛమైన నెయ్యి & బెల్లంతో చుట్టిన అద్భుతమైన పూతరేకులు.'
    ),
    highlights: hl(['Atreyapuram Paper-Thin Style', 'Pure Cow Ghee', 'Air-Cushioned Gift Box']),
    pricePerKg: 1400,
    packSizes: ALL_PACKS,
    image: pootharekuluImg,
    isVeg: true,
    shelfLife: shelf('20 Days', '20 రోజులు', '20 दिन', '20 நாட்கள்', '20 ദിവസം', '20 ದಿನಗಳು'),
  },
  {
    id: 'exp-boorelu',
    category: 'sweets',
    name: label('Boorelu', 'పూర్ణం బూరెలు', 'पूर्णम बुरेलु', 'பூர்ணம் பூரேலு', 'പൂർണ്ണം ബൂരെലു', 'ಪೂರ್ಣಂ ಬೂರೆಲು'),
    description: label(
      'Golden festive dumplings filled with a sweet mixture of slow-cooked chana dal, jaggery, coconut and aromatic cardamom.',
      'శనగపప్పు, ఆర్గానిక్ బెల్లం, కొబ్బరి మరియు యాలకుల పూర్ణంతో చేసిన సంప్రదాయ బూరెలు.'
    ),
    highlights: hl(['Traditional Jaggery Filling', 'Golden Outer Layer', 'Prepared Fresh to Order']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: '/assets/menu/sweet_poornam_boorelu.webp',
    isVeg: true,
    shelfLife: shelf('7 Days', '7 రోజులు', '7 दिन', '7 நாட்கள்', '7 ദിവസം', '7 ದಿನಗಳು'),
  },
  {
    id: 'exp-sunnunda',
    category: 'sweets',
    name: label('Pure Ghee Minapa Sunnunda', 'నేతి మినప సున్నుండలు', 'शुद्ध घी उड़द सुन्नुंडा', 'தூய நெய் உளுந்து லட்டு', 'ശുദ്ധ നെയ്യ് ഉഴുന്ന് ലഡ്ഡു', 'ತುಪ್ಪದ ಉದ್ದಿನ ಸುನ್ನುಂಡೆ'),
    description: label(
      'Slow-roasted black gram flour, hand-rolled with cardamom, jaggery or sugar and rich cow ghee.',
      'దోరగా వేయించిన మినప పిండి, యాలకుల పొడి & స్వచ్ఛమైన ఆవు నెయ్యితో చుట్టిన మినప సున్నుండలు.'
    ),
    highlights: hl(['Melt-in-the-Mouth Texture', 'Roasted Black Gram', 'Protective Gift Packaging']),
    pricePerKg: 1000,
    packSizes: ALL_PACKS,
    image: minapaSunnundaHdImg,
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-kaju-katli',
    category: 'sweets',
    name: label('Kaju Katli', 'కాజు కట్లీ', 'काजू कतली', 'காஜு கத்லி', 'കാജു കട്‌ലി', 'ಕಾಜು ಕತ್ಲಿ'),
    description: label(
      'Finely ground cashews blended with sugar syrup and cardamom, then shaped into delicate diamond slices.',
      'నాణ్యమైన జీడిపప్పుతో మృదువుగా చేసిన అతి శుద్ధమైన రాయల్ కాజు కట్లీ.'
    ),
    highlights: hl(['Premium Cashews', 'Freshness-Sealed Tray', 'Ideal for Gifting']),
    pricePerKg: 1200,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_kaju_katli.webp',
    isVeg: true,
    shelfLife: shelf('20 Days', '20 రోజులు', '20 दिन', '20 நாட்கள்', '20 ദിവസം', '20 ದಿನಗಳು'),
  },
  {
    id: 'exp-mysore-pak-ghee',
    category: 'sweets',
    name: label('Pure Ghee Melting Mysore Pak', 'నేతి మెల్టింగ్ మైసూర్ పాక్', 'शुद्ध घी मेल्टिंग मैसूर पाक', 'தூய நெய் மைசூர் பாக்', 'ശുദ്ധ നെയ്യ് മെൽറ്റിംഗ് മൈസൂർ പാക്', 'ಶುದ್ಧ ತುಪ್ಪದ ಮೈಸೂರು ಪಾಕ್'),
    description: label(
      'A rich, melt-in-the-mouth sweet made with roasted gram flour and generous amounts of pure cow ghee.',
      'శనగపిండి మరియు స్వచ్ఛమైన ఆవు నెయ్యితో నోట్లో వెన్నలా కరిగిపోయేలా చేసిన మైసూర్ పాక్.'
    ),
    highlights: hl(['Prepared with Pure Cow Ghee', 'No Vanaspati', 'Double-Sealed Tray']),
    pricePerKg: 1000,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_mysore_pak.webp',
    isVeg: true,
    shelfLife: shelf('18 Days', '18 రోజులు', '18 दिन', '18 நாட்கள்', '18 ദിവസം', '18 ದಿನಗಳು'),
  },
  {
    id: 'exp-bandaru-laddu',
    category: 'sweets',
    name: label('Bandaru Laddu', 'బందరు లడ్డూ', 'बंदरू लड्डू', 'பந்தரு லட்டு', 'ബന്ദരു ലഡ്ഡു', 'ಬಂದರು ಲಾಡು'),
    description: label(
      'A popular coastal Andhra sweet made from gram flour and sugar, enriched with roasted cashews, cardamom and ghee.',
      'బందరు సంప్రదాయ శనగపిండి, జీడిపప్పు, యాలకులు & స్వచ్ఛమైన నెయ్యితో చేసిన ప్రసిద్ధ బందరు లడ్డూ.'
    ),
    highlights: hl(['Coastal Andhra Speciality', 'Rich Ghee Aroma', 'Secure Packaging']),
    pricePerKg: 900,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_sanna_boondi_laddu.webp',
    isVeg: true,
    shelfLife: shelf('20 Days', '20 రోజులు', '20 दिन', '20 நாட்கள்', '20 ദിവസം', '20 ದಿನಗಳು'),
  },
  {
    id: 'exp-mothi-choor-ladoo',
    category: 'sweets',
    name: label('Motichoor Laddu', 'మోతీచూర్ లడ్డూ', 'मोतीचूर लड्डू', 'மோத்திசூர் லட்டு', 'മോത്തിചൂർ ലഡ്ഡു', 'ಮೋತಿಚೂರ್ ಲಾಡು'),
    description: label(
      'Tiny, delicate boondi pearls soaked in fragrant cardamom syrup and garnished with melon seeds and cashews.',
      'సన్నని బూందీ ముత్యాలు, కుంకుమపువ్వు, యాలకులు & జీడిపప్పుతో చేసిన మృదువైన మోతీచూర్ లడ్డూ.'
    ),
    highlights: hl(['Delicate Boondi Pearls', 'Melon Seeds & Cashews', 'Protective Packaging']),
    pricePerKg: 900,
    packSizes: ALL_PACKS,
    image: '/assets/menu/sweet_laddu.webp',
    isVeg: true,
    shelfLife: shelf('12 Days', '12 రోజులు', '12 दिन', '12 நாட்கள்', '12 ദിവസം', '12 ದಿನಗಳು'),
  },
  {
    id: 'exp-thokudu-laddu',
    category: 'sweets',
    name: label('Thokudu Laddu', 'తొక్కుడు లడ్డూ', 'थोकुडु लड्डू', 'தொக்குடு லட்டு', 'തൊക്കുഡു ലഡ്ഡു', 'ತೊಕ್ಕುಡು ಲಾಡು'),
    description: label(
      'Soft Andhra festive laddu made from freshly pounded gram flour pearls simmered in aromatic cardamom syrup and pure ghee.',
      'తాజాగా దంచిన శనగపిండి బూందీని యాలకుల పాకం & స్వచ్ఛమైన నెయ్యితో చుట్టిన మృదువైన తొక్కుడు లడ్డూ.'
    ),
    highlights: hl(['Traditional Andhra Recipe', 'Soft Melt-In-Mouth', 'Cardamom & Cashews']),
    pricePerKg: 500,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_sanna_boondi_laddu.webp',
    isVeg: true,
    shelfLife: shelf('15 Days', '15 రోజులు', '15 दिन', '15 நாட்கள்', '15 ദിവസം', '15 ದಿನಗಳು'),
  },
  {
    id: 'exp-kajikayalu',
    category: 'sweets',
    name: label('Kajikayalu', 'కజ్జికాయలు', 'कज्जिकायलू (गुजिया)', 'கஜ்ஜிகாயலு', 'കജ്ജികായലു', 'ಕರ್ಜಿಕಾಯಿ'),
    description: label(
      'Crisp, golden, half-moon pastries filled with roasted coconut, semolina, cardamom and jaggery or sugar.',
      'కొబ్బరి, రవ్వ, యాలకులు మరియు బెల్లం/చక్కెర పూర్ణంతో చేసిన కరకరలాడే సంప్రదాయ కజ్జికాయలు.'
    ),
    highlights: hl(['Hand-Pleated Pastry', 'Coconut & Jaggery Filling', 'Secure Packaging']),
    pricePerKg: 800,
    packSizes: ALL_PACKS,
    image: kajikayaluImg,
    isVeg: true,
    shelfLife: shelf('25 Days', '25 రోజులు', '25 दिन', '25 நாட்கள்', '25 ദിവസം', '25 ದಿನಗಳು'),
  },
  {
    id: 'exp-sweet-gavvalu',
    category: 'sweets',
    name: label('Sweet Gavvalu', 'బెల్లం గవ్వలు', 'स्वीट गव्वलु', 'இனிப்பு கவ்வலு', 'സ്വീറ്റ് ഗവ്വലു', 'ಸಿಹಿ ಗವ್ವಲು'),
    description: label(
      'Traditional cowrie-shell-shaped crispy bites coated in a rich jaggery syrup.',
      'ఆర్గానిక్ బెల్లం పాకంలో ముంచిన కరకరలాడే సంప్రదాయ స్వీట్ గవ్వలు.'
    ),
    highlights: hl(['Jaggery Coating', 'Hand-Rolled Shapes', 'Protective Packaging']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: sweetGavvaluImg,
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-classic-mysore-paak',
    category: 'sweets',
    name: label('Mysore Paak', 'మైసూర్ పాక్', 'क्लासिक मैसूर पाक', 'பாரம்பரிய மைசூர் பாக்', 'ക്ലാസിക് മൈസൂർ പാക്', 'ಸಾಂಪ್ರದಾಯಿಕ ಮೈಸೂರು ಪಾಕ್'),
    description: label(
      'Classic Andhra-style Mysore Pak with a golden, porous texture, roasted gram flour aroma and balanced sweetness.',
      'సంప్రదాయ రంధ్రాలు కలిగిన కమ్మని క్లాసిక్ మైసూర్ పాక్.'
    ),
    highlights: hl(['Golden, Porous Texture', 'Carefully Packed Slices', 'Prepared in Fresh Batches']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_mysore_pak.webp',
    isVeg: true,
    shelfLife: shelf('21 Days', '21 రోజులు', '21 दिन', '21 நாட்கள்', '21 ദിവസം', '21 ದಿನಗಳು'),
  },
  {
    id: 'exp-baadhusha',
    category: 'sweets',
    name: label('Baadhusha', 'బాదుషా', 'बादुशा', 'பாதுஷா', 'ബാദുഷ', 'ಬಾದುಷಾ'),
    description: label(
      'Flaky, golden pastry rounds dipped in fragrant cardamom and saffron sugar syrup.',
      'పొరలుగా ఉండి యాలకులు, కుంకుమపువ్వు పాకంలో ముంచిన రుచికరమైన బాదుషా.'
    ),
    highlights: hl(['Flaky Layers', 'Cardamom-Saffron Syrup', 'Sealed Packaging']),
    pricePerKg: 700,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_badusha.webp',
    isVeg: true,
    shelfLife: shelf('15 Days', '15 రోజులు', '15 दिन', '15 நாட்கள்', '15 ദിവസം', '15 ದಿನಗಳು'),
  },
  {
    id: 'exp-jeedi-pappu-paakam',
    category: 'sweets',
    name: label('Jeedi Pappu Paakam', 'జీడిపప్పు పాకం (చిక్కీ)', 'काजू पाकम (चिक्की)', 'முந்திரி பாகம்', 'കശുവണ്ടി പാകം', 'ಗೋಡಂಬಿ ಪಾಕ'),
    description: label(
      'Whole roasted cashews coated in crisp, amber-coloured jaggery brittle.',
      'నాణ్యమైన జీడిపప్పును ఆర్గానిక్ బెల్లం పాకంతో చేసిన కరకరలాడే జీడిపప్పు పాకం.'
    ),
    highlights: hl(['Whole Roasted Cashews', 'Traditional Jaggery Brittle', 'Rich, Crunchy Treat']),
    pricePerKg: 1100,
    packSizes: ALL_PACKS,
    image: jeediPappuPaakamImg,
    isVeg: true,
    shelfLife: shelf('45 Days', '45 రోజులు', '45 दिन', '45 நாட்கள்', '45 ദിവസം', '45 ದಿನಗಳು'),
  },
  {
    id: 'exp-palli-paakam',
    category: 'sweets',
    name: label('Palli Paakam', 'పల్లీ పాకం (చిక్కీ)', 'मूंगफली पाकम (चिक्की)', 'வேர்க்கடலை மிட்டாய்', 'കപ്പലണ്ടി മിഠായി', 'ಶೇಂಗಾ ಚಿಕ್ಕಿ'),
    description: label(
      'Roasted peanuts bound together with crisp, caramelised jaggery for a traditional Andhra treat.',
      'దోరగా వేయించిన వేరుశనగ పప్పులు & ఆర్గానిక్ బెల్లం పాకంతో చేసిన పల్లీ చిక్కీ.'
    ),
    highlights: hl(['Roasted Peanuts', 'Crunchy Jaggery Coating', 'Moisture-Resistant Packaging']),
    pricePerKg: 700,
    packSizes: ALL_PACKS,
    image: palliPaakamImg,
    isVeg: true,
    shelfLife: shelf('45 Days', '45 రోజులు', '45 दिन', '45 நாட்கள்', '45 ദിവസം', '45 ದಿನಗಳು'),
  },
  {
    id: 'exp-pista-rolls',
    category: 'sweets',
    name: label('Pista Rolls', 'పిస్తా రోల్స్', 'पिस्ता रोल्स', 'பிஸ்தா ரோல்ஸ்', 'പിസ്ത റോൾസ്', 'ಪಿಸ್ತಾ ರೋಲ್ಸ್'),
    description: label(
      'Rich silky cashew paste wraps rolled generously around sweet roasted green pistachio filling for royal gifting.',
      'నాణ్యమైన జీడిపప్పు పేస్ట్‌లో కమ్మని పిస్తా స్టఫింగ్‌తో చుట్టిన రాయల్ పిస్తా రోల్స్.'
    ),
    highlights: hl(['Premium Pistachio Core', 'Silky Cashew Wrap', 'Gifting Ready Box']),
    pricePerKg: 1000,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_pista_rolls.webp',
    isVeg: true,
    shelfLife: shelf('20 Days', '20 రోజులు', '20 दिन', '20 நாட்கள்', '20 ദിവസം', '20 ದಿನಗಳು'),
  },
  {
    id: 'exp-nuvvula-undalu',
    category: 'sweets',
    name: label('Nuvvula Undalu', 'నువ్వుల ఉండలు', 'तिल गुड़ लड्डू', 'எள்ளு உருண்டை', 'എള്ളുണ്ട', 'ಎಳ್ಳು ಉಂಡೆ'),
    description: label(
      'Roasted sesame seeds hand-rolled with jaggery and a hint of cardamom.',
      'దోరగా వేయించిన నువ్వులు & ఆర్గానిక్ బెల్లంతో చుట్టిన ఆరోగ్యకరమైన నువ్వుల ఉండలు.'
    ),
    highlights: hl(['Roasted Sesame Seeds', 'Jaggery Sweetened', 'Secure Packaging']),
    pricePerKg: 800,
    packSizes: ALL_PACKS,
    image: nuvvulaUndaluImg,
    isVeg: true,
    shelfLife: shelf('45 Days', '45 రోజులు', '45 दिन', '45 நாட்கள்', '45 ദിവസം', '45 ದಿನಗಳು'),
  },
  {
    id: 'exp-dry-fruit-laddu',
    category: 'sweets',
    name: label('Dry Fruit Laddu', 'డ్రై ఫ్రూట్ లడ్డూ', 'ड्राई फ्रूट लड्डू', 'உலர் பழ லட்டு', 'ഡ്രൈ ഫ്രൂട്ട് ലഡ്ഡു', 'ಡ್ರೈ ಫ್ರೂಟ್ ಲಾಡು'),
    description: label(
      'Naturally sweet bites made with dates, figs, almonds, cashews, pistachios and walnuts. Prepared with pure ghee and no added sugar.',
      'ఖర్జూరం, అంజీర్, బాదం, జీడిపప్పు, పిస్తా & స్వచ్ఛమైన నెయ్యితో చేసిన షుగర్-ఫ్రీ డ్రై ఫ్రూట్ లడ్డూ.'
    ),
    highlights: hl(['No Added Sugar', 'Made with Premium Nuts', 'Prepared with Pure Cow Ghee']),
    pricePerKg: 1200,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_dry_fruit_laddu.webp',
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-sajja-boorelu',
    category: 'sweets',
    name: label('Sajja Boorelu', 'సజ్జ బూరెలు', 'बाजरा (सज्जा) बुरेलु', 'கம்பு பூரேலு', 'ബജ്റ ബൂരെലു', 'ಸಜ್ಜೆ ಬೂರೆಲು'),
    description: label(
      'A traditional millet sweet made with pearl millet (sajja) flour, toasted sesame seeds and jaggery.',
      'పోషకాలు గల సజ్జ పిండి, నువ్వులు & ఆర్గానిక్ బెల్లంతో చేసిన సంప్రదాయ సజ్జ బూరెలు.'
    ),
    highlights: hl(['Pearl Millet', 'Jaggery & Sesame', 'No White Sugar Added']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: '/assets/menu/sweet_poornam_boorelu.webp',
    isVeg: true,
    shelfLife: shelf('20 Days', '20 రోజులు', '20 दिन', '20 நாட்கள்', '20 ദിവസം', '20 ದಿನಗಳು'),
  },
  {
    id: 'exp-madatha-kaja',
    category: 'sweets',
    name: label('Madatha Kaja', 'మడత కాజా', 'मडथा काजा', 'மடதா காஜா', 'മഡത കാജ', 'ಮಡತ ಕಾಜ'),
    description: label(
      'Crisp, multi-layered Tapeswaram-style pastry, lightly coated in cardamom-flavoured sugar syrup.',
      'కరకరలాడే పొరల మడత కాజాలను తేలికపాటి యాలకుల పాకంలో ముంచిన సంప్రదాయ ఆంధ్ర స్వీట్.'
    ),
    highlights: hl(['Crispy, Multi-Layered Pastry', 'Coastal Andhra Classic', 'Protective Packaging']),
    pricePerKg: 700,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_madhatha_kaja_solo.webp',
    isVeg: true,
    shelfLife: shelf('15 Days', '15 రోజులు', '15 दिन', '15 நாட்கள்', '15 ദിവസം', '15 ದಿನಗಳು'),
  },
  {
    id: 'exp-papidi',
    category: 'sweets',
    name: label('Papidi (Soan Papdi)', 'సోన్ పాపిడి', 'सोन पापड़ी', 'சோன் பாப்டி', 'സോൺ പാപ്ഡി', 'ಸೋನ್ ಪಾಪಡಿ'),
    description: label(
      'Light flaky melt-in-the-mouth spun gram flour confection scented with green cardamom and topped with slivered almonds and pistachios.',
      'యాలకుల సువాసనతో పొరలుగా నోట్లో కరిగిపోయే కమ్మని సోన్ పాపిడి.'
    ),
    highlights: hl(['Crisp Flaky Layers', 'Cardamom Scented', 'Sealed Moisture-Free Box']),
    pricePerKg: 320,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_badam_barfi.webp',
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-chalimidi',
    category: 'sweets',
    name: label('Chalimidi', 'చలిమిడి', 'चलिमिडी', 'சலிமிடி', 'ചലിമിഡി', 'ಚಲಿಮಿಡಿ'),
    description: label(
      'Sacred Telugu heritage sweet crafted from soft wet rice flour, organic jaggery syrup, freshly grated coconut, and pure cow ghee.',
      'తడి బియ్యం పిండి, ఆర్గానిక్ బెల్లం పాకం, ఎండు కొబ్బరి & నెయ్యితో చేసిన సంప్రదాయ చలిమిడి.'
    ),
    highlights: hl(['Traditional Wet Rice Flour', 'Organic Bellam (Jaggery)', 'Pure Ghee & Cardamom']),
    pricePerKg: 300,
    packSizes: ALL_PACKS,
    image: chalimidiImg,
    isVeg: true,
    shelfLife: shelf('10 Days', '10 రోజులు', '10 दिन', '10 நாட்கள்', '10 ദിവസം', '10 ದಿನಗಳು'),
  },
  {
    id: 'exp-anjeer-delight',
    category: 'sweets',
    name: label('Anjeer Delight', 'అంజీర్ డిలైట్', 'अंजीर डिलाइट', 'அத்திப்பழம் டிலைட்', 'അത്തിപ്പഴം ഡിലൈറ്റ്', 'ಅಂಜೂರ ಡಿಲೈಟ್'),
    description: label(
      'Wholesome royal fudge bursting with naturally sweet Afghan figs, roasted almonds, cashews, and pistachios with zero refined sugar.',
      'అంజీర్, బాదం, జీడిపప్పు & పిస్తాతో చేసిన షుగర్-ఫ్రీ ప్రీమియం అంజీర్ డిలైట్.'
    ),
    highlights: hl(['Naturally Sweetened Figs', 'Loaded With Dry Fruits', 'Premium Gift Sweet']),
    pricePerKg: 1200,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_anjeer_roll.webp',
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-badam-bites',
    category: 'sweets',
    name: label('Badam Bites', 'బాదం బైట్స్', 'बादाम बाइट्स', 'பாதாம் பைட்ஸ்', 'ബദാം ബൈറ്റ്സ്', 'ಬಾದಾಮಿ ಬೈಟ್ಸ್'),
    description: label(
      'Bite-sized golden almond squares slow-cooked with rich blanched badam, pure cow ghee, and delicate saffron cardamom warmth.',
      'నాణ్యమైన బాదం పప్పు, స్వచ్ఛమైన నెయ్యి & కుంకుమపువ్వుతో చేసిన కమ్మని బాదం బైట్స్.'
    ),
    highlights: hl(['Rich Blanched Almonds', 'Pure Cow Ghee', 'Vacuum Fresh Box']),
    pricePerKg: 1200,
    packSizes: ALL_PACKS,
    image: '/assets/menu/des_badam_barfi.webp',
    isVeg: true,
    shelfLife: shelf('25 Days', '25 రోజులు', '25 दिन', '25 நாட்கள்', '25 ദിവസം', '25 ದಿನಗಳು'),
  },

  // ======================== HOT ITEMS / SAVOURIES (9) ========================
  {
    id: 'exp-janthikalu',
    category: 'hot-items',
    name: label('Janthikalu', 'జంతికలు', 'जंतीकलु (चकली)', 'ஜந்திகலு', 'ജന്തികലു', 'ಜಂತಿಕಲು'),
    description: label(
      'Crisp golden Andhra rice-flour and besan coils seasoned with toasted cumin, ajwain, and sesame seeds for classic tea-time crunch.',
      'బియ్యం పిండి, శనగపిండి, జీలకర్ర, వాము & నువ్వులతో చేసిన కరకరలాడే సంప్రదాయ జంతికలు.'
    ),
    highlights: hl(['Crisp Rice & Besan Coils', 'Ajwain & Sesame Flavour', 'Air-Cushioned Pack']),
    pricePerKg: 400,
    packSizes: ALL_PACKS,
    image: janthikaluImg,
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-murukulu',
    category: 'hot-items',
    name: label('Murukulu', 'మురుకులు', 'मुरुकलु (मुरुक्कु)', 'முறுக்கு', 'മുറുക്ക്', 'ಮುರುಕುಲು'),
    description: label(
      'Hand-twisted spiral rice and roasted urad dal crisps fried light in pure sunflower oil with mild butter richness and cumin.',
      'బియ్యం పిండి, మినప్పప్పు & జీలకర్రతో కరకరలాడేలా చేసిన సంప్రదాయ మురుకులు.'
    ),
    highlights: hl(['Light Spiral Crunch', 'Zero Preservatives', 'Moisture-Proof Pouch']),
    pricePerKg: 300,
    packSizes: ALL_PACKS,
    image: '/assets/menu/wiki_murukku.webp',
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-pappu-chekkalu',
    category: 'hot-items',
    name: label('Pappu Chekkalu', 'పప్పు చెక్కలు', 'पप्पु चेक्कलु', 'பப்பு செக்கலு', 'പപ്പു ചെക്കലു', 'ಪಪ್ಪು ಚೆಕ್ಕಲು'),
    description: label(
      'Crunchy savoury Andhra rice crackers studded generously with soaked chana dal, curry leaves, green chillies, and ginger.',
      'పచ్చి శనగపప్పు, కరివేపాకు, పచ్చిమిర్చి & బియ్యం పిండితో చేసిన రుచికరమైన పప్పు చెక్కలు.'
    ),
    highlights: hl(['Loaded With Chana Dal', 'Curry Leaf Aroma', 'Export-Safe Rigid Box']),
    pricePerKg: 600,
    packSizes: ALL_PACKS,
    image: pappuChekkaluImg,
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-boondi',
    category: 'hot-items',
    name: label('Boondi', 'కారం బూందీ', 'मसाला बूंदी', 'காரம் பூந்தி', 'കാരം ബൂന്തി', 'ಖಾರ ಬೂಂದಿ'),
    description: label(
      'Crisp golden spiced besan pearls tossed with roasted peanuts, crunchy curry leaves, garlic hints, and Guntur chilli powder.',
      'శనగపిండి బూందీ, వేయించిన వేరుశనగ, కరివేపాకు & గుంటూరు కారంతో చేసిన కారం బూందీ.'
    ),
    highlights: hl(['Crisp Gram Flour Pearls', 'Roasted Peanuts & Garlic', 'Fresh Batch Fried']),
    pricePerKg: 300,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_boondhi_mixture.webp',
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-masala-mixture',
    category: 'hot-items',
    name: label('Masala Mixture', 'మసాలా మిక్చర్', 'मसाला मिक्सचर', 'மசாலா மிக்ஸர்', 'മസാല മിക്സ്ചർ', 'ಮಸಾಲಾ ಮಿಕ್ಸ್ಚರ್'),
    description: label(
      'Classic Andhra tea-time blend of fine sev, crispy boondi, roasted peanuts, puffed chana, curry leaves, and house-ground masala.',
      'సన్న కారపూస, బూందీ, వేరుశనగ, పుట్నాల పప్పు & కరివేపాకుతో చేసిన రుచికరమైన మసాలా మిక్చర్.'
    ),
    highlights: hl(['Authentic Andhra Blend', 'Fresh Curry Leaf Temper', 'Zip-Lock Export Pack']),
    pricePerKg: 300,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_boondhi_mixture.webp',
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-sanna-karapoosa',
    category: 'hot-items',
    name: label('Sanna Karapoosa', 'సన్న కారపూస', 'सन्ना कारापूसा (सेव)', 'சன்ன காராபூசா (சேவ்)', 'സന്ന കാരപ്പൂസ', 'ಸಣ್ಣ ಕಾರಪೂಸ'),
    description: label(
      'Feather-light ultra-fine golden gram flour sev lightly spiced with ajwain, turmeric, and pure sea salt for effortless munching.',
      'వాము, పసుపు & శనగపిండితో మృదువుగా కరకరలాడేలా చేసిన సన్న కారపూస.'
    ),
    highlights: hl(['Ultra-Fine Light Sev', 'Mild Ajwain Warmth', 'Airtight Foil Pouch']),
    pricePerKg: 300,
    packSizes: ALL_PACKS,
    image: '/assets/menu/prem_boondhi_mixture.webp',
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-kaarapu-gavvalu',
    category: 'hot-items',
    name: label('Kaarapu Gavvalu', 'కారం గవ్వలు', 'कारपु गव्वलु', 'கார கவ்வலு', 'കാരം ഗവ്വലു', 'ಖಾರ ಗವ್ವಲು'),
    description: label(
      'Hand-rolled cowrie-shell shaped crispy savoury bites seasoned boldly with Guntur red chilli, cumin, and toasted garlic essence.',
      'బియ్యం పిండి/మైదా గవ్వలను గుంటూరు కారం, జీలకర్ర & వెల్లుల్లి సువాసనతో చేసిన కారం గవ్వలు.'
    ),
    highlights: hl(['Hand-Rolled Shell Shape', 'Spicy Guntur Seasoning', 'Long Travel Shelf']),
    pricePerKg: 300,
    packSizes: ALL_PACKS,
    image: kaarapuGavvaluImg,
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-chekodilu',
    category: 'hot-items',
    name: label('Chekodilu', 'చేకోడీలు', 'चेकोडीलु', 'சேகோடிலு', 'ചെക്കോഡിലു', 'ಚೆಕೋಡಿಲು'),
    description: label(
      'Crunchy coastal Andhra ring snacks coated with golden sesame seeds and spiced subtly with ajwain, cumin, and red chilli.',
      'నువ్వులు, వాము & జీలకర్రతో కరకరలాడేలా చేసిన సంప్రదాయ ఆంధ్ర చేకోడీలు.'
    ),
    highlights: hl(['Classic Coastal Ring Crunch', 'Golden Sesame Coating', 'Air-Cushioned Pack']),
    pricePerKg: 300,
    packSizes: ALL_PACKS,
    image: chekodiluImg,
    isVeg: true,
    shelfLife: shelf('30 Days', '30 రోజులు', '30 दिन', '30 நாட்கள்', '30 ദിവസം', '30 ದಿನಗಳು'),
  },
  {
    id: 'exp-jeedi-pappu-fry',
    category: 'hot-items',
    name: label('Jeedi Pappu Fry', 'జీడిపప్పు ఫ్రై', 'काजू फ्राई (मसाला)', 'முந்திரி வறுவல்', 'കശുവണ്ടി ഫ്രൈ', 'ಗೋಡಂಬಿ ಫ್ರೈ'),
    description: label(
      'Jumbo Grade-A whole cashews gently golden-roasted in pure oil and tossed with Guntur chilli, black pepper, and sea salt.',
      'నాణ్యమైన పెద్ద జీడిపప్పును దోరగా వేయించి గుంటూరు కారం, మిరియాల పొడి & ఉప్పుతో చేసిన స్పైసీ జీడిపప్పు ఫ్రై.'
    ),
    highlights: hl(['Grade-A Whole Cashews', 'Pepper & Guntur Chilli', 'Vacuum-Sealed Pouch']),
    pricePerKg: 1200,
    packSizes: ALL_PACKS,
    image: '/assets/menu/snk_masala_kaju.webp',
    isVeg: true,
    shelfLife: shelf('45 Days', '45 రోజులు', '45 दिन', '45 நாட்கள்', '45 ദിവസം', '45 ದಿನಗಳು'),
  },
];
