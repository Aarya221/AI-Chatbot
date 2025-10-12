import { Message } from "@shared/schema";
import { ThumbsUp, ThumbsDown, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: Message;
  onFeedback?: (messageId: string, feedback: "positive" | "negative") => void;
}

export function MessageBubble({ message, onFeedback }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";
  
  const timestamp = new Date(message.timestamp).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div
      className={cn(
        "flex flex-col gap-2 max-w-[85%] md:max-w-[75%]",
        isUser && "ml-auto items-end"
      )}
      data-testid={`message-${message.id}`}
    >
      <div
        className={cn(
          "flex items-start gap-3",
          isUser && "flex-row-reverse"
        )}
      >
        <div
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
            isUser ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
          )}
        >
          {isUser ? (
            <User className="h-4 w-4" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
        </div>

        <div
          className={cn(
            "rounded-2xl px-4 py-3 shadow-sm",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-md"
              : "bg-card text-card-foreground border border-card-border rounded-bl-md"
          )}
        >
          <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
            {message.content}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "flex items-center gap-2 px-2",
          isUser && "justify-end"
        )}
      >
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground opacity-60">
          {timestamp}
        </span>

        {isAssistant && onFeedback && (
          <div className="flex items-center gap-1" data-testid={`feedback-${message.id}`}>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-6 w-6 hover-elevate active-elevate-2",
                message.feedback === "positive" && "text-chart-2"
              )}
              onClick={() => onFeedback(message.id, "positive")}
              disabled={!!message.feedback}
              data-testid={`button-feedback-positive-${message.id}`}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              <span className="sr-only">Positive feedback</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-6 w-6 hover-elevate active-elevate-2",
                message.feedback === "negative" && "text-destructive"
              )}
              onClick={() => onFeedback(message.id, "negative")}
              disabled={!!message.feedback}
              data-testid={`button-feedback-negative-${message.id}`}
            >
              <ThumbsDown className="h-3.5 w-3.5" />
              <span className="sr-only">Negative feedback</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
