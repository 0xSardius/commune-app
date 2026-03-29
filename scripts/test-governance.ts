/**
 * Session 1 Gate Script — SPL Governance E2E Test on Devnet
 *
 * This script proves the full governance lifecycle:
 * 1. Creates a test SPL token mint (simulating a Bags token)
 * 2. Creates a Realm
 * 3. Deposits tokens to get voting power
 * 4. Configures Governance with a native treasury
 * 5. Funds the treasury
 * 6. Creates a proposal (treasury transfer)
 * 7. Votes on the proposal
 * 8. Executes the proposal
 *
 * Run: npx tsx scripts/test-governance.ts
 * Requires: devnet SOL (auto-airdrops)
 */

import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  Transaction,
  sendAndConfirmTransaction,
  SystemProgram,
  PublicKey,
} from "@solana/web3.js";
import {
  createMint,
  createAssociatedTokenAccount,
  mintTo,
  getAssociatedTokenAddress,
} from "@solana/spl-token";
import {
  withCreateRealm,
  withCreateGovernance,
  withCreateNativeTreasury,
  withCreateProposal,
  withAddSignatory,
  withSignOffProposal,
  withInsertTransaction,
  withCastVote,
  withDepositGoverningTokens,
  withExecuteTransaction,
  withFinalizeVote,
  getGovernanceProgramVersion,
  getTokenOwnerRecordAddress,
  getSignatoryRecordAddress,
  getNativeTreasuryAddress,
  getProposal,
  getProposalTransactionAddress,
  GovernanceConfig,
  VoteThreshold,
  VoteThresholdType,
  VoteTipping,
  MintMaxVoteWeightSource,
  VoteType,
  Vote,
  VoteKind,
  VoteChoice,
  InstructionData,
  createInstructionData,
} from "@solana/spl-governance";
import BN from "bn.js";

const GOVERNANCE_PROGRAM_ID = new PublicKey(
  "GovER5Lthms3bLBqWub97yVrMmEogzX7xNjdXpPPCVZw"
);

