import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center w-full shrink-0 px-4 py-4 border-b border-border/10 bg-background">
        <Image
          src="/communes-logo.svg"
          alt="Communes"
          width={180}
          height={15}
          priority
          className="dark:invert"
        />
      </header>
      <main className="px-8 py-10 flex flex-col gap-10 bg-background text-foreground">
        <div>
          <h1 className="text-[32px] leading-[40px] font-medium tracking-[-0.05em] text-foreground">
            Communes Design Space
          </h1>
          <p className="text-[15px] leading-[18px] tracking-[-0.05em] text-muted-foreground mt-2">
            A prototype and experimental space for exploring Communes.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-[15px] leading-5 font-semibold text-foreground">
              Commune Setup
            </h2>
            <p className="text-[13px] leading-4 text-muted-foreground mt-1">
              The onboarding flow where a user sets up a new Commune through an AI conversation with a scratchpad.
            </p>
            <Link
              href="/commune-setup"
              className="inline-flex items-center justify-center rounded-[4px] px-4 py-2 bg-primary text-primary-foreground text-[13px] leading-4 hover:bg-primary/90 mt-3"
            >
              View
            </Link>
          </div>

          <div>
            <h2 className="text-[15px] leading-5 font-semibold text-foreground">
              New Commune Dashboard
            </h2>
            <p className="text-[13px] leading-4 text-muted-foreground mt-1">
              The dashboard a user sees after creating a Commune — quick start actions, toolkit modules, and treasury overview.
            </p>
            <Link
              href="/new-commune"
              className="inline-flex items-center justify-center rounded-[4px] px-4 py-2 bg-primary text-primary-foreground text-[13px] leading-4 hover:bg-primary/90 mt-3"
            >
              View
            </Link>
          </div>

          <div>
            <h2 className="text-[15px] leading-5 font-semibold text-foreground">
              AI-First Interface
            </h2>
            <p className="text-[13px] leading-4 text-muted-foreground mt-1">
              A reimagined treasury interface where AI chat is the primary control surface — conversational actions, rich inline data, and context-aware interactions.
            </p>
            <Link
              href="/ai-first-interface"
              className="inline-flex items-center justify-center rounded-[4px] px-4 py-2 bg-primary text-primary-foreground text-[13px] leading-4 hover:bg-primary/90 mt-3"
            >
              View
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
