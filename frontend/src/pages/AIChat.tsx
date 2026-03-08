import { useState, useRef, useEffect } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  const send = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", content: message };

    setMessages((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const res = await api.post("/ai/medical-chat", {
        message: userMsg.content
      });

      const aiMsg = {
        role: "ai",
        content: res.data.reply
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "AI service unavailable." }
      ]);
    }

    setLoading(false);
  };

  const clearChat = () => {
    setMessages([]);
  };

  const handleKey = (e: any) => {
    if (e.key === "Enter") send();
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto flex flex-col h-[80vh] bg-white rounded-xl shadow">

        {/* Header */}
        <div className="flex justify-between items-center border-b p-4">
          <h1 className="text-xl font-semibold">AI Medical Assistant</h1>

          <button
            onClick={clearChat}
            className="text-sm text-red-500 hover:underline"
          >
            Clear Chat
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">

          {messages.length === 0 && (
            <p className="text-gray-400 text-center mt-20">
              Ask about symptoms or health concerns...
            </p>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-[70%] ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-200 px-4 py-2 rounded-xl animate-pulse">
                AI is typing...
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="border-t p-4 flex gap-2">

          <input
            className="border rounded-lg p-2 flex-1 outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Describe symptoms..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKey}
          />

          <button
            onClick={send}
            className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
          >
            Send
          </button>

        </div>
      </div>
    </DashboardLayout>
  );
}