function paginate(total, rawPage, rawLimit) {
  const parsedLimit = Number.parseInt(rawLimit, 10);
  const limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.min(parsedLimit, 50) : 12;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const parsedPage = Number.parseInt(rawPage, 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? Math.min(parsedPage, totalPages) : 1;
  const skip = (page - 1) * limit;
  const rangeStart = total === 0 ? 0 : skip + 1;
  const rangeEnd = total === 0 ? 0 : Math.min(skip + limit, total);
  return {
    total,
    page,
    limit,
    totalPages,
    skip,
    hasNext: page < totalPages,
    hasPrev: page > 1,
    rangeStart,
    rangeEnd,
  };
}

export const DEMO_SELLERS = [
  {
    _id: "690000000000000000000001",
    name: "Aarav Mehta",
    email: "aarav.mehta@campus.edu",
    phone: "+91 98201 44120",
    contactPreference: "both",
    createdAt: "2026-08-18T09:00:00.000Z",
  },
  {
    _id: "690000000000000000000002",
    name: "Diya Kulkarni",
    email: "diya.k@campus.edu",
    phone: "+91 97654 19283",
    contactPreference: "email",
    createdAt: "2026-09-04T11:30:00.000Z",
  },
  {
    _id: "690000000000000000000003",
    name: "Rohan Verma",
    email: "rohan.verma@campus.edu",
    phone: "+91 98112 73019",
    contactPreference: "phone",
    createdAt: "2026-09-21T14:15:00.000Z",
  },
  {
    _id: "690000000000000000000004",
    name: "Ananya Nair",
    email: "ananya.nair@campus.edu",
    phone: "+91 99001 58432",
    contactPreference: "both",
    createdAt: "2026-10-03T16:45:00.000Z",
  },
];

const SELLER_MAP = new Map(DEMO_SELLERS.map((seller) => [seller._id, seller]));

export const DEMO_LISTINGS = [
  {
    _id: "690000000000000000000101",
    name: "14-inch Silver Ultrabook Laptop (16GB / 512GB)",
    description:
      "Used gently over three semesters for CS coursework and Figma projects. Battery holds 9+ hours easily, zero dead pixels, includes original USB-C charger and felt sleeve.",
    price: 54500,
    category: "Electronics",
    condition: "Like New",
    images: ["/images/products/macbook-laptop.jpg", "/images/products/hero-campus.jpg"],
    location: "Main Library",
    listingType: "For Sale",
    exchangeDescription: "",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000001"),
    createdAt: "2026-12-08T10:15:00.000Z",
    updatedAt: "2026-12-08T10:15:00.000Z",
  },
  {
    _id: "690000000000000000000102",
    name: "Algorithms, Linear Algebra & Systems Textbook Trio",
    description:
      "Clean clothbound and hardcover editions from semester 2 & 3. No torn pages, crisp spines, minimal pencil margin notes in the calculus volume. Ideal bundle for CSE/ECE.",
    price: 1450,
    category: "Books",
    condition: "Like New",
    images: ["/images/products/textbook-stack.jpg"],
    location: "Engineering Atrium",
    listingType: "For Sale",
    exchangeDescription: "",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000002"),
    createdAt: "2026-12-07T14:20:00.000Z",
    updatedAt: "2026-12-07T14:20:00.000Z",
  },
  {
    _id: "690000000000000000000103",
    name: "Articulated Terracotta & Brass Study Desk Lamp",
    description:
      "Warm architectural task lamp with heavy weighted base, swivel brass arm, and warm-white E27 LED bulb included. Zero flicker during late-night exam prep.",
    price: 1850,
    category: "Furniture",
    condition: "Like New",
    images: ["/images/products/brass-desk-lamp.jpg"],
    location: "Hostel Block B",
    listingType: "For Sale",
    exchangeDescription: "",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000004"),
    createdAt: "2026-12-06T18:05:00.000Z",
    updatedAt: "2026-12-06T18:05:00.000Z",
  },
  {
    _id: "690000000000000000000104",
    name: "Scientific Calculator + Graph Notebook Geometry Set",
    description:
      "Programmable dual-line scientific calculator in perfect working order with fresh solar/cell backup, paired with an unused 160gsm graph notebook and brass mechanical pencil.",
    price: 0,
    category: "Stationery",
    condition: "Good",
    images: ["/images/products/scientific-calculator.jpg"],
    location: "Engineering Atrium",
    listingType: "Exchange",
    exchangeDescription:
      "Looking to swap for an organic chemistry molecular model kit or a clean hardcover sketchbook set.",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000003"),
    createdAt: "2026-12-05T11:45:00.000Z",
    updatedAt: "2026-12-05T11:45:00.000Z",
  },
  {
    _id: "690000000000000000000105",
    name: "Mid-Century Walnut & Cognac Ergonomic Study Chair",
    description:
      "Solid bentwood frame with wipe-clean cognac faux-leather cushion and smooth 360-degree swivel. Very comfortable for 6-hour studio or coding sessions; selling before graduating.",
    price: 3200,
    category: "Furniture",
    condition: "Good",
    images: ["/images/products/study-chair-desk.jpg"],
    location: "North Gate",
    listingType: "For Sale",
    exchangeDescription: "",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000001"),
    createdAt: "2026-12-04T09:30:00.000Z",
    updatedAt: "2026-12-04T09:30:00.000Z",
  },
  {
    _id: "690000000000000000000106",
    name: "Wireless ANC Over-Ear Studio Headphones",
    description:
      "Crisp noise cancellation for the central reading room, 30-hour USB-C battery, earcups sanitized and condition is spotless. Includes tan travel pouch.",
    price: 4600,
    category: "Electronics",
    condition: "Like New",
    images: ["/images/products/headphones-audio.jpg"],
    location: "Student Center",
    listingType: "For Sale",
    exchangeDescription: "",
    status: "Reserved",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000002"),
    createdAt: "2026-12-03T16:10:00.000Z",
    updatedAt: "2026-12-03T16:10:00.000Z",
  },
  {
    _id: "690000000000000000000107",
    name: "Architectural Drafting & Fountain Pen Starter Kit",
    description:
      "Passing along unused architecture studio supplies: two A5 grid notebooks, solid brass ruler, precision compass, and fine-nib pen. Free to any first-year student who needs it.",
    price: 0,
    category: "Stationery",
    condition: "Like New",
    images: ["/images/products/stationery-kit.jpg"],
    location: "Main Library",
    listingType: "Free",
    exchangeDescription: "",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000004"),
    createdAt: "2026-12-02T12:00:00.000Z",
    updatedAt: "2026-12-02T12:00:00.000Z",
  },
  {
    _id: "690000000000000000000108",
    name: "Classic Olive-Sand Campus Commuter Bicycle",
    description:
      "Lightweight steel-frame city bike with freshly tuned brakes, puncture-resistant tires, tan comfort saddle, and sturdy U-lock included. Rides effortlessly across campus.",
    price: 5800,
    category: "Other",
    condition: "Good",
    images: ["/images/products/campus-bicycle.jpg"],
    location: "North Gate",
    listingType: "For Sale",
    exchangeDescription: "",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000003"),
    createdAt: "2026-12-01T08:40:00.000Z",
    updatedAt: "2026-12-01T08:40:00.000Z",
  },
  {
    _id: "690000000000000000000109",
    name: "Matte Cream Gooseneck Dorm Kettle & Stoneware Mug",
    description:
      "Fast-boil 800ml stainless interior kettle with auto shut-off and wood-accent handle, plus a handmade speckled ceramic mug. Descaled and spotless.",
    price: 1150,
    category: "Other",
    condition: "Like New",
    images: ["/images/products/ceramic-kettle-dorm.jpg"],
    location: "Hostel Block B",
    listingType: "For Sale",
    exchangeDescription: "",
    status: "Available",
    isActive: true,
    seller: SELLER_MAP.get("690000000000000000000002"),
    createdAt: "2026-11-29T19:20:00.000Z",
    updatedAt: "2026-11-29T19:20:00.000Z",
  },
];

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const val = item[key];
    if (val) acc[val] = (acc[val] ?? 0) + 1;
    return acc;
  }, {});
}

