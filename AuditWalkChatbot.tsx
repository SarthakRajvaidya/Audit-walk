import React, { useState } from "react";

type Message = {
  sender: "user" | "bot";
  text: string;
};

type BotRule = {
  keywords: string[];
  reply: string;
};

const BOT_RULES: BotRule[] = [
  {
    keywords: ["audit walk", "about", "what is"],
    reply:
      "Audit-Walk is a digital public ledger that ensures transparency in public infrastructure projects using real-time tracking and citizen audits."
  },
  {
    keywords: ["track", "project"],
    reply:
      "You can track any project using its Digital ID to see progress, budget, contractor details, and current status."
  },
  {
    keywords: ["delay", "delayed"],
    reply:
      "Delayed projects are automatically flagged and highlighted in the Intelligence Center for authority action."
  },
  {
    keywords: ["flag", "complaint"],
    reply:
      "Citizens can upload geo-tagged photos to flag incomplete or poor-quality work for re-audit."
  },
  {
    keywords: ["contractor"],
    reply:
      "Each project shows the assigned contractor along with their performance ranking on the leaderboard."
  },
  {
    keywords: ["leaderboard", "ranking"],
    reply:
      "The leaderboard ranks contractors and wards based on timely completion and number of verified audits."
  }
];

const AuditWalkChatbot: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi 👋 I'm the Audit-Walk Assistant. How can I help you?"
    }
  ]);

  const getBotReply = (userText: string): string => {
    const msg = userText.toLowerCase();
    const match = BOT_RULES.find(rule =>
      rule.keywords.some(k => msg.includes(k))
    );
    return (
      match?.reply ||
      "I can help you track projects, flag issues, understand delays, or view contractor performance."
    );
  };

  const sendMessage = (): void => {
    if (!input.trim()) return;

    const userMessage: Message = { sender: "user", text: input };
    const botMessage: Message = {
      sender: "bot",
      text: getBotReply(input)
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-orange-500 text-black font-bold px-5 py-3 rounded-full shadow-xl hover:scale-105 transition"
      >
        AuditBot 💬
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 bg-[#020617] border border-orange-500/30 rounded-xl shadow-2xl flex flex-col">
          <div className="p-3 bg-orange-500 text-black font-bold rounded-t-xl">
            Audit-Walk Assistant
          </div>

          <div className="flex-1 p-3 space-y-2 overflow-y-auto text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg max-w-[85%] ${
                  m.sender === "user"
                    ? "bg-orange-500 text-black ml-auto"
                    : "bg-slate-800 text-slate-200"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="p-2 flex gap-2 border-t border-slate-700">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a project..."
              className="flex-1 px-3 py-2 bg-slate-900 text-white rounded-lg text-sm outline-none"
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-orange-500 px-4 rounded-lg font-bold text-black"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AuditWalkChatbot;
