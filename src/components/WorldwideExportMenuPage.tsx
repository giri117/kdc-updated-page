import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Check,
  Clock,
  Globe,
  Mail,
  Minus,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  BULK_DISCOUNT_THRESHOLD_KG,
  EXPORT_CATEGORIES,
  EXPORT_HERO_PARCEL_IMAGE,
  ExportCategoryId,
  ExportProduct,
  exportProductsCatalog,
  formatINR,
  getPackPrice,
  getPackWeightKg,
} from '../data/exportCatalog';
import { CONTACTS } from '../data/constants';
import { Language } from '../data/translations';
import { generateQuoteId, trackEnquiryToDb } from '../utils/quoteTracker';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MenuDishImage } from './MenuDishImage';
import { BrandLogo } from './BrandLogo';

interface WorldwideExportMenuPageProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

interface BasketItem {
  key: string;
  productId: string;
  productName: string;
  packSize: string;
  pricePerKg: number;
  unitPrice: number;
  unitWeightKg: number;
  quantity: number;
  preOrderOnly?: boolean;
}

function formatWeight(kg: number): string {
  if (kg >= 1) {
    return `${Number(kg.toFixed(2))} kg`;
  }
  return `${Math.round(kg * 1000)}g`;
}

const PAGE_COPY: Record<
  Language,
  {
    backHome: string;
    brandTitle: string;
    heroKicker: string;
    heroTitle: string;
    heroDesc: string;
    gheeAlertTitle: string;
    gheeAlertDesc: string;
    discountAlertTitle: string;
    discountAlertDesc: string;
    searchPh: string;
    packSizeLabel: string;
    qtyLabel: string;
    perKgSuffix: string;
    shelfLifeLabel: string;
    addParcelBtn: string;
    addedParcelBtn: string;
    inParcelLabel: string;
    vegLabel: string;
    nonVegLabel: string;
    basketTitle: string;
    basketEmpty: string;
    clearBasket: string;
    totalWeightLabel: string;
    subtotalLabel: string;
    subtotalNote: string;
    discountUnlockedTitle: string;
    discountUnlockedDesc: string;
    discountProgressPrefix: string;
    discountProgressSuffix: string;
    customerNameLabel: string;
    customerNamePh: string;
    customerPhoneLabel: string;
    customerPhonePh: string;
    destinationLabel: string;
    destinationPh: string;
    sendWhatsAppBtn: string;
    sendEmailBtn: string;
    submitDeskBtn: string;
    submittingBtn: string;
    deskSuccessMsg: string;
    callDeskBtn: string;
    noResults: string;
    deliveryNote: string;
  }
