import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";

/**
 * POST /api/proposals/create
 *
 * Caches a proposal in the database after it has been created on-chain.
 * The frontend handles Solana transaction signing; this endpoint stores
 * the result for fast reads.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      communityId,
      proposalPubkey,
      title,
      description,
      proposerWallet,
      transferAmount,
      transferTo,
      votingEndsAt,
    } = body;

    if (!communityId || !proposalPubkey || !title || !description || !proposerWallet) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify community exists
    const community = await prisma.community.findUnique({
      where: { id: communityId },
    });

    if (!community) {
      return Response.json(
        { error: "Community not found" },
        { status: 404 }
      );
    }

    const proposal = await prisma.proposal.create({
      data: {
        communityId,
        proposalPubkey,
        title,
        description,
        proposerWallet,
        status: "VOTING",
        transferAmount: transferAmount ?? null,
        transferTo: transferTo ?? null,
        votingEndsAt: votingEndsAt ? new Date(votingEndsAt) : null,
      },
    });

    return Response.json(proposal, { status: 201 });
  } catch (error: any) {
    if (error.code === "P2002") {
      return Response.json(
        { error: "A proposal with this pubkey already exists" },
        { status: 409 }
      );
    }
    console.error("Failed to create proposal:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
