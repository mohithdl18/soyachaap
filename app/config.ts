// ─────────────────────────────────────────────────────────────
//  Edit these before going live.
// ─────────────────────────────────────────────────────────────

/**
 * Public address of this website (SEO, sitemap, WhatsApp/Facebook share previews).
 * On Vercel this automatically uses the project's live production domain
 * (your custom domain once it's connected, otherwise the .vercel.app address),
 * so share previews always point at a URL that actually works.
 */
const DEFAULT_SITE_URL = "https://thesoyachaapco.in";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : DEFAULT_SITE_URL);

/**
 * RED "ORDER ONLINE" buttons go here.
 * Switch to "https://order.thesoyachaapco.in" once that is live.
 */
export const ORDER_URL = "https://order.thesoyachaapco.com";

/**
 * GREEN "ORDER ON WHATSAPP" buttons go here (orders line, NOT the calls number).
 * The phone number for calls is CONTACT.phoneDisplay further down.
 */
export const WHATSAPP_URL = "https://wa.me/918431000378?text=Hi%2C%20I%20want%20to%20order";

/** Line shown under the green WhatsApp button in the hero and "Hungry yet?" */
export const WHATSAPP_VOICE_NOTE = "Or send a voice note in Kannada, Hindi or English.";

/** Open the order site in a new tab? Same tab converts better on mobile. */
export const OPEN_IN_NEW_TAB = false;

/**
 * OFFER LINE (hero, above the buttons). Editable WITHOUT a code change:
 * Vercel → Project → Settings → Environment Variables → NEXT_PUBLIC_HERO_OFFER
 *   - not set            → shows the default below
 *   - any text           → shows that text
 *   - "off"              → hides the offer line
 * Then Deployments → ⋯ → Redeploy (about a minute).
 */
const DEFAULT_OFFER = "30% off your first order on WhatsApp";
const rawOffer = (process.env.NEXT_PUBLIC_HERO_OFFER ?? DEFAULT_OFFER).trim();
export const HERO_OFFER = ["off", "hide", "none", ""].includes(rawOffer.toLowerCase()) ? "" : rawOffer;

/** Delivery line, shown next to the offer. */
export const DELIVERY_LINE = "Free delivery above ₹899 (within 3 km)";

/** Lines with a tick above the order buttons in the hero (offer hidden when switched off). */
export const ORDER_BENEFITS = [DELIVERY_LINE, HERO_OFFER].filter(Boolean);

/** One line of proof, shown under/next to the order buttons. */
export const PROOF = "Estd 2021 · 5 years in Arekere";

export const BRAND = {
  name: "The Soya Chaap Co.",
  location: "Arekere · Bannerghatta Road",
  city: "Bengaluru",
};

// ─────────────────────────────────────────────────────────────
//  Footer: contact, location, socials (from Zomato, Swiggy and their website)
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  phoneDisplay: "+91 82965 09493",
  phoneHref: "tel:+918296509493",
  /** Leave "" to hide (none listed publicly) */
  email: "",
  address: ["No. 1, Raghavendra Layout", "Kothanur Main Road, Arekere", "Opp. Aaradhana School, Bannerghatta Road", "Bengaluru 560076"],
  /** Map pin of the outlet */
  lat: 12.8846,
  lng: 77.5912,
  /** The restaurant's Google Maps place link ("Open in Google Maps", reviews) */
  mapsPlaceUrl: "https://maps.app.goo.gl/K4YEQeqMLiqMo1xN6",
  /** "Get directions" starts Google Maps navigation to the pin */
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=12.8846,77.5912",
  /** Google listing (for "Read all reviews on Google") */
  googleListingUrl: "https://maps.app.goo.gl/K4YEQeqMLiqMo1xN6",
  hours: [
    { label: "Dine-in", time: "12 Noon to 11 PM" },
    { label: "Delivery", time: "11:30 AM to 12:45 AM" },
  ],
  extras: ["Garden seating", "Vegan & Jain options", "Parking available"],
};

/** Leave a link as "" to hide it. */
export const SOCIAL = {
  instagram: "https://www.instagram.com/_thesoyachaapco/",
  facebook: "https://www.facebook.com/theSoyaChaapCo/",
  youtube: "",
  zomato: "https://www.zomato.com/bangalore/the-soya-chaap-co-bannerghatta-road-bangalore",
  swiggy: "https://www.swiggy.com/menu/465982",
};
export const ZOMATO_URL = SOCIAL.zomato;

