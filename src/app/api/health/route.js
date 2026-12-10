import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  const startedAt = Date.now();

  try {
    const mongoose = await connectToDatabase();
    await mongoose.connection.db.admin().ping();

    return Response.json(
      {
        success: true,
        message: "UniMart API is running",
        service: "UniMart",
        database: "connected",
        latencyMs: Date.now() - startedAt,
        timestamp: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[UniMart health]", error);
    return Response.json(
      {
        success: false,
        message: "UniMart API is running, but the database is unreachable",
        service: "UniMart",
        database: "unavailable",
        timestamp: new Date().toISOString(),
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
