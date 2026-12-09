import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import mongoose from "mongoose";
import Listing from "../src/models/listing.js";
import Seller from "../src/models/seller.js";
import { hashPassword } from "../src/lib/password.js";
import { DEMO_LISTINGS, DEMO_SELLERS } from "../src/lib/sample-catalog.js";
import { pickCuratedPhotoForListing } from "../src/lib/curated-photos.js";

function loadEnvFile(filename) {
  const fullPath = path.resolve(process.cwd(), filename);
  if (!existsSync(fullPath)) return;

  const lines = readFileSync(fullPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

const args = new Set(process.argv.slice(2));
const refreshOnly = args.has("--refresh-photos");
const resetSeeded = args.has("--reset");

const MONGODB_URI = process.env.MONGODB_URI?.trim();
const MONGODB_DB = process.env.MONGODB_DB?.trim() || "campus_cart";

if (!MONGODB_URI) {
  console.error(
    "[CampusCart seed] Missing MONGODB_URI. Add it to .env.local or pass it in the environment."
  );
  process.exit(1);
}

async function seedCatalog() {
  const passwordHash = await hashPassword("CampusCart@2026");

  for (const seller of DEMO_SELLERS) {
    await Seller.updateOne(
      { email: seller.email },
      {
        $setOnInsert: {
          _id: new mongoose.Types.ObjectId(seller._id),
          name: seller.name,
          email: seller.email,
          phone: seller.phone,
          contactPreference: seller.contactPreference,
          passwordHash,
        },
      },
      { upsert: true }
    );
  }

  let created = 0;
  let updated = 0;

  for (const item of DEMO_LISTINGS) {
    const sellerDoc = await Seller.findOne({ email: item.seller.email }).select("_id").lean();
    if (!sellerDoc) continue;

    const listingId = new mongoose.Types.ObjectId(item._id);
    const existing = await Listing.findById(listingId);

    if (!existing) {
      await Listing.create({
        _id: listingId,
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
        condition: item.condition,
        images: item.images,
        location: item.location,
        listingType: item.listingType,
        exchangeDescription: item.exchangeDescription,
        status: item.status,
        isActive: item.isActive,
        seller: sellerDoc._id,
      });
      created += 1;
    } else if (resetSeeded) {
      existing.set({
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
        condition: item.condition,
        images: item.images,
        location: item.location,
        listingType: item.listingType,
        exchangeDescription: item.exchangeDescription,
        status: item.status,
        isActive: item.isActive,
      });
      await existing.save();
      updated += 1;
    }
  }

  console.log(
    `[CampusCart seed] Demo sellers ready (${DEMO_SELLERS.length}). Listings created: ${created}, updated: ${updated}.`
  );
}

async function refreshAllListingPhotos() {
  const listings = await Listing.find({});
  let updated = 0;

  for (const listing of listings) {
    const nextCover = pickCuratedPhotoForListing({
      name: listing.name,
      category: listing.category,
    });
    const currentCover = listing.images?.[0];
    if (currentCover !== nextCover) {
      listing.images = [nextCover];
      await listing.save();
      updated += 1;
    }
  }

  console.log(
    `[CampusCart refresh-photos] Checked ${listings.length} listings; updated photos on ${updated} listing(s).`
  );
}

async function main() {
  await mongoose.connect(MONGODB_URI, {
    dbName: MONGODB_DB,
    serverSelectionTimeoutMS: 10000,
  });

  try {
    if (refreshOnly) {
      await refreshAllListingPhotos();
    } else {
      await seedCatalog();
      if (args.has("--with-refresh")) {
        await refreshAllListingPhotos();
      }
    }
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((error) => {
  console.error("[CampusCart seed] Failed:", error);
  process.exit(1);
});
