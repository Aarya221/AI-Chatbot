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
      console.log("Sending message:", message);
      const userMessage: Message = {
        id: `user-${Date.now()}`,
        role: "user",
        content: message,
        timestamp: Date.now(),
      };

      setPendingUserMessage(userMessage);
      console.log("Set pending user message:", userMessage);

      try {
        const response = await apiRequest("POST", "/api/chat", { message });
        console.log("Received API response:", response);
        const data = response as unknown as { message: Message };
        
        if (!data || !data.message || !data.message.id || !data.message.role || !data.message.content) {
          console.error("Invalid API response structure:", response);
          throw new Error("Invalid response from server");
        }
        
        console.log("Returning data:", { userMessage, assistantMessage: data.message });
        return {
          userMessage,
          assistantMessage: data.message
        };
      } catch (error) {
        console.error("Error in mutationFn:", error);
        throw error;
      }
    },
    onSuccess: (data) => {
      console.log("onSuccess called with data:", data);
      setPendingUserMessage(null);
      if (data.userMessage && data.assistantMessage) {
        setMessages(prev => {
          const newMessages = [...prev, data.userMessage, data.assistantMessage];
          console.log("Updating messages, prev:", prev, "new:", newMessages);
          return newMessages;
        });
      } else {
        console.error("Missing user or assistant message in onSuccess data:", data);
      }
    },
    onError: (error: Error) => {
      console.error("onError called with:", error);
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
      await apiRequest("POST", "/api/feedback", { messageId, feedback });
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
