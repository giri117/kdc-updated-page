export const CONTACTS = {
  primaryPhone: "7416122442",
  primaryPhoneFormatted: "+91 74161 22442",
  primaryTelLink: "tel:7416122442",
  
  dispatchPhone: "8686865943",
  dispatchPhoneFormatted: "+91 86868 65943",
  dispatchTelLink: "tel:8686865943",
  
  whatsappPhone: "8686865943",
  whatsappPhoneFormatted: "+91 86868 65943",

  targetEmail: "kanakadurgacaterings@gmail.com",

  googleReviewsUrl:
    "https://www.google.com/search?q=kanaka+durga+caterers+guntur+reviews&oq=kanak&gs_lcrp=EgZjaHJvbWUqBggEECMYJzIGCAAQRRg8MgYIARBFGDsyCAgCEEUYJxg7MgYIAxBFGDkyBggEECMYJzIGCAUQRRg8MgYIBhBFGD0yBggHEEUYQdIBCDUxMTFqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3a4a7563c6126855:0xcdf7a33373d92897,1,,,,",

  instagramUrl: "https://www.instagram.com/kanakadurgafoods?gwpx=aDA3Y2lmMm14Njlw",
  instagramHandle: "@kanakadurgafoods",

  gmailCompose: (subject = '', body = '') => {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: 'kanakadurgacaterings@gmail.com',
    });
    if (subject) params.set('su', subject);
    if (body) params.set('body', body);
    return `https://mail.google.com/mail/?${params.toString()}`;
  },

  mailtoQuote: (subject: string, body: string) => {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: 'kanakadurgacaterings@gmail.com',
      su: subject,
      body,
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  },

  whatsappPrimary: (message: string = "Hello Kanaka Durga Caterers, I would like to inquire about catering services for our upcoming event.") => 
    `https://wa.me/918686865943?text=${encodeURIComponent(message)}`,
    
  whatsappDispatch: (message: string = "Hello, I want to inquire about Worldwide Sweets & Pickles Export parcel rates and delivery.") => 
    `https://wa.me/918686865943?text=${encodeURIComponent(message)}`,
};

