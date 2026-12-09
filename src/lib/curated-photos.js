export const HERO_FALLBACK_IMAGE = "/images/products/hero-campus.jpg";

/**
 * Curated campus studio product photos stored under public/images/products/.
 * Client-safe (no server/database imports).
 */
export const CURATED_PRODUCT_PHOTOS = [
  {
    url: "/images/products/macbook-laptop.jpg",
    label: "Silver Ultrabook Laptop",
    category: "Electronics",
    keywords: ["laptop", "macbook", "notebook", "computer", "ultrabook", "ipad", "tablet"],
  },
  {
    url: "/images/products/headphones-audio.jpg",
    label: "Wireless Over-Ear Headphones",
    category: "Electronics",
    keywords: ["headphone", "audio", "earphone", "speaker", "mouse", "keyboard", "monitor"],
  },
  {
    url: "/images/products/scientific-calculator.jpg",
    label: "Scientific Calculator & Grid Notebook",
    category: "Stationery",
    keywords: ["calculator", "casio", "math", "graph", "engineering"],
  },
  {
    url: "/images/products/textbook-stack.jpg",
    label: "Hardcover Textbook Stack",
    category: "Books",
    keywords: ["book", "textbook", "novel", "notes", "guide", "manual", "reference"],
  },
  {
    url: "/images/products/study-chair-desk.jpg",
    label: "Walnut & Cognac Study Chair",
    category: "Furniture",
    keywords: ["chair", "desk", "table", "shelf", "stool", "bed", "mattress", "furniture"],
  },
  {
    url: "/images/products/brass-desk-lamp.jpg",
    label: "Terracotta & Brass Desk Lamp",
    category: "Furniture",
    keywords: ["lamp", "light", "lighting", "study lamp", "bedside"],
  },
  {
    url: "/images/products/stationery-kit.jpg",
    label: "Drafting & Fountain Pen Kit",
    category: "Stationery",
    keywords: ["pen", "stationery", "ruler", "compass", "drafting", "journal", "sketch"],
  },
  {
    url: "/images/products/campus-bicycle.jpg",
    label: "Campus Commuter Bicycle",
    category: "Other",
    keywords: ["cycle", "bicycle", "bike", "commuter", "helmet", "lock"],
  },
  {
    url: "/images/products/ceramic-kettle-dorm.jpg",
    label: "Gooseneck Dorm Kettle & Mug",
    category: "Other",
    keywords: ["kettle", "mug", "dorm", "hostel", "bottle", "appliance", "fan", "iron"],
  },
];

export const CATEGORY_COVER_IMAGES = {
  Books: "/images/products/textbook-stack.jpg",
  Electronics: "/images/products/macbook-laptop.jpg",
  Furniture: "/images/products/study-chair-desk.jpg",
  Stationery: "/images/products/stationery-kit.jpg",
  Other: "/images/products/campus-bicycle.jpg",
};

/**
 * Picks a matching curated product photo for a listing by title/category.
 * Used by the DB photo-refresh script when updating existing listing images.
 */
export function pickCuratedPhotoForListing({ name = "", category = "Other" } = {}) {
  const haystack = name.toLowerCase();
  const byKeyword = CURATED_PRODUCT_PHOTOS.find((photo) =>
    photo.keywords.some((kw) => haystack.includes(kw))
  );
  if (byKeyword) return byKeyword.url;

  return CATEGORY_COVER_IMAGES[category] ?? "/images/products/ceramic-kettle-dorm.jpg";
}
