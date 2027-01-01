import type { Language } from './translations';

export interface ClientReview {
  id: string;
  author: string;
  authorInitials: string;
  avatarBg: string;
  rating: number;
  timeAgo: string;
  event: string;
  location: string;
  headline: string;
  text: string;
  highlightedDishes: string[];
  helpfulCount: number;
  isVerified: boolean;
}

export const clientReviewsData: ClientReview[] = [
  {
    id: 'rev-charan',
    author: 'Charan Reddy',
    authorInitials: 'CR',
    avatarBg: 'bg-amber-700',
    rating: 5.0,
    timeAgo: 'Verified Review',
    event: 'Official Event & Family Occasion',
    location: 'Guntur',
    headline: 'Delicious, hygienic catering with cooperative service & reasonable pricing.',
    text: 'Excellent Food catering service in Guntur. The food was delicious ,hygienic and of good quality.... very cooperative throughout the event. Reasonable pricing and great service. Highly recommended for official events and Family occasions',
    highlightedDishes: ['Delicious Quality', 'Hygienic Service', 'Reasonable Pricing'],
    helpfulCount: 18,
    isVerified: true,
  },
  {
    id: 'rev-bharat',
    author: 'Bharat Bhushan',
    authorInitials: 'BB',
    avatarBg: 'bg-emerald-700',
    rating: 5.0,
    timeAgo: 'Verified Review',
    event: 'House Ceremony (Pure Veg)',
    location: 'Guntur',
    headline: 'Authentic Andhra and Guntur style veg food with excellent service.',
    text: 'Excellent quality food items.We took their catering for veg food for a ceremony at our house today in guntur Very tasty and authentic Andhra and guntur style veg food We recommend them and even for their service too',
    highlightedDishes: ['Authentic Andhra Veg', 'Guntur Style Taste'],
    helpfulCount: 15,
    isVerified: true,
  },
  {
    id: 'rev-saibaba',
    author: 'saibaba hanuman',
    authorInitials: 'SH',
    avatarBg: 'bg-blue-800',
    rating: 5.0,
    timeAgo: 'Verified Review',
    event: '1st Birthday Celebration',
    location: 'Guntur',
    headline: 'Mutton curry & chicken boiled fry were loved by all our relatives and friends.',
    text: 'Yesterday my son 1st birthday has taken catering from kanaka Durga caterers,Nice food ( Mutton curry and chicken boiled fry ) ours relatives and friends enjoyed the food . And the owner of this caterers is very friendly . Everything went very nicely.',
    highlightedDishes: ['Mutton Curry', 'Chicken Boiled Fry'],
    helpfulCount: 14,
    isVerified: true,
  },
  {
    id: 'rev-vasudev',
    author: 'Vasudev D',
    authorInitials: 'VD',
    avatarBg: 'bg-purple-800',
    rating: 5.0,
    timeAgo: 'Verified Review',
    event: 'Traditional Feast Lunch',
    location: 'Guntur',
    headline: 'Kova bobbattu, kala jamun, raagi sangati & mudpot curd — their lunch is a feast!',
    text: 'Food is excellent especially Kova bobbattu and kala jamun in sweets kulcha, methichaman, fried rice… Raagi sangati n aritakaya pulsu is like finger licking… Ulavacharu n cream is yummy… Curd in mudpot is like heaven… Finally their lunch is a feast… Delicious…',
    highlightedDishes: ['Kova Bobbattu', 'Kala Jamun', 'Raagi Sangati', 'Ulavacharu & Cream', 'Mudpot Curd'],
    helpfulCount: 22,
    isVerified: true,
  },
  {
    id: 'rev-sagar',
    author: 'Sagar Krishna',
    authorInitials: 'SK',
    avatarBg: 'bg-teal-800',
    rating: 5.0,
    timeAgo: 'Verified Review',
    event: 'Verified Google Review',
    location: 'Guntur',
    headline: 'Not hyping at all — definitely worth it for sure!',
    text: 'Wanna feel heaven in your mouth? Wanna cherish your taste buds with joy? Then do order from these people..Not hyping at all..Definitely worth it for sure 😉',
    highlightedDishes: ['Memorable Taste', 'Guest Favorite'],
    helpfulCount: 12,
    isVerified: true,
  },
  {
    id: 'rev-ganesh',
    author: 'ganesh gan',
    authorInitials: 'GG',
    avatarBg: 'bg-rose-800',
    rating: 5.0,
    timeAgo: 'Verified Review',
    event: 'Naming Ceremony Function',
    location: 'Guntur',
    headline: 'Unique menu with subtle flavors and perfect taste — easy on digestion.',
    text: 'Today at my brothers son naming ceremony function one of the main attraction was food. The menu which they provided was unique and every curry and sweet item they offers was surprisingly pleasant with subtle flavors and perfect taste not even having digestion problems that I usually came across in many functions. I thoroughly enjoyed their service and I willingly got to know about them and giving review about them.',
    highlightedDishes: ['Unique Menu', 'Subtle Flavors', 'Light & Hygienic'],
    helpfulCount: 17,
    isVerified: true,
  },
  {
    id: 'rev-srisatya',
    author: 'srisatya kalapala',
    authorInitials: 'SK',
    avatarBg: 'bg-indigo-800',
    rating: 5.0,
    timeAgo: 'Verified Review',
    event: 'Marriage & Wedding Catering',
    location: 'Guntur',
    headline: 'Amazing veg & non-veg wedding feast with top-notch presentation and staff.',
    text: "Kanaka Durga Caterers recently cooked the food for both my marriage and my friend's wedding. I'm grateful to them for providing us with the best quality food. They provided us with both vegetarian and non-vegetarian dishes. All the dishes had an amazing taste and flavor. The quality of the food was excellent. The quantity of the food was also more than enough. The presentation of the food was top-notch. The staff was very helpful and friendly. They were prompt in delivering the food and clearing the mess. I highly recommend Kanaka Durga Caterers for any kind of event.",
    highlightedDishes: ['Veg & Non-Veg Feast', 'Top-Notch Presentation', 'Friendly Staff'],
    helpfulCount: 24,
    isVerified: true,
  },
];

export function getLocalizedReview(review: ClientReview, _lang: Language): ClientReview {
  return review;
}