export function getDemoHomeData(featuredLimit = 8) {
  const active = DEMO_LISTINGS.filter((item) => item.isActive && item.status !== "Sold");
  const featured = active.slice(0, featuredLimit);
  const freeAndSwap = active
    .filter((item) => item.listingType === "Free" || item.listingType === "Exchange")
    .slice(0, 2);

  return {
    featured,
    freeAndSwap,
    categoryCounts: countBy(active, "category"),
    stats: {
      liveCount: active.length,
      freeCount: active.filter((item) => item.listingType !== "For Sale").length,
      sellerCount: new Set(active.map((item) => item.seller?._id).filter(Boolean)).size,
    },
  };
}

export function getDemoMarketplaceData(filters = {}) {
  const active = DEMO_LISTINGS.filter((item) => item.isActive && item.status !== "Sold");
  const categoryCounts = countBy(active, "category");
  const locationCounts = countBy(
    active.filter((item) => Boolean(item.location)),
    "location"
  );

  let filtered = [...active];

  const term = String(filters.search ?? "").trim().toLowerCase();
  if (term) {
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.location.toLowerCase().includes(term)
    );
  }

  const categoryList = [
    ...(Array.isArray(filters.categories) ? filters.categories : []),
    ...(filters.category ? [filters.category] : []),
  ].filter(Boolean);
  if (categoryList.length > 0) {
    filtered = filtered.filter((item) => categoryList.includes(item.category));
  }

  const conditionList = [
    ...(Array.isArray(filters.conditions) ? filters.conditions : []),
    ...(filters.condition ? [filters.condition] : []),
  ].filter(Boolean);
  if (conditionList.length > 0) {
    filtered = filtered.filter((item) => conditionList.includes(item.condition));
  }

  const locationFilter = String(filters.location ?? "").trim();
  if (locationFilter) {
    filtered = filtered.filter((item) => item.location === locationFilter);
  }

  if (filters.minPrice !== undefined && filters.minPrice !== null && filters.minPrice !== "") {
    const min = Number(filters.minPrice);
    if (Number.isFinite(min)) filtered = filtered.filter((item) => item.price >= min);
  }

  if (filters.maxPrice !== undefined && filters.maxPrice !== null && filters.maxPrice !== "") {
    const max = Number(filters.maxPrice);
    if (Number.isFinite(max)) filtered = filtered.filter((item) => item.price <= max);
  }

  const sort = filters.sort || "newest";
  if (sort === "price_asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price_desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "relevance" && term) {
    filtered.sort((a, b) => {
      const aName = a.name.toLowerCase().includes(term) ? 1 : 0;
      const bName = b.name.toLowerCase().includes(term) ? 1 : 0;
      return bName - aName;
    });
  } else {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const pagination = paginate(filtered.length, filters.page, filters.limit);
  const items = filtered.slice(pagination.skip, pagination.skip + pagination.limit);
  const { skip: _skip, ...meta } = pagination;

  return {
    items,
    ...meta,
    categoryCounts,
    locationCounts,
  };
}

