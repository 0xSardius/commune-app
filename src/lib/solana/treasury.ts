import {
  Connection,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  TransactionInstruction,
} from "@solana/web3.js";
import {
  getNativeTreasuryAddress,
  createInstructionData,
  InstructionData,
} from "@solana/spl-governance";
import { GOVERNANCE_PROGRAM_ID } from "./realm";

/**
 * Get the native treasury PDA address for a governance account.
 */
export async function getTreasuryPda(
  governanceAddress: PublicKey
): Promise<PublicKey> {
  return getNativeTreasuryAddress(GOVERNANCE_PROGRAM_ID, governanceAddress);
}

/**
 * Get the SOL balance of a treasury PDA.
 */
export async function getTreasuryBalance(
  connection: Connection,
  governanceAddress: PublicKey
): Promise<{
  lamports: number;
  sol: number;
}> {
  const treasuryAddress = await getTreasuryPda(governanceAddress);
  const lamports = await connection.getBalance(treasuryAddress);
  return {
    lamports,
    sol: lamports / LAMPORTS_PER_SOL,
  };
}

/**
 * Build an InstructionData for a SOL transfer from the treasury PDA.
 * This is used as an executable instruction inside a governance proposal.
 */
export async function buildTreasuryTransferInstruction(
  governanceAddress: PublicKey,
  destination: PublicKey,
  lamports: number
): Promise<InstructionData> {
  const treasuryAddress = await getTreasuryPda(governanceAddress);

  const transferIx = SystemProgram.transfer({
    fromPubkey: treasuryAddress,
    toPubkey: destination,
    lamports,
  });

  return createInstructionData(transferIx);
}

/**
 * Get recent transaction signatures for a treasury PDA.
 */
export async function getTreasuryTransactions(
  connection: Connection,
  governanceAddress: PublicKey,
  limit: number = 20
) {
  const treasuryAddress = await getTreasuryPda(governanceAddress);
  return connection.getSignaturesForAddress(treasuryAddress, { limit });
}
