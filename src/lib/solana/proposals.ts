import {
  Connection,
  PublicKey,
  TransactionInstruction,
} from "@solana/web3.js";
import {
  withCreateProposal,
  withSignOffProposal,
  withAddSignatory,
  withInsertTransaction,
  getGovernanceProgramVersion,
  getProposal,
  getAllProposals,
  getTokenOwnerRecordAddress,
  getSignatoryRecordAddress,
  VoteType,
  InstructionData,
  createInstructionData,
} from "@solana/spl-governance";
import { GOVERNANCE_PROGRAM_ID } from "./realm";

export interface CreateProposalParams {
  connection: Connection;
  payer: PublicKey;
  realmAddress: PublicKey;
  governanceAddress: PublicKey;
  /** The token mint used for governance (community token) */
  governingTokenMint: PublicKey;
  /** Title of the proposal */
  name: string;
  /** Description or link to description */
  descriptionLink: string;
  /** Optional: instructions to execute if proposal passes (e.g. treasury transfer) */
  executionInstructions?: InstructionData[];
}

/**
 * Builds instructions to create a proposal and immediately sign it off
 * so it enters voting. The proposer acts as their own signatory.
 */
export async function buildCreateProposalInstructions({
  connection,
  payer,
  realmAddress,
  governanceAddress,
  governingTokenMint,
  name,
  descriptionLink,
  executionInstructions,
}: CreateProposalParams): Promise<{
  instructions: TransactionInstruction[];
  proposalAddress: PublicKey;
}> {
  const instructions: TransactionInstruction[] = [];
  const programVersion = await getGovernanceProgramVersion(
    connection,
    GOVERNANCE_PROGRAM_ID
  );

  const tokenOwnerRecord = await getTokenOwnerRecordAddress(
    GOVERNANCE_PROGRAM_ID,
    realmAddress,
    governingTokenMint,
    payer
  );

  const proposalAddress = await withCreateProposal(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    governanceAddress,
    tokenOwnerRecord,
    name,
    descriptionLink,
    governingTokenMint,
    payer, // governanceAuthority
    0, // proposalIndex (unused in V3)
    VoteType.SINGLE_CHOICE,
    ["Approve"], // options
    true, // useDenyOption
    payer // payer
  );

  // If there are execution instructions (e.g. a treasury transfer),
  // insert them into the proposal
  if (executionInstructions && executionInstructions.length > 0) {
    await withInsertTransaction(
      instructions,
      GOVERNANCE_PROGRAM_ID,
      programVersion,
      governanceAddress,
      proposalAddress,
      tokenOwnerRecord,
      payer, // governanceAuthority
      0, // option index (the "Approve" option)
      0, // instruction index
      0, // holdUpTime
      executionInstructions,
      payer // payer
    );
  }

  // Add the proposer as signatory and sign off to start voting
  const signatoryRecord = await getSignatoryRecordAddress(
    GOVERNANCE_PROGRAM_ID,
    proposalAddress,
    payer
  );

  await withAddSignatory(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    proposalAddress,
    tokenOwnerRecord,
    payer, // governanceAuthority
    payer, // signatory
    payer // payer
  );

  withSignOffProposal(
    instructions,
    GOVERNANCE_PROGRAM_ID,
    programVersion,
    realmAddress,
    governanceAddress,
    proposalAddress,
    payer, // signatory
    signatoryRecord,
    undefined // proposalOwnerRecord (optional for V3)
  );

  return { instructions, proposalAddress };
}

/**
 * Fetch a single proposal by address.
 */
export async function fetchProposal(
  connection: Connection,
  proposalAddress: PublicKey
) {
  return getProposal(connection, proposalAddress);
}

/**
 * Fetch all proposals for a governance account.
 */
export async function fetchAllProposals(
  connection: Connection,
  realmAddress: PublicKey
) {
  return getAllProposals(connection, GOVERNANCE_PROGRAM_ID, realmAddress);
}