export function getDemoListingDetail(id) {
  const listing = DEMO_LISTINGS.find((item) => item._id === id && item.isActive);
  if (!listing) return null;

  const sameCategory = DEMO_LISTINGS.filter(
    (item) =>
      item._id !== listing._id &&
      item.isActive &&
      item.status !== "Sold" &&
      item.category === listing.category
  );
  const fill = DEMO_LISTINGS.filter(
    (item) =>
      item._id !== listing._id &&
      item.isActive &&
      item.status !== "Sold" &&
      !sameCategory.some((match) => match._id === item._id)
  );

  return {
    listing,
    similar: [...sameCategory, ...fill].slice(0, 3),
  };
}

export function getDemoSellerProfile(id) {
  const seller = DEMO_SELLERS.find((entry) => entry._id === id);
  if (!seller) return null;

  const items = DEMO_LISTINGS.filter((item) => item.seller?._id === seller._id);
  return {
    seller,
    activeListings: items.filter((item) => item.isActive && item.status !== "Sold"),
    history: items.filter((item) => !item.isActive || item.status === "Sold"),
  };
}

export function getDemoSitemapListings() {
  return DEMO_LISTINGS.filter((item) => item.isActive && item.status !== "Sold").map((item) => ({
    id: item._id,
    updatedAt: item.updatedAt,
  }));
}