> = {
  en: {
    backHome: 'Back to Catering Home',
    brandTitle: 'Kanaka Durga Worldwide Exports',
    heroKicker: 'AUTHENTIC ANDHRA PRODUCTS · WORLDWIDE DELIVERY',
    heroTitle: 'Authentic Andhra Flavours, Delivered Worldwide',
    heroDesc:
      'Explore authentic Andhra flavours, including Guntur chilli powder, traditional spice blends, vegetarian and non-vegetarian pickles, roasted podis, pure cow ghee and heritage sweets. Carefully packed for delivery to the USA, UK, Europe, UAE, Australia and other international destinations.',
    gheeAlertTitle: 'Organic Desi Cow Ghee – Advance Orders Only',
    gheeAlertDesc:
      'Our Desi Cow Ghee is prepared fresh for each confirmed order and is free from Vanaspati and Dalda. We do not keep ready stock, so advance booking is required.',
    discountAlertTitle: 'Bulk Order Discounts – Orders Over 2 kg',
    discountAlertDesc:
      'Bulk discounts are available on orders exceeding 2 kg. Choose 250 g, 500 g or 1 kg packs and select the required quantity for each product.',
    searchPh: 'Search products (Chilli Powder, Desi Ghee, Mango Pickle, Mutton Pickle, Kandi Podi, Laddu...)',
    packSizeLabel: 'Select Weight',
    qtyLabel: 'Quantity',
    perKgSuffix: 'per kg',
    shelfLifeLabel: 'Shelf Life',
    addParcelBtn: 'Add to Parcel',
    addedParcelBtn: 'Added in Parcel',
    inParcelLabel: 'In Parcel',
    vegLabel: 'Pure Veg',
    nonVegLabel: 'Non-Veg',
    basketTitle: 'Your Export Parcel List',
    basketEmpty: 'Choose a pack size (250 g, 500 g or 1 kg), enter the quantity required and add products to build your export parcel.',
    clearBasket: 'Clear',
    totalWeightLabel: 'Total Weight',
    subtotalLabel: 'Estimated Subtotal',
    subtotalNote: 'Excludes shipping & applicable > 2 kg bulk discount.',
    discountUnlockedTitle: 'Bulk Discount Eligible (Over 2 kg)',
    discountUnlockedDesc: 'Discounts will be provided on your final confirmed quote.',
    discountProgressPrefix: 'Add',
    discountProgressSuffix: 'more (above 2 kg total) to qualify for bulk order discounts.',
    customerNameLabel: 'Full Name',
    customerNamePh: 'Enter your full name',
    customerPhoneLabel: 'WhatsApp Number (including country code)',
    customerPhonePh: '9876543210',
    destinationLabel: 'Destination City & Country',
    destinationPh: 'e.g. Dallas, USA / London, UK / Hyderabad, India',
    sendWhatsAppBtn: 'Send Product List via WhatsApp',
    sendEmailBtn: 'Request Quote by Email',
    submitDeskBtn: 'Request an Export Quote',
    submittingBtn: 'Submitting...',
    deskSuccessMsg: 'Parcel inquiry saved with Reference ID:',
    callDeskBtn: 'Call Our Export Desk: +91 86868 65943',
    noResults: 'No matching export products found for your search.',
    deliveryNote: 'Delivery charges apply based on location.',
  },
  te: {
    backHome: 'ప్రధాన పేజీకి తిరిగి వెళ్ళండి',
    brandTitle: 'కనక దుర్గ వరల్డ్‌వైడ్ ఎక్స్‌పోర్ట్స్',
    heroKicker: 'అసలైన ఆంధ్ర ఉత్పత్తులు · ప్రపంచవ్యాప్త డెలివరీ',
    heroTitle: 'అసలైన ఆంధ్ర రుచులు, ప్రపంచవ్యాప్తంగా డెలివరీ',
    heroDesc:
      'ప్రిజర్వేటివ్స్ లేని గుంటూరు కారం, వనస్పతి/డాల్డా లేని దేశీ ఆవు నెయ్యి, వెజ్ & నాన్-వెజ్ పచ్చళ్ళు, కారం పొడులు మరియు స్వచ్ఛమైన నేతి స్వీట్లు ప్రపంచవ్యాప్తంగా USA, UK, UAE, ఆస్ట్రేలియాకు ప్యాక్ చేయబడతాయి.',
    gheeAlertTitle: 'ఆర్గానిక్ దేశీ నెయ్యి గమనిక (ముందస్తు ఆర్డర్ మాత్రమే)',
    gheeAlertDesc:
      'మా ఆర్గానిక్ దేశీ నెయ్యిలో వనస్పతి లేదా డాల్డా ఉండదు. మేము సిద్ధంగా స్టాక్ ఉంచము — దయచేసి ముందుగానే ఆర్డర్ చేయండి.',
    discountAlertTitle: '2 కేజీల కంటే ఎక్కువ ఆర్డర్లపై తగ్గింపు',
    discountAlertDesc:
      '2 కేజీలకు మించిన ఆర్డర్లకు ప్రత్యేక తగ్గింపు (డిస్కౌంట్) ఇవ్వబడుతుంది. 250g, 500g లేదా 1kg ఎంచుకుని కావలసిన సంఖ్యలో చేర్చండి.',
    searchPh: 'పార్శిల్ వస్తువులు వెతకండి (కారం, నెయ్యి, మామిడి, మటన్, కంది పొడి...)',
    packSizeLabel: 'బరువు ఎంచుకోండి',
    qtyLabel: 'సంఖ్య (Qty)',
    perKgSuffix: '/ కేజీ',
    shelfLifeLabel: 'నిల్వ కాలం',
    addParcelBtn: 'పార్శిల్‌లో చేర్చండి',
    addedParcelBtn: 'చేర్చబడింది',
    inParcelLabel: 'పార్శిల్‌లో ఉంది',
    vegLabel: 'శాకాహారం',
    nonVegLabel: 'నాన్-వెజ్',
    basketTitle: 'మీ పార్శిల్ జాబితా',
    basketEmpty: '250g, 500g లేదా 1kg ఎంచుకుని కావలసిన పరిమాణం (Qty) నమోదు చేసి జాబితాలో చేర్చండి.',
    clearBasket: 'క్లియర్',
    totalWeightLabel: 'మొత్తం బరువు',
    subtotalLabel: 'అంచనా మొత్తం',
    subtotalNote: 'షిప్పింగ్ ఛార్జీలు & >2 కేజీల డిస్కౌంట్ ఫైనల్ కొటేషన్‌లో లెక్కించబడతాయి.',
    discountUnlockedTitle: 'డిస్కౌంట్ అర్హత ఉంది (2 కేజీలకు పైగా)',
    discountUnlockedDesc: 'మీ ఫైనల్ కొటేషన్‌లో ప్రత్యేక తగ్గింపు ఇవ్వబడుతుంది.',
    discountProgressPrefix: 'డిస్కౌంట్ పొందడానికి మరో',
    discountProgressSuffix: 'బరువు (మొత్తం 2 కేజీలకు పైగా) జోడించండి.',
    customerNameLabel: 'మీ పేరు',
    customerNamePh: 'మీ పేరు వ్రాయండి',
    customerPhoneLabel: 'వాట్సాప్ / మొబైల్ నంబర్',
    customerPhonePh: '9876543210',
    destinationLabel: 'డెలివరీ నగరం & దేశం',
    destinationPh: 'ఉదా: Dallas USA / London UK / హైదరాబాద్',
    sendWhatsAppBtn: 'వాట్సాప్‌లో జాబితా పంపండి',
    sendEmailBtn: 'ఇమెయిల్ ద్వారా కొటేషన్ పంపండి',
    submitDeskBtn: 'ఎక్స్‌పోర్ట్ డెస్క్‌కు నమోదు చేయండి',
    submittingBtn: 'పంపిస్తోంది...',
    deskSuccessMsg: 'పార్శిల్ అభ్యర్థన నమోదు చేయబడింది — రిఫరెన్స్ ID:',
    callDeskBtn: 'ఎక్స్‌పోర్ట్ డెస్క్‌కు కాల్: +91 86868 65943',
    noResults: 'మీ శోధనకు సరిపోయే పార్శిల్ వస్తువులు లేవు.',
    deliveryNote: 'ప్రాంతం ఆధారంగా డెలివరీ ఛార్జీలు వర్తిస్తాయి.',
  },
  hi: {
    backHome: 'मुख्य कैटरिंग पेज पर वापस जाएँ',
    brandTitle: 'कनक दुर्गा वर्ल्डवाइड एक्सपोर्ट्स',
    heroKicker: 'प्रामाणिक आंध्र उत्पाद · वर्ल्डवाइड डिलीवरी',
    heroTitle: 'प्रामाणिक आंध्र स्वाद, दुनिया भर में डिलीवरी',
    heroDesc:
      'बिना प्रिजर्वेटिव वाला गुंटूर मिर्च पाउडर, वनस्पति/डालडा मुक्त देसी घी, वेज व नॉन-वेज आंध्र अचार, मसाला पोडी और शुद्ध घी की मिठाइयाँ USA, UK, UAE व विश्वभर में डिलीवरी के लिए तैयार।',
    gheeAlertTitle: 'ऑर्गेनिक देसी घी सूचना (केवल प्री-ऑर्डर)',
    gheeAlertDesc:
      'हमारा ऑर्गेनिक देसी घी वनस्पति और डालडा से 100% मुक्त है। हम तैयार स्टॉक नहीं रखते — कृपया पहले से ऑर्डर बुक करें।',
    discountAlertTitle: '2 किलो से अधिक ऑर्डर पर डिस्काउंट',
    discountAlertDesc:
      '2 किग्रा से अधिक के ऑर्डर पर छूट दी जाएगी। 250g, 500g या 1kg चुनें और मनचाही मात्रा जोड़ें।',
    searchPh: 'पार्सल आइटम खोजें (मिर्च पाउडर, देसी घी, आम, मटन, पोडी...)',
    packSizeLabel: 'वज़न चुनें',
    qtyLabel: 'मात्रा (Qty)',
    perKgSuffix: '/ किग्रा',
    shelfLifeLabel: 'शेल्फ लाइफ',
    addParcelBtn: 'पार्सल में जोड़ें',
    addedParcelBtn: 'जोड़ा गया',
    inParcelLabel: 'पार्सल में है',
    vegLabel: 'शुद्ध शाकाहारी',
    nonVegLabel: 'नॉन-वेज',
    basketTitle: 'आपकी पार्सल सूची',
    basketEmpty: '250g, 500g या 1kg चुनें, आवश्यक मात्रा दर्ज करें और कई आइटम जोड़ें।',
    clearBasket: 'साफ़ करें',
    totalWeightLabel: 'कुल वज़न',
    subtotalLabel: 'अनुमानित राशि',
    subtotalNote: 'शिपिंग व >2 किग्रा डिस्काउंट अंतिम कोटेशन में लागू होगा।',
    discountUnlockedTitle: 'बल्क डिस्काउंट लागू (2 किग्रा से अधिक)',
    discountUnlockedDesc: 'आपके अंतिम कोटेशन पर विशेष छूट दी जाएगी।',
    discountProgressPrefix: 'डिस्काउंट के लिए',
    discountProgressSuffix: 'और जोड़ें (कुल 2 किग्रा से अधिक)।',
    customerNameLabel: 'आपका नाम',
    customerNamePh: 'अपना नाम दर्ज करें',
    customerPhoneLabel: 'व्हाट्सएप / मोबाइल नंबर',
    customerPhonePh: '9876543210',
    destinationLabel: 'डिलीवरी शहर व देश',
    destinationPh: 'उदा: Dallas USA / London UK / हैदराबाद',
    sendWhatsAppBtn: 'व्हाट्सएप पर चुनी सूची भेजें',
    sendEmailBtn: 'ईमेल से कोटेशन भेजें',
    submitDeskBtn: 'एक्सपोर्ट डेस्क पर अनुरोध दर्ज करें',
    submittingBtn: 'भेजा जा रहा है...',
    deskSuccessMsg: 'पार्सल अनुरोध दर्ज हो गया — रेफरेंस ID:',
    callDeskBtn: 'एक्सपोर्ट डेस्क कॉल: +91 86868 65943',
    noResults: 'आपकी खोज से मेल खाने वाला कोई उत्पाद नहीं मिला।',
    deliveryNote: 'स्थान के अनुसार डिलीवरी शुल्क लागू होंगे।',
  },
  ta: {
    backHome: 'முகப்புப் பக்கத்திற்குச் செல்ல',
    brandTitle: 'கனக துர்கா உலகளாவிய ஏற்றுமதி',
    heroKicker: 'உண்மையான ஆந்திர தயாரிப்புகள் · உலகளாவிய டெலிவரி',
    heroTitle: 'உண்மையான ஆந்திர சுவைகள், உலகம் முழுவதும் டெலிவரி',
    heroDesc:
      'பிரிசர்வேட்டிவ் இல்லாத குண்டூர் மிளகாய் தூள், வனஸ்பதி/டால்டா இல்லாத சுத்தமான பசு நெய், சைவ மற்றும் அசைவ ஊறுகாய்கள், பொடிகள் மற்றும் இனிப்புகள் USA, UK, UAE, ஆஸ்திரேலியா ஆகிய நாடுகளுக்கு அனுப்பப்படும்.',
    gheeAlertTitle: 'ஆர்கானிக் தேசி நெய் அறிவிப்பு (முன்பதிவு மட்டுமே)',
    gheeAlertDesc:
      'எங்கள் ஆர்கானிக் தேசி நெய் 100% வனஸ்பதி / டால்டா இல்லாதது. தயார் ஸ்டாக் இல்லை — முன்பதிவு செய்யும்போது புதிதாகத் தயாரிக்கப்படும்.',
    discountAlertTitle: '2 கிலோவிற்கு மேல் தள்ளுபடி',
    discountAlertDesc:
      '2 கிலோவிற்கு அதிகமான ஆர்டர்களுக்கு சிறப்பு தள்ளுபடி வழங்கப்படும். 250g, 500g அல்லது 1kg தேர்வு செய்து எண்ணிக்கையை உள்ளிடவும்.',
    searchPh: 'பொருட்களைத் தேடுங்கள் (மிளகாய் தூள், நெய், மாங்காய், மட்டன், பொடி...)',
    packSizeLabel: 'எடை தேர்வு',
    qtyLabel: 'எண்ணிக்கை',
    perKgSuffix: '/ கிலோ',
    shelfLifeLabel: 'சேமிப்பு காலம்',
    addParcelBtn: 'பார்சலில் சேர்',
    addedParcelBtn: 'சேர்க்கப்பட்டது',
    inParcelLabel: 'பார்சலில் உள்ளது',
    vegLabel: 'சுத்த சைவம்',
    nonVegLabel: 'அசைவம்',
    basketTitle: 'உங்கள் பார்சல் பட்டியல்',
    basketEmpty: '250g, 500g அல்லது 1kg எடையைத் தேர்வு செய்து எண்ணிக்கையைச் சேர்க்கவும்.',
    clearBasket: 'அழி',
    totalWeightLabel: 'மொத்த எடை',
    subtotalLabel: 'மதிப்பிடப்பட்ட தொகை',
    subtotalNote: 'கப்பல் செலவு & >2 கிலோ தள்ளுபடி இறுதி விலையில் சேர்க்கப்படும்.',
    discountUnlockedTitle: 'தள்ளுபடி தகுதி உள்ளது (2 கிலோ மேல்)',
    discountUnlockedDesc: 'இறுதி கோரிக்கையில் சிறப்பு தள்ளுபடி வழங்கப்படும்.',
    discountProgressPrefix: 'தள்ளுபடிக்கு மேலும்',
    discountProgressSuffix: 'சேர்க்கவும் (2 கிலோவிற்கு மேல்).',
    customerNameLabel: 'உங்கள் பெயர்',
    customerNamePh: 'உங்கள் பெயரை உள்ளிடவும்',
    customerPhoneLabel: 'வாட்ஸ்அப் / மொபைல் எண்',
    customerPhonePh: '9876543210',
    destinationLabel: 'டெலிவரி நகரம் & நாடு',
    destinationPh: 'எ.கா: Dallas USA / London UK / சென்னை',
    sendWhatsAppBtn: 'தேர்ந்தெடுத்த பட்டியலை வாட்ஸ்அப்பில் அனுப்புக',
    sendEmailBtn: 'மின்னஞ்சல் மூலம் கோரிக்கை அனுப்புக',
    submitDeskBtn: 'ஏற்றுமதி பிரிவில் பதிவு செய்க',
    submittingBtn: 'சமர்ப்பிக்கிறது...',
    deskSuccessMsg: 'பார்சல் கோரிக்கை பதிவு செய்யப்பட்டது — குறிப்பு எண்:',
    callDeskBtn: 'ஏற்றுமதி பிரிவு அழைப்பு: +91 86868 65943',
    noResults: 'உங்கள் தேடலுக்குப் பொருந்தும் பொருட்கள் இல்லை.',
    deliveryNote: 'இருப்பிடத்தைப் பொறுத்து டெலிவரி கட்டணங்கள் பொருந்தும்.',
  },
  ml: {
    backHome: 'പ്രധാന പേജിലേക്ക് മടങ്ങുക',
    brandTitle: 'കനക ദുർഗ്ഗ വേൾഡ്‌വൈഡ് എക്സ്പോർട്ട്സ്',
    heroKicker: 'യഥാർത്ഥ ആന്ധ്ര ഉൽപ്പന്നങ്ങൾ · വേൾഡ്‌വൈഡ് ഡെലിവറി',
    heroTitle: 'യഥാർത്ഥ ആന്ധ്ര രുചികൾ, ലോകമെമ്പാടും ഡെലിവറി',
    heroDesc:
      'പ്രിസർവേറ്റീവുകൾ ഇല്ലാത്ത ഗുണ്ടൂർ മുളകുപൊടി, വനസ്പതി/ഡാൽഡ ഇല്ലാത്ത ശുദ്ധമായ പശു നെയ്യ്, വെജ് & നോൺ-വെജ് അച്ചാറുകൾ, പൊടികൾ, പലഹാരങ്ങൾ എന്നിവ USA, UK, UAE, ഓസ്ട്രേലിയ എന്നിവിടങ്ങളിലേക്ക് അയക്കുന്നു.',
    gheeAlertTitle: 'ഓർഗാനിക് ദേശി നെയ്യ് അറിയിപ്പ് (മുൻകൂർ ഓർഡർ മാത്രം)',
    gheeAlertDesc:
      'ഞങ്ങളുടെ ഓർഗാനിക് ദേശി നെയ്യിൽ വനസ്പതിയും ഡാൽഡയും 100% ഇല്ല. റെഡി സ്റ്റോക്ക് സൂക്ഷിക്കാറില്ല — മുൻകൂർ ഓർഡർ പ്രകാരം പുതിയതായി തയ്യാറാക്കുന്നു.',
    discountAlertTitle: '2 കിലോയിൽ കൂടുതൽ ഓർഡറുകൾക്ക് ഡിസ്കൗണ്ട്',
    discountAlertDesc:
      '2 കിലോയിൽ കൂടുതലുള്ള ഓർഡറുകൾക്ക് പ്രത്യേക ഡിസ്കൗണ്ട് ലഭിക്കും. 250g, 500g അല്ലെങ്കിൽ 1kg തിരഞ്ഞെടുത്ത് ആവശ്യമായ എണ്ണം ചേർക്കുക.',
    searchPh: 'ഉൽപ്പന്നങ്ങൾ തിരയുക (മുളകുപൊടി, നെയ്യ്, മാങ്ങാ, മട്ടൺ, പൊടി...)',
    packSizeLabel: 'ഭാരം തിരഞ്ഞെടുക്കുക',
    qtyLabel: 'എണ്ണം (Qty)',
    perKgSuffix: '/ കിലോ',
    shelfLifeLabel: 'സൂക്ഷിക്കാവുന്ന കാലാവധി',
    addParcelBtn: 'പാഴ്സലിൽ ചേർക്കുക',
    addedParcelBtn: 'ചേർത്തു',
    inParcelLabel: 'പാഴ്സലിൽ ഉണ്ട്',
    vegLabel: 'ശുദ്ധ വെജ്',
    nonVegLabel: 'നോൺ-വെജ്',
    basketTitle: 'നിങ്ങളുടെ പാഴ്സൽ ലിസ്റ്റ്',
    basketEmpty: '250g, 500g അല്ലെങ്കിൽ 1kg തിരഞ്ഞെടുത്ത് ആവശ്യമായ എണ്ണം നൽകി ചേർക്കുക.',
    clearBasket: 'മായ്ക്കുക',
    totalWeightLabel: 'ആകെ ഭാരം',
    subtotalLabel: 'ഏകദേശ തുക',
    subtotalNote: 'ഷിപ്പിംഗും >2 കിലോ ഡിസ്കൗണ്ടും അന്തിമ ക്വോട്ടിൽ ഉൾപ്പെടുത്തും.',
    discountUnlockedTitle: 'ഡിസ്കൗണ്ടിന് അർഹതയുണ്ട് (2 കിലോയിൽ കൂടുതൽ)',
    discountUnlockedDesc: 'നിങ്ങളുടെ അന്തിമ ബില്ലിൽ ഡിസ്കൗണ്ട് നൽകുന്നതാണ്.',
    discountProgressPrefix: 'ഡിസ്കൗണ്ടിനായി',
    discountProgressSuffix: 'കൂടി ചേർക്കുക (2 കിലോയിൽ കൂടുതൽ).',
    customerNameLabel: 'നിങ്ങളുടെ പേര്',
    customerNamePh: 'പേര് നൽകുക',
    customerPhoneLabel: 'വാട്സ്ആപ്പ് / മൊബൈൽ നമ്പർ',
    customerPhonePh: '9876543210',
    destinationLabel: 'ഡെലിവറി നഗരവും രാജ്യവും',
    destinationPh: 'ഉദാ: Dallas USA / London UK / കൊച്ചി',
    sendWhatsAppBtn: 'തിരഞ്ഞെടുത്ത ലിസ്റ്റ് വാട്സ്ആപ്പിൽ അയക്കുക',
    sendEmailBtn: 'ഇമെയിൽ വഴി അയക്കുക',
    submitDeskBtn: 'എക്സ്പോർട്ട് ഡെസ്കിൽ രജിസ്റ്റർ ചെയ്യുക',
    submittingBtn: 'സമർപ്പിക്കുന്നു...',
    deskSuccessMsg: 'പാഴ്സൽ അഭ്യർത്ഥന രേഖപ്പെടുത്തി — റഫറൻസ് ID:',
    callDeskBtn: 'എക്സ്പോർട്ട് ഡെസ്ക്: +91 86868 65943',
    noResults: 'നിങ്ങളുടെ തിരയലുമായി പൊരുത്തപ്പെടുന്ന ഉൽപ്പന്നങ്ങൾ കണ്ടെത്തിയില്ല.',
    deliveryNote: 'ലൊക്കേഷൻ അനുസരിച്ച് ഡെലിവറി നിരക്കുകൾ ബാധകമാണ്.',
  },
  kn: {
    backHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    brandTitle: 'ಕನಕ ದುರ್ಗ ವರ್ಲ್ಡ್‌ವೈಡ್ ಎಕ್ಸ್‌ಪೋರ್ಟ್ಸ್',
    heroKicker: 'ನೈಜ ಆಂಧ್ರ ಉತ್ಪನ್ನಗಳು · ವಿಶ್ವಾದ್ಯಂತ ವಿತರಣೆ',
    heroTitle: 'ನೈಜ ಆಂಧ್ರ ರುಚಿಗಳು, ವಿಶ್ವಾದ್ಯಂತ ವಿತರಣೆ',
    heroDesc:
      'ಸಂರಕ್ಷಕ-ರಹಿತ ಗುಂಟೂರು ಮೆಣಸಿನ ಪುಡಿ, ವನಸ್ಪತಿ/ಡಾಲ್ಡಾ ಇಲ್ಲದ ಶುದ್ಧ ದೇಸಿ ತುಪ್ಪ, ಸಸ್ಯಾಹಾರಿ & ಮಾಂಸಾಹಾರಿ ಉಪ್ಪಿನಕಾಯಿಗಳು, ಪುಡಿಗಳು ಮತ್ತು ಸಿಹಿತಿಂಡಿಗಳನ್ನು USA, UK, UAE ಮತ್ತು ಆಸ್ಟ್ರೇಲಿಯಾಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
    gheeAlertTitle: 'ಸಾವಯವ ದೇಸಿ ತುಪ್ಪದ ಸೂಚನೆ (ಮುಂಗಡ ಆರ್ಡರ್ ಮಾತ್ರ)',
    gheeAlertDesc:
      'ನಮ್ಮ ಸಾವಯವ ದೇಸಿ ತುಪ್ಪವು ವನಸ್ಪತಿ ಮತ್ತು ಡಾಲ್ಡಾದಿಂದ 100% ಮುಕ್ತವಾಗಿದೆ. ಸಿದ್ಧ ಸ್ಟಾಕ್ ಇರುವುದಿಲ್ಲ — ಮುಂಗಡ ಆರ್ಡರ್ ನಂತರವೇ ತಾಜಾವಾಗಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ.',
    discountAlertTitle: '2 ಕೆಜಿ ಮೇಲಿನ ಆರ್ಡರ್‌ಗಳಿಗೆ ರಿಯಾಯಿತಿ',
    discountAlertDesc:
      '2 ಕೆಜಿಗಿಂತ ಹೆಚ್ಚಿನ ಆರ್ಡರ್‌ಗಳಿಗೆ ವಿಶೇಷ ರಿಯಾಯಿತಿ ನೀಡಲಾಗುವುದು. 250g, 500g ಅಥವಾ 1kg ಆಯ್ಕೆ ಮಾಡಿ ಬೇಕಾದ ಪ್ರಮಾಣ ಸೇರಿಸಿ.',
    searchPh: 'ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ (ಮೆಣಸಿನ ಪುಡಿ, ತುಪ್ಪ, ಮಾವಿನಕಾಯಿ, ಮಟನ್, ಪುಡಿ...)',
    packSizeLabel: 'ತೂಕ ಆಯ್ಕೆ',
    qtyLabel: 'ಪ್ರಮಾಣ (Qty)',
    perKgSuffix: '/ ಕೆಜಿ',
    shelfLifeLabel: 'ಬಾಳಿಕೆ ಅವಧಿ',
    addParcelBtn: 'ಪಾರ್ಸೆಲ್‌ಗೆ ಸೇರಿಸಿ',
    addedParcelBtn: 'ಸೇರಿಸಲಾಗಿದೆ',
    inParcelLabel: 'ಪಾರ್ಸೆಲ್‌ನಲ್ಲಿದೆ',
    vegLabel: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ',
    nonVegLabel: 'ಮಾಂಸಾಹಾರಿ',
    basketTitle: 'ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ಪಟ್ಟಿ',
    basketEmpty: '250g, 500g ಅಥವಾ 1kg ಆಯ್ಕೆ ಮಾಡಿ, ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ ಹಲವು ವಸ್ತುಗಳನ್ನು ಸೇರಿಸಿ.',
    clearBasket: 'ತೆರವುಗೊಳಿಸಿ',
    totalWeightLabel: 'ಒಟ್ಟು ತೂಕ',
    subtotalLabel: 'ಅಂದಾಜು ಮೊತ್ತ',
    subtotalNote: 'ಶಿಪ್ಪಿಂಗ್ & >2 ಕೆಜಿ ರಿಯಾಯಿತಿ ಅಂತಿಮ ಕೊಟೇಶನ್‌ನಲ್ಲಿ ಅನ್ವಯವಾಗುತ್ತದೆ.',
    discountUnlockedTitle: 'ರಿಯಾಯಿತಿಗೆ ಅರ್ಹತೆ ಇದೆ (2 ಕೆಜಿಗಿಂತ ಹೆಚ್ಚು)',
    discountUnlockedDesc: 'ನಿಮ್ಮ ಅಂತಿಮ ಬಿಲ್‌ನಲ್ಲಿ ರಿಯಾಯಿತಿ ನೀಡಲಾಗುವುದು.',
    discountProgressPrefix: 'ರಿಯಾಯಿತಿ ಪಡೆಯಲು ಇನ್ನೂ',
    discountProgressSuffix: 'ಸೇರಿಸಿ (2 ಕೆಜಿಗಿಂತ ಹೆಚ್ಚು).',
    customerNameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
    customerNamePh: 'ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    customerPhoneLabel: 'ವಾಟ್ಸಾಪ್ / ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    customerPhonePh: '9876543210',
    destinationLabel: 'ವಿತರಣಾ ನಗರ ಮತ್ತು ದೇಶ',
    destinationPh: 'ಉದಾ: Dallas USA / London UK / ಬೆಂಗಳೂರು',
    sendWhatsAppBtn: 'ಆಯ್ಕೆಮಾಡಿದ ಪಟ್ಟಿಯನ್ನು ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    sendEmailBtn: 'ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
    submitDeskBtn: 'ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ',
    submittingBtn: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    deskSuccessMsg: 'ಪಾರ್ಸೆಲ್ ವಿನಂತಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ — ಉಲ್ಲೇಖ ID:',
    callDeskBtn: 'ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಡೆಸ್ಕ್: +91 86868 65943',
    noResults: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದಾಣಿಕೆಯಾಗುವ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    deliveryNote: 'ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ಡೆಲಿವರಿ ಶುಲ್ಕಗಳು ಅನ್ವಯಿಸುತ್ತವೆ.',
  },
};

