import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const { url } = await req.json();
    if (!url) return new Response(JSON.stringify({ error: "Missing url" }), { status: 400 });

    const shortCode = Math.random().toString(36).substring(2, 8);

    const link = await prisma.link.create({
      data: {
        original: url,
        shortCode,
      },
    });

    const shortUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/${link.shortCode}`;

    return new Response(JSON.stringify({ shortUrl }), { status: 200 });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
