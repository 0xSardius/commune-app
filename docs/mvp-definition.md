# MVP Definition: Commune × Bags

*The thinnest version that tests whether memecoin communities will actually govern themselves.*

---

## What the MVP Tests

**Core question:** If you give a Bags token community a shared treasury (funded by creator fees) and an AI-powered way to make decisions about it, will they actually use it — or is governance something memecoin communities fundamentally don't want?

This is the riskiest assumption. If communities don't engage with governance, nothing else matters — not the AI, not the treasury model, not the SPL Governance integration.

**Secondary questions:**

- Can AI make governance accessible enough that non-technical community members participate?
- Does SPL Governance (via Realms) fit the lightweight, fast-moving governance these communities need?
- Does a visible, growing treasury create enough motivation for collective decision-making?

---

## What the MVP Is Not

- **Full toolkit modularity** — no configurable module system, just core governance features
- **Multiple governance types** — one governance model with basic configurability, not the full range of voting mechanisms (quadratic, conviction, ranked choice, etc.)
- **Self-serve public signup** — invite-only, manually onboarded communities
- **Complex billing/payments** — no subscription tiers, invoicing, or payment dashboards. But the Commune treasury fee cut (a percentage of inflows) is built in from day one as an on-chain parameter — this is the core revenue model and costs nothing extra to include
- **Team accounts** — single admin (creator) per community
- **Mobile app** — web only
- **Cross-community features** — each community is standalone
- **Advanced AI capabilities** — the AI is helpful and functional, not deeply intelligent about long-term community dynamics
- **Integrated token launch** — creators launch tokens on Bags first, then connect to Commune (unified launch flow is a north star, not MVP)

---

## The User

**First tester:** The founding team, running a test community to stress-test the flow.

**Then:** 3-5 real Bags token communities, onboarded manually and supported hands-on. Be in the community, watch everything, learn fast.

**Sequence:**

1. Self-test with a controlled community
2. Onboard 1-2 communities from warm contacts
3. Expand to 3-5 based on hackathon interest and Bags team introductions

---

## The Magic Moment

The community realises the possibilities they can now achieve. They start to coordinate and discuss what they're going to do — not just what to trade, but what to *build together*. The shift from "we hold a token" to "what are we going to do?" is the moment.

The MVP must be capable of producing this moment. That means:

- The treasury must be visible and obviously real — community members can see it growing
- The path from "I have an idea" to "let's vote on it" must be short enough that energy doesn't dissipate
- The AI must make governance feel exciting, not bureaucratic

---

## MVP User Journey

### Creator flow (setup)

