# Commune × Bags — Claude Code Build Plan

*From prototype to hackathon-ready product. Fully on-chain governance via SPL Governance.*

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js App (Fullstack)               │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │   Frontend    │  │  API Routes  │  │  AI Agent     │  │
│  │              │  │              │  │  (Anthropic)  │  │
│  │  - Dashboard │  │  /api/       │  │              │  │
│  │  - Proposals │  │  community   │  │  - Govn state │  │
│  │  - Voting    │  │  proposals   │  │  - Proposals  │  │
│  │  - AI Chat   │  │  treasury    │  │  - Voting     │  │
│  │  - Onboard   │  │  ai/chat     │  │  - Treasury   │  │
│  └──────┬───────┘  └──────┬───────┘  └───────┬───────┘  │
│         │                 │                  │          │
│  ┌──────┴─────────────────┴──────────────────┴───────┐  │
│  │              Solana Integration Layer              │  │
│  │                                                   │  │
│  │  @solana/web3.js  ·  @solana/spl-governance       │  │
│  │  @solana/wallet-adapter  ·  @solana/spl-token     │  │
│  └───────────────────────┬───────────────────────────┘  │
│                          │                              │
│  ┌───────────────────────┴───────────────────────────┐  │
│  │                   Database (Prisma)                │  │
│  │                                                   │  │
│  │  Communities · Proposals (cache) · Chat history    │  │
│  │  User profiles · Treasury snapshots               │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                  Solana (Devnet → Mainnet)               │
│                                                         │
│  SPL Governance Program                                 │
│  ├── Realm (per community)                              │
│  ├── Governance (proposal rules, voting config)         │
│  ├── Proposals (on-chain state machine)                 │
│  ├── Vote Records (per member per proposal)             │
│  └── Native Treasury PDA (holds community SOL)          │
│                                                         │
│  Token Program                                          │
│  └── Bags Token Mint (existing SPL token)               │
└─────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | Next.js 14+ (App Router) | Fullstack, API routes, SSR, your team knows React |
| Solana | @solana/web3.js, @solana/spl-governance | Direct on-chain governance — no abstraction layers |
| Wallet | @solana/wallet-adapter-react | Standard Solana wallet connection (Phantom, Backpack, etc.) |
| Database | PostgreSQL + Prisma | Cache on-chain state, store chat history, community config |
| AI | Anthropic Claude API | Conversational governance agent |
| Auth | Wallet signature + NextAuth (optional social login) | Mirror Bags' social login support |
| Styling | Tailwind CSS | Fast, your designer likely already using it |
| Deployment | Vercel | Zero-config Next.js deploys |

---

## Project Structure

