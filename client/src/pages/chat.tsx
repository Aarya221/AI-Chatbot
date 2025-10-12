import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Message } from "@shared/schema";
import { MessageBubble } from "@/components/message-bubble";
import { TypingIndicator } from "@/components/typing-indicator";
import { EmptyState } from "@/components/empty-state";
import { ChatInput } from "@/components/chat-input";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [promptToSend, setPromptToSend] = useState<string>("");
  const [pendingUserMessage, setPendingUserMessage] = useState<Message | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, pendingUserMessage]);

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const userMessage: Message = {
        id: `user-${Date.now()}`,
        role: "user",
        content: message,
        timestamp: Date.now(),
      };

      setPendingUserMessage(userMessage);

      const response = await apiRequest("POST", "/api/chat", { message });
      const data = await response.json();
      
      if (!data || !data.message || !data.message.id || !data.message.role || !data.message.content) {
        throw new Error("Invalid response from server");
      }
      
      return {
        userMessage,
        assistantMessage: data.message
      };
    },
    onSuccess: (data) => {
      setPendingUserMessage(null);
      if (data.userMessage && data.assistantMessage) {
        setMessages(prev => [...prev, data.userMessage, data.assistantMessage]);
      }
    },
    onError: (error: Error) => {
      setPendingUserMessage(null);
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const feedbackMutation = useMutation({
    mutationFn: async ({ messageId, feedback }: { messageId: string; feedback: "positive" | "negative" }) => {
      const response = await apiRequest("POST", "/api/feedback", { messageId, feedback });
      await response.json();
      return { messageId, feedback };
    },
    onSuccess: ({ messageId, feedback }) => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === messageId ? { ...msg, feedback } : msg
        )
      );
      toast({
        title: "Thank you for your feedback!",
        description: "Your input helps improve the experience.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = (message: string) => {
    sendMessageMutation.mutate(message);
    setPromptToSend("");
  };

  const handlePromptClick = (prompt: string) => {
    setPromptToSend(prompt);
  };

  const handleFeedback = (messageId: string, feedback: "positive" | "negative") => {
    feedbackMutation.mutate({ messageId, feedback });
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 backdrop-blur-md px-4 md:px-6 h-16">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">AI Chatbot</h1>
            <p className="text-xs text-muted-foreground">Powered by Claude</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 overflow-y-auto scroll-smooth">
        <div className="mx-auto max-w-4xl px-4 md:px-6 py-6">
          {messages.length === 0 && !pendingUserMessage ? (
            <EmptyState onPromptClick={handlePromptClick} />
          ) : (
            <div className="space-y-6">
              {messages.filter(Boolean).map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  onFeedback={message.role === "assistant" ? handleFeedback : undefined}
                />
              ))}
              {pendingUserMessage && (
                <MessageBubble
                  key={pendingUserMessage.id}
                  message={pendingUserMessage}
                />
              )}
              {sendMessageMutation.isPending && <TypingIndicator />}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <ChatInput
        onSend={handleSendMessage}
        disabled={sendMessageMutation.isPending}
        initialValue={promptToSend}
      />
    </div>
  );
}
