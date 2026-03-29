import {
  Connection,
  PublicKey,
  TransactionInstruction,
} from "@solana/web3.js";
import {
  withCastVote,
  withDepositGoverningTokens,
  withWithdrawGoverningTokens,
  withCreateTokenOwnerRecord,
  withRelinquishVote,
  getGovernanceProgramVersion,
  getTokenOwnerRecordAddress,
  getTokenOwnerRecord,
  getVoteRecordsByVoter,
  Vote,
  VoteKind,
  VoteChoice,
} from "@solana/spl-governance";
import { GOVERNANCE_PROGRAM_ID } from "./realm";
import BN from "bn.js";

/**
 * Builds instructions to deposit community tokens into the realm.
 * This is required before a member can vote — their vote weight equals
 * the number of tokens deposited.
 */
export async function buildDepositTokensInstructions({
  connection,
  payer,
  realmAddress,
  governingTokenMint,
  tokenSource,
  amount,
}: {
  connection: Connection;
  payer: PublicKey;
  realmAddress: PublicKey;
  governingTokenMint: PublicKey;
  /** The token account holding the user's governance tokens */
  tokenSource: PublicKey;
  amount: BN;
}): Promise<{
  instructions: TransactionInstruction[];
  tokenOwnerRecord: PublicKey;
}> {
  const instructions: TransactionInstruction[] = [];
  const programVersion = await getGovernanceProgramVersion(
    connection,
    GOVERNANCE_PROGRAM_ID
  );

  await withDepositGoverningTokens(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    tokenSource,
    governingTokenMint,
    payer, // governingTokenOwner
    payer, // governingTokenSourceAuthority
    payer, // payer
    amount
  );

  const tokenOwnerRecord = await getTokenOwnerRecordAddress(
    GOVERNANCE_PROGRAM_ID,
    realmAddress,
    governingTokenMint,
    payer
  );

  return { instructions, tokenOwnerRecord };
}

export type VoteDirection = "approve" | "deny" | "abstain" | "veto";

/**
 * Builds instructions to cast a vote on an active proposal.
 */
export async function buildCastVoteInstructions({
  connection,
  payer,
  realmAddress,
  governanceAddress,
  proposalAddress,
  proposalOwnerRecord,
  governingTokenMint,
  direction,
}: {
  connection: Connection;
  payer: PublicKey;
  realmAddress: PublicKey;
  governanceAddress: PublicKey;
  proposalAddress: PublicKey;
  /** TokenOwnerRecord of the proposal creator */
  proposalOwnerRecord: PublicKey;
  governingTokenMint: PublicKey;
  direction: VoteDirection;
}): Promise<{
  instructions: TransactionInstruction[];
}> {
  const instructions: TransactionInstruction[] = [];
  const programVersion = await getGovernanceProgramVersion(
    connection,
    GOVERNANCE_PROGRAM_ID
  );

  const voterTokenOwnerRecord = await getTokenOwnerRecordAddress(
    GOVERNANCE_PROGRAM_ID,
    realmAddress,
    governingTokenMint,
    payer
  );

  const vote = buildVote(direction);

  await withCastVote(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    governanceAddress,
    proposalAddress,
    proposalOwnerRecord,
    voterTokenOwnerRecord,
    payer, // governanceAuthority
    governingTokenMint,
    vote,
    payer // payer
  );

  return { instructions };
}

function buildVote(direction: VoteDirection): Vote {
  switch (direction) {
    case "approve":
      return new Vote({
        voteType: VoteKind.Approve,
        approveChoices: [new VoteChoice({ rank: 0, weightPercentage: 100 })],
        deny: undefined,
        veto: undefined,
      });
    case "deny":
      return new Vote({
        voteType: VoteKind.Deny,
        approveChoices: undefined,
        deny: true,
        veto: undefined,
      });
    case "abstain":
      return new Vote({
        voteType: VoteKind.Abstain,
        approveChoices: undefined,
        deny: undefined,
        veto: undefined,
      });
    case "veto":
      return new Vote({
        voteType: VoteKind.Veto,
        approveChoices: undefined,
        deny: undefined,
        veto: true,
      });
  }
}

/**
 * Builds instructions to withdraw deposited tokens from the realm.
 */
export async function buildWithdrawTokensInstructions({
  connection,
  payer,
  realmAddress,
  governingTokenMint,
  tokenDestination,
}: {
  connection: Connection;
  payer: PublicKey;
  realmAddress: PublicKey;
  governingTokenMint: PublicKey;
  /** The token account to receive the withdrawn tokens */
  tokenDestination: PublicKey;
}): Promise<{
  instructions: TransactionInstruction[];
}> {
  const instructions: TransactionInstruction[] = [];
  const programVersion = await getGovernanceProgramVersion(
    connection,
    GOVERNANCE_PROGRAM_ID
  );

  await withWithdrawGoverningTokens(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    tokenDestination,
    governingTokenMint,
    payer // governingTokenOwner
  );

  return { instructions };
}

/**
 * Fetch the token owner record for a specific wallet in a realm.
 */
export async function fetchTokenOwnerRecord(
  connection: Connection,
  realmAddress: PublicKey,
  governingTokenMint: PublicKey,
  owner: PublicKey
) {
  const address = await getTokenOwnerRecordAddress(
    GOVERNANCE_PROGRAM_ID,
    realmAddress,
    governingTokenMint,
    owner
  );
  return getTokenOwnerRecord(connection, address);
}

/**
 * Fetch all vote records for a specific voter.
 */
export async function fetchVoteRecordsByVoter(
  connection: Connection,
  voter: PublicKey
) {
  return getVoteRecordsByVoter(connection, GOVERNANCE_PROGRAM_ID, voter);
}