```
commune/
├── app/
│   ├── layout.tsx                    # Root layout, providers
│   ├── page.tsx                      # Landing / marketing
│   ├── (auth)/
│   │   └── login/page.tsx            # Wallet connect + social login
│   ├── (app)/
│   │   ├── layout.tsx                # App shell (sidebar, nav)
│   │   ├── dashboard/page.tsx        # Community overview
│   │   ├── treasury/page.tsx         # Treasury dashboard
│   │   ├── proposals/
│   │   │   ├── page.tsx              # Proposal list
│   │   │   ├── new/page.tsx          # Create proposal
│   │   │   └── [id]/page.tsx         # Proposal detail + voting
│   │   ├── chat/page.tsx             # AI agent chat interface
│   │   └── settings/page.tsx         # Governance config
│   ├── onboard/
│   │   └── page.tsx                  # Creator onboarding flow
│   └── api/
│       ├── community/
│       │   ├── create/route.ts       # Create Realm + governance
│       │   ├── [id]/route.ts         # Get community details
│       │   └── [id]/treasury/route.ts # Treasury data
│       ├── proposals/
│       │   ├── create/route.ts       # Create on-chain proposal
│       │   ├── [id]/route.ts         # Proposal details
│       │   └── [id]/vote/route.ts    # Cast vote
│       ├── governance/
│       │   └── configure/route.ts    # Update governance params
│       └── ai/
│           └── chat/route.ts         # AI agent endpoint (streaming)
├── lib/
│   ├── solana/
│   │   ├── connection.ts             # RPC connection setup
│   │   ├── governance.ts             # SPL Governance helpers
│   │   ├── realm.ts                  # Realm creation + config
│   │   ├── proposals.ts              # Proposal CRUD
│   │   ├── voting.ts                 # Vote casting + delegation
│   │   ├── treasury.ts              # Treasury PDA + transfers
│   │   └── tokens.ts                 # Token balance + holder queries
│   ├── ai/
│   │   ├── agent.ts                  # Core agent logic
│   │   ├── system-prompt.ts          # Dynamic system prompt builder
│   │   ├── tools.ts                  # AI function calling tools
│   │   └── context.ts               # Build governance context for AI
│   ├── db/
│   │   └── prisma.ts                 # Prisma client
│   └── utils/
│       ├── bags.ts                   # Bags-specific token utilities
│       └── format.ts                 # SOL formatting, time helpers
├── components/
│   ├── providers/
│   │   ├── WalletProvider.tsx        # Solana wallet adapter
│   │   └── CommunityProvider.tsx     # Community context
│   ├── treasury/
│   │   ├── TreasuryCard.tsx          # Balance + inflow display
│   │   ├── TreasuryChart.tsx         # Inflow/outflow over time
│   │   └── TransactionList.tsx       # Recent treasury txns
│   ├── proposals/
│   │   ├── ProposalCard.tsx          # Proposal summary card
│   │   ├── ProposalForm.tsx          # Create proposal form
│   │   ├── VotePanel.tsx             # Voting interface
│   │   └── ProposalTimeline.tsx      # Proposal state machine viz
│   ├── chat/
│   │   ├── ChatWindow.tsx            # AI chat interface
│   │   ├── ChatMessage.tsx           # Individual message
│   │   └── ChatInput.tsx             # Input with suggestions
│   └── onboard/
│       ├── TokenLinker.tsx           # Link Bags token
│       ├── GovernanceWizard.tsx      # AI-guided config
│       └── TreasurySetup.tsx         # Fee routing config
├── prisma/
│   └── schema.prisma                 # Database schema
├── hooks/
│   ├── useGovernance.ts              # Governance state hook
│   ├── useTreasury.ts                # Treasury data hook
│   ├── useProposals.ts               # Proposals list hook
│   └── useVote.ts                    # Voting action hook
└── types/
    └── index.ts                      # Shared types
```

---

## Database Schema (Prisma)

The database caches on-chain state (for fast reads) and stores data that doesn't belong on-chain (chat history, UI preferences).

```prisma
model Community {
  id            String   @id @default(cuid())
  name          String
  description   String?
  
  // Solana references
  realmPubkey   String   @unique  // SPL Governance Realm address
  tokenMint     String             // Bags token mint address
  treasuryPda   String             // Native treasury PDA
  governancePda String             // Governance account address
  
  // Config (mirrors on-chain but cached for fast reads)
  voteDuration       Int    @default(259200)  // seconds (3 days default)
  approvalThreshold  Int    @default(60)      // percentage
  minTokensToPropose Float  @default(100)     // minimum token holding
  communeFeeBps      Int    @default(300)     // 3% default (basis points)
  
  // Creator
  creatorWallet String
  
  // Relations
  proposals     Proposal[]
  chatMessages  ChatMessage[]
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Proposal {
  id            String   @id @default(cuid())
  
  // Solana reference
  proposalPubkey String  @unique  // On-chain proposal address
  
  // Cached on-chain data
  title         String
  description   String
  status        ProposalStatus @default(DRAFT)
  proposerWallet String
  
  // Treasury action (if applicable)
  transferAmount Float?          // SOL amount
  transferTo     String?         // Destination wallet
  
  // Vote tallies (cached, source of truth is on-chain)
  yesVotes      Float  @default(0)
  noVotes       Float  @default(0)
  abstainVotes  Float  @default(0)
  
  // Relations
  communityId   String
  community     Community @relation(fields: [communityId], references: [id])
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  votingEndsAt  DateTime?
}

model ChatMessage {
  id          String   @id @default(cuid())
  role        String   // "user" | "assistant"
  content     String
  
  // Which user sent it
  walletAddress String?
  
  // Which community context
  communityId String
  community   Community @relation(fields: [communityId], references: [id])
  
  // If the AI triggered an action
  actionType  String?  // "create_proposal" | "cast_vote" | "query_treasury"
  actionData  Json?    // Serialized action details
  
  createdAt   DateTime @default(now())
}

enum ProposalStatus {
  DRAFT
  VOTING
  SUCCEEDED
  DEFEATED
  EXECUTING
  COMPLETED
  CANCELLED
}
```

---

