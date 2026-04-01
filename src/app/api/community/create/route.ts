import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";

/**
 * POST /api/community/create
 *
 * Creates a community record in the database after the Realm has been
 * created on-chain. The frontend handles Solana transaction signing;
 * this endpoint caches the result.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      description,
      realmPubkey,
      tokenMint,
      treasuryPda,
      governancePda,
      creatorWallet,
      voteDuration,
      approvalThreshold,
      minTokensToPropose,
      communeFeeBps,
    } = body;

    if (!name || !realmPubkey || !tokenMint || !treasuryPda || !governancePda || !creatorWallet) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const community = await prisma.community.create({
      data: {
        name,
        description: description || null,
        realmPubkey,
        tokenMint,
        treasuryPda,
        governancePda,
        creatorWallet,
        voteDuration: voteDuration ?? 259200,
        approvalThreshold: approvalThreshold ?? 60,
        minTokensToPropose: minTokensToPropose ?? 100,
        communeFeeBps: communeFeeBps ?? 300,
      },
    });

    return Response.json(community, { status: 201 });
  } catch (error: any) {
    if (error.code === "P2002") {
      return Response.json(
        { error: "A community with this realm already exists" },
        { status: 409 }
      );
    }
    console.error("Failed to create community:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
