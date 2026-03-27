type Message = {
  role: "ai" | "user";
  text: string;
};

const HARDCODED_CONVERSATION: Message[] = [
  {
    role: "ai",
    text: "Tell me about your Commune \u2014 what\u2019s the name, the mission, and who are the people you\u2019re bringing together?",
  },
  {
    role: "ai",
    text: "That\u2019s a great mission. How are you planning to handle governance \u2014 will every member get an equal vote, or are you thinking about token-weighted voting based on contributions?",
  },
  {
    role: "user",
    text: "We want it to be fair, so one member one vote for big decisions like treasury spending. But for smaller things like curating the gallery, we\u2019d weight it by how active someone has been.",
  },
  {
    role: "ai",
    text: "That\u2019s a solid hybrid approach. I can set up both voting models for you. How many founding members are you starting with, and do you have a target for your initial treasury?",
  },
  {
    role: "user",
    text: "We\u2019ve got 12 artists ready to go. We\u2019re each putting in 5 SOL to start the treasury \u2014 so around 60 SOL to kick things off.",
  },
];

function AIMessage({ text }: { text: string }) {
  return (
    <div className="flex flex-col max-w-[560px] gap-3">
      <div className="flex items-center gap-2">
        <div className="size-6 shrink-0 rounded-full bg-primary" />
        <span className="text-[13px] leading-4 font-semibold text-foreground">
          Commune
        </span>
      </div>
      <p className="text-[14px] leading-[22px] tracking-[-0.05em] text-foreground">
        {text}
      </p>
    </div>
  );
}

function UserMessage({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[480px] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[4px] bg-muted px-4 py-3">
        <p className="text-[14px] leading-[22px] tracking-[-0.05em] text-foreground">{text}</p>
      </div>
    </div>
  );
}

interface ChatMessagesProps {
  userFirstMessage: string;
  wide?: boolean;
}

export function ChatMessages({ userFirstMessage, wide = false }: ChatMessagesProps) {
  const messages: Message[] = [
    HARDCODED_CONVERSATION[0],
    { role: "user", text: userFirstMessage },
    ...HARDCODED_CONVERSATION.slice(1),
  ];

  return (
    <div className={`flex flex-col gap-5 ${wide ? "w-[70%]" : "w-[45%]"}`}>
      {messages.map((msg, i) =>
        msg.role === "ai" ? (
          <AIMessage key={i} text={msg.text} />
        ) : (
          <UserMessage key={i} text={msg.text} />
        )
      )}
    </div>
  );
}
