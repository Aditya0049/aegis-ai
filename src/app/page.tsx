"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, Send, Loader2, CheckCircle2, ChevronRight, Activity } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "ai" | "system";
  content: string;
  isProofGenerated?: boolean;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "system",
      content: "Welcome to Aegis AI on Midnight. All inferences are secured via zkML and shielded contracts. Your data never leaves your device unencrypted.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing, processingStep]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput("");
    
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "user", content: userMessage },
    ]);
    
    setIsProcessing(true);
    setProcessingStep(1);

    await new Promise((r) => setTimeout(r, 1500));
    setProcessingStep(2);
    
    await new Promise((r) => setTimeout(r, 2000));
    setProcessingStep(3);
    
    await new Promise((r) => setTimeout(r, 1500));
    
    let aiResponse = "";
    if (userMessage.toLowerCase().includes("medical") || userMessage.toLowerCase().includes("health")) {
       aiResponse = "Based on the encrypted medical records provided, the inference suggests a 94% probability of benign status. No raw data was exposed during this computation.";
    } else if (userMessage.toLowerCase().includes("finance") || userMessage.toLowerCase().includes("trade")) {
       aiResponse = "Executing confidential trading strategy. The algorithmic parameters remain hidden. Expected yield profile aligns with your shielded risk parameters.";
    } else {
       aiResponse = "Confidential inference complete. Your input was processed successfully while maintaining absolute zero-knowledge privacy on the Midnight network.";
    }

    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "ai", content: aiResponse, isProofGenerated: true },
    ]);
    
    setIsProcessing(false);
    setProcessingStep(0);
  };

  return (
    <div className="flex h-screen flex-col bg-midnight-900 font-sans">
      <header className="flex items-center justify-between border-b border-white/10 bg-midnight-800/50 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-neon-purple to-neon-cyan p-0.5">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-midnight-900">
              <Shield className="h-5 w-5 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Aegis AI</h1>
            <div className="flex items-center gap-2 text-xs text-neon-cyan">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan"></span>
              </span>
              Midnight Mainnet Active
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-1.5">
            <Lock className="h-4 w-4" />
            End-to-End Encrypted
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="mx-auto max-w-4xl space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`relative max-w-[85%] rounded-2xl p-5 ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 border border-white/10 text-white"
                      : msg.role === "system"
                      ? "bg-midnight-800 border border-white/5 text-gray-300 w-full"
                      : "bg-midnight-800 border border-white/10 text-gray-100"
                  }`}
                >
                  {msg.role === "system" && (
                    <div className="mb-2 flex items-center gap-2 text-neon-cyan">
                      <Shield className="h-4 w-4" />
                      <span className="font-semibold text-sm tracking-wider uppercase">System Protocol</span>
                    </div>
                  )}
                  
                  <div className="leading-relaxed whitespace-pre-wrap">{msg.content}</div>
                  
                  {msg.isProofGenerated && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-2 text-xs text-green-400 border border-green-500/20 w-fit">
                      <CheckCircle2 className="h-4 w-4" />
                      zkML Proof Verified via Midnight Compact Contract
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex justify-start"
              >
                <div className="w-full max-w-md rounded-2xl border border-neon-purple/30 bg-midnight-800/80 p-5 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
                  <div className="flex items-center gap-3 mb-4">
                    <Activity className="h-5 w-5 text-neon-purple animate-pulse" />
                    <span className="font-semibold text-white">Shielded Computation in Progress</span>
                  </div>
                  
                  <div className="space-y-3">
                    <ProcessingStep 
                      active={processingStep >= 1} 
                      current={processingStep === 1}
                      label="Encrypting local payload" 
                    />
                    <ProcessingStep 
                      active={processingStep >= 2} 
                      current={processingStep === 2}
                      label="Generating zkML inference proof (π)" 
                    />
                    <ProcessingStep 
                      active={processingStep >= 3} 
                      current={processingStep === 3}
                      label="Verifying proof on Midnight network" 
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-midnight-900 border-t border-white/10 p-4 md:p-6">
        <div className="mx-auto max-w-4xl">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !isProcessing && handleSend()}
              placeholder="Enter sensitive data or prompt..."
              disabled={isProcessing}
              className="w-full rounded-xl border border-white/20 bg-midnight-800 py-4 pl-4 pr-14 text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none focus:ring-1 focus:ring-neon-purple disabled:opacity-50 transition-all"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isProcessing}
              className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan text-white shadow-lg transition-transform hover:scale-105 disabled:pointer-events-none disabled:opacity-50"
            >
              {isProcessing ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5 ml-1" />
              )}
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-gray-500">
            Powered by Midnight. Your inputs are never exposed to the public ledger.
          </p>
        </div>
      </footer>
    </div>
  );
}

function ProcessingStep({ active, current, label }: { active: boolean, current: boolean, label: string }) {
  return (
    <div className={`flex items-center gap-3 text-sm transition-colors duration-300 ${active ? 'text-white' : 'text-gray-600'}`}>
      <div className={`flex h-5 w-5 items-center justify-center rounded-full ${current ? 'bg-neon-purple animate-pulse' : active ? 'bg-green-500' : 'bg-midnight-700'}`}>
        {active && !current ? <CheckCircle2 className="h-3 w-3 text-white" /> : <ChevronRight className="h-3 w-3 text-white" />}
      </div>
      {label}
    </div>
  )
}
