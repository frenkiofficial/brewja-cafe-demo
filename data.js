// Built by @frenkiofficial — https://github.com/frenkiofficial
const BREWJA_DATA = {
  name: "Brewja Cafe",
  address: "1571 Windy Hill Rd, Kyle, TX 78640",
  phoneDisplay: "(737) 351-8192",
  phoneHref: "tel:+17373518192",
  email: "brewjacafe@gmail.com",
  instagram: "https://www.instagram.com/brewja.cafe/",
  order: "https://order.toasttab.com/online/brewja-cafe-1571-windy-hill-rd-skhmc?diningOption=takeout",
  maps: "https://www.google.com/maps/search/?api=1&query=Brewja+Cafe+1571+Windy+Hill+Rd+Kyle+TX+78640",
  hours: [
    { day: "Monday", dia: "Lunes", open: null, close: null, label: "Closed", etiqueta: "Cerrado" },
    { day: "Tuesday", dia: "Martes", open: null, close: null, label: "Closed", etiqueta: "Cerrado" },
    { day: "Wednesday", dia: "Miércoles", open: 7.5, close: 14, label: "7:30 AM – 2:00 PM", etiqueta: "7:30 AM – 2:00 PM" },
    { day: "Thursday", dia: "Jueves", open: 7.5, close: 14, label: "7:30 AM – 2:00 PM", etiqueta: "7:30 AM – 2:00 PM" },
    { day: "Friday", dia: "Viernes", open: 7.5, close: 14, label: "7:30 AM – 2:00 PM", etiqueta: "7:30 AM – 2:00 PM" },
    { day: "Saturday", dia: "Sábado", open: 8, close: 15, label: "8:00 AM – 3:00 PM", etiqueta: "8:00 AM – 3:00 PM" },
    { day: "Sunday", dia: "Domingo", open: 8, close: 15, label: "8:00 AM – 3:00 PM", etiqueta: "8:00 AM – 3:00 PM" }
  ],
  menu: [
    { name: "Banana Bread Shaken Espresso", category: "coffee", price: "$6.25+", en: "Espresso shaken with banana syrup and ice, topped with your choice of milk.", es: "Espresso agitado con jarabe de banana y hielo, con tu leche favorita.", tag: "Signature" },
    { name: "Brown Sugar Shaken Espresso", category: "coffee", price: "$6.00+", en: "Espresso shaken with brown sugar and ice, topped with milk.", es: "Espresso agitado con azúcar morena y hielo, con leche.", tag: "Popular" },
    { name: "Pecan Crème Latte", category: "coffee", price: "$6.25+", en: "Buttery pecan latte, a Texas classic with a Brewja twist.", es: "Latte de nuez pecana, un clásico de Texas al estilo Brewja.", tag: "Texas pick" },
    { name: "Guava Latte", category: "coffee", price: "$6.25+", en: "Sweet guava, espresso, and your choice of milk.", es: "Guayaba dulce, espresso y tu leche favorita.", tag: "House flavor" },
    { name: "Cold Brew", category: "coffee", price: "$5.00+", en: "Signature cold brew over ice. Add a syrup or cold foam.", es: "Cold brew de la casa con hielo. Agrega jarabe o espuma fría." },
    { name: "Americano", category: "coffee", price: "$4.00+", en: "Espresso and water, clean and strong.", es: "Espresso y agua, limpio y fuerte." },
    { name: "Guava Matcha", category: "matcha", price: "$6.25+", en: "Earthy matcha blended with sweet guava and milk.", es: "Matcha terroso con guayaba dulce y leche.", tag: "Fan favorite" },
    { name: "Matcha Latte", category: "matcha", price: "$6.25+", en: "Earthy matcha with your choice of milk, syrups, or foam.", es: "Matcha con tu leche favorita, jarabes o espuma." },
    { name: "Pecan Matcha", category: "matcha", price: "$6.75+", en: "Buttery pecan matcha with vanilla foam and crushed pecans.", es: "Matcha de pecana con espuma de vainilla y pecana triturada.", tag: "Special" },
    { name: "Chai Latte", category: "chai", price: "$6.00+", en: "Spiced chai tea with your choice of milk.", es: "Té chai especiado con tu leche favorita." },
    { name: "Honey Vanilla Chai", category: "chai", price: "$6.00+", en: "Chai infused with honey and vanilla.", es: "Chai con miel y vainilla.", tag: "Cozy" },
    { name: "London Fog", category: "chai", price: "$4.00+", en: "Earl grey tea with vanilla and milk.", es: "Té Earl Grey con vainilla y leche." },
    { name: "Mango Smoothie", category: "smoothies", price: "$5.00", en: "Mango, yogurt, and milk, with optional whipped cream.", es: "Mango, yogur y leche, con crema batida opcional." },
    { name: "Strawberry Banana Smoothie", category: "smoothies", price: "$5.00", en: "Strawberry banana, yogurt, and milk.", es: "Fresa y banana con yogur y leche.", tag: "Kid friendly" }
  ],
  i18n: {
    en: {
      banner: "Concept demo prepared for Brewja Cafe — not the official website yet.",
      navMenu: "Menu", navVisit: "Visit", call: "Call", order: "Order ahead",
      eyebrow: "Mobile coffee van · Kyle & Buda, Texas",
      h1: "Espresso, chai, matcha, and smoothies from the little van on Windy Hill.",
      hero: "Brewja is a mobile coffee van serving Kyle and Buda with creative drinks, bilingual warmth, and community events like pumpkin painting.",
      seeMenu: "See the menu", directions: "Get directions",
      menuEyebrow: "Menu highlights", menuTitle: "Pick your favorite",
      menuNote: "Tap a category to filter. Prices from the public online menu; seasonal drinks rotate.",
      all: "All", coffee: "Coffee", matcha: "Matcha", chai: "Chai & Tea", smoothies: "Smoothies",
      showing: function (a, b) { return "Showing " + a + " of " + b + " drinks."; },
      visitEyebrow: "Visit us", visitTitle: "Find the van on Windy Hill Road",
      follow: "Follow @brewja.cafe on Instagram", mapsBtn: "Open in Google Maps",
      hoursTitle: "Opening hours", hoursNote: "Hours from Instagram bio. Holiday and event hours may differ.",
      openNow: "Open now", closedNow: "Closed now — see hours below",
      perks: [
        ["Order ahead", "Skip the line with online pickup ordering."],
        ["Bilingual & welcoming", "English and Spanish, always with cariño."],
        ["Community events", "Pumpkin painting and family-friendly gatherings."],
        ["Creative flavors", "Guava, pecan, banana bread, and seasonal specials."]
      ]
    },
    es: {
      banner: "Demo de concepto preparado para Brewja Cafe — todavía no es el sitio oficial.",
      navMenu: "Menú", navVisit: "Visítanos", call: "Llamar", order: "Ordena aquí",
      eyebrow: "Van de café móvil · Kyle y Buda, Texas",
      h1: "Espresso, chai, matcha y smoothies desde la van de Windy Hill.",
      hero: "Brewja es una van de café móvil que sirve a Kyle y Buda con bebidas creativas, calidez bilingüe y eventos comunitarios como pintar calabacitas.",
      seeMenu: "Ver el menú", directions: "Cómo llegar",
      menuEyebrow: "Favoritos del menú", menuTitle: "Elige tu favorito",
      menuNote: "Toca una categoría para filtrar. Precios del menú público en línea; las bebidas de temporada cambian.",
      all: "Todo", coffee: "Café", matcha: "Matcha", chai: "Chai y té", smoothies: "Smoothies",
      showing: function (a, b) { return "Mostrando " + a + " de " + b + " bebidas."; },
      visitEyebrow: "Visítanos", visitTitle: "Encuentra la van en Windy Hill Road",
      follow: "Sigue a @brewja.cafe en Instagram", mapsBtn: "Abrir en Google Maps",
      hoursTitle: "Horario", hoursNote: "Horario de la biografía de Instagram. Días festivos y eventos pueden variar.",
      openNow: "Abierto ahora", closedNow: "Cerrado ahora — mira el horario abajo",
      perks: [
        ["Ordena aquí", "Evita la fila con pedidos en línea para recoger."],
        ["Bilingüe y cálido", "Inglés y español, siempre con cariño."],
        ["Eventos comunitarios", "Pintar calabacitas y reuniones para la familia."],
        ["Sabores creativos", "Guayaba, pecana, pan de banana y especiales de temporada."]
      ]
    }
  }
};
