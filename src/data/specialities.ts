import marriagesImg from '../assets/images/royal_pelli_bhojanam_1791140453765.jpg';
import gruhapravesamImg from '../assets/images/occasion_gruhapravesam_1797442709055.jpg';
import sreemanthamImg from '../assets/images/occasion_sreemantham_1797442708329.jpg';
import upanayanamImg from '../assets/images/occasion_upanayanam_1797442710630.jpg';
import annadanamImg from '../assets/images/occasion_annadanam_1797442710098.jpg';
import corporateImg from '../assets/images/occasion_corporate_1797442709603.jpg';

export interface SpecialityItem {
  id: string;
  name: string;
  teluguName?: string;
  badge: string;
  tag: string;
  description: string;
  isVeg: boolean;
  image?: string;
}

export interface SpecialityCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SpecialityItem[];
}

export const signatureSpecialities: SpecialityCategory[] = [
  {
    id: "palavs-biryani",
    title: "Specialty Palavs & Dum Biryanis",
    subtitle: "Slow-Cooked with Pure Desi Ghee",
    items: [
      {
        id: "panasakaya-palav",
        name: "Panasakaya Palav",
        teluguName: "పనసకాయ పలావ్",
        badge: "Famous Signature",
        tag: "Special Guntur Recipe",
        description: "Tender raw jackfruit chunks marinated in hand-ground spices and dum-cooked with aged basmati rice. The ultimate vegetarian crown jewel of Telugu wedding feasts.",
        isVeg: true,
      },
      {
        id: "avakaya-usirikaya-palav",
        name: "Avakaya & Usirikaya Palav",
        teluguName: "ఆవకాయ & ఉసిరికాయ పలావ్",
        badge: "Andhra Traditional",
        tag: "Tangy & Aromatic",
        description: "A unique heritage recipe blending zesty mango avakaya oil with aromatic spiced rice, complemented by wild amla (usirikaya) aromatic pulao.",
        isVeg: true,
      },
      {
        id: "guntur-mutton-biryani",
        name: "Guntur Dum Mutton Biryani",
        teluguName: "గుంటూరు దమ్ మటన్ బిర్యానీ",
        badge: "Grand Feast Hero",
        tag: "Traditional Seeraga Samba / Basmati",
        description: "Succulent farm-sourced meat marinated overnight in fresh mint, curd, hand-pounded spices, and sealed under dough crust with royal saffron strands.",
        isVeg: false,
      },
      {
        id: "coastal-prawns-biryani",
        name: "Coastal Prawns Biryani (Royyalu)",
        teluguName: "రొయ్యల బిర్యానీ",
        badge: "Coastal Delicacy",
        tag: "Fresh Catch Preparation",
        description: "Fresh ocean prawns tossed in caramelized shallots, green chillies, and coastal coconut-pepper masala layered with long-grain pulao.",
        isVeg: false,
      },
      {
        id: "traditional-chicken-dum-biryani",
        name: "Traditional Chicken Dum Biryani",
        teluguName: "సంప్రదాయ చికెన్ దమ్ బిర్యానీ",
        badge: "Evergreen Classic",
        tag: "Served with Mirchi Ka Salan & Raita",
        description: "Tender country or broiler chicken gently slow-steamed on low coal flames with real Guntur spices, fried onions, and pure desi ghee.",
        isVeg: false,
      },
      {
        id: "chinthapandu-pulihora",
        name: "Chinthapandu Pulihora & Dhadhojanam",
        teluguName: "చింతపండు పులిహోర & దద్దోజనం",
        badge: "Divine Prasadam",
        tag: "Auspicious Pujas & Weddings",
        description: "Thick aged tamarind pulp simmered with sesame oil, green chillies, and roasted peanuts, paired with creamy temple-style tempered curd rice.",
        isVeg: true,
      },
    ],
  },
  {
    id: "sweets-desserts",
    title: "Signature Sweets & Desserts",
    subtitle: "Prepared Fresh with Pure Cow Ghee & Natural Sweeteners",
    items: [
      {
        id: "colostrum-junnu",
        name: "Eluru Junnu",
        teluguName: "ఏలూరు జున్ను",
        badge: "Client Favorite",
        tag: "Rich Palakova & Dry Fruits",
        description: "Traditional Eluru-style steamed milk junnu enriched with palakova, cardamom, and roasted dry fruits. Silky, melt-in-mouth texture with authentic nostalgic sweetness.",
        isVeg: true,
      },
      {
        id: "kaju-bobbattu",
        name: "Melt-In-Mouth Kaju Bobbattu",
        teluguName: "కాజు బొబ్బట్లు (లైవ్ తవా)",
        badge: "Fresh on Tava",
        tag: "Organic Jaggery & Cashew",
        description: "Paper-thin sweet flatbread stuffed with rich cashew (kaju) and organic jaggery puran, griddled live with hot pouring ghee right in front of your guests.",
        isVeg: true,
      },
      {
        id: "poornam-boorelu",
        name: "Poornam Boorelu & Bellam Jalebi",
        teluguName: "పూర్ణం బూరెలు & బెల్లం జిలేబి",
        badge: "Traditional",
        tag: "Live Counter Hot Serving",
        description: "Golden fried chana dal and jaggery dumplings paired with crunchy hot jaggery-soaked jalebis prepared on live counters.",
        isVeg: true,
      },
    ],
  },
  {
    id: "pelli-bhojanam",
    title: "Pelli Bhojanam & Stone-Ground Podulu",
    subtitle: "The Timeless Telugu Sit-Down Feast Experience",
    items: [
      {
        id: "palleturu-bhojanam",
        name: "Palleturu & Pelli Bhojanam",
        teluguName: "పల్లెటూరు & పెళ్లి భోజనం",
        badge: "Banana Leaf",
        tag: "Authentic Full Feast",
        description: "The soul of Andhra dining: Steaming hot Sona Masoori, aromatic Guntur Sambar simmered with whole drumsticks, bendakaya fry, and fresh avakaya.",
        isVeg: true,
      },
      {
        id: "stone-ground-pachallu",
        name: "Authentic Stone-Ground Roti Pachallu & Karapodulu",
        teluguName: "రోటి పచ్చళ్ళు & కారప్పొడులు",
        badge: "Original Taste",
        tag: "Gongura & Kandi Podi",
        description: "Traditional Gongura pachadi, tomato-mirchi pachadi, beerakaya tokku, accompanied by spicy Kandi Podi, Nalla Karam, and Karivepaku Podi.",
        isVeg: true,
      },
      {
        id: "konda-perugu",
        name: "Konda Perugu (Thick Earthen Curd)",
        teluguName: "కొండ పెరుగు (కుండ పెరుగు)",
        badge: "Pot Set",
        tag: "Velvety Whole Buffalo Curd",
        description: "Pure whole-fat buffalo curd cultured in clay pots for velvety, thick, non-sour creaminess that finishes your royal feast on the sweetest note.",
        isVeg: true,
      },
    ],
  },
];