/** FSSAI licence number, digits only. Shown in the footer once filled in ("" hides the line). */
export const FSSAI_LICENSE = "";
export const SWIGGY_URL = SOCIAL.swiggy;

// ─────────────────────────────────────────────────────────────
//  Reviews: paste REAL reviews only (copy from Google / Zomato).
//  The section shows these cards plus a button to the Google reviews page.
// ─────────────────────────────────────────────────────────────

/** Rating sticker next to the headline. 5000+ = Google + Zomato + Swiggy ratings combined. */
export const HERO_RATING = { rating: "4.3", count: "5,000+ ratings" };

/** Public ratings (checked Dec 2026). Update now and then. */
export const RATINGS = [
  { platform: "Google", rating: "4.3", count: "500+ reviews" },
  { platform: "Zomato", rating: "4.3", count: "3,700+ ratings" },
  { platform: "Swiggy", rating: "4.1", count: "1,600+ ratings" },
];
/** Link to the Google reviews page (Maps → Reviews → Share) */
export const GOOGLE_REVIEWS_URL = CONTACT.googleListingUrl;

export type Review = { name: string; text: string; source: string; stars?: number; dish?: string };

/** Real guest reviews, short excerpts. Source noted on each card. */
export const REVIEWS: Review[] = [
  {
    name: "Swathi Patel",
    text: "A fantastic pure veg spot in South Bangalore, this place is an absolute winner.",
    source: "Zomato",
    stars: 5,
  },
  {
    name: "Roshan Joshi",
    text: "The chaap was definitely one of my favourites.",
    source: "Zomato",
    stars: 5,
    dish: "Tandoori Soya Chaap · Afghani Chaap",
  },
  {
    name: "Karthick Chandrasekar",
    text: "The owners personally called and asked for my preferences. Shows that they care.",
    source: "Google",
    stars: 5,
    dish: "Vegan Chaap",
  },
];

// ─────────────────────────────────────────────────────────────
//  MUST TRY. Photos: put each dish photo in /public/images/dishes/
//  and set `image` to its path, e.g. "/images/dishes/afghani.webp".
//  Cards without a photo show a styled placeholder.
// ─────────────────────────────────────────────────────────────

export type Dish = { name: string; line: string; tag?: string; image?: string };

export const MUST_TRY: Dish[] = [
  { name: "Tandoori Soya Chaap Tikka", tag: "Our #1", line: "Smoky, charred, straight off the tandoor. The dish that started it all.", image: "/images/skewer-fire.webp" },
  { name: "Afghani Soya Chaap Tikka", tag: "Best", line: "Creamy and gentle. The best first chaap if you've never had one." },
  { name: "Malai Chaap Tikka", line: "Rich, buttery, melt-in-the-mouth." },
  { name: "Chaap Duo Platter", tag: "Can't decide?", line: "Pick any two chaaps on one plate." },
  { name: "Soya Chaap Chilli", line: "Desi-Chinese, chaap style. Spicy, saucy, addictive." },
  { name: "Kadai Chaap Gravy", line: "Chaap in a proper North Indian kadai gravy. Made for roti." },
  { name: "Chaap Rice Bowl", line: "Chaap, rice and gravy in one box. Lunch, sorted." },
  { name: "Afghani Chaap Roll", line: "Shawarma-style, in a 14-inch rumali. One hand, no mess." },
  { name: "Dahi Ke Kebab & Dahi Ke Sholey", line: "Soft, crisp, surprising. Our most talked-about starters." },
];

export const PERFECT_WITH: { name: string; line: string }[] = [
  { name: "Jumbo Rumali Roti", line: "Wrap your chaap, Delhi style." },
  { name: "Matka Lassi", line: "Cools the heat." },
  { name: "Soda Shikanji", line: "Tangy fizz that cuts the char." },
  { name: "Butter Garlic Naan", line: "For mopping up every bit of gravy." },
  { name: "Make It A Meal ₹139", line: "Jumbo Rumali + Soda Shikanji + Gulab Jamun." },
];
