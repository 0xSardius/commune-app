import type { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";

/**
 * POST /api/proposals/[id]/vote
 *
 * Records a vote in the cached tallies after the on-chain vote is confirmed.
 * The frontend handles the Solana castVote transaction; this endpoint
 * updates the cached vote counts for fast reads.
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const { vote, weight } = body;

  if (!vote || weight === undefined) {
    return Response.json(
      { error: "Missing required fields: vote, weight" },
      { status: 400 }
    );
  }

  if (!["approve", "deny", "abstain"].includes(vote)) {
    return Response.json(
      { error: "vote must be 'approve', 'deny', or 'abstain'" },
      { status: 400 }
    );
  }

  try {
    const proposal = await prisma.proposal.findUnique({ where: { id } });
    if (!proposal) {
      return Response.json({ error: "Proposal not found" }, { status: 404 });
    }

    const updateData: Record<string, number> = {};
    if (vote === "approve") updateData.yesVotes = proposal.yesVotes + weight;
    if (vote === "deny") updateData.noVotes = proposal.noVotes + weight;
    if (vote === "abstain") updateData.abstainVotes = proposal.abstainVotes + weight;

    const updated = await prisma.proposal.update({
      where: { id },
      data: updateData,
    });

    return Response.json(updated);
  } catch (error: any) {
    console.error("Failed to record vote:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