export const occasionsList = [
  {
    id: "marriages",
    title: "Grand Weddings & Reception Banquets",
    teluguTitle: "ఘనమైన పెళ్లిళ్లు & రిసెప్షన్ విందులు",
    desc: "Complete ceremonial breakfasts, royal muhurtham lunches served on banana leaves, live evening snack counters, and lavish multi-cuisine reception feasts.",
    guests: "200 to 10,000+ guests",
    icon: "HeartHandshake",
    image: marriagesImg,
  },
  {
    id: "gruhapravesam",
    title: "Gruhapravesam & Housewarming Pujas",
    teluguTitle: "గృహప్రవేశం & వాస్తు పూజలు",
    desc: "Auspicious morning tiffins, Satyanarayana Vratham prasadam, and traditional sit-down Panti Bhojanam served with aromatic ghee.",
    guests: "50 to 1,000 guests",
    icon: "Home",
    image: gruhapravesamImg,
  },
  {
    id: "sreemantham",
    title: "Sreemantham & Cradle Ceremonies",
    teluguTitle: "శ్రీమంతం & బారసాల వేడుకలు",
    desc: "Delicate and nourishing dishes prepared with special care, five varieties of traditional rice dishes, and authentic colostrum junnu.",
    guests: "50 to 500 guests",
    icon: "Baby",
    image: sreemanthamImg,
  },
  {
    id: "upanayanam",
    title: "Upanayanam & Voni / Dhoti Functions",
    teluguTitle: "ఉపనయనం & ధోతీ / లంగాఓణి వేడుకలు",
    desc: "Ritually appropriate Satvik cuisine, traditional delicacies prepared with pure ghee, and specially curated ceremonial sweet boxes.",
    guests: "100 to 800 guests",
    icon: "Sparkles",
    image: upanayanamImg,
  },
  {
    id: "annadanam",
    title: "Annadanam & Sacred Mahotsavams",
    teluguTitle: "అన్నదానం & తీర్థ మహోత్సవాలు",
    desc: "High-capacity continuous cooking with the highest standards of hygiene, serving temple festivals, charitable trusts, and community seva gatherings.",
    guests: "500 to 25,000+ guests",
    icon: "Utensils",
    image: annadanamImg,
  },
  {
    id: "corporate",
    title: "Corporate Conclaves & Political Rallies",
    teluguTitle: "కార్పొరేట్ సదస్సులు & మహాసభలు",
    desc: "Professional service, swift large-scale food distribution, premium VIP buffet spreads, and boxed meals delivered right on time.",
    guests: "100 to 15,000+ guests",
    icon: "Briefcase",
    image: corporateImg,
  },
];

import type { Language } from './translations';
import { getLocalizedMenuItemName } from './menuCatalog';

interface DishI18n {
  name: string;
  badge: string;
  tag: string;
  description: string;
}

interface OccasionI18n {
  title: string;
  desc: string;
  guests: string;
}

const categoryTitleI18n: Record<Exclude<Language, 'en'>, Record<string, string>> = {
  te: {
    "palavs-biryani": "ప్రత్యేక పలావ్‌లు & దమ్ బిర్యానీలు",
    "sweets-desserts": "సంప్రదాయ స్వీట్లు & జున్ను",
    "pelli-bhojanam": "పెళ్లి భోజనం & రోటి పచ్చళ్ళు",
  },
  hi: {
    "palavs-biryani": "विशेष पुलाव और दम बिरयानी",
    "sweets-desserts": "पारंपरिक मिठाइयां और जुन्नू",
    "pelli-bhojanam": "विवाह भोजन और सिलबट्टे की चटनी",
  },
  ta: {
    "palavs-biryani": "சிறப்பு புலாவ்கள் & தம் பிரியாணிகள்",
    "sweets-desserts": "பாரம்பரிய இனிப்புகள் & ஜுன்னு",
    "pelli-bhojanam": "திருமண விருந்து & அம்மி துவையல்கள்",
  },
  ml: {
    "palavs-biryani": "പ്രത്യേക പുലാവുകളും ദം ബിരിയാണികളും",
    "sweets-desserts": "പരമ്പരാഗത മധുരപലഹാരങ്ങളും ജുന്നുവും",
    "pelli-bhojanam": "വിവാഹ സദ്യയും അമ്മി ചമ്മന്തികളും",
  },
  kn: {
    "palavs-biryani": "ವಿಶೇಷ ಪಲಾವ್ ಮತ್ತು ದಮ್ ಬಿರಿಯಾನಿಗಳು",
    "sweets-desserts": "ಸಾಂಪ್ರದಾಯಿಕ ಸಿಹಿತಿಂಡಿಗಳು & ಜುನ್ನು",
    "pelli-bhojanam": "ವಿವಾಹ ಭೋಜನ & ಒರಳಿನ ಚಟ್ನಿಗಳು",
  },
};

