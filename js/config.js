/* ==========================================================================
   Hôtel Café & Restaurant Imane Al Khalil — Central configuration
   --------------------------------------------------------------------------
   Contact values marked "À CONFIRMER" come from the client's content pack and
   MUST be replaced by the official data before going live.
   ========================================================================== */

var SITE_CONFIG = {
  HOTEL_NAME: "Hôtel Café & Restaurant Imane Al Khalil",
  WHATSAPP: "212523000000", /* À CONFIRMER — international format, no + or spaces */
  PHONE: "+212523000000", /* À CONFIRMER */
  PHONE_DISPLAY: "+212 5 23 00 00 00", /* À CONFIRMER */
  NOZOUL_URL: "https://imane-al-khalil.nozoul.ma/#/be/c3de43c7-5d42-42ae-8a75-702156c665ef/book",
  EMAIL: "contact@imanealkhalil.ma" /* À CONFIRMER */
};

/* ==========================================================================
   Accommodation data (rooms) — tarifs "sur demande" tant que price = null
   ========================================================================== */

var ACCOMMODATIONS = [
  {
    "id": "single",
    "type": "room",
    "price": null,
    "tag": {
      "fr": "1 personne",
      "en": "1 guest",
      "ar": "شخص واحد"
    },
    "name": {
      "fr": "Chambre Single",
      "en": "Single Room",
      "ar": "غرفة فردية"
    },
    "capacity": {
      "fr": "1 personne",
      "en": "1 guest",
      "ar": "شخص واحد"
    },
    "short": {
      "fr": "Une chambre simple et lumineuse pour une personne, avec l'essentiel pour un séjour reposant au cœur de la ville.",
      "en": "A simple, bright room for one guest with everything you need for a restful stay in the heart of town.",
      "ar": "غرفة بسيطة ومشرقة لشخص واحد، فيها ما يلزم لإقامة هادئة في قلب المدينة."
    },
    "long": {
      "fr": "Une chambre simple et lumineuse pour une personne, avec l'essentiel pour un séjour reposant au cœur de la ville.",
      "en": "A simple, bright room for one guest with everything you need for a restful stay in the heart of town.",
      "ar": "غرفة بسيطة ومشرقة لشخص واحد، فيها ما يلزم لإقامة هادئة في قلب المدينة."
    },
    "rates": {
      "fr": [
        "Un lit simple",
        "Salle de bain privée",
        "Wi-Fi",
        "Climatisation",
        "Télévision"
      ],
      "en": [
        "Single bed",
        "Private bathroom",
        "Wi-Fi",
        "Air conditioning",
        "Television"
      ],
      "ar": [
        "سرير مفرد",
        "حمام خاص",
        "واي فاي",
        "تكييف",
        "تلفاز"
      ]
    },
    "notes": {
      "fr": [],
      "en": [],
      "ar": []
    },
    "images": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/92257b824__DSC1945.jpg"
    ],
    "thumbs": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/92257b824__DSC1945.jpg"
    ]
  },
  {
    "id": "double",
    "type": "room",
    "price": null,
    "tag": {
      "fr": "2 personnes",
      "en": "2 guests",
      "ar": "شخصان"
    },
    "name": {
      "fr": "Chambre Double",
      "en": "Double Room",
      "ar": "غرفة مزدوجة"
    },
    "capacity": {
      "fr": "2 personnes",
      "en": "2 guests",
      "ar": "شخصان"
    },
    "short": {
      "fr": "Une chambre simple et lumineuse, avec un lit double et l'essentiel pour un séjour reposant au cœur de la ville.",
      "en": "A simple, bright room with a double bed and everything you need for a restful stay in the heart of town.",
      "ar": "غرفة بسيطة ومشرقة، بسرير مزدوج وفيها ما يلزم لإقامة هادئة في قلب المدينة."
    },
    "long": {
      "fr": "Une chambre simple et lumineuse, avec un lit double et l'essentiel pour un séjour reposant au cœur de la ville.",
      "en": "A simple, bright room with a double bed and everything you need for a restful stay in the heart of town.",
      "ar": "غرفة بسيطة ومشرقة، بسرير مزدوج وفيها ما يلزم لإقامة هادئة في قلب المدينة."
    },
    "rates": {
      "fr": [
        "Lit double",
        "Salle de bain privée",
        "Wi-Fi",
        "Climatisation",
        "Télévision"
      ],
      "en": [
        "Double bed",
        "Private bathroom",
        "Wi-Fi",
        "Air conditioning",
        "Television"
      ],
      "ar": [
        "سرير مزدوج",
        "حمام خاص",
        "واي فاي",
        "تكييف",
        "تلفاز"
      ]
    },
    "notes": {
      "fr": [],
      "en": [],
      "ar": []
    },
    "images": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/3fb7687c4__DSC1995.jpg"
    ],
    "thumbs": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/3fb7687c4__DSC1995.jpg"
    ]
  },
  {
    "id": "triple",
    "type": "room",
    "price": null,
    "tag": {
      "fr": "3 personnes",
      "en": "3 guests",
      "ar": "ثلاثة أشخاص"
    },
    "name": {
      "fr": "Chambre Triple",
      "en": "Triple Room",
      "ar": "غرفة بثلاثة أسرّة"
    },
    "capacity": {
      "fr": "3 personnes",
      "en": "3 guests",
      "ar": "ثلاثة أشخاص"
    },
    "short": {
      "fr": "Trois lits dans une même chambre, pour les amis ou la famille qui voyagent ensemble.",
      "en": "Three beds in one room, for friends or family travelling together.",
      "ar": "ثلاثة أسرّة في غرفة واحدة، للأصدقاء أو العائلة المسافرة معًا."
    },
    "long": {
      "fr": "Trois lits dans une même chambre, pour les amis ou la famille qui voyagent ensemble.",
      "en": "Three beds in one room, for friends or family travelling together.",
      "ar": "ثلاثة أسرّة في غرفة واحدة، للأصدقاء أو العائلة المسافرة معًا."
    },
    "rates": {
      "fr": [
        "Trois lits",
        "Salle de bain privée",
        "Wi-Fi",
        "Climatisation",
        "Télévision"
      ],
      "en": [
        "Three beds",
        "Private bathroom",
        "Wi-Fi",
        "Air conditioning",
        "Television"
      ],
      "ar": [
        "ثلاثة أسرّة",
        "حمام خاص",
        "واي فاي",
        "تكييف",
        "تلفاز"
      ]
    },
    "notes": {
      "fr": [],
      "en": [],
      "ar": []
    },
    "images": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/a36ecb097__DSC1914.jpg"
    ],
    "thumbs": [
      "https://media.base44.com/images/public/6b0052f68edbb049727b9951/a36ecb097__DSC1914.jpg"
    ]
  }
];