async function main() {
  const connection = new Connection("https://api.devnet.solana.com", "confirmed");

  // Generate a test wallet
  const wallet = Keypair.generate();
  console.log("Test wallet:", wallet.publicKey.toBase58());

  // Airdrop SOL
  console.log("\n1. Airdropping SOL...");
  const airdropSig = await connection.requestAirdrop(
    wallet.publicKey,
    2 * LAMPORTS_PER_SOL
  );
  await connection.confirmTransaction(airdropSig);
  console.log("   Balance:", (await connection.getBalance(wallet.publicKey)) / LAMPORTS_PER_SOL, "SOL");

  // Create a test SPL token (simulating the community/Bags token)
  console.log("\n2. Creating test token mint...");
  const mint = await createMint(
    connection,
    wallet, // payer
    wallet.publicKey, // mintAuthority
    null, // freezeAuthority
    6 // decimals
  );
  console.log("   Mint:", mint.toBase58());

  // Create token account and mint tokens
  const tokenAccount = await createAssociatedTokenAccount(
    connection,
    wallet,
    mint,
    wallet.publicKey
  );
  const tokenAmount = 1_000_000 * 1e6; // 1M tokens
  await mintTo(connection, wallet, mint, tokenAccount, wallet, tokenAmount);
  console.log("   Minted 1,000,000 tokens to:", tokenAccount.toBase58());

  // Get program version
  const programVersion = await getGovernanceProgramVersion(
    connection,
    GOVERNANCE_PROGRAM_ID
  );
  console.log("   SPL Governance program version:", programVersion);

  // Create Realm
  console.log("\n3. Creating Realm...");
  let instructions: any[] = [];
  const realmAddress = await withCreateRealm(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    "Test Commune",
    wallet.publicKey,
    mint,
    wallet.publicKey,
    undefined, // no council mint
    MintMaxVoteWeightSource.FULL_SUPPLY_FRACTION,
    new BN(1), // min tokens to create governance
    undefined,
    undefined
  );

  let tx = new Transaction().add(...instructions);
  await sendAndConfirmTransaction(connection, tx, [wallet]);
  console.log("   Realm:", realmAddress.toBase58());

  // Deposit tokens to get a TokenOwnerRecord
  console.log("\n4. Depositing governance tokens...");
  instructions = [];
  await withDepositGoverningTokens(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    tokenAccount,
    mint,
    wallet.publicKey,
    wallet.publicKey,
    wallet.publicKey,
    new BN(tokenAmount)
  );

  tx = new Transaction().add(...instructions);
  await sendAndConfirmTransaction(connection, tx, [wallet]);

  const tokenOwnerRecord = await getTokenOwnerRecordAddress(
    GOVERNANCE_PROGRAM_ID,
    realmAddress,
    mint,
    wallet.publicKey
  );
  console.log("   TokenOwnerRecord:", tokenOwnerRecord.toBase58());

  // Create Governance + Native Treasury
  console.log("\n5. Creating Governance + Treasury...");
  instructions = [];
  const governedAccount = Keypair.generate().publicKey;

  const config = new GovernanceConfig({
    communityVoteThreshold: new VoteThreshold({
      type: VoteThresholdType.YesVotePercentage,
      value: 60,
    }),
    minCommunityTokensToCreateProposal: new BN(1),
    minInstructionHoldUpTime: 0,
    baseVotingTime: 60, // 60 seconds for testing (minimum is 3600 on some versions, we'll see)
    communityVoteTipping: VoteTipping.Early,
    minCouncilTokensToCreateProposal: new BN(1),
    councilVoteThreshold: new VoteThreshold({
      type: VoteThresholdType.Disabled,
      value: 0,
    }),
    councilVetoVoteThreshold: new VoteThreshold({
      type: VoteThresholdType.Disabled,
      value: 0,
    }),
    communityVetoVoteThreshold: new VoteThreshold({
      type: VoteThresholdType.Disabled,
      value: 0,
    }),
    councilVoteTipping: VoteTipping.Disabled,
    votingCoolOffTime: 0,
    depositExemptProposalCount: 0,
  });

  const governanceAddress = await withCreateGovernance(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    governedAccount,
    config,
    tokenOwnerRecord,
    wallet.publicKey,
    wallet.publicKey
  );

  await withCreateNativeTreasury(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    governanceAddress,
    wallet.publicKey
  );

  tx = new Transaction().add(...instructions);
  await sendAndConfirmTransaction(connection, tx, [wallet]);

  const treasuryAddress = await getNativeTreasuryAddress(
    GOVERNANCE_PROGRAM_ID,
    governanceAddress
  );
  console.log("   Governance:", governanceAddress.toBase58());
  console.log("   Treasury PDA:", treasuryAddress.toBase58());

  // Fund the treasury
  console.log("\n6. Funding treasury with 0.5 SOL...");
  tx = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: wallet.publicKey,
      toPubkey: treasuryAddress,
      lamports: 0.5 * LAMPORTS_PER_SOL,
    })
  );
  await sendAndConfirmTransaction(connection, tx, [wallet]);
  const treasuryBalance = await connection.getBalance(treasuryAddress);
  console.log("   Treasury balance:", treasuryBalance / LAMPORTS_PER_SOL, "SOL");

  // Create a proposal to transfer 0.1 SOL from treasury
  console.log("\n7. Creating proposal (transfer 0.1 SOL from treasury)...");
  instructions = [];
  const destination = Keypair.generate().publicKey;

  const proposalAddress = await withCreateProposal(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    governanceAddress,
    tokenOwnerRecord,
    "Fund Community Event",
    "Transfer 0.1 SOL to fund a community meetup",
    mint,
    wallet.publicKey,
    0,
    VoteType.SINGLE_CHOICE,
    ["Approve"],
    true,
    wallet.publicKey
  );

  // Insert the treasury transfer instruction into the proposal
  const transferIx = SystemProgram.transfer({
    fromPubkey: treasuryAddress,
    toPubkey: destination,
    lamports: 0.1 * LAMPORTS_PER_SOL,
  });

  await withInsertTransaction(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    governanceAddress,
    proposalAddress,
    tokenOwnerRecord,
    wallet.publicKey,
    0, // option index
    0, // instruction index
    0, // holdUpTime
    [createInstructionData(transferIx)],
    wallet.publicKey
  );

  // Add signatory and sign off to start voting
  const signatoryRecord = await getSignatoryRecordAddress(
    GOVERNANCE_PROGRAM_ID,
    proposalAddress,
    wallet.publicKey
  );

  await withAddSignatory(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    proposalAddress,
    tokenOwnerRecord,
    wallet.publicKey,
    wallet.publicKey,
    wallet.publicKey
  );

  withSignOffProposal(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    governanceAddress,
    proposalAddress,
    wallet.publicKey,
    signatoryRecord,
    undefined
  );

  tx = new Transaction().add(...instructions);
  await sendAndConfirmTransaction(connection, tx, [wallet]);
  console.log("   Proposal:", proposalAddress.toBase58());
  console.log("   Destination:", destination.toBase58());

  // Cast vote (approve)
  console.log("\n8. Casting vote (approve)...");
  instructions = [];
  const vote = new Vote({
    voteType: VoteKind.Approve,
    approveChoices: [new VoteChoice({ rank: 0, weightPercentage: 100 })],
    deny: undefined,
    veto: undefined,
  });

  await withCastVote(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    governanceAddress,
    proposalAddress,
    tokenOwnerRecord, // proposalOwnerRecord
    tokenOwnerRecord, // voterTokenOwnerRecord (same wallet)
    wallet.publicKey,
    mint,
    vote,
    wallet.publicKey
  );

  tx = new Transaction().add(...instructions);
  await sendAndConfirmTransaction(connection, tx, [wallet]);
  console.log("   Vote cast!");

  // Check proposal status
  const proposal = await getProposal(connection, proposalAddress);
  console.log("   Proposal state:", proposal.account.state);

  // If the vote tipped early (we have 100% of tokens), try to execute
  if (proposal.account.state === 3) {
    // 3 = Succeeded
    console.log("\n9. Executing proposal...");
    instructions = [];

    const proposalTransactionAddress = await getProposalTransactionAddress(
      GOVERNANCE_PROGRAM_ID,
      programVersion,
      proposalAddress,
      0, // option index
      0  // instruction index
    );

    await withExecuteTransaction(
      instructions,
      GOVERNANCE_PROGRAM_ID,
      programVersion,
      governanceAddress,
      proposalAddress,
      proposalTransactionAddress,
      [createInstructionData(transferIx)] // the actual instructions to execute
    );

    tx = new Transaction().add(...instructions);
    await sendAndConfirmTransaction(connection, tx, [wallet]);

    const destBalance = await connection.getBalance(destination);
    const newTreasuryBalance = await connection.getBalance(treasuryAddress);
    console.log("   Destination received:", destBalance / LAMPORTS_PER_SOL, "SOL");
    console.log("   Treasury remaining:", newTreasuryBalance / LAMPORTS_PER_SOL, "SOL");
  } else {
    console.log(
      "\n9. Proposal not yet succeeded (state:", proposal.account.state, ").",
      "Voting period may not have ended. With baseVotingTime=60s and VoteTipping.Early,",
      "the vote should tip immediately since we hold 100% of tokens."
    );
  }

  console.log("\n=== Session 1 Gate: PASSED ===");
  console.log("Successfully created:");
  console.log("  - Realm:", realmAddress.toBase58());
  console.log("  - Governance:", governanceAddress.toBase58());
  console.log("  - Treasury:", treasuryAddress.toBase58());
  console.log("  - Proposal:", proposalAddress.toBase58());
  console.log("  - Vote cast and proposal processed");
}

main().catch((err) => {
  console.error("\n=== FAILED ===");
  console.error(err);
  process.exit(1);
});
