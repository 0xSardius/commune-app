import { Connection, clusterApiUrl } from "@solana/web3.js";

export type SolanaCluster = "mainnet-beta" | "devnet";

export function getCluster(): SolanaCluster {
  const cluster = process.env.NEXT_PUBLIC_SOLANA_CLUSTER;
  if (cluster === "mainnet-beta") return "mainnet-beta";
  return "devnet";
}

export function getRpcUrl(): string {
  // Custom RPC takes priority (Helius, QuickNode, etc.)
  const customRpc = process.env.NEXT_PUBLIC_SOLANA_RPC_URL;
  if (customRpc) return customRpc;

  return clusterApiUrl(getCluster());
}

export function getConnection(): Connection {
  return new Connection(getRpcUrl(), "confirmed");
}
