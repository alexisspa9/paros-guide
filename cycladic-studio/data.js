window.PROPERTY_DATA = {
  name: {
    en: "Cycladic Studio",
    el: "Cycladic Studio",
  },
  coverImage: "",
  checkinTime: "14:00+",
  checkoutTime: "10:00",
  mapsUrl: "https://goo.gl/maps/Y2CzEus4c2CXD1VS8",
  hostPhone: "",
  hostContactUrl: "",

  steps: [
    {
      title: {
        en: "Exact location & best walking route",
        el: "Ακριβής τοποθεσία & καλύτερη διαδρομή",
      },
      text: {
        en: "Follow the exact Google Maps link below. The studio is about a 15-minute walk from the port, or you can take a taxi (driver numbers are listed below). If you walk, follow the BLUE line on the map below instead of the RED line that Google Maps often suggests — the red route is a dirt road.",
        el: "Ακολουθήστε το ακριβές link του Google Maps παρακάτω. Το στούντιο απέχει περίπου 15 λεπτά με τα πόδια από το λιμάνι, ή μπορείτε να πάρετε ταξί (τα τηλέφωνα βρίσκονται παρακάτω). Αν περπατήσετε, ακολουθήστε την ΜΠΛΕ γραμμή στον χάρτη αντί για την ΚΟΚΚΙΝΗ που προτείνει συχνά το Google Maps (είναι χωματόδρομος).",
      },
      actionLabel: {
        en: "📍 Open Exact Location in Maps",
        el: "📍 Άνοιγμα Ακριβούς Τοποθεσίας",
      },
      actionUrl: "https://goo.gl/maps/Y2CzEus4c2CXD1VS8",
      image: "./images/walking-map.jpg",
      caption: {
        en: "Follow the BLUE route (avoid the red dirt road)",
        el: "Ακολουθήστε την ΜΠΛΕ διαδρομή (αποφύγετε τον κόκκινο χωματόδρομο)",
      },
    },
    {
      title: {
        en: "Find the main entrance",
        el: "Εντοπίστε την κεντρική είσοδο",
      },
      text: {
        en: "When you reach the pin, you will see the white entrance gate shown in the photo below.",
        el: "Μόλις φτάσετε στο σημείο, θα δείτε τη λευκή εξώπορτα που φαίνεται στη φωτογραφία παρακάτω.",
      },
      image: "./images/entrance.jpg",
      caption: {
        en: "Cycladic Studio entrance gate",
        el: "Η είσοδος του Cycladic Studio",
      },
    },
    {
      title: {
        en: "Open the key box (left side)",
        el: "Άνοιγμα κλειδοθήκης (αριστερή πλευρά)",
      },
      text: {
        en: "You will find the key box on the left side of the main entrance. Enter the passcode below and pull the black lever with the down arrow (down) to open it and get the keys.",
        el: "Θα βρείτε την κλειδοθήκη στην αριστερή πλευρά της κεντρικής εισόδου. Πληκτρολογήστε τον κωδικό παρακάτω και τραβήξτε τον μαύρο μοχλό με το βελάκι προς τα κάτω για να πάρετε τα κλειδιά.",
      },
      isCodeStep: true,
      codeLabel: { en: "Key Box Passcode", el: "Κωδικός Κλειδοθήκης" },
      staticCode: "", // Ο κωδικός περνάει δυναμικά από το link: ?code=7260
      image: "./images/lockbox-open.jpg",
      caption: {
        en: "Enter passcode & pull black lever down",
        el: "Βάλτε τον κωδικό & τραβήξτε τον μοχλό",
      },
      tip: {
        en: "Please close the key box and scramble the dials after taking the keys.",
        el: "Παρακαλούμε κλείστε την κλειδοθήκη και γυρίστε τα νούμερα αφού πάρετε τα κλειδιά.",
      },
    },
  ],

  arrivalTransport: [
    {
      icon: "🚕",
      name: { en: "Mr Nikos (Taxi)", el: "Κος Νίκος (Ταξί)" },
      desc: {
        en: "+30 698 121 7070 · Call or WhatsApp",
        el: "+30 698 121 7070 · Κλήση ή WhatsApp",
      },
      links: [
        { label: { en: "📞 Call", el: "📞 Κλήση" }, url: "tel:+306981217070" },
        {
          label: { en: "WhatsApp ↗", el: "WhatsApp ↗" },
          url: "https://wa.me/306981217070",
        },
      ],
    },
    {
      icon: "🚕",
      name: { en: "Mr Karoussos (Taxi)", el: "Κος Καρούσσος (Ταξί)" },
      desc: {
        en: "+30 694 413 8995 · Call or WhatsApp",
        el: "+30 694 413 8995 · Κλήση ή WhatsApp",
      },
      links: [
        { label: { en: "📞 Call", el: "📞 Κλήση" }, url: "tel:+306944138995" },
        {
          label: { en: "WhatsApp ↗", el: "WhatsApp ↗" },
          url: "https://wa.me/306944138995",
        },
      ],
    },
  ],

  wifi: {
    ssid: "TP_CYCLADIC_STUDIO",
    password: "enjoyyourstayonparos",
  },

  houseItems: [
    {
      icon: "🚿",
      title: { en: "Hot Water / Water Heater", el: "Ζεστό Νερό / Θερμοσίφωνας" },
      text: {
        en: "Open the circled red switch in the main electricity panel right next to the front door inside the house for 10–15 minutes for hot water, and switch it off before entering the bathroom / showering.",
        el: "Ανοίξτε τον κυκλωμένο κόκκινο διακόπτη στον κεντρικό ηλεκτρικό πίνακα (ακριβώς δίπλα στην εξώπορτα, μέσα στο σπίτι) για 10–15 λεπτά για ζεστό νερό και κλείστε τον πριν μπείτε στο μπάνιο.",
      },
      image: "./images/boiler-panel.jpg",
      caption: {
        en: "Electricity panel — circled red switch for hot water",
        el: "Ηλεκτρικός πίνακας — κυκλωμένος κόκκινος διακόπτης",
      },
    },
  ],

  areaEssentials: [
    {
      icon: "🛒",
      name: { en: "Nearest Supermarket", el: "Κοντινότερο Σούπερ Μάρκετ" },
      desc: {
        en: "Open in Google Maps for directions",
        el: "Άνοιγμα οδηγιών στο Google Maps",
      },
      mapsUrl: "https://maps.app.goo.gl/nfCfrZiNC2FkGPnz8",
    },
    {
      icon: "🚗",
      name: {
        en: "Paros Rent Car (Cars, Scooters, Quads)",
        el: "Paros Rent Car (Αυτοκίνητα, Σκούτερ, Γουρούνες)",
      },
      desc: {
        en: "Recommended rental company · parosrentcar.com",
        el: "Προτεινόμενο γραφείο ενοικίασης · parosrentcar.com",
      },
      links: [
        {
          label: { en: "Website ↗", el: "Ιστοσελίδα ↗" },
          url: "https://parosrentcar.com",
        },
      ],
    },
  ],

  areaFood: [],

  checkoutChecklist: [
    {
      icon: "🕙",
      text: {
        en: "Check-out is by 10:00 AM.",
        el: "Η αναχώρηση (check-out) είναι έως τις 10:00 π.μ.",
      },
    },
    {
      icon: "🔑",
      text: {
        en: "Return the keys inside the key box and scramble the passcode.",
        el: "Τοποθετήστε τα κλειδιά πίσω στην κλειδοθήκη και γυρίστε τα νούμερα.",
      },
    },
    {
      icon: "💬",
      text: {
        en: "If you need anything at all, send us a message via Airbnb chat.",
        el: "Για οτιδήποτε χρειαστείτε, στείλτε μας μήνυμα στο chat του Airbnb.",
      },
    },
  ],
};
