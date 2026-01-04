import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const queries = await prisma.savedQuery.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(queries);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, config } = body;

  if (!name || !config) {
    return NextResponse.json(
      { error: "name dan config wajib" },
      { status: 400 }
    );
  }

  const savedQuery = await prisma.savedQuery.create({
    data: {
      name,
      config,
      userId: 1, //* hardcoded for userId = 1
    },
  });

  return NextResponse.json(savedQuery, { status: 201 });
}