/* ==========================================================================
   Reservation helper — every "Réserver" button opens the Nozoul booking engine.
   ========================================================================== */

var Reservation = (function () {
  "use strict";

  function buildUrl(params) {
    params = params || {};
    var url = SITE_CONFIG.NOZOUL_URL;
    var q = [];
    if (params.checkin && params.checkout) q.push("period=" + params.checkin + "," + params.checkout);
    if (params.adults) q.push("adults=" + encodeURIComponent(params.adults));
    if (params.children) q.push("child=" + encodeURIComponent(params.children));
    return q.length ? url + "?" + q.join("&") : url;
  }

  function isConfigured() {
    return typeof SITE_CONFIG.NOZOUL_URL === "string" && SITE_CONFIG.NOZOUL_URL.length > 0;
  }

  function open(params) {
    if (!isConfigured()) {
      if (window.showReservationNotice) window.showReservationNotice();
      return false;
    }
    window.open(buildUrl(params), "_blank", "noopener");
    return true;
  }

  function openWhatsApp(text) {
    if (!SITE_CONFIG.WHATSAPP) return false;
    window.open("https://wa.me/" + SITE_CONFIG.WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    return true;
  }

  return { open: open, openWhatsApp: openWhatsApp, buildUrl: buildUrl, isConfigured: isConfigured };
})();
