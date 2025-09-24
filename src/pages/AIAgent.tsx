"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Send, Mic, Zap, Brain } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { runArcBotAgent } from "@/services/arcbot";

// Types
interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIAgent() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Added for loading state

  const handleSendMessage = async (message: string) => {
    if (!message.trim() || isLoading) return;

    setIsLoading(true);
    setMessages((prev) => [...prev, { role: "user", content: message }]);
    setInput("");

    try {
      const response = await runArcBotAgent(message);
      
      // ✅ FIX: Extract the text content from the response object
      const aiContent = response?.output?.content || "Sorry, I couldn't get a valid response.";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiContent },
      ]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    { icon: Zap, title: "Summarize this text", prompt: "Summarize:", color: "blue" },
    { icon: Zap, title: "Explain concept", prompt: "Explain:", color: "green" },
    { icon: Zap, title: "Generate ideas", prompt: "Give me ideas for:", color: "emerald" },
    { icon: Zap, title: "Translate text", prompt: "Translate this:", color: "amber" },
  ];

  const colorMap: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    emerald: "bg-emerald-100 text-emerald-600",
    amber: "bg-amber-100 text-amber-600",
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-slate-50 p-6">
       <div className="w-full max-w-2xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">AI Startup Agent</h1>
            <p className="text-slate-600">Your intelligent business advisor</p>
            <Badge variant="secondary" className="mt-2 w-fit">
              Powered by ArcBot
            </Badge>
          </div>
          <div className="ml-auto">
            <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 gap-1">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              Online
            </Badge>
          </div>
        </div>
      </div>

      <Card className="w-full max-w-2xl shadow-lg">
        <CardContent className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-3 p-3 rounded-lg border h-80 overflow-y-auto bg-white">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 m-auto">
                Start a conversation with your AI agent 👋
              </div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-lg max-w-sm text-sm whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-900"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
             {isLoading && (
              <div className="flex justify-start">
                  <div className="px-4 py-2 rounded-lg max-w-xs text-sm bg-gray-200 text-gray-900">
                    <div className="flex items-center gap-2">
                      <div className="animate-spin w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full"></div>
                      <span>Thinking...</span>
                    </div>
                  </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {quickPrompts.map((prompt, index) => {
              const Icon = prompt.icon;
              return (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto p-3 text-slate-800 hover:bg-slate-50 border"
                  onClick={() => setInput(prompt.prompt + " ")}
                  disabled={isLoading}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorMap[prompt.color]}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">{prompt.title}</div>
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && handleSendMessage(input)
              }
              disabled={isLoading}
            />
            <Button onClick={() => handleSendMessage(input)} disabled={isLoading}>
              <Send className="w-4 h-4" />
            </Button>
            <Button variant="outline" disabled={isLoading}>
              <Mic className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}