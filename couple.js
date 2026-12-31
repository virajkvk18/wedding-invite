// Everything that changes from one order to the next lives in this file.
window.INVITE = {
  sample: true,              // shows the "Sample invitation" note; set to false for a real order
  defaultLang: "en",         // "en" or "hi"
  whatsapp: "",              // family's number with country code, digits only, e.g. 9198XXXXXXXX
  start: "2027-01-30T19:00:00+05:30",   // main ceremony, used by the countdown
  end:   "2027-01-30T23:00:00+05:30",

  one: { en: "Ananya", hi: "अनन्या" },
  two: { en: "Rohan",  hi: "रोहन" },
  date: { en: "Saturday, 30 January 2027", hi: "शनिवार, 30 जनवरी 2027" },
  city: { en: "Udaipur", hi: "उदयपुर" },

  message: {
    en: "With the blessings of our elders, we invite you and your family to celebrate the wedding of our children.",
    hi: "बड़ों के आशीर्वाद से, हमारे बच्चों के शुभ विवाह में आप सपरिवार सादर आमंत्रित हैं।"
  },
  families: [
    { side: { en: "Bride's parents", hi: "वधू के माता-पिता" }, names: { en: "Sunita & Mahesh Sharma", hi: "सुनीता एवं महेश शर्मा" } },
    { side: { en: "Groom's parents", hi: "वर के माता-पिता" }, names: { en: "Kavita & Suresh Mehta", hi: "कविता एवं सुरेश मेहता" } }
  ],

  // look: mehndi | haldi | sangeet | phere | reception
  events: [
    { look: "mehndi",    day: "28", month: { en: "Jan, Thursday", hi: "जनवरी, गुरुवार" }, name: { en: "Mehndi", hi: "मेहंदी" },   time: { en: "4:00 pm onwards", hi: "शाम 4:00 बजे से" },  place: { en: "Bride's home", hi: "वधू निवास" },        wear: { en: "Wear green", hi: "हरे रंग के वस्त्र" }, map: "Fateh Sagar Lake, Udaipur" },
    { look: "haldi",     day: "29", month: { en: "Jan, Friday", hi: "जनवरी, शुक्रवार" },  name: { en: "Haldi", hi: "हल्दी" },      time: { en: "10:00 am", hi: "सुबह 10:00 बजे" },         place: { en: "The courtyard", hi: "आँगन" },            wear: { en: "Wear yellow", hi: "पीले रंग के वस्त्र" }, map: "Lake Pichola, Udaipur" },
    { look: "sangeet",   day: "29", month: { en: "Jan, Friday", hi: "जनवरी, शुक्रवार" },  name: { en: "Sangeet", hi: "संगीत" },    time: { en: "7:30 pm", hi: "शाम 7:30 बजे" },            place: { en: "The lakeside lawn", hi: "झील किनारे लॉन" }, wear: { en: "Dress to dance", hi: "नाचने की तैयारी से आएँ" }, map: "Lake Pichola, Udaipur" },
    { look: "phere",     day: "30", month: { en: "Jan, Saturday", hi: "जनवरी, शनिवार" }, name: { en: "Wedding", hi: "शुभ विवाह" }, time: { en: "Baraat 7:00 pm, Phere 9:15 pm", hi: "बारात शाम 7:00, फेरे रात 9:15" }, place: { en: "The lakeside mandap", hi: "झील किनारे मंडप" }, wear: { en: "Traditional", hi: "पारंपरिक वस्त्र" }, map: "Lake Pichola, Udaipur" },
    { look: "reception", day: "31", month: { en: "Jan, Sunday", hi: "जनवरी, रविवार" },   name: { en: "Reception", hi: "प्रीतिभोज" }, time: { en: "8:00 pm", hi: "रात 8:00 बजे" },            place: { en: "The grand hall", hi: "ग्रैंड हॉल" },      wear: { en: "Formal", hi: "औपचारिक वस्त्र" }, map: "Lake Pichola, Udaipur" }
  ]
};