## Build Sequence (for Claude Code sessions)

### Session 1: Solana Foundation + SPL Governance Spike

**Goal:** Prove you can create a Realm, configure governance, and execute a proposal programmatically on devnet.

**What to build:**
```
lib/solana/connection.ts    — RPC connection (devnet initially)
lib/solana/realm.ts         — createRealm(), configureGovernance()
lib/solana/proposals.ts     — createProposal(), getProposals()
lib/solana/voting.ts        — castVote(), getVoteRecords()
lib/solana/treasury.ts      — getTreasuryBalance(), createTransferInstruction()
```

**Key implementation details:**
- Use `@solana/spl-governance` SDK — it wraps the SPL Governance program instructions
- Create a Realm with the Bags token mint as the community token
- Governance config: set vote threshold, max voting time, min tokens to create proposal
- The treasury is a **native treasury PDA** derived from the governance account — no separate program needed
- Proposal lifecycle: Draft → SigningOff → Voting → Succeeded/Defeated → Executing → Completed

**Test script:** A standalone Node script that creates a Realm, submits a proposal, votes on it, and executes a treasury transfer — all on devnet. This is your Phase 1 gate.

**SPL Governance key concepts:**
```
Realm (top-level container)
  └── Governance (rules for a specific governed account)
       ├── Native Treasury PDA (holds SOL)
       └── Proposals
            └── Vote Records
```

**Critical packages:**
```bash
npm install @solana/web3.js @solana/spl-governance @solana/spl-token
```

---

### Session 2: Database + API Layer

**Goal:** Set up Prisma, create API routes for community CRUD and proposal management.

**What to build:**
```
prisma/schema.prisma          — Schema above
app/api/community/create/     — Create community (triggers Realm creation)
app/api/community/[id]/       — Get community details
app/api/proposals/create/     — Create proposal (on-chain + cache)
app/api/proposals/[id]/       — Get proposal details
app/api/proposals/[id]/vote/  — Cast vote (on-chain + cache)
```

**Key pattern:** API routes are the bridge between frontend and Solana. Each write operation:
1. Builds the Solana transaction
2. Returns it to the frontend for wallet signing
3. After confirmation, caches the result in Postgres

**For reads:** Hit the database first (fast), with a "refresh from chain" option that re-syncs on-chain state.

---

### Session 3: Wallet Connection + Auth

**Goal:** Wallet adapter working, user can connect and be identified.

**What to build:**
```
components/providers/WalletProvider.tsx   — Solana wallet adapter setup
app/(auth)/login/page.tsx                — Connect wallet page
lib/utils/auth.ts                        — Wallet signature verification
```

**Implementation:**
- `@solana/wallet-adapter-react` + `@solana/wallet-adapter-wallets`
- Support Phantom, Backpack, Solflare at minimum
- Auth flow: connect wallet → sign a message → verify signature server-side
- Store wallet address as user identity (no separate user accounts needed for MVP)
- Social login can come later (NextAuth with Privy or Dynamic as provider)

---

### Session 4: Treasury Dashboard

**Goal:** The "magic moment" enabler — members see the treasury, it's real, it's growing.

**What to build:**
```
app/(app)/treasury/page.tsx              — Treasury page
components/treasury/TreasuryCard.tsx      — Balance display (big, prominent)
components/treasury/TransactionList.tsx   — Recent inflows/outflows
hooks/useTreasury.ts                     — Treasury data fetching
app/api/community/[id]/treasury/route.ts — Treasury API
```

**Key details:**
- Query the native treasury PDA balance directly from chain
- Show balance in SOL and approximate USD (use a price oracle or CoinGecko API)
- Transaction history from Solana RPC `getSignaturesForAddress` + `getTransaction`
- Commune fee display: show the fee percentage and how much has been taken
- **This page needs to be visually compelling** — it's what makes governance feel real

---

### Session 5: Proposals + Voting UI

**Goal:** End-to-end proposal creation and voting in the browser.

**What to build:**
```
app/(app)/proposals/page.tsx             — Proposal list (active, passed, failed)
app/(app)/proposals/new/page.tsx         — Create proposal form
app/(app)/proposals/[id]/page.tsx        — Proposal detail + vote
components/proposals/ProposalCard.tsx     — Summary card
components/proposals/ProposalForm.tsx     — Creation form
components/proposals/VotePanel.tsx        — Vote casting UI
hooks/useProposals.ts                    — Proposals data
hooks/useVote.ts                         — Vote action
```