const dishI18n: Record<Exclude<Language, 'en'>, Record<string, DishI18n>> = {
  te: {
    "panasakaya-palav": {
      name: "పనసకాయ పలావ్",
      badge: "ప్రసిద్ధ ప్రత్యేకత",
      tag: "ప్రత్యేక గుంటూరు వంటకం",
      description: "లేత పనసకాయ ముక్కలను ఇంట్లో దంచిన మసాలాలలో ఊరబెట్టి, నాణ్యమైన బాస్మతి బియ్యంతో దమ్ చేసి వండినది. తెలుగు పెళ్లి భోజనాల్లో శాకాహార మణిహారం.",
    },
    "avakaya-usirikaya-palav": {
      name: "ఆవకాయ & ఉసిరికాయ పలావ్",
      badge: "ఆంధ్ర సంప్రదాయం",
      tag: "పుల్లగా & సువాసనభరితం",
      description: "సంప్రదాయ మామిడి ఆవకాయ నూనె మరియు సుగంధ మసాలా బియ్యాన్ని కలగలిపి, అడవి ఉసిరికాయ పలావ్‌తో అందించే అపురూప సంప్రదాయ వంటకం.",
    },
    "guntur-mutton-biryani": {
      name: "గుంటూరు దమ్ మటన్ బిర్యానీ",
      badge: "భారీ విందు ప్రత్యేకత",
      tag: "సంప్రదాయ బాస్మతి / జీరక సాంబ",
      description: "తాజా పుదీనా, పెరుగు, చేతితో దంచిన మసాలాలతో రాత్రంతా ఊరబెట్టిన లేత మటన్‌ను కుంకుమపువ్వు మరియు పిండి సీల్‌తో దమ్ చేసిన రాయల్ బిర్యానీ.",
    },
    "coastal-prawns-biryani": {
      name: "కోస్తా రొయ్యల బిర్యానీ",
      badge: "కోస్తా ప్రత్యేకత",
      tag: "తాజా రొయ్యలతో తయారీ",
      description: "తాజా సముద్రపు రొయ్యలను వేయించిన ఉల్లిపాయలు, పచ్చిమిర్చి మరియు కోస్తా కొబ్బరి-మిరియాల మసాలాతో కలిపి పొడవైన బాస్మతి అన్నంతో వండినది.",
    },
    "traditional-chicken-dum-biryani": {
      name: "సంప్రదాయ చికెన్ దమ్ బిర్యానీ",
      badge: "ఎప్పటికీ అగ్రగామి",
      tag: "మిర్చి కా సాలన్ & రైతాతో వడ్డింపు",
      description: "లేత చికెన్‌ను అసలైన గుంటూరు మసాలాలు, వేయించిన ఉల్లిపాయలు మరియు స్వచ్ఛమైన దేశీ నెయ్యితో నిప్పులపై నిదానంగా దమ్ చేసినది.",
    },
    "chinthapandu-pulihora": {
      name: "చింతపండు పులిహోర & దద్దోజనం",
      badge: "దివ్య ప్రసాదం",
      tag: "శుభ పూజలు & వివాహాలకు ప్రత్యేకం",
      description: "చిక్కని పాత చింతపండు గుజ్జును నువ్వుల నూనె, పచ్చిమిర్చి, వేరుశనగలతో ఉడికించి, ఆలయ శైలి క్రీమీ దద్దోజనంతో వడ్డిస్తాము.",
    },
    "colostrum-junnu": {
      name: "స్వచ్ఛమైన జున్ను",
      badge: "అతిథుల ఫేవరెట్",
      tag: "స్వచ్ఛమైన జున్ను పాలు & మిరియాలు",
      description: "కేవలం స్వచ్ఛమైన ఆవు జున్ను పాలు, దంచిన నల్ల మిరియాలు మరియు ఆర్గానిక్ బెల్లంతో తయారుచేసిన నోట్లో కరిగిపోయే మధురమైన జున్ను.",
    },
    "kaju-bobbattu": {
      name: "కాజు బొబ్బట్లు (లైవ్ తవా)",
      badge: "వేడిగా తవాపై",
      tag: "తాటి/ఆర్గానిక్ బెల్లం & జీడిపప్పు",
      description: "జీడిపప్పు మరియు ఆర్గానిక్ బెల్లం పూర్ణంతో అతి పలుచగా చేసిన బొబ్బట్లను అతిథుల కళ్లముందే వేడి స్వచ్ఛమైన ఆవు నెయ్యితో కాల్చి వడ్డిస్తాము.",
    },
    "poornam-boorelu": {
      name: "పూర్ణం బూరెలు & బెల్లం జిలేబి",
      badge: "సంప్రదాయం",
      tag: "లైవ్ కౌంటర్ వేడి వడ్డింపు",
      description: "శనగపప్పు, బెల్లం పూర్ణంతో బంగారు వర్ణంలో వేయించిన బూరెలు మరియు లైవ్ కౌంటర్లో కరకరలాడే వేడి బెల్లం జిలేబి.",
    },
    "palleturu-bhojanam": {
      name: "పల్లెటూరు & పెళ్లి భోజనం",
      badge: "అరటి ఆకు విందు",
      tag: "సంపూర్ణ సంప్రదాయ భోజనం",
      description: "ఆంధ్ర ఆతిథ్యపు ఆత్మ: వేడి సోనా మసూరి అన్నం, ములక్కాడ గుంటూరు సాంబార్, బెండకాయ వేపుడు మరియు తాజా ఆవకాయతో సంపూర్ణ విందు.",
    },
    "stone-ground-pachallu": {
      name: "రోటి పచ్చళ్ళు & కారప్పొడులు",
      badge: "అసలైన రుచి",
      tag: "గోంగూర & కంది పొడి",
      description: "సంప్రదాయ గోంగూర పచ్చడి, టమోటా-మిర్చి పచ్చడి, బీరకాయ తొక్కుతో పాటు కమ్మని కంది పొడి, నల్ల కారం మరియు కరివేపాకు పొడి.",
    },
    "konda-perugu": {
      name: "కొండ పెరుగు (కుండ పెరుగు)",
      badge: "మట్టి కుండలో తోడు",
      tag: "చిక్కని స్వచ్ఛమైన గేదె పెరుగు",
      description: "మట్టి కుండలలో తోడుపెట్టిన స్వచ్ఛమైన చిక్కని గేదె పెరుగు—పులుపు లేకుండా క్రీమీ రుచితో భోజనానికి మధురమైన ముగింపునిస్తుంది.",
    },
  },
  hi: {
    "panasakaya-palav": {
      name: "पनसकाया पुलाव (कटहल पुलाव)",
      badge: "प्रसिद्ध विशेषता",
      tag: "विशेष गुंटूर रेसिपी",
      description: "कच्चे कटहल के कोमल टुकड़ों को घर के कुटे मसालों में मैरीनेट कर पुराने बासमती चावल के साथ दम पकाया जाता है। तेलुगु विवाह भोज का शाकाहारी गौरव।",
    },
    "avakaya-usirikaya-palav": {
      name: "आवकाया और उसिरिकाया पुलाव",
      badge: "आंध्र परंपरा",
      tag: "चटपटा व सुगंधित",
      description: "असली आम आवकाया अचार के तेल और सुगंधित मसालों को चावल के साथ पकाकर, जंगली आंवला (उसिरिकाया) पुलाव के संग परोसा जाने वाला अद्वितीय व्यंजन।",
    },
    "guntur-mutton-biryani": {
      name: "गुंटूर दम मटन बिरयानी",
      badge: "भव्य भोज विशेष",
      tag: "पारंपरिक बासमती / जीरा सांबा",
      description: "ताजे पुदीने, दही और हाथ से कुटे मसालों में रात भर मैरीनेट किए गए कोमल मटन को केसर के साथ आटे की सील में धीमी आंच पर दम किया जाता है।",
    },
    "coastal-prawns-biryani": {
      name: "तटीय झींगा (रोय्याला) बिरयानी",
      badge: "तटीय व्यंजन",
      tag: "ताजी समुद्री झींगा तैयारी",
      description: "ताजे झींगों को भुने प्याज, हरी मिर्च और तटीय नारियल-काली मिर्च मसाले में भूनकर लंबे दाने वाले पुलाव के साथ परतदार पकाया जाता है।",
    },
    "traditional-chicken-dum-biryani": {
      name: "पारंपरिक चिकन दम बिरयानी",
      badge: "सदाबहार क्लासिक",
      tag: "मिर्ची का सालन और रायता के साथ",
      description: "असली गुंटूर मसालों, तले प्याज और शुद्ध देसी घी के साथ धीमी कोयले की आंच पर पकाया गया कोमल दम चिकन बिरयानी।",
    },
    "chinthapandu-pulihora": {
      name: "चिंतापांडू पुलिहोरा और दद्दोजनम",
      badge: "दिव्य प्रसादम",
      tag: "शुभ पूजा व विवाह विशेष",
      description: "गाढ़ी इमली के गूदे को तिल के तेल, हरी मिर्च व भुनी मूंगफली के साथ पकाकर, मंदिर शैली के क्रीमी दही चावल के संग परोसा जाता है।",
    },
    "colostrum-junnu": {
      name: "शुद्ध कोलोस्ट्रम जुन्नू (खरीस)",
      badge: "ग्राहक पसंदीदा",
      tag: "ताजे गाय के दूध व काली मिर्च से",
      description: "केवल शुद्ध गाय के कोलोस्ट्रम दूध, कुटी काली मिर्च और प्राकृतिक गुड़ से निर्मित। मुंह में घुल जाने वाला मखमली और पारंपरिक स्वाद।",
    },
    "kaju-bobbattu": {
      name: "काजू बोब्बत्तू (लाइव तवा)",
      badge: "तवे पर ताजा गर्म",
      tag: "जैविक गुड़ और काजू",
      description: "काजू और शुद्ध गुड़ की भरावन वाली बेहद पतली मीठी रोटियां, जिन्हें मेहमानों के सामने शुद्ध देसी घी डालकर लाइव तवे पर सेका जाता है।",
    },
    "poornam-boorelu": {
      name: "पूर्णम बूरेलु और गुड़ जलेबी",
      badge: "पारंपरिक",
      tag: "लाइव काउंटर गर्मागर्म सेवा",
      description: "चना दाल और गुड़ की भरावन वाले सुनहरे तले बूरेलु, साथ में लाइव काउंटर पर तैयार कुरकुरी गुड़ की जलेबियां।",
    },
    "palleturu-bhojanam": {
      name: "पल्लेतूरू और पेलि भोजनम",
      badge: "केले के पत्ते की दावत",
      tag: "संपूर्ण पारंपरिक भोज",
      description: "आंध्र भोजन की आत्मा: भाप निकलता सोना मसूरी चावल, सहजन वाला गुंटूर सांभर, भिंडी फ्राई और ताजा आवकाया अचार।",
    },
    "stone-ground-pachallu": {
      name: "सिलबट्टे की चटनी (रोटी पचड़ू) व पोड़ी",
      badge: "असली स्वाद",
      tag: "गोंगुरा और कंदी पोड़ी",
      description: "पारंपरिक गोंगुरा पचड़ी, टमाटर-मिर्च चटनी, तुरई पचड़ी के साथ स्वादिष्ट कंदी पोड़ी, नल्ला कारम और करी पत्ता पोड़ी।",
    },
    "konda-perugu": {
      name: "कोंडा पेरुगु (मिट्टी के घड़े की दही)",
      badge: "मटके में जमी",
      tag: "गाढ़ी मलाईदार भैंस की दही",
      description: "मिट्टी के बर्तनों में जमाई गई शुद्ध फुल-फैट दही—बिना खटास के गाढ़ी व मलाईदार, जो शाही भोज को मधुर समापन देती है।",
    },
  },
  ta: {
    "panasakaya-palav": {
      name: "பனசகாயா புலாவ் (பலாக்காய்)",
      badge: "புகழ்பெற்ற சிறப்பு",
      tag: "சிறப்பு குண்டூர் செய்முறை",
      description: "இளம்பலாக்காய் துண்டுகளை வீட்டு மசாலாக்களில் ஊறவைத்து பழைய பாசுமதி அரிசியுடன் தம் செய்து சமைக்கப்பட்ட தெலுங்கு சைவத் திருமண விருந்தின் மகுடம்.",
    },
    "avakaya-usirikaya-palav": {
      name: "ஆவக்காய் & நெல்லிக்காய் புலாவ்",
      badge: "ஆந்திர பாரம்பரியம்",
      tag: "புளிப்பும் நறுமணமும்",
      description: "பாரம்பரிய மாங்காய் ஆவக்காய் எண்ணெய் மற்றும் நறுமண மசாலா சாதத்துடன் காட்டு நெல்லிக்காய் புலாவை இணைக்கும் தனித்துவமான உணவு.",
    },
    "guntur-mutton-biryani": {
      name: "குண்டூர் தம் மட்டன் பிரியாணி",
      badge: "பெருவிருந்து நாயகன்",
      tag: "சீரக சம்பா / பாசுமதி",
      description: "புதிய புதினா, தயிர் மற்றும் கை இடித்த மசாலாக்களில் இரவு முழுவதும் ஊறவைத்த இளம் ஆட்டிறைச்சியுடன் குங்குமப்பூ சேர்த்து தம் செய்யப்பட்ட பிரியாணி.",
    },
    "coastal-prawns-biryani": {
      name: "கடலோர இறால் பிரியாணி",
      badge: "கடலோரச் சிறப்பு",
      tag: "புதிய கடல் இறால் தயாரிப்பு",
      description: "புதிய கடல் இறால்களைச் சின்ன வெங்காயம், பச்சை மிளகாய் மற்றும் தேங்காய்-மிளகு மசாலாவில் வதக்கி நீள அரிசி புலாவுடன் சமைத்தது.",
    },
    "traditional-chicken-dum-biryani": {
      name: "பாரம்பரிய சிக்கன் தம் பிரியாணி",
      badge: "என்றும் விருப்பம்",
      tag: "மிர்ச்சி கா சாலன் & ரைதாவுடன்",
      description: "அசல் குண்டூர் மசாலாக்கள், பொரித்த வெங்காயம் மற்றும் தூய தேசி நெய்யுடன் கரித் தணலில் மெதுவாக தம் செய்யப்பட்ட சிக்கன் பிரியாணி.",
    },
    "chinthapandu-pulihora": {
      name: "புளியோதரை & தயிர் சாதம்",
      badge: "தெய்வீகப் பிரசாதம்",
      tag: "சுப பூஜைகள் & திருமணங்கள்",
      description: "நல்லெண்ணெய், பச்சை மிளகாய் மற்றும் வறுத்த வேர்க்கடலையுடன் சமைத்த கெட்டிப் புளியோதரையும், கோவில் சுவை தாளித்த தயிர் சாதமும்.",
    },
    "colostrum-junnu": {
      name: "சுத்தமான சீம்பால் ஜுன்னு",
      badge: "விருந்தினர் விருப்பம்",
      tag: "புதிய பசு சீம்பால் & மிளகு",
      description: "தூய பசு சீம்பால், இடித்த கருமிளகு மற்றும் சுத்தமான வெல்லத்துடன் தயாரிக்கப்படும் வாயில் கரையும் பாரம்பரிய இனிப்பு.",
    },
    "kaju-bobbattu": {
      name: "காஜு பொப்பற்று (நேரடி தவா)",
      badge: "தவாவில் சூடாக",
      tag: "இயற்கை வெல்லம் & முந்திரி",
      description: "முந்திரி மற்றும் வெல்லப் பூரணத்தை மெல்லிய மாவில் வைத்து விருந்தினர்கள் முன் தூய நெய்யில் சுடச்சுடத் தவாவில் சுட்டுப் பரிமாறப்படுவது.",
    },
    "poornam-boorelu": {
      name: "பூர்ணம் பூரெலு & வெல்லம் ஜிலேபி",
      badge: "பாரம்பரியம்",
      tag: "நேரடி கவுண்டர் சூடான சேவை",
      description: "கடலைப்பருப்பு-வெல்லப் பூரணம் கொண்ட பொன்னிற பூரெலுடன் நேரடி கவுண்டரில் தயாராகும் மொறுமொறுப்பான வெல்லம் ஜிலேபி.",
    },
    "palleturu-bhojanam": {
      name: "கிராமிய & திருமண விருந்து",
      badge: "வாழை இலை விருந்து",
      tag: "முழுமையான பாரம்பரிய உணவு",
      description: "சூடான சோனா மசூரி சாதம், முருங்கைக்காய் குண்டூர் சாம்பார், வெண்டைக்காய் வறுவல் மற்றும் புதிய ஆவக்காய் அடங்கிய நிறைவான விருந்து.",
    },
    "stone-ground-pachallu": {
      name: "அம்மியில் அரைத்த துவையல்கள் & பொடிகள்",
      badge: "அசல் சுவை",
      tag: "கோங்குரா & கந்தி பொடி",
      description: "கோங்குரா துவையல், தக்காளி-மிளகாய் துவையல், பீர்க்கங்காய் தொக்குடன் கந்தி பொடி, நல்ல காரம் மற்றும் கறிவேப்பிலைப் பொடி.",
    },
    "konda-perugu": {
      name: "மண்பானை கெட்டித் தயிர்",
      badge: "மண்பானையில் உறைந்தது",
      tag: "புளிப்பில்லாத எருமைத் தயிர்",
      description: "மண் பானைகளில் உறைவைத்த புளிப்பில்லாத, கிரீமி சுவையுடைய கெட்டித் தயிர் உங்கள் விருந்துக்கு இனிய நிறைவைத் தருகிறது.",
    },
  },
  ml: {
    "panasakaya-palav": {
      name: "പനസകായ പുലാവ് (ചക്ക പുലാവ്)",
      badge: "പ്രശസ്ത സ്പെഷ്യൽ",
      tag: "പ്രത്യേക ഗുണ്ടൂർ പാചകരീതി",
      description: "ഇളം ചക്കക്കഷണങ്ങൾ വീട്ടിലുണ്ടാക്കിയ മസാലകളിൽ പുരട്ടി പഴകിയ ബസുമതി അരിക്കൊപ്പം ദം ചെയ്തെടുത്ത തെലുങ്ക് സസ്യ വിവാഹ സദ്യയിലെ രാജാവ്.",
    },
    "avakaya-usirikaya-palav": {
      name: "ആവക്കായ & നെല്ലിക്ക പുലാവ്",
      badge: "ആന്ധ്ര പാരമ്പര്യം",
      tag: "പുളിയും സുഗന്ധവും",
      description: "പരമ്പരാഗത മാങ്ങാ ആവക്കായ എണ്ണയും സുഗന്ധവ്യഞ്ജനങ്ങളും നെല്ലിക്ക പുലാവുമായി ചേരുന്ന അതുല്യ വിഭവം.",
    },
    "guntur-mutton-biryani": {
      name: "ഗുണ്ടൂർ ദം മട്ടൺ ബിരിയാണി",
      badge: "മഹാസദ്യയിലെ താരം",
      tag: "ജീരകസാല / ബസുമതി",
      description: "പുതിനയും തൈരും കൈകൊണ്ട് ഇടിച്ച മസാലകളും പുരട്ടി രാത്രി മുഴുവൻ വെച്ച ഇളം ആട്ടിറച്ചി കുങ്കുമപ്പൂവ് ചേർത്ത് ദം ചെയ്തത്.",
    },
    "coastal-prawns-biryani": {
      name: "തീരദേശ ചെമ്മീൻ ബിരിയാണി",
      badge: "തീരദേശ വിഭവം",
      tag: "ഫ്രഷ് കടൽ ചെമ്മീൻ",
      description: "ചെറിയ ഉള്ളിയും പച്ചമുളകും തേങ്ങ-കുരുമുളക് മസാലയും ചേർത്ത് വഴറ്റിയ ചെമ്മീൻ നീളൻ ബസുമതി ചോറിനൊപ്പം പാകം ചെയ്തത്.",
    },
    "traditional-chicken-dum-biryani": {
      name: "പരമ്പരാഗത ചിക്കൻ ദം ബിരിയാണി",
      badge: "എക്കാലത്തെയും പ്രിയപ്പെട്ടത്",
      tag: "മിർച്ചി കാ സാലൻ & റൈത്തയോടൊപ്പം",
      description: "തനി ഗുണ്ടൂർ മസാലകളും വറുത്ത ഉള്ളിയും ശുദ്ധമായ നാടൻ നെയ്യും ചേർത്ത് കനലിൽ സാവധാനം ദം ചെയ്ത ചിക്കൻ ബിരിയാണി.",
    },
    "chinthapandu-pulihora": {
      name: "പുളിഹോര & തൈര് സാദം (ദദ്ദോജനം)",
      badge: "ദിവ്യ പ്രസാദം",
      tag: "ശുഭ പൂജകൾക്കും വിവാഹങ്ങൾക്കും",
      description: "എള്ളെണ്ണയും പച്ചമുളകും വറുത്ത നിലക്കടലയും ചേർത്ത് വരട്ടിയ പുളിഹോരയും ക്ഷേത്ര ശൈലിയിലുള്ള ക്രീമി തൈര് സാദവും.",
    },
    "colostrum-junnu": {
      name: "ശുദ്ധമായ കൊളസ്ട്രം ജുന്നു",
      badge: "അതിഥികളുടെ പ്രിയപ്പെട്ടത്",
      tag: "പശുവിൻ കന്നിപ്പാലും കുരുമുളകും",
      description: "ശുദ്ധമായ പശുവിൻ കന്നിപ്പാലും ചതച്ച കുരുമുളകും നാടൻ ശർക്കരയും ചേർത്ത് തയ്യാറാക്കിയ വായിൽ അലിഞ്ഞുപോകുന്ന മധുര പലഹാരം.",
    },
    "kaju-bobbattu": {
      name: "കാജു ബൊബ്ബട്ടു (ലൈവ് തവ)",
      badge: "തവയിൽ ചൂടോടെ",
      tag: "ഓർഗാനിക് ശർക്കരയും കശുവണ്ടിയും",
      description: "കശുവണ്ടിയും ശർക്കരയും നിറച്ച നേർത്ത മധുര റൊട്ടികൾ അതിഥികൾക്ക് മുന്നിൽ ശുദ്ധമായ നെയ്യൊഴിച്ച് ചുട്ടെടുക്കുന്നു.",
    },
    "poornam-boorelu": {
      name: "പൂർണം ബൂരെലു & ശർക്കര ജിലേബി",
      badge: "പാരമ്പര്യം",
      tag: "ലൈവ് കൗണ്ടർ ചൂടോടെ വിളമ്പൽ",
      description: "കടലപ്പരിപ്പും ശർക്കരയും നിറച്ച് പൊരിച്ച ബൂരെലുവും ലൈവ് കൗണ്ടറിൽ തയ്യാറാക്കുന്ന മൊരിഞ്ഞ ശർക്കര ജിലേബിയും.",
    },
    "palleturu-bhojanam": {
      name: "നാടൻ & വിവാഹ സദ്യ (പെല്ലി ഭോജനം)",
      badge: "വാഴയില സദ്യ",
      tag: "സമ്പൂർണ്ണ പരമ്പരാഗത സദ്യ",
      description: "ചൂടുള്ള സോന മസൂരി ചോറും മുരിങ്ങക്കായ ഗുണ്ടൂർ സാമ്പാറും വെണ്ടയ്ക്ക മെഴുക്കുപുരട്ടിയും ഫ്രഷ് ആവക്കായും ചേർന്ന സദ്യ.",
    },
    "stone-ground-pachallu": {
      name: "അമ്മിയിലരച്ച ചമ്മന്തികളും പൊടികളും",
      badge: "തനത് രുചി",
      tag: "ഗോംഗൂര & കന്ദി പൊടി",
      description: "ഗോംഗൂര ചമ്മന്തി, തക്കാളി-മുളക് ചമ്മന്തി, പീച്ചിങ്ങ ചമ്മന്തി എന്നിവയ്ക്കൊപ്പം കന്ദി പൊടി, നല്ല കാരം, കറിവേപ്പില പൊടി.",
    },
    "konda-perugu": {
      name: "മൺകലത്തിലെ കട്ടത്തൈര് (കൊണ്ട പെരുഗു)",
      badge: "മൺകലത്തിൽ ഉറയൊഴിച്ചത്",
      tag: "പുളിയില്ലാത്ത എരുമത്തൈര്",
      description: "മൺകലങ്ങളിൽ ഉറയൊഴിച്ച പുളിയില്ലാത്ത കട്ടിയുള്ള എരുമത്തൈര് നിങ്ങളുടെ സദ്യയ്ക്ക് ഏറ്റവും മനോഹരമായ സമാപനം നൽകുന്നു.",
    },
  },
  kn: {
    "panasakaya-palav": {
      name: "ಪನಸಕಾಯ ಪಲಾವ್ (ಹಲಸಿನಕಾಯಿ ಪಲಾವ್)",
      badge: "ಪ್ರಸಿದ್ಧ ವಿಶೇಷತೆ",
      tag: "ವಿಶೇಷ ಗುಂಟೂರು ರೆಸಿಪಿ",
      description: "ಎಳೆ ಹಲಸಿನಕಾಯಿ ತುಂಡುಗಳನ್ನು ಮನೆಮಸಾಲೆಗಳಲ್ಲಿ ನೆನೆಸಿ ಹಳೆಯ ಬಾಸ್ಮತಿ ಅಕ್ಕಿಯೊಂದಿಗೆ ದಮ್ ಮಾಡಿ ಬೇಯಿಸಿದ ತೆಲುಗು ಸಸ್ಯಾಹಾರಿ ವಿವಾಹ ಭೋಜನದ ಕಿರೀಟ.",
    },
    "avakaya-usirikaya-palav": {
      name: "ಆವಕಾಯ & ನೆಲ್ಲಿಕಾಯಿ ಪಲಾವ್",
      badge: "ಆಂಧ್ರ ಸಂಪ್ರದಾಯ",
      tag: "ಹುಳಿ & ಸುವಾಸನೆಭರಿತ",
      description: "ಸಾಂಪ್ರದಾಯಿಕ ಮಾವಿನ ಆವಕಾಯ ಎಣ್ಣೆ ಮತ್ತು ಸುಗಂಧ ಮಸಾಲಾ ಅನ್ನದೊಂದಿಗೆ ಕಾಡು ನೆಲ್ಲಿಕಾಯಿ ಪಲಾವ್ ಸೇರಿದ ಅಪೂರ್ವ ಭಕ್ಷ್ಯ.",
    },
    "guntur-mutton-biryani": {
      name: "ಗುಂಟೂರು ದಮ್ ಮಟನ್ ಬಿರಿಯಾನಿ",
      badge: "ಮಹಾಭೋಜನದ ತಾರೆ",
      tag: "ಜೀರಿಗೆ ಸಾಂಬಾ / ಬಾಸ್ಮತಿ",
      description: "ತಾಜಾ ಪುದೀನ, ಮೊಸರು ಮತ್ತು ಕೈಯಲ್ಲಿ ಕುಟ್ಟಿದ ಮಸಾಲೆಗಳಲ್ಲಿ ರಾತ್ರಿ ಇಡೀ ನೆನೆಸಿದ ಮಟನ್ ಅನ್ನು ಕೇಸರಿಯೊಂದಿಗೆ ದಮ್ ಮಾಡಿದ ಬಿರಿಯಾನಿ.",
    },
    "coastal-prawns-biryani": {
      name: "ಕರಾವಳಿ ಸೀಗಡಿ ಬಿರಿಯಾನಿ",
      badge: "ಕರಾವಳಿ ವಿಶೇಷ",
      tag: "ತಾಜಾ ಸಮುದ್ರ ಸೀಗಡಿ",
      description: "ತಾಜಾ ಸೀಗಡಿಗಳನ್ನು ಹುರಿದ ಈರುಳ್ಳಿ, ಹಸಿಮೆಣಸು ಮತ್ತು ತೆಂಗಿನಕಾಯಿ-ಮೆಣಸು ಮಸಾಲೆಯೊಂದಿಗೆ ಬಾಸ್ಮತಿ ಅನ್ನದಲ್ಲಿ ಬೇಯಿಸಿದ ಬಿರಿಯಾನಿ.",
    },
    "traditional-chicken-dum-biryani": {
      name: "ಸಾಂಪ್ರದಾಯಿಕ ಚಿಕನ್ ದಮ್ ಬಿರಿಯಾನಿ",
      badge: "ಸದಾಕಾಲದ ಮೆಚ್ಚಿನದು",
      tag: "ಮಿರ್ಚಿ ಕಾ ಸಾಲನ್ & ರೈತಾದೊಂದಿಗೆ",
      description: "ನಿಜವಾದ ಗುಂಟೂರು ಮಸಾಲೆಗಳು, ಹುರಿದ ಈರುಳ್ಳಿ ಮತ್ತು ಶುದ್ಧ ದೇಸಿ ತುಪ್ಪದೊಂದಿಗೆ ನಿಧಾನವಾಗಿ ದಮ್ ಮಾಡಿದ ಚಿಕನ್ ಬಿರಿಯಾನಿ.",
    },
    "chinthapandu-pulihora": {
      name: "ಹುಣಸೆಹಣ್ಣಿನ ಪುಳಿಯೋಗರೆ & ದದ್ದೋಜನಂ",
      badge: "ದಿವ್ಯ ಪ್ರಸಾದ",
      tag: "ಶುಭ ಪೂಜೆ & ವಿವಾಹಗಳಿಗೆ",
      description: "ಎಳ್ಳೆಣ್ಣೆ, ಹಸಿಮೆಣಸು ಮತ್ತು ಹುರಿದ ಕಡಲೆಕಾಯಿಯೊಂದಿಗೆ ಮಾಡಿದ ಗಟ್ಟಿ ಪುಳಿಯೋಗರೆ ಮತ್ತು ದೇವಸ್ಥಾನ ಶೈಲಿಯ ಮೊಸರನ್ನ.",
    },
    "colostrum-junnu": {
      name: "ಶುದ್ಧ ಜುನ್ನು (ಗಿಣ್ಣು)",
      badge: "ಅತಿಥಿಗಳ ಮೆಚ್ಚಿನದು",
      tag: "ಶುದ್ಧ ಗಿಣ್ಣಿನ ಹಾಲು & ಮೆಣಸು",
      description: "ಶುದ್ಧ ಹಸುವಿನ ಗಿಣ್ಣಿನ ಹಾಲು, ಕುಟ್ಟಿದ ಕರಿಮೆಣಸು ಮತ್ತು ಸಾವಯವ ಬೆಲ್ಲದಿಂದ ತಯಾರಿಸಿದ ಬಾಯಲ್ಲಿ ಕರಗುವ ಸಿಹಿತಿಂಡಿ.",
    },
    "kaju-bobbattu": {
      name: "ಕಾಜು ಬೊಬ್ಬಟ್ಟು (ಲೈವ್ ತವಾ)",
      badge: "ತವಾದಲ್ಲಿ ಬಿಸಿಯಾಗಿ",
      tag: "ಸಾವಯವ ಬೆಲ್ಲ & ಗೋಡಂಬಿ",
      description: "ಗೋಡಂಬಿ ಮತ್ತು ಬೆಲ್ಲದ ಹೂರಣದೊಂದಿಗೆ ತೆಳ್ಳಗೆ ಮಾಡಿದ ಹೋಳಿಗೆಗಳನ್ನು ಅತಿಥಿಗಳ ಮುಂದೆ ಶುದ್ಧ ತುಪ್ಪದಲ್ಲಿ ಬಿಸಿಯಾಗಿ ಬೇಯಿಸಿ ಬಡಿಸಲಾಗುತ್ತದೆ.",
    },
    "poornam-boorelu": {
      name: "ಪೂರ್ಣಂ ಬೂರೆಲು & ಬೆಲ್ಲದ ಜಿಲೇಬಿ",
      badge: "ಸಾಂಪ್ರದಾಯಿಕ",
      tag: "ಲೈವ್ ಕೌಂಟರ್ ಬಿಸಿ ಸೇವೆ",
      description: "ಕಡಲೆಬೇಳೆ-ಬೆಲ್ಲದ ಹೂರಣದ ಚಿನ್ನದ ಬಣ್ಣದ ಬೂರೆಲು ಮತ್ತು ಲೈವ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ತಯಾರಾದ ಗರಿಗರಿಯಾದ ಬೆಲ್ಲದ ಜಿಲೇಬಿ.",
    },
    "palleturu-bhojanam": {
      name: "ಗ್ರಾಮೀಣ & ವಿವಾಹ ಭೋಜನ (ಪೆಲ್ಲಿ ಭೋಜನಂ)",
      badge: "ಬಾಳೆ ಎಲೆ ಊಟ",
      tag: "ಸಂಪೂರ್ಣ ಸಾಂಪ್ರದಾಯಿಕ ಭೋಜನ",
      description: "ಬಿಸಿ ಸೋನಾ ಮಸೂರಿ ಅನ್ನ, ನುಗ್ಗೆಕಾಯಿ ಗುಂಟೂರು ಸಾಂಬಾರ್, ಬೆಂಡೆಕಾಯಿ ಫ್ರೈ ಮತ್ತು ತಾಜಾ ಆವಕಾಯದೊಂದಿಗೆ ಪೂರ್ಣ ಭೋಜನ.",
    },
    "stone-ground-pachallu": {
      name: "ಒರಳಿನ ಚಟ್ನಿಗಳು & ಪುಡಿಗಳು",
      badge: "ನಿಜವಾದ ರುಚಿ",
      tag: "ಗೋಂಗೂರಾ & ಕಂದಿ ಪುಡಿ",
      description: "ಗೋಂಗೂರಾ ಪಚ್ಚಡಿ, ಟೊಮೆಟೊ-ಮೆಣಸಿನ ಚಟ್ನಿ, ಹೀರೆಕಾಯಿ ತೊಕ್ಕಿನೊಂದಿಗೆ ಕಂದಿ ಪುಡಿ, ನಲ್ಲ ಕಾರಂ ಮತ್ತು ಕರಿಬೇವಿನ ಪುಡಿ.",
    },
    "konda-perugu": {
      name: "ಮಡಿಕೆ ಗಟ್ಟಿ ಮೊಸರು (ಕೊಂಡ ಪೆರುಗು)",
      badge: "ಮಡಿಕೆಯಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟಿದ್ದು",
      tag: "ಹುಳಿಯಿಲ್ಲದ ಎಮ್ಮೆ ಮೊಸರು",
      description: "ಮಣ್ಣಿನ ಮಡಿಕೆಗಳಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟಿಸಿದ ಶುದ್ಧ ಗಟ್ಟಿ ಮೊಸರು ನಿಮ್ಮ ಭೋಜನಕ್ಕೆ ಸಿಹಿಯಾದ ಮುಕ್ತಾಯ ನೀಡುತ್ತದೆ.",
    },
  },
};

