window.PROPERTY_DATA = {
  name: {
    en: "Sunset View Paros",
    el: "Sunset View Paros",
  },
  coverImage: "",
  checkinTime: "14:00+",
  checkoutTime: "10:00",
  mapsUrl: "https://goo.gl/maps/wX11Nngms4wY4ZSK6",
  hostPhone: "",
  hostContactUrl: "",

  steps: [
    {
      title: {
        en: "Exact location & arrival from the port",
        el: "Ακριβής τοποθεσία & άφιξη από το λιμάνι",
      },
      text: {
        en: "Follow the exact Google Maps link below. The apartment is about a 12-minute walk from the port, or you can take a taxi (driver numbers are listed below).",
        el: "Ακολουθήστε το ακριβές link του Google Maps παρακάτω. Το διαμέρισμα απέχει περίπου 12 λεπτά με τα πόδια από το λιμάνι, ή μπορείτε να πάρετε ταξί (τα τηλέφωνα βρίσκονται παρακάτω).",
      },
      actionLabel: {
        en: "📍 Open Exact Location in Maps",
        el: "📍 Άνοιγμα Ακριβούς Τοποθεσίας",
      },
      actionUrl: "https://goo.gl/maps/wX11Nngms4wY4ZSK6",
    },
    {
      title: {
        en: "Walk upstairs to the apartment",
        el: "Ανεβείτε τις σκάλες προς το διαμέρισμα",
      },
      text: {
        en: "When you reach the location, walk up the outdoor stone stairs shown below to reach the entrance and the key box.",
        el: "Μόλις φτάσετε στην τοποθεσία, ανεβείτε τα εξωτερικά πέτρινα σκαλιά της φωτογραφίας για να βρείτε την είσοδο και την κλειδοθήκη.",
      },
      image: "./images/stairs.jpg",
      caption: {
        en: "Outdoor stairs leading to the entrance",
        el: "Τα εξωτερικά σκαλιά προς την είσοδο",
      },
    },
    {
      title: {
        en: "Open the key box",
        el: "Άνοιγμα κλειδοθήκης (Key Box)",
      },
      text: {
        en: "Slide down the black cover, enter the passcode below, and pull the black lever with the down arrow (down) to open the key box and take the keys.",
        el: "Κατεβάστε το μαύρο κάλυμμα, πληκτρολογήστε τον κωδικό παρακάτω και τραβήξτε τον μαύρο μοχλό με το βελάκι προς τα κάτω για να πάρετε τα κλειδιά.",
      },
      isCodeStep: true,
      codeLabel: { en: "Key Box Passcode", el: "Κωδικός Κλειδοθήκης" },
      staticCode: "", // Ο κωδικός περνάει δυναμικά από το link: ?code=7260
      images: [
        {
          src: "./images/lockbox-closed.jpg",
          caption: {
            en: "Slide down the black cover",
            el: "Κατεβάστε το μαύρο κάλυμμα",
          },
        },
        {
          src: "./images/lockbox-open.jpg",
          caption: {
            en: "Enter code & pull black lever down",
            el: "Βάλτε τον κωδικό & τραβήξτε τον μοχλό",
          },
        },
      ],
      tip: {
        en: "Please close the key box and scramble the dials after taking the keys.",
        el: "Παρακαλούμε κλείστε την κλειδοθήκη και γυρίστε τα νούμερα αφού πάρετε τα κλειδιά.",
      },
    },
    {
      title: {
        en: "Enter the apartment (2 keys)",
        el: "Είσοδος στο διαμέρισμα (2 κλειδιά)",
      },
      text: {
        en: "There are two keys: one is for the main entrance and the other is for the apartment. Once you enter the main entrance, the first door on your right is the apartment door.",
        el: "Υπάρχουν δύο κλειδιά: ένα για την κεντρική είσοδο και ένα για το διαμέρισμα. Μόλις μπείτε από την κεντρική είσοδο, η πρώτη πόρτα στα δεξιά σας είναι η πόρτα του διαμερίσματος.",
      },
      tip: {
        en: "Tip: Slightly pull the door towards you while turning the key to open it easily.",
        el: "Συμβουλή: Τραβήξτε ελαφρά την πόρτα προς το μέρος σας καθώς γυρίζετε το κλειδί για να ανοίξει εύκολα.",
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
    ssid: "TP_SUNSETVIEW",
    password: "enjoyyourstayonparos",
  },

  houseItems: [
    {
      icon: "☀️",
      hideWhenParam: "show-hotwater",
      title: {
        en: "Hot Water (Solar Powered)",
        el: "Ζεστό Νερό (Ηλιακός Θερμοσίφωνας)",
      },
      text: {
        en: "Hot water is solar powered, so you don't need to turn anything on — it's ready to use.",
        el: "Το ζεστό νερό λειτουργεί με ηλιακό θερμοσίφωνα, οπότε δεν χρειάζεται να κάνετε τίποτα — είναι έτοιμο για χρήση.",
      },
    },
    {
      icon: "🚿",
      showWhenParam: "show-hotwater",
      title: {
        en: "Hot Water / Water Heater (Θ)",
        el: "Ζεστό Νερό / Θερμοσίφωνας (Θ)",
      },
      text: {
        en: "Hot water is normally solar powered, but on cloudy days you can switch on the circled breaker marked Θ (Θερμοσίφωνας) on the electrical panel for 15–20 minutes before showering, and switch it off afterwards.",
        el: "Το ζεστό νερό λειτουργεί συνήθως με ηλιακό, αλλά σε μέρες με συννεφιά ανοίξτε τον κυκλωμένο διακόπτη με την ένδειξη Θ στον ηλεκτρικό πίνακα για 15–20 λεπτά πριν το μπάνιο και κλείστε τον μετά.",
      },
      image: "./images/boiler-panel.jpg",
      caption: {
        en: "Electrical panel — circled switch marked Θ",
        el: "Ηλεκτρικός πίνακας — κυκλωμένος διακόπτης Θ",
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
      mapsUrl: "https://maps.app.goo.gl/t3VnobaGEtPNHFTy6",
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
        en: "Return both keys inside the key box and scramble the passcode.",
        el: "Τοποθετήστε και τα δύο κλειδιά πίσω στην κλειδοθήκη και γυρίστε τα νούμερα.",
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