**Proposal creation flow:**
1. User fills form: title, description, optional treasury transfer (amount + destination)
2. Frontend builds the `createProposal` transaction via SPL Governance SDK
3. User signs with wallet
4. On confirmation, cache in database
5. Proposal enters voting period

**Voting flow:**
1. User sees active proposals with current tallies
2. Clicks Yes / No / Abstain
3. Frontend builds `castVote` transaction (vote weight = token balance)
4. User signs with wallet
5. Vote recorded on-chain, cache updated

**After voting period ends:**
- If threshold met → proposal can be executed
- Execute button triggers the treasury transfer instruction
- Show execution status and transaction hash

---

### Session 6: AI Agent

**Goal:** Conversational interface that understands governance state and can trigger actions.

**What to build:**
```
lib/ai/agent.ts              — Core agent with tool use
lib/ai/system-prompt.ts      — Dynamic prompt with community context
lib/ai/tools.ts              — Function definitions for governance actions
lib/ai/context.ts            — Builds current state context
app/api/ai/chat/route.ts     — Streaming chat endpoint
components/chat/ChatWindow.tsx
components/chat/ChatMessage.tsx
components/chat/ChatInput.tsx
app/(app)/chat/page.tsx
```

**Agent architecture:**
The AI agent uses Claude's tool use (function calling) to interact with governance:

```typescript
// Tools the AI can call
const tools = [
  {
    name: "get_treasury_status",
    description: "Get current treasury balance, recent inflows, and outflows",
    // ... params
  },
  {
    name: "get_active_proposals",  
    description: "List all active proposals with vote tallies and time remaining",
    // ... params
  },
  {
    name: "create_proposal",
    description: "Create a new governance proposal",
    input_schema: {
      title: "string",
      description: "string", 
      transfer_amount: "number (optional)",
      transfer_to: "string (optional)"
    }
  },
  {
    name: "cast_vote",
    description: "Cast a vote on an active proposal",
    input_schema: {
      proposal_id: "string",
      vote: "yes | no | abstain"
    }
  },
  {
    name: "get_community_summary",
    description: "Get an overview of the community: members, treasury, recent activity",
    // ... params
  }
]
```

**System prompt structure:**
```
You are the AI governance agent for {community_name}, a token community on Bags.

CURRENT STATE:
- Treasury: {balance} SOL ({usd_value} USD)
- Active proposals: {count}
- Recent activity: {summary}
- Token holders: {count}

YOUR ROLE:
- Help members understand what's happening in the community
- Guide them through creating proposals and voting
- Make governance feel exciting, not bureaucratic
- Be concise — these are crypto-native users, not bureaucrats

IMPORTANT:
- When a member wants to create a proposal or vote, use the appropriate tool
- The frontend will handle wallet signing — you prepare the action
- Always confirm before triggering actions ("You want to propose spending 10 SOL on X — shall I create this proposal?")
```

**Key UX detail:** When the AI triggers a `create_proposal` or `cast_vote` tool, the frontend intercepts and shows a wallet signing modal. The AI doesn't sign transactions — it prepares them, the user approves.

---

### Session 7: Creator Onboarding Flow

**Goal:** A creator goes from zero to live governance in under 10 minutes.

**What to build:**
```
app/onboard/page.tsx                     — Multi-step onboarding
components/onboard/TokenLinker.tsx        — Paste token mint, verify on Bags
components/onboard/GovernanceWizard.tsx   — AI-guided config conversation
components/onboard/TreasurySetup.tsx      — Fee routing explanation
```

**Onboarding steps:**
1. **Connect wallet** — standard wallet adapter
2. **Link Bags token** — creator pastes their token mint address, app verifies it's a valid SPL token and shows token metadata (name, symbol, supply, holder count)
3. **AI-guided governance setup** — conversational wizard:
   - "How long should voting last?" (default: 3 days)
   - "What percentage of votes should a proposal need to pass?" (default: 60%)
   - "How many tokens should someone hold to create a proposal?" (default: 1% of supply)
   - AI explains each choice in plain language
4. **Review + create** — summary of config, one-click Realm creation
5. **Treasury info** — explain how fee routing works, show the treasury PDA address
6. **Share link** — give the creator a link to share with their community

---

### Session 8: Integration Testing + Polish

**Goal:** End-to-end flow works on devnet. Fix everything that breaks.