export const WorldwideExportMenuPage: React.FC<WorldwideExportMenuPageProps> = ({
  currentLang,
  onLanguageChange,
}) => {
  const c = PAGE_COPY[currentLang];

  const [activeCategory, setActiveCategory] = useState<ExportCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPackByProduct, setSelectedPackByProduct] = useState<Record<string, string>>({});
  const [pendingQtyByKey, setPendingQtyByKey] = useState<Record<string, number>>({});
  const [basket, setBasket] = useState<BasketItem[]>([]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [submittingDesk, setSubmittingDesk] = useState(false);
  const [deskRefId, setDeskRefId] = useState<string | null>(null);
  const [deskError, setDeskError] = useState<string | null>(null);
  const exportQuoteIdRef = useRef<string>(generateQuoteId('export'));
  const headerRef = useRef<HTMLElement>(null);
  const filterBarRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(60);
  const [filterHeight, setFilterHeight] = useState(112);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const updateHeights = () => {
      if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight);
      if (filterBarRef.current) setFilterHeight(filterBarRef.current.offsetHeight);
    };
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    updateHeights();
    handleScroll();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateHeights) : null;
    if (ro && headerRef.current) ro.observe(headerRef.current);
    if (ro && filterBarRef.current) ro.observe(filterBarRef.current);
    window.addEventListener('resize', updateHeights, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateHeights);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: exportProductsCatalog.length };
    for (const item of exportProductsCatalog) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return exportProductsCatalog.filter(item => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        item.name.en,
        item.name.te,
        item.name.hi,
        item.description.en,
        item.description.te,
        item.description.hi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const groupedSections = useMemo(() => {
    return EXPORT_CATEGORIES.filter(cat => cat.id !== 'all')
      .map(cat => ({
        id: cat.id,
        label: cat.label[currentLang],
        items: filteredProducts.filter(item => item.category === cat.id),
      }))
      .filter(section => section.items.length > 0);
  }, [filteredProducts, currentLang]);

  const totalUnits = useMemo(
    () => basket.reduce((sum, item) => sum + item.quantity, 0),
    [basket]
  );

  const totalWeightKg = useMemo(
    () => basket.reduce((sum, item) => sum + item.unitWeightKg * item.quantity, 0),
    [basket]
  );

  const estimatedSubtotal = useMemo(
    () => basket.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [basket]
  );

  const isBulkDiscountEligible = totalWeightKg > BULK_DISCOUNT_THRESHOLD_KG;
  const weightNeededForDiscount = Math.max(0, BULK_DISCOUNT_THRESHOLD_KG + 0.01 - totalWeightKg);

  const getPackForProduct = (item: ExportProduct) =>
    selectedPackByProduct[item.id] || item.packSizes[0];

  const getPendingQty = (key: string) => {
    const val = pendingQtyByKey[key];
    return val && val >= 1 ? val : 1;
  };

  const setPendingQty = (key: string, nextQty: number) => {
    const clamped = Math.max(1, Math.min(999, Math.floor(nextQty) || 1));
    setPendingQtyByKey(prev => ({ ...prev, [key]: clamped }));
  };

  const handleAddOrUpdateFromCard = (item: ExportProduct, packSize: string, qty: number) => {
    const safeQty = Math.max(1, Math.min(999, Math.floor(qty) || 1));
    const key = `${item.id}::${packSize}`;
    const unitPrice = getPackPrice(item.pricePerKg, packSize);
    const unitWeightKg = getPackWeightKg(packSize);

    setBasket(prev => {
      const existing = prev.find(b => b.key === key);
      if (existing) {
        return prev.map(b => (b.key === key ? { ...b, quantity: safeQty } : b));
      }
      return [
        ...prev,
        {
          key,
          productId: item.id,
          productName: item.name.en,
          packSize,
          pricePerKg: item.pricePerKg,
          unitPrice,
          unitWeightKg,
          quantity: safeQty,
          preOrderOnly: item.preOrderOnly,
        },
      ];
    });
  };

  const handleSelectPack = (item: ExportProduct, pack: string) => {
    setSelectedPackByProduct(prev => ({ ...prev, [item.id]: pack }));
  };

  const handleSetBasketQty = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setBasket(prev => prev.filter(b => b.key !== key));
      return;
    }
    const clamped = Math.max(1, Math.min(999, Math.floor(nextQty)));
    setBasket(prev => prev.map(b => (b.key === key ? { ...b, quantity: clamped } : b)));
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBasket(prev =>
      prev
        .map(b =>
          b.key === key ? { ...b, quantity: Math.max(0, Math.min(999, b.quantity + delta)) } : b
        )
        .filter(b => b.quantity > 0)
    );
  };

  const buildOrderMessage = () => {
    const lines = basket.map(
      (b, idx) =>
        `${idx + 1}. ${b.productName} (${b.packSize} x ${b.quantity} = ${formatWeight(
          b.unitWeightKg * b.quantity
        )}) — ${formatINR(b.unitPrice * b.quantity)}${
          b.preOrderOnly ? ' [Prior Pre-Order]' : ''
        }`
    );

    const totalsSection =
      basket.length > 0
        ? `\n• *Total Weight:* ${formatWeight(totalWeightKg)}\n` +
          `• *Estimated Subtotal:* ${formatINR(estimatedSubtotal)}\n` +
          `• *Bulk Discount:* ${
            isBulkDiscountEligible
              ? 'ELIGIBLE (Order is above 2 kg — please apply discount)'
              : 'Available on orders above 2 kg'
          }\n`
        : '';

    return (
      `*Kanaka Durga Worldwide Export Packaging Order Inquiry*\n` +
      `• *Ref ID:* ${deskRefId || exportQuoteIdRef.current}\n` +
      `• *Name:* ${customerName.trim() || 'Guest'}\n` +
      `• *Mobile:* ${customerPhone.trim() || 'Not provided'}\n` +
      `• *Delivery Destination:* ${destination.trim() || 'Worldwide / India'}\n` +
      `\n*Selected Packaging Items (${basket.length} lines / ${totalUnits} packs):*\n` +
      (lines.length > 0 ? lines.join('\n') : 'General Worldwide Export Catalogue Inquiry') +
      totalsSection +
      `\nPlease confirm final pricing (including any > 2 kg discount), shipping timeline, and fresh-batch schedule.`
    );
  };

  const emailSubject = `Worldwide Export Packaging Inquiry${
    customerName.trim() ? ` - ${customerName.trim()}` : ''
  }`;
  const whatsappUrl = CONTACTS.whatsappDispatch(buildOrderMessage());
  const mailtoUrl = CONTACTS.mailtoQuote(emailSubject, buildOrderMessage().replace(/\*/g, ''));

  const buildSelectedDishesSummary = () =>
    basket.map(
      b =>
        `${b.productName} (${b.packSize} x ${b.quantity} = ${formatWeight(
          b.unitWeightKg * b.quantity
        )}, ${formatINR(b.unitPrice * b.quantity)})`
    );

  const handleRegisterDeskQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeskError(null);

    if (!customerName.trim()) {
      setDeskError('Please enter your name.');
      return;
    }
    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setDeskError('Please enter a valid 10-digit WhatsApp/mobile number.');
      return;
    }

    setSubmittingDesk(true);
    const quoteId = deskRefId || exportQuoteIdRef.current;
    const selectedDishesList = buildSelectedDishesSummary();

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quoteId,
          source: 'export',
          channel: 'form',
          fullName: customerName.trim(),
          mobileNumber: cleanPhone.slice(-10),
          occasion: 'Worldwide Export Packaging Order',
          eventDate: new Date().toISOString().split('T')[0],
          cateringStyle: 'Worldwide Export',
          guestCount: Math.max(1, totalUnits),
          location: destination.trim() || 'Worldwide Parcel',
          callbackTime: 'Immediate / Export Desk',
          selectedDishes: selectedDishesList,
          specialNotes:
            selectedDishesList.length > 0
              ? `Total Weight: ${formatWeight(totalWeightKg)} | Est: ${formatINR(
                  estimatedSubtotal
                )}${isBulkDiscountEligible ? ' [>2kg DISCOUNT ELIGIBLE]' : ''} | Items: ${selectedDishesList.join(', ')}`
              : 'Worldwide Export Packaging Inquiry',
        }),
      });
      if (!response.ok) {
        const isJson = response.headers.get('content-type')?.includes('application/json');
        const err = isJson ? await response.json().catch(() => null) : null;
        if (err?.error) {
          setDeskError(err.error);
          setSubmittingDesk(false);
          return;
        }
      }
      setDeskRefId(quoteId);
    } catch {
      setDeskRefId(quoteId);
    } finally {
      setSubmittingDesk(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
      {/* Top Compact Sticky Header */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 bg-[#141210]/95 backdrop-blur-md border-b border-[#2B2419]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/"
              className="font-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1915] hover:bg-[#241F17] text-[#E5C158] border border-[#332B1E] text-xs transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{c.backHome}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer text-left hover:opacity-90 transition-opacity focus:outline-none"
              title="Back to top"
              aria-label="Scroll to top"
            >
              <span className="inline-flex shrink-0">
                <BrandLogo size="sm" />
              </span>
              <span className="font-brand-name text-sm sm:text-base text-[#F7DF94] truncate">
                {c.brandTitle}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center bg-[#1C1915] rounded-lg p-0.5 border border-[#332B1E]">
              {(['en', 'te', 'hi', 'ta', 'ml', 'kn'] as Language[]).map(lang => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`font-nav px-2 py-1 rounded text-[11px] transition-colors cursor-pointer ${
                    currentLang === lang
                      ? 'bg-[#D4AF37] text-[#141210]'
                      : 'text-[#D4C8B6] hover:text-[#E5C158]'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'te' ? 'తె' : lang === 'hi' ? 'हि' : lang === 'ta' ? 'த' : lang === 'ml' ? 'മ' : 'ಕ'}
                </button>
              ))}
            </div>

            <a
              href="#parcel-basket"
              className="font-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#256D47] hover:bg-[#1E5838] text-white text-xs tabular-nums transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{totalUnits}</span>
              {totalWeightKg > 0 && (
                <span className="hidden sm:inline text-[#C6F6D5]">
                  · {formatWeight(totalWeightKg)}
                </span>
              )}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 pb-24 space-y-8">
        {/* Hero Overview Card */}
        <section className="rounded-3xl bg-[#181613] border border-[#D4AF37]/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
            <span className="font-small-label inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#6EE7B7]">
              <Globe className="w-3.5 h-3.5" />
              <span>{c.heroKicker}</span>
            </span>

            <h1 className="font-display-lg text-2xl sm:text-3xl lg:text-4xl text-[#F7F1E5] leading-tight">
              {c.heroTitle}
            </h1>

            <p className="text-xs sm:text-sm text-[#D4C8B6] leading-relaxed">
              {c.heroDesc}
            </p>

            {/* Prior Order Notice for Organic Desi Ghee */}
            <div className="p-4 rounded-xl bg-[#241C11] border border-[#D4AF37]/50 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F7DF94]">
                <Clock className="w-4 h-4 text-[#E5C158] shrink-0" />
                <span>{c.gheeAlertTitle}</span>
              </div>
              <p className="text-xs text-[#E8DBC5] leading-relaxed">
                {c.gheeAlertDesc}
              </p>
            </div>

            {/* Bulk Discount Banner */}
            <div className="p-4 rounded-xl bg-[#14261C] border border-[#34D399]/50 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#6EE7B7]">
                <Tag className="w-4 h-4 text-[#34D399] shrink-0" />
                <span>{c.discountAlertTitle}</span>
              </div>
              <p className="text-xs text-[#D1FAE5] leading-relaxed">
                {c.discountAlertDesc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#0E0D0B] border-t lg:border-t-0 lg:border-l border-[#2B2419]">
            <MenuDishImage
              src={EXPORT_HERO_PARCEL_IMAGE}
              alt={c.brandTitle}
              loaderSize="md"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Sticky Filter Bar: Categories + Search */}
        <section
          ref={filterBarRef}
          style={{ top: `${headerHeight}px` }}
          className="sticky z-30 bg-[#181613]/95 backdrop-blur-md rounded-2xl border border-[#332B1E] shadow-lg shadow-black/40 p-3 sm:p-4 space-y-2.5 sm:space-y-3"
        >
          <div className="flex flex-nowrap overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap gap-2 [scrollbar-width:thin]">
            {EXPORT_CATEGORIES.map(cat => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#141210]'
                      : 'bg-[#141210] text-[#D4C8B6] border border-[#2E261B] hover:border-[#D4AF37]/50 hover:text-[#F7DF94]'
                  }`}
                >
                  {cat.label[currentLang]} ({categoryCounts[cat.id] || 0})
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#A89984] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={c.searchPh}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#11100E] border border-[#332B1E] focus:border-[#D4AF37] text-sm text-[#F7F1E5] placeholder:text-[#8E7F6B] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A89984] hover:text-[#F7F1E5] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>

        {/* Main Grid: Products Catalog (8 cols) + Sticky Parcel Basket (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Products Grouped by Sections */}
          <div className="lg:col-span-8 space-y-10">
            {groupedSections.length === 0 ? (
              <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-10 text-center text-sm text-[#D4C8B6]">
                {c.noResults}
              </div>
            ) : (
              groupedSections.map(section => (
                <section
                  key={section.id}
                  id={`section-${section.id}`}
                  style={{ scrollMarginTop: `${headerHeight + filterHeight + 16}px` }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#D4AF37]/30">
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#F7DF94]">
                      {section.label}
                    </h2>
                    <span className="font-small-label text-xs font-bold text-[#A89984] tabular-nums shrink-0">
                      {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {section.items.map(item => {
                      const chosenPack = getPackForProduct(item);
                      const basketKey = `${item.id}::${chosenPack}`;
                      const basketEntry = basket.find(b => b.key === basketKey);
                      const isAdded = Boolean(basketEntry);
                      const unitPrice = getPackPrice(item.pricePerKg, chosenPack);
                      const unitWeightKg = getPackWeightKg(chosenPack);
                      const currentQty = basketEntry ? basketEntry.quantity : getPendingQty(basketKey);
                      const itemPacksInBasket = basket.filter(b => b.productId === item.id);
                      const lineTotal = unitPrice * currentQty;
                      const lineWeightKg = unitWeightKg * currentQty;

                      return (
                        <article
                          key={item.id}
                          className={`rounded-2xl border flex flex-col overflow-hidden transition-all duration-200 ${
                            itemPacksInBasket.length > 0
                              ? 'bg-[#221D15] border-[#D4AF37]/80 shadow-md'
                              : 'bg-[#181613] border-[#2E261B] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          <div className="relative aspect-[4/3] w-full bg-[#0E0D0B] border-b border-[#241F17] overflow-hidden">
                            <MenuDishImage
                              src={item.image}
                              alt={item.name[currentLang]}
                              loaderSize="md"
                              className="w-full h-full object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                            <span
                              className="absolute top-3 left-3 w-6 h-6 rounded-md bg-[#11100E]/85 border border-[#332B1E] flex items-center justify-center"
                              title={item.isVeg ? c.vegLabel : c.nonVegLabel}
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                                  item.isVeg ? 'border-[#34D399]' : 'border-[#E06C4D]'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    item.isVeg ? 'bg-[#34D399]' : 'bg-[#E06C4D]'
                                  }`}
                                />
                              </span>
                            </span>

                            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#11100E]/90 border border-[#D4AF37]/50 text-xs font-bold text-[#F7DF94] tabular-nums">
                              {formatINR(item.pricePerKg)} {c.perKgSuffix}
                            </span>
                          </div>

                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                            <div className="space-y-2">
                              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#F7F1E5] leading-snug">
                                {item.name[currentLang]}
                              </h3>
                              <p className="text-xs text-[#D4C8B6] leading-relaxed">
                                {item.description[currentLang]}
                              </p>

                              {item.preOrderOnly && item.preOrderNote && (
                                <p className="text-[11px] font-semibold text-[#F7DF94] bg-[#241C11] border border-[#D4AF37]/40 rounded-lg p-2.5 leading-snug">
                                  {item.preOrderNote[currentLang]}
                                </p>
                              )}

                              <p className="text-[11px] text-[#A89984]">
                                {item.highlights[currentLang].join(' · ')}
                              </p>
                            </div>

                        <div className="pt-3 border-t border-[#2B2419] space-y-3">
                          {/* Weight Options: 250g / 500g / 1kg */}
                          <div className="space-y-1.5">
                            <span className="font-small-label block text-[11px] uppercase tracking-wider text-[#A89984]">
                              {c.packSizeLabel}
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                              {item.packSizes.map(pack => {
                                const packPrice = getPackPrice(item.pricePerKg, pack);
                                const packKey = `${item.id}::${pack}`;
                                const packInBasket = basket.find(b => b.key === packKey);
                                return (
                                  <button
                                    key={pack}
                                    type="button"
                                    onClick={() => handleSelectPack(item, pack)}
                                    className={`px-2 py-1.5 rounded-lg text-[11px] font-bold tabular-nums transition-colors cursor-pointer flex flex-col items-center leading-tight border ${
                                      chosenPack === pack
                                        ? 'bg-[#D4AF37] text-[#141210] border-[#D4AF37]'
                                        : packInBasket
                                        ? 'bg-[#162C21] text-[#6EE7B7] border-[#2E7D52]'
                                        : 'bg-[#141210] text-[#D4C8B6] border-[#332B1E] hover:border-[#D4AF37]/50'
                                    }`}
                                  >
                                    <span>{pack}</span>
                                    <span
                                      className={`text-[10px] font-semibold mt-0.5 ${
                                        chosenPack === pack
                                          ? 'text-[#2B200B]'
                                          : packInBasket
                                          ? 'text-[#A7F3D0]'
                                          : 'text-[#A89984]'
                                      }`}
                                    >
                                      {formatINR(packPrice)}
                                      {packInBasket ? ` ×${packInBasket.quantity}` : ''}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Quantity Stepper for Selected Weight */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-small-label text-[11px] uppercase tracking-wider text-[#A89984]">
                              {c.qtyLabel} ({chosenPack})
                            </span>
                            <div className="flex items-center gap-1 tabular-nums">
                              <button
                                type="button"
                                onClick={() => {
                                  if (basketEntry) {
                                    handleUpdateQty(basketKey, -1);
                                  } else {
                                    setPendingQty(basketKey, currentQty - 1);
                                  }
                                }}
                                className="w-8 h-8 rounded-lg bg-[#141210] border border-[#332B1E] hover:border-[#D4AF37]/60 text-[#F7F1E5] flex items-center justify-center cursor-pointer transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <input
                                type="number"
                                min={1}
                                max={999}
                                value={currentQty}
                                onChange={e => {
                                  const raw = e.target.value;
                                  if (raw === '') return;
                                  const parsed = parseInt(raw, 10);
                                  if (!Number.isFinite(parsed) || parsed < 1) return;
                                  if (basketEntry) {
                                    handleSetBasketQty(basketKey, parsed);
                                  } else {
                                    setPendingQty(basketKey, parsed);
                                  }
                                }}
                                className="w-14 h-8 rounded-lg bg-[#11100E] border border-[#3B3224] focus:border-[#D4AF37] text-center text-xs font-bold text-[#F7F1E5] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                aria-label={`Quantity for ${item.name.en} ${chosenPack}`}
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (basketEntry) {
                                    handleUpdateQty(basketKey, 1);
                                  } else {
                                    setPendingQty(basketKey, currentQty + 1);
                                  }
                                }}
                                className="w-8 h-8 rounded-lg bg-[#141210] border border-[#332B1E] hover:border-[#D4AF37]/60 text-[#F7F1E5] flex items-center justify-center cursor-pointer transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Add / In-Parcel Action Row */}
                          {isAdded ? (
                            <div className="flex items-center gap-2">
                              <div className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#256D47] text-white text-xs font-bold tabular-nums">
                                <Check className="w-4 h-4 shrink-0" />
                                <span>
                                  {c.inParcelLabel}: {chosenPack} × {currentQty} ({formatWeight(lineWeightKg)}) · {formatINR(lineTotal)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleSetBasketQty(basketKey, 0)}
                                className="p-2.5 rounded-xl bg-[#141210] border border-[#332B1E] text-[#A89984] hover:text-red-400 hover:border-red-500/40 cursor-pointer transition-colors shrink-0"
                                aria-label={`Remove ${item.name.en} ${chosenPack}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleAddOrUpdateFromCard(item, chosenPack, currentQty)}
                              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#241F17] hover:bg-[#D4AF37] text-[#E5C158] hover:text-[#141210] border border-[#D4AF37]/40 text-xs font-bold tabular-nums transition-colors cursor-pointer"
                            >
                              <Plus className="w-4 h-4 shrink-0" />
                              <span>
                                {c.addParcelBtn} · {chosenPack} × {currentQty} ({formatWeight(lineWeightKg)}) — {formatINR(lineTotal)}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
                  </div>
                </section>
              ))
            )}
          </div>

          {/* Sticky Parcel Inquiry Basket */}
          <aside
            id="parcel-basket"
            style={{ top: `${headerHeight + filterHeight + 16}px`, scrollMarginTop: `${headerHeight + filterHeight + 16}px` }}
            className="lg:col-span-4 lg:sticky bg-[#181613] rounded-2xl border border-[#D4AF37]/40 p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#2B2419]">
              <div className="flex items-center gap-2 min-w-0">
                <Package className="w-4 h-4 text-[#E5C158] shrink-0" />
                <h2 className="font-serif text-base font-semibold text-[#F7F1E5] truncate">
                  {c.basketTitle} ({totalUnits})
                </h2>
              </div>
              {basket.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setBasket([]);
                    setDeskRefId(null);
                    exportQuoteIdRef.current = generateQuoteId('export');
                  }}
                  className="text-xs font-semibold text-[#A89984] hover:text-[#F7DF94] cursor-pointer"
                >
                  {c.clearBasket}
                </button>
              )}
            </div>

            {basket.length === 0 ? (
              <div className="space-y-2.5">
                <p className="text-xs text-[#D4C8B6] leading-relaxed bg-[#141210] p-3.5 rounded-xl border border-[#2B2419]">
                  {c.basketEmpty}
                </p>
                <div className="p-3 rounded-xl bg-[#14261C] border border-[#34D399]/35 text-[11px] text-[#A7F3D0] flex items-start gap-2 leading-snug">
                  <Tag className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" />
                  <span>{c.discountAlertDesc}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#141210] border border-[#2B2419] text-[11px] text-[#D4C8B6] flex items-center gap-2 leading-snug">
                  <Globe className="w-3.5 h-3.5 text-[#E5C158] shrink-0" />
                  <span>{c.deliveryNote}</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {basket.map(item => (
                    <li
                      key={item.key}
                      className="p-2.5 rounded-xl bg-[#141210] border border-[#2B2419] space-y-2 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-[#F7F1E5] leading-snug">
                            {item.productName}
                          </p>
                          <p className="text-[11px] text-[#E5C158] tabular-nums">
                            {item.packSize} · {formatINR(item.unitPrice)} each
                            {item.preOrderOnly ? ' · Pre-Order' : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSetBasketQty(item.key, 0)}
                          className="p-1 text-[#A89984] hover:text-red-400 cursor-pointer shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 tabular-nums">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.key, -1)}
                            className="w-6 h-6 rounded bg-[#241F17] text-[#F7F1E5] hover:bg-[#332B1E] font-bold cursor-pointer flex items-center justify-center"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min={1}
                            max={999}
                            value={item.quantity}
                            onChange={e => {
                              const parsed = parseInt(e.target.value, 10);
                              if (!Number.isFinite(parsed) || parsed < 1) return;
                              handleSetBasketQty(item.key, parsed);
                            }}
                            className="w-11 h-6 rounded bg-[#11100E] border border-[#3B3224] focus:border-[#D4AF37] text-center text-xs font-bold text-[#F7F1E5] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            aria-label={`Basket quantity for ${item.productName} ${item.packSize}`}
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(item.key, 1)}
                            className="w-6 h-6 rounded bg-[#241F17] text-[#F7F1E5] hover:bg-[#332B1E] font-bold cursor-pointer flex items-center justify-center"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-[11px] text-[#A89984] mr-1.5">
                            {formatWeight(item.unitWeightKg * item.quantity)}
                          </span>
                          <span className="font-bold text-[#F7DF94]">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Order Totals */}
                <div className="p-3.5 rounded-xl bg-[#11100E] border border-[#2B2419] space-y-1.5 text-xs tabular-nums">
                  <div className="flex items-center justify-between text-[#D4C8B6]">
                    <span>{c.totalWeightLabel}</span>
                    <span className="font-bold text-[#F7F1E5]">{formatWeight(totalWeightKg)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-[#F7F1E5]">{c.subtotalLabel}</span>
                    <span className="font-bold text-[#F7DF94]">{formatINR(estimatedSubtotal)}</span>
                  </div>
                  <p className="text-[10px] text-[#A89984] leading-snug pt-0.5">
                    {c.subtotalNote}
                  </p>
                </div>

                {/* Live Discount Eligibility Status */}
                {isBulkDiscountEligible ? (
                  <div className="p-3 rounded-xl bg-[#162C21] border border-[#34D399]/60 text-xs text-[#A7F3D0] flex items-start gap-2">
                    <Tag className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#6EE7B7]">{c.discountUnlockedTitle}</p>
                      <p className="text-[11px] text-[#D1FAE5] leading-snug">
                        {c.discountUnlockedDesc}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-[#241C11] border border-[#D4AF37]/40 text-[11px] text-[#F7DF94] flex items-start gap-2 leading-snug">
                    <Tag className="w-3.5 h-3.5 text-[#E5C158] shrink-0 mt-0.5" />
                    <span>
                      {c.discountProgressPrefix}{' '}
                      <strong>{formatWeight(weightNeededForDiscount)}</strong>{' '}
                      {c.discountProgressSuffix}
                    </span>
                  </div>
                )}

                <div className="p-2.5 rounded-xl bg-[#141210] border border-[#2B2419] text-[11px] text-[#D4C8B6] flex items-center gap-2 leading-snug">
                  <Globe className="w-3.5 h-3.5 text-[#E5C158] shrink-0" />
                  <span>{c.deliveryNote}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleRegisterDeskQuote} className="space-y-3 pt-2 border-t border-[#2B2419]">
              <div>
                <label className="block text-[11px] font-bold text-[#F7F1E5] mb-1">
                  {c.customerNameLabel}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  placeholder={c.customerNamePh}
                  className="w-full px-3 py-2 rounded-lg bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-xs text-[#F7F1E5] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F7F1E5] mb-1">
                  {c.customerPhoneLabel}
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder={c.customerPhonePh}
                  className="w-full px-3 py-2 rounded-lg bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-xs text-[#F7F1E5] outline-none tabular-nums"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F7F1E5] mb-1">
                  {c.destinationLabel}
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  placeholder={c.destinationPh}
                  className="w-full px-3 py-2 rounded-lg bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-xs text-[#F7F1E5] outline-none"
                />
              </div>

              {deskError && (
                <p className="text-xs text-red-300 bg-red-950/50 border border-red-500/40 rounded-lg p-2.5">
                  {deskError}
                </p>
              )}

              {deskRefId && (
                <div className="text-xs text-[#6EE7B7] bg-[#162C21] border border-[#2E7D52] rounded-lg p-3 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {c.deskSuccessMsg} <strong className="font-mono text-[#F7DF94]">{deskRefId}</strong>
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={submittingDesk}
                className="btn-gold-shimmer w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs cursor-pointer"
              >
                {submittingDesk ? c.submittingBtn : c.submitDeskBtn}
              </button>
            </form>

            <div className="space-y-2 pt-2 border-t border-[#2B2419]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  const selectedDishesList = buildSelectedDishesSummary();
                  trackEnquiryToDb({
                    quoteId: deskRefId || exportQuoteIdRef.current,
                    source: 'export',
                    channel: 'whatsapp',
                    fullName: customerName,
                    mobileNumber: customerPhone,
                    occasion: 'Worldwide Export Packaging Order',
                    eventDate: new Date().toISOString().split('T')[0],
                    cateringStyle: 'Worldwide Export',
                    guestCount: Math.max(1, totalUnits),
                    location: destination.trim() || 'Worldwide Parcel',
                    callbackTime: 'Immediate / Export Desk',
                    selectedDishes: selectedDishesList,
                    specialNotes:
                      selectedDishesList.length > 0
                        ? `Total Weight: ${formatWeight(totalWeightKg)} | Est: ${formatINR(
                            estimatedSubtotal
                          )}${isBulkDiscountEligible ? ' [>2kg DISCOUNT ELIGIBLE]' : ''} | Items: ${selectedDishesList.join(', ')}`
                        : 'Worldwide Export Packaging Inquiry',
                  });
                }}
                className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white text-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>{c.sendWhatsAppBtn}</span>
              </a>

              <a
                href={mailtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  const selectedDishesList = buildSelectedDishesSummary();
                  trackEnquiryToDb({
                    quoteId: deskRefId || exportQuoteIdRef.current,
                    source: 'export',
                    channel: 'email',
                    fullName: customerName,
                    mobileNumber: customerPhone,
                    occasion: 'Worldwide Export Packaging Order',
                    eventDate: new Date().toISOString().split('T')[0],
                    cateringStyle: 'Worldwide Export',
                    guestCount: Math.max(1, totalUnits),
                    location: destination.trim() || 'Worldwide Parcel',
                    callbackTime: 'Immediate / Export Desk',
                    selectedDishes: selectedDishesList,
                    specialNotes:
                      selectedDishesList.length > 0
                        ? `Total Weight: ${formatWeight(totalWeightKg)} | Est: ${formatINR(
                            estimatedSubtotal
                          )}${isBulkDiscountEligible ? ' [>2kg DISCOUNT ELIGIBLE]' : ''} | Items: ${selectedDishesList.join(', ')}`
                        : 'Worldwide Export Packaging Inquiry',
                  });
                }}
                className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#241F17] text-[#E5C158] border border-[#D4AF37]/40 text-xs transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{c.sendEmailBtn}</span>
              </a>

              <a
                href={CONTACTS.dispatchTelLink}
                className="font-btn w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-[#D4C8B6] hover:text-[#E5C158] text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{c.callDeskBtn}</span>
              </a>
            </div>
          </aside>
        </div>
      </main>

      {/* Scroll to Top Up Arrow Button (matches main page FloatingActions) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={e => {
            e.currentTarget.blur();
            scrollToTop();
          }}
          className="fixed bottom-[76px] sm:bottom-[80px] right-4 sm:right-6 z-40 p-2 sm:p-2.5 rounded-full bg-[#1C1915]/95 hover:bg-[#24211D] text-[#E5C158] shadow-md border border-[#D4AF37]/40 transition-transform hover:scale-110 active:scale-95 cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      )}
    </div>
  );
};
