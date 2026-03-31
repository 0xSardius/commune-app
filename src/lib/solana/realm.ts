import {
  Connection,
  PublicKey,
  TransactionInstruction,
  Keypair,
} from "@solana/web3.js";
import {
  withCreateRealm,
  withCreateGovernance,
  withCreateNativeTreasury,
  GovernanceConfig,
  VoteThreshold,
  VoteThresholdType,
  VoteTipping,
  MintMaxVoteWeightSource,
  MintMaxVoteWeightSourceType,
  getRealm,
  getGovernance,
  getNativeTreasuryAddress,
} from "@solana/spl-governance";
import BN from "bn.js";

// SPL Governance program on mainnet/devnet
const GOVERNANCE_PROGRAM_ID = new PublicKey(
  "GovER5Lthms3bLBqWub97yVrMmEogzX7xNjdXpPPCVZw"
);

export { GOVERNANCE_PROGRAM_ID };

// The on-chain program is v3.1.2 but the SDK's getGovernanceProgramVersion()
// misdetects as v1 due to metadata parsing issues. Hardcode v3 until the SDK
// is updated. This affects instruction serialization format.
const PROGRAM_VERSION = 3;

/**
 * Returns the governance program version. Currently hardcoded to 3
 * because the SDK's auto-detection is broken for the current on-chain program.
 */
export function getProgramVersion(): number {
  return PROGRAM_VERSION;
}

export interface CreateRealmParams {
  connection: Connection;
  /** Wallet paying for the transaction */
  payer: PublicKey;
  /** Name of the realm/commune */
  name: string;
  /** SPL token mint used for community governance (e.g. Bags token) */
  communityMint: PublicKey;
  /** Minimum community token weight needed to create a governance */
  minCommunityWeightToCreateGovernance: BN;
}

/**
 * Builds instructions to create a new SPL Governance Realm.
 * Returns the instructions and the derived realm address.
 */
export async function buildCreateRealmInstructions({
  connection,
  payer,
  name,
  communityMint,
  minCommunityWeightToCreateGovernance,
}: CreateRealmParams): Promise<{
  instructions: TransactionInstruction[];
  realmAddress: PublicKey;
}> {
  const instructions: TransactionInstruction[] = [];
  const programVersion = getProgramVersion();

  const realmAddress = await withCreateRealm(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    name,
    payer, // realmAuthority
    communityMint,
    payer, // payer
    undefined, // councilMint
    MintMaxVoteWeightSource.FULL_SUPPLY_FRACTION,
    minCommunityWeightToCreateGovernance,
    undefined, // communityTokenConfig
    undefined // councilTokenConfig
  );

  return { instructions, realmAddress };
}

export interface ConfigureGovernanceParams {
  connection: Connection;
  payer: PublicKey;
  realmAddress: PublicKey;
  tokenOwnerRecord: PublicKey;
  /** Percentage of yes votes needed to pass (e.g. 60) */
  approvalThresholdPercentage: number;
  /** Voting duration in seconds (e.g. 259200 = 3 days) */
  baseVotingTimeSeconds: number;
  /** Minimum tokens needed to create a proposal */
  minTokensToCreateProposal: BN;
}

/**
 * Builds instructions to create a Governance account with a native treasury.
 * Returns the governance address and treasury PDA.
 */
export async function buildConfigureGovernanceInstructions({
  connection,
  payer,
  realmAddress,
  tokenOwnerRecord,
  approvalThresholdPercentage,
  baseVotingTimeSeconds,
  minTokensToCreateProposal,
}: ConfigureGovernanceParams): Promise<{
  instructions: TransactionInstruction[];
  governanceAddress: PublicKey;
  treasuryAddress: PublicKey;
}> {
  const instructions: TransactionInstruction[] = [];
  const programVersion = getProgramVersion();

  // The governed account — we use a fresh keypair as a dummy since
  // we're creating a governance that manages a native treasury (SOL),
  // not an existing program or mint.
  const governedAccount = Keypair.generate().publicKey;

  const config = new GovernanceConfig({
    communityVoteThreshold: new VoteThreshold({
      type: VoteThresholdType.YesVotePercentage,
      value: approvalThresholdPercentage,
    }),
    minCommunityTokensToCreateProposal: minTokensToCreateProposal,
    minInstructionHoldUpTime: 0,
    baseVotingTime: baseVotingTimeSeconds,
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
    payer, // payer
    payer // createAuthority
  );

  // Create a native SOL treasury PDA for this governance
  await withCreateNativeTreasury(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    governanceAddress,
    payer
  );

  const treasuryAddress = await getNativeTreasuryAddress(
    GOVERNANCE_PROGRAM_ID,
    governanceAddress
  );

  return { instructions, governanceAddress, treasuryAddress };
}

/**
 * Fetch realm account data.
 */
export async function fetchRealm(
  connection: Connection,
  realmAddress: PublicKey
) {
  return getRealm(connection, realmAddress);
}

/**
 * Fetch governance account data.
 */
export async function fetchGovernance(
  connection: Connection,
  governanceAddress: PublicKey
) {
  return getGovernance(connection, governanceAddress);
}