**Checklist:**
- [ ] Creator can onboard and create a Realm
- [ ] Community page shows treasury balance
- [ ] Member can create a proposal through the UI
- [ ] Member can create a proposal through the AI
- [ ] Multiple members can vote on a proposal
- [ ] Proposal reaches threshold and can be executed
- [ ] Treasury transfer executes on-chain
- [ ] AI correctly reports governance state
- [ ] All transactions confirm on devnet
- [ ] Error states handled gracefully (tx failure, network issues, insufficient tokens)

---

## SPL Governance Quick Reference

For Claude Code sessions — the key functions you'll need:

```typescript
import {
  // Realm
  createRealm,
  
  // Governance
  createGovernance,
  setGovernanceConfig,
  
  // Proposals
  createProposal,
  addSignatory,
  signOffProposal,
  insertTransaction,      // Add executable instructions to proposal
  
  // Voting  
  castVote,
  relinquishVote,
  
  // Execution
  executeTransaction,
  
  // Queries
  getRealm,
  getGovernance,
  getProposal,
  getAllProposals,
  getVoteRecordsByVoter,
  getTokenOwnerRecordForRealm,
  
  // Token owner (must deposit tokens to vote)
  createTokenOwnerRecord,
  depositGoverningTokens,
  withdrawGoverningTokens,
  
} from '@solana/spl-governance';
```

**Critical flow for token-weighted voting:**
1. Member must `depositGoverningTokens` (deposit their Bags tokens into the Realm)
2. This creates a `TokenOwnerRecord` — proves their voting weight
3. They can then `castVote` — weight = deposited tokens
4. After voting, they can `withdrawGoverningTokens` to get tokens back

**This is a UX friction point** — members must deposit tokens to vote. Options:
- Make it seamless in the UI (auto-deposit before vote, auto-withdraw after)
- Abstract it: "Lock your tokens to participate" with clear unlock flow
- The AI should explain this simply when members first try to vote

---

## Bags Integration Surface

Based on your docs, the key Bags touchpoints:

| Integration | How | Priority |
|------------|-----|----------|
| Token mint address | Creator pastes it during onboarding | P0 — required |
| Token metadata | Query on-chain (name, symbol, supply) | P0 — required |
| Holder balances | Query token accounts on-chain | P0 — for vote weighting |
| Creator fee routing | Creator manually redirects fees to treasury PDA | P0 — manual for MVP |
| Bags SDK (trading data) | API calls for volume, price, activity | P1 — nice for dashboard |
| Bags chat integration | SDK doesn't expose this | P2 — post-MVP |

**For the hackathon:** Token mint + on-chain token data is all you need. Fee routing is a manual step the creator does on their end (point their fee recipient to the treasury PDA). Deep Bags SDK integration is a post-hackathon play.

---

## AI Cost Estimate

Per community, rough usage:
- ~50 messages/day average across all members
- ~1,500 messages/month
- Average ~500 input tokens + ~300 output tokens per message (with governance context)
- Using Claude Sonnet: ~$0.003/input 1K tokens, ~$0.015/output 1K tokens
- **~$10-15/month per active community**

At 3-5 communities for MVP, that's $30-75/month — negligible during validation.

---

## Deployment Plan

1. **Devnet first** — all development and testing on Solana devnet
2. **Vercel** — deploy Next.js app, environment variables for RPC + API keys
3. **Database** — Vercel Postgres or Supabase (free tier fine for MVP)
4. **Domain** — commune.xyz or similar
5. **Mainnet** — switch RPC endpoint when ready for real communities

---

## What to Tackle in Claude Code (Session Priority)

| Session | Focus | Gate |
|---------|-------|------|
| 1 | SPL Governance spike (devnet scripts) | Can create Realm + proposal + vote programmatically |
| 2 | Database + API routes | CRUD operations working |
| 3 | Wallet connection + auth | User can connect and be identified |
| 4 | Treasury dashboard | Balance displays from on-chain data |
| 5 | Proposals + voting UI | End-to-end proposal lifecycle in browser |
| 6 | AI agent | Conversational governance working with tool use |
| 7 | Creator onboarding | Zero-to-live in under 10 minutes |
| 8 | Integration testing + polish | Full flow on devnet, demo-ready |

**Parallel track for your design engineer:** Sessions 4, 5, 7 have heavy UI work. While you're doing Sessions 1-3 (Solana + backend foundation), your partner can be refining the existing prototype components to match the component structure above.