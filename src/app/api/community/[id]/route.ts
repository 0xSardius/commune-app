import type { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";

/**
 * GET /api/community/[id]
 *
 * Returns a community with its proposals.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const community = await prisma.community.findUnique({
    where: { id },
    include: {
      proposals: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!community) {
    return Response.json({ error: "Community not found" }, { status: 404 });
  }

  return Response.json(community);
}

/**
 * PATCH /api/community/[id]
 *
 * Updates community config (e.g. after on-chain governance config change).
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const { name, description, voteDuration, approvalThreshold, minTokensToPropose, communeFeeBps } = body;

  try {
    const community = await prisma.community.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(voteDuration !== undefined && { voteDuration }),
        ...(approvalThreshold !== undefined && { approvalThreshold }),
        ...(minTokensToPropose !== undefined && { minTokensToPropose }),
        ...(communeFeeBps !== undefined && { communeFeeBps }),
      },
    });

    return Response.json(community);
  } catch (error: any) {
    if (error.code === "P2025") {
      return Response.json({ error: "Community not found" }, { status: 404 });
    }
    console.error("Failed to update community:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
