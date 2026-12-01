
const BASE_URL = "https://www.drbhuvandentalcare.com";

const pages = [
  // HOME
  "",

  // MAIN PAGES
  "/about",
  "/contact-us",
  "/articles",

  // BLOG
  "/blog/invisalign-treatment-hyderabad",
  "/blog/dental-implants-hyderabad",

  // DENTIST AND LOCATION PAGES
  "/dentist-in-ameerpet",
  "/dentist-near-me-ameerpet",
  "/dentist-in-navodaya-colony",
  "/dentist-in-sri-krishna-nagar",
  "/dentist-in-yousufguda",
  "/periodontist-in-ameerpet",

  // DENTAL CLINIC LOCATION PAGES
  "/dental-clinic-ameerpet",
  "/dental-clinic-yousufguda",
  "/dental-clinic-in-ganapati-complex",
  "/dental-clinic-near-yellareddyguda",
  "/dental-clinic-near-sri-krishna-devaraya-nagar",
  "/tamil-speaking-dentist-hyderabad",

  // DENTAL IMPLANTS
  "/dental-implant-specialist-hyderabad",
  "/dental-implants-ameerpet",
  "/dental-implants-madhura-nagar",
  "/dental-implants-punjagutta",
  "/dental-implants-sr-nagar",
  "/dental-implants-srinagar-colony",
  "/dental-implants-yousufguda",

  // DENTAL TREATMENTS
  "/dental-treatments-yousufguda",
  "/dental-crown-treatment-hyderabad",

  // GUM AND PERIODONTAL TREATMENTS
  "/gum-bleeding-treatment-yousufguda",
  "/gum-disease-treatment-ameerpet",
  "/gum-treatment-yousufguda",

  // LASER DENTISTRY
  "/laser-dentistry-yousufguda",
  "/laser-gum-treatment-hyderabad",

  // ROOT CANAL
  "/root-canal-treatment-ameerpet",
  "/root-canal-treatment-yousufguda",

  // TEETH CLEANING AND CAVITY TREATMENTS
  "/teeth-cleaning-ameerpet",
  "/teeth-cleaning-yousufguda",
  "/teeth-cavities-treatment-hyderabad",
  "/telugu-teeth-cavity-treatment-hyderabad",

  // TOOTH PAIN AND WISDOM TOOTH
  "/tooth-pain-treatment-yousufguda",
  "/wisdom-tooth-treatment-yousufguda",

  // OTHER DENTAL TREATMENTS
  "/bad-breath-treatment-yousufguda",
  "/sensitive-teeth-treatment-yousufguda",
  "/invisalign-treatment-yousufguda",
  "/braces-treatment-srinagar-colony",
  "/teeth-gaps-treatment-hyderabad",
  "/fluorosis-stains-treatment-ameerpet",
  "/composite-gap-closure-hyderabad",
  "/smile-makeover-ameerpet",
  "/cosmetic-dentistry-yousufguda",

  // PATIENT EDUCATION
  "/importance-of-baby-teeth",
  "/post-operative-instructions",
];

export default function sitemap() {
  return pages.map((page) => ({
    url: `${BASE_URL}${page}`,
  }));
}