const occasionI18n: Record<Exclude<Language, 'en'>, Record<string, OccasionI18n>> = {
  te: {
    marriages: {
      title: "భవ్యమైన వివాహాలు & రిసెప్షన్ విందులు",
      desc: "సంపూర్ణ ముహూర్తపు అల్పాహారం, అరటి ఆకుపై రాయల్ మధ్యాహ్న భోజనం, సాయంత్రం లైవ్ కౌంటర్ స్నాక్స్ మరియు రిసెప్షన్ విందు.",
      guests: "200 నుండి 10,000+ అతిథులు",
    },
    gruhapravesam: {
      title: "గృహప్రవేశం & వాస్తు పూజలు",
      desc: "శుభప్రదమైన ఉదయం టిఫిన్లు, సత్యనారాయణ వ్రత ప్రసాదం మరియు స్వచ్ఛమైన నెయ్యితో సంప్రదాయ పంతి భోజనం.",
      guests: "50 నుండి 1,000 అతిథులు",
    },
    sreemantham: {
      title: "శ్రీమంతం & బారసాల వేడుకలు",
      desc: "ప్రత్యేక శ్రద్ధతో వండిన పోషక వంటకాలు, 5 రకాల సంప్రదాయ చిత్రాన్నాలు మరియు స్వచ్ఛమైన జున్ను.",
      guests: "50 నుండి 500 అతిథులు",
    },
    upanayanam: {
      title: "ఉపనయనం & ధోతీ / ఓణీల వేడుకలు",
      desc: "వేద శాస్త్ర నియమాలకు అనుగుణంగా సాత్విక వంటలు, స్వచ్ఛమైన నెయ్యి మిఠాయిలు మరియు సంప్రదాయ స్వీట్ బాక్సులు.",
      guests: "100 నుండి 800 అతిథులు",
    },
    annadanam: {
      title: "అన్నదానం & తీర్థ మహోత్సవాలు",
      desc: "ఆలయ ఉత్సవాలు, ట్రస్టులు మరియు సేవా కార్యక్రమాల కోసం అపారమైన శుభ్రతతో నిరంతర భారీ వంట ఏర్పాట్లు.",
      guests: "500 నుండి 25,000+ అతిథులు",
    },
    corporate: {
      title: "కార్పొరేట్ సదస్సులు & మహాసభలు",
      desc: "క్రమశిక్షణ, వేగవంతమైన భారీ వడ్డింపు, వీఐపీ బఫే ఏర్పాట్లు మరియు సమయానికి మీల్స్ బాక్స్‌ల సరఫరా.",
      guests: "100 నుండి 15,000+ అతిథులు",
    },
  },
  hi: {
    marriages: {
      title: "भव्य विवाह और रिसेप्शन भोज",
      desc: "संपूर्ण वैवाहिक नाश्ता, केले के पत्ते पर शाही मुहूर्त दोपहर का भोजन, शाम के लाइव स्नैक्स और भव्य रिसेप्शन दावत।",
      guests: "200 से 10,000+ अतिथि",
    },
    gruhapravesam: {
      title: "गृहप्रवेश और वास्तु पूजा समारोह",
      desc: "शुभ प्रातःकालीन नाश्ता, सत्यनारायण व्रत प्रसादम और शुद्ध घी के साथ पारंपरिक पंगत भोजन।",
      guests: "50 से 1,000 अतिथि",
    },
    sreemantham: {
      title: "सीमंतम और नामकरण (बारसाला) समारोह",
      desc: "विशेष सावधानी से बने पौष्टिक व्यंजन, 5 प्रकार के पारंपरिक चावल व्यंजन और शुद्ध कोलोस्ट्रम जुन्नू।",
      guests: "50 से 500 अतिथि",
    },
    upanayanam: {
      title: "उपनयन और धोती / हाफ-साड़ी समारोह",
      desc: "वैदिक विधि के अनुरूप सात्विक रसोई, शुद्ध घी के पारंपरिक पकवान और शुभ मिठाई बॉक्स।",
      guests: "100 से 800 अतिथि",
    },
    annadanam: {
      title: "अन्नदानम और पावन महोत्सव",
      desc: "मंदिर उत्सवों, ट्रस्टों और सामुदायिक सेवा आयोजनों के लिए संपूर्ण स्वच्छता के साथ निरंतर महाभोज व्यवस्था।",
      guests: "500 से 25,000+ अतिथि",
    },
    corporate: {
      title: "कॉर्पोरेट सम्मेलन और विशाल जनसभाएं",
      desc: "पूर्ण अनुशासन, तेज़ गति से विशाल सेवा, वीआईपी बुफे और समय पर मील-बॉक्स वितरण।",
      guests: "100 से 15,000+ अतिथि",
    },
  },
  ta: {
    marriages: {
      title: "பிரம்மாண்ட திருமணங்கள் & வரவேற்பு விருந்துகள்",
      desc: "முகூர்த்தக் காலை உணவு, வாழை இலை மதிய விருந்து, மாலை நேரடி கவுண்டர் சிற்றுண்டிகள் மற்றும் வரவேற்பு விருந்து.",
      guests: "200 முதல் 10,000+ விருந்தினர்கள்",
    },
    gruhapravesam: {
      title: "கிரகப்பிரவேசம் & வாஸ்து பூஜைகள்",
      desc: "சுப காலை சிற்றுண்டி, சத்யநாராயண விரத பிரசாதம் மற்றும் தூய நெய்யுடன் கூடிய பாரம்பரிய பந்தி விருந்து.",
      guests: "50 முதல் 1,000 விருந்தினர்கள்",
    },
    sreemantham: {
      title: "வளைகாப்பு & தொட்டில் விழாக்கள்",
      desc: "பிரத்யேக சத்தான உணவுகள், 5 வகை பாரம்பரிய சித்ரான்னங்கள் மற்றும் சுத்தமான சீம்பால் ஜுன்னு.",
      guests: "50 முதல் 500 விருந்தினர்கள்",
    },
    upanayanam: {
      title: "உபநயனம் & வேட்டி / தாவணி விழாக்கள்",
      desc: "வேத முறைப்படி சமைத்த சாத்வீக உணவுகள், தூய நெய் பலகாரங்கள் மற்றும் இனிப்புப் பெட்டிகள்.",
      guests: "100 முதல் 800 விருந்தினர்கள்",
    },
    annadanam: {
      title: "அன்னதானம் & ஆலய மகோத்ஸவங்கள்",
      desc: "ஆலயத் திருவிழாக்கள், அறக்கட்டளைகள் மற்றும் சமூக சேவை நிகழ்வுகளுக்கான மிக உயர்ந்த தூய்மையுடன் கூடிய தொடர் சமையல்.",
      guests: "500 முதல் 25,000+ விருந்தினர்கள்",
    },
    corporate: {
      title: "கார்ப்பரேட் மாநாடுகள் & பொதுக்கூட்டங்கள்",
      desc: "நேர்த்தியான சேவை, விரைவான பெருவிருந்து பரிமாற்றம், VIP பஃபே மற்றும் சரியான நேரத்தில் உணவுப் பெட்டிகள்.",
      guests: "100 முதல் 15,000+ விருந்தினர்கள்",
    },
  },
  ml: {
    marriages: {
      title: "മഹാ വിവാഹങ്ങളും റിസപ്ഷൻ സദ്യകളും",
      desc: "മുഹൂർത്ത പ്രഭാതഭക്ഷണം, വാഴയിലയിൽ ഉച്ചഭക്ഷണം, വൈകുന്നേരത്തെ ലൈവ് കൗണ്ടർ ലഘുഭക്ഷണങ്ങൾ, വിഭവസമൃദ്ധമായ റിസപ്ഷൻ സദ്യ.",
      guests: "200 മുതൽ 10,000+ അതിഥികൾ",
    },
    gruhapravesam: {
      title: "ഗൃഹപ്രവേശം & വാസ്തു പൂജകൾ",
      desc: "ശുഭകരമായ പ്രഭാതഭക്ഷണം, സത്യനാരായണ വ്രത പ്രസാദം, ശുദ്ധമായ നെയ്യ് ചേർത്ത പരമ്പരാഗത പന്തി സദ്യ.",
      guests: "50 മുതൽ 1,000 അതിഥികൾ",
    },
    sreemantham: {
      title: "സീമന്തം & പേരിടൽ ചടങ്ങുകൾ",
      desc: "പ്രത്യേക ശ്രദ്ധയോടെ തയ്യാറാക്കിയ പോഷകസമൃദ്ധമായ വിഭവങ്ങൾ, 5 തരം പരമ്പരാഗത ചോറുകൾ, ശുദ്ധമായ ജുന്നു.",
      guests: "50 മുതൽ 500 അതിഥികൾ",
    },
    upanayanam: {
      title: "ഉപനയനം & മുണ്ട് / ദാവണി ചടങ്ങുകൾ",
      desc: "വൈദിക ആചാരപ്രകാരമുള്ള സാത്വിക പാചകം, ശുദ്ധമായ നെയ്യ് പലഹാരങ്ങൾ, മധുരപലഹാര പെട്ടികൾ.",
      guests: "100 മുതൽ 800 അതിഥികൾ",
    },
    annadanam: {
      title: "അന്നദാനം & ക്ഷേത്ര മഹോത്സവങ്ങൾ",
      desc: "ക്ഷേത്രോത്സവങ്ങൾ, ട്രസ്റ്റുകൾ, സാമൂഹിക സേവന ചടങ്ങുകൾ എന്നിവയ്ക്കായി തികഞ്ഞ ശുചിത്വത്തോടെയുള്ള തുടർച്ചയായ പാചകം.",
      guests: "500 മുതൽ 25,000+ അതിഥികൾ",
    },
    corporate: {
      title: "കോർപ്പറേറ്റ് സമ്മേളനങ്ങളും പൊതുസമ്മേളനങ്ങളും",
      desc: "അച്ചടക്കം, അതിവേഗ സേവനം, വിഐപി ബുഫെ, കൃത്യസമയത്തുള്ള മീൽ-ബോക്സ് വിതരണം.",
      guests: "100 മുതൽ 15,000+ അതിഥികൾ",
    },
  },
  kn: {
    marriages: {
      title: "ಭವ್ಯ ವಿವಾಹಗಳು & ರಿಸೆಪ್ಷನ್ ಔತಣಕೂಟಗಳು",
      desc: "ಸಂಪೂರ್ಣ ಮುಹೂರ್ತದ ಉಪಾಹಾರ, ಬಾಳೆ ಎಲೆಯ ಮಧ್ಯಾಹ್ನದ ಭೋಜನ, ಸಂಜೆಯ ಲೈವ್ ಕೌಂಟರ್ ಸ್ನ್ಯಾಕ್ಸ್ ಮತ್ತು ರಿಸೆಪ್ಷನ್ ಔತಣಕೂಟ.",
      guests: "200 ರಿಂದ 10,000+ ಅತಿಥಿಗಳು",
    },
    gruhapravesam: {
      title: "ಗೃಹಪ್ರವೇಶ & ವಾಸ್ತು ಪೂಜೆಗಳು",
      desc: "ಶುಭ ಮುಂಜಾನೆಯ ಟಿಫಿನ್‌ಗಳು, ಸತ್ಯನಾರಾಯಣ ವ್ರತ ಪ್ರಸಾದ ಮತ್ತು ಶುದ್ಧ ತುಪ್ಪದೊಂದಿಗೆ ಸಾಂಪ್ರದಾಯಿಕ ಪಂಕ್ತಿ ಭೋಜನ.",
      guests: "50 ರಿಂದ 1,000 ಅತಿಥಿಗಳು",
    },
    sreemantham: {
      title: "ಸೀಮಂತ & ತೊಟ್ಟಿಲು ಶಾಸ್ತ್ರಗಳು",
      desc: "ವಿಶೇಷ ಕಾಳಜಿಯಿಂದ ತಯಾರಿಸಿದ ಪೌಷ್ಟಿಕ ಭಕ್ಷ್ಯಗಳು, 5 ಬಗೆಯ ಸಾಂಪ್ರದಾಯಿಕ ಚಿತ್ರಾನ್ನಗಳು ಮತ್ತು ಶುದ್ಧ ಜುನ್ನು.",
      guests: "50 ರಿಂದ 500 ಅತಿಥಿಗಳು",
    },
    upanayanam: {
      title: "ಉಪನಯನ & ಧೋತಿ / ಲಂಗಾವೋಣಿ ಸಮಾರಂಭಗಳು",
      desc: "ವೇದ ಶಾಸ್ತ್ರಗಳಿಗನುಸಾರವಾಗಿ ಸಾತ್ವಿಕ ಅಡುಗೆ, ಶುದ್ಧ ತುಪ್ಪದ ತಿಂಡಿಗಳು ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಸಿಹಿ ಪೆಟ್ಟಿಗೆಗಳು.",
      guests: "100 ರಿಂದ 800 ಅತಿಥಿಗಳು",
    },
    annadanam: {
      title: "ಅನ್ನದಾನ & ದೇವಾಲಯ ಮಹೋತ್ಸವಗಳು",
      desc: "ದೇವಾಲಯ ಉತ್ಸವಗಳು, ಟ್ರಸ್ಟ್‌ಗಳು ಮತ್ತು ಸೇವಾ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಅತ್ಯಂತ ಶುಚಿತ್ವದೊಂದಿಗೆ ನಿರಂತರ ಭೋಜನ ವ್ಯವಸ್ಥೆ.",
      guests: "500 ರಿಂದ 25,000+ ಅತಿಥಿಗಳು",
    },
    corporate: {
      title: "ಕಾರ್ಪೊರೇಟ್ ಸಮ್ಮೇಳನಗಳು & ಬೃಹತ್ ಸಮಾವೇಶಗಳು",
      desc: "ಶಿಸ್ತುಬದ್ಧ, ವೇಗವಾದ ಭೋಜನ ಸೇವೆ, VIP ಬಫೆ ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಮೀಲ್-ಬಾಕ್ಸ್ ವಿತರಣೆ.",
      guests: "100 ರಿಂದ 15,000+ ಅತಿಥಿಗಳು",
    },
  },
};

