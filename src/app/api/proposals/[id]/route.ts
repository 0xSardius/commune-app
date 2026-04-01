import type { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";

/**
 * GET /api/proposals/[id]
 *
 * Returns a single proposal with its community context.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const proposal = await prisma.proposal.findUnique({
    where: { id },
    include: { community: true },
  });

  if (!proposal) {
    return Response.json({ error: "Proposal not found" }, { status: 404 });
  }

  return Response.json(proposal);
}

/**
 * PATCH /api/proposals/[id]
 *
 * Updates proposal status and vote tallies (e.g. after syncing from chain).
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const { status, yesVotes, noVotes, abstainVotes } = body;

  try {
    const proposal = await prisma.proposal.update({
      where: { id },
      data: {
        ...(status !== undefined && { status }),
        ...(yesVotes !== undefined && { yesVotes }),
        ...(noVotes !== undefined && { noVotes }),
        ...(abstainVotes !== undefined && { abstainVotes }),
      },
    });

    return Response.json(proposal);
  } catch (error: any) {
    if (error.code === "P2025") {
      return Response.json({ error: "Proposal not found" }, { status: 404 });
    }
    console.error("Failed to update proposal:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
