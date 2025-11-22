import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET(req, { params }) {
  try {
    const { code } = params;

    // Find matching short code
    const link = await prisma.link.findUnique({
      where: { shortCode: code },
    });

    if (!link) {
      return new Response("Not Found", { status: 404 });
    }

    // Increase click count
    await prisma.link.update({
      where: { id: link.id },
      data: { clicks: { increment: 1 } }
    });

    // Redirect to original URL
    return Response.redirect(link.original);
  } catch (error) {
    console.error("Error:", error);
    return new Response("Server Error", { status: 500 });
  }
}
