-- CreateEnum
CREATE TYPE "ProposalStatus" AS ENUM ('DRAFT', 'VOTING', 'SUCCEEDED', 'DEFEATED', 'EXECUTING', 'COMPLETED', 'CANCELLED');

-- CreateTable
CREATE TABLE "Community" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "realmPubkey" TEXT NOT NULL,
    "tokenMint" TEXT NOT NULL,
    "treasuryPda" TEXT NOT NULL,
    "governancePda" TEXT NOT NULL,
    "voteDuration" INTEGER NOT NULL DEFAULT 259200,
    "approvalThreshold" INTEGER NOT NULL DEFAULT 60,
    "minTokensToPropose" DOUBLE PRECISION NOT NULL DEFAULT 100,
    "communeFeeBps" INTEGER NOT NULL DEFAULT 300,
    "creatorWallet" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Community_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Proposal" (
    "id" TEXT NOT NULL,
    "proposalPubkey" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" "ProposalStatus" NOT NULL DEFAULT 'DRAFT',
    "proposerWallet" TEXT NOT NULL,
    "transferAmount" DOUBLE PRECISION,
    "transferTo" TEXT,
    "yesVotes" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "noVotes" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "abstainVotes" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "communityId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "votingEndsAt" TIMESTAMP(3),

    CONSTRAINT "Proposal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChatMessage" (
    "id" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "walletAddress" TEXT,
    "communityId" TEXT NOT NULL,
    "actionType" TEXT,
    "actionData" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ChatMessage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Community_realmPubkey_key" ON "Community"("realmPubkey");

-- CreateIndex
CREATE UNIQUE INDEX "Proposal_proposalPubkey_key" ON "Proposal"("proposalPubkey");

-- AddForeignKey
ALTER TABLE "Proposal" ADD CONSTRAINT "Proposal_communityId_fkey" FOREIGN KEY ("communityId") REFERENCES "Community"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChatMessage" ADD CONSTRAINT "ChatMessage_communityId_fkey" FOREIGN KEY ("communityId") REFERENCES "Community"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