export function getLocalizedSpeciality(
  item: SpecialityItem,
  categoryId: string,
  defaultCategoryTitle: string,
  lang: Language
) {
  if (lang === 'en') {
    return {
      ...item,
      categoryTitle: defaultCategoryTitle,
    };
  }
  const translated = dishI18n[lang][item.id];
  const catTitle = categoryTitleI18n[lang][categoryId] || defaultCategoryTitle;
  if (!translated) {
    return {
      ...item,
      categoryTitle: catTitle,
    };
  }
  return {
    ...item,
    ...translated,
    categoryTitle: catTitle,
  };
}

export function getLocalizedOccasion(
  occ: (typeof occasionsList)[number],
  lang: Language
) {
  if (lang === 'en') return occ;
  const translated = occasionI18n[lang][occ.id];
  if (!translated) return occ;
  return {
    ...occ,
    ...translated,
  };
}

export function getLocalizedDishName(canonicalName: string, lang: Language): string {
  if (lang === 'en') return canonicalName;
  for (const cat of signatureSpecialities) {
    const found = cat.items.find((item) => item.name === canonicalName);
    if (found) {
      return dishI18n[lang][found.id]?.name || canonicalName;
    }
  }
  return getLocalizedMenuItemName(canonicalName, lang) || canonicalName;
}