1. **Sign in** — connect wallet or sign in with socials (Bags supports social login, worth mirroring this)
2. **Link Bags token** — connect an existing Bags token to Commune
3. **AI-guided governance config** — have a conversation with the AI about how the community should be governed. The AI asks a few key questions and configures the DAO with sensible defaults
4. **Basic controls** — creator can adjust key parameters: voting duration, approval threshold, minimum token holding to propose
5. **Treasury setup** — direct creator fee sharing to the Commune on-chain treasury (Commune's fee cut is taken automatically on inflows — transparent to the creator)
6. **Go live** — governance is active, treasury is collecting, community members can participate

### Member flow (participation)

1. **Discover** — member finds Commune through the token community (link shared in Bags chat, Telegram, etc.)
2. **Sign in** — connect wallet or social login
3. **See the treasury** — immediately visible: how much is in the treasury, where it came from, what's been spent
4. **Talk to the AI** — ask "what's happening?" and get a clear summary of active proposals, recent decisions, treasury state
5. **Participate** — create a proposal through the AI ("I want to propose we spend 10 SOL on X") or through the UI directly
6. **Vote** — cast a vote on active proposals, either through the AI ("I'm for it") or through the UI
7. **See results** — proposal passes, treasury funds move, decision is recorded on-chain

---

## Riskiest Assumptions (Ranked)

1. **Communities will actually govern** — value risk, existential. Memecoin communities are motivated by individual gain. If they don't engage with proposals and voting, nothing else matters. Tested by: putting governance in front of real communities and observing whether they use it unprompted.

2. **AI can make governance accessible** — usability risk, critical enabler. The AI interface needs to make governance feel effortless. If people find it confusing or heavy despite the AI, they won't participate. Tested by: watching whether members interact with the AI and successfully complete governance actions.

3. **SPL Governance fits this use case** — feasibility risk, technical foundation. SPL Governance was built for protocol DAOs. It might be too heavy or too rigid for memecoin communities. Tested by: spiking the integration early and seeing whether the on-chain flow is smooth enough.

4. **Treasury economics work** — business risk, deferred. Creator fee routing into a shared treasury needs to generate enough value. Can be figured out later if assumptions 1-3 hold. Tested by: observing treasury growth rates in real communities.

---

## Success Criteria

- **3-5 communities onboarded** and actively using governance
- **Proposals created by community members** (not just the creator) — at least 2-3 per community
- **Votes cast by multiple members** — not just one or two people, real participation
- **At least one treasury decision executed on-chain** — the community collectively moved funds
- **Community members interact with the AI and come back** — repeat usage, not just curiosity
- **The magic moment happens** — at least one community shifts from passive holders to active coordinators

## Failure Criteria

- Communities set it up but nobody creates proposals
- Only the creator engages — the broader community ignores governance
- Members try the AI once and don't return
- Governance feels like overhead rather than empowerment — community says "this isn't for us"
- SPL Governance is too slow or rigid for the pace these communities operate at
- Treasury is too small to motivate collective decision-making

---

## Build Sequence

### Phase 1: SPL Governance + Realms Integration Spike

Prove you can create a Realm, configure governance, and execute proposals programmatically. This is the technical foundation.

- Create a Realm tied to a Bags token mint
- Configure governance with sensible defaults
- Create and execute a proposal end-to-end
- **Gate:** If this doesn't work smoothly, stop and reassess before building anything else

### Phase 2: Treasury Connection Proof of Concept

Wire up the Bags fee routing into an on-chain treasury managed by the governance, with Commune's fee cut built in.

- Direct creator fees to a governance-controlled treasury (native treasury PDA)
- Commune fee cut taken automatically on inflows — a percentage skimmed before funds land in the community treasury
- Show that trading activity generates treasury funds for both the community and Commune
- Build a basic treasury view — balance, inflows, outflows, Commune fee clearly shown
- **Gate:** Treasury must be visibly growing from real trading fees, with Commune revenue flowing from day one

### Phase 3: AI Agent Core

Build the conversational layer that can explain governance state, help create proposals, and guide voting.

- AI can answer "what's happening in the community?"
- AI can help create a proposal from natural language
- AI can guide voting ("I'm for it" → vote cast)
- Doesn't need to be perfect — needs to be useful
- **Gate:** Can a non-technical person complete a governance action through the AI?

### Phase 4: Web App with Basic UI

Treasury dashboard, proposal list, voting interface, AI chat. The app behind the AI.

- Treasury dashboard (balance, recent activity, fee inflows)
- Active proposals with voting
- Basic proposal creation form (alongside AI)
- AI chat interface
- **Gate:** End-to-end flow works in the browser

### Phase 5: Onboarding Flow

Connect wallet/social login, link Bags token, AI-guided governance config.

- Wallet connection and social login options
- Bags token linking
- AI-guided governance setup conversation
- Basic creator controls (voting duration, threshold, minimum holding)
- **Gate:** A new creator can go from zero to live governance in under 10 minutes

### Phase 6: Self-Test

Run it with a test community, log every friction point.

- Use the product daily for 1-2 weeks
- Document what breaks, what's confusing, what's missing
- Fix critical issues before external testing

### Phase 7: External Test

Onboard 3-5 real Bags token communities, be hands-on, watch and learn.

- Manually onboard each community
- Be present in the community — observe, don't direct
- Track all success and failure metrics
- **This is the real test** — everything before this was preparation
