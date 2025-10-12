import { Sparkles } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="flex flex-col gap-2 max-w-[85%] md:max-w-[75%]" data-testid="typing-indicator">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Sparkles className="h-4 w-4" />
        </div>

        <div className="rounded-2xl rounded-bl-md bg-card text-card-foreground border border-card-border px-4 py-3 shadow-sm">
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-pulse" style={{ animationDelay: "0ms" }} />
            <div className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-pulse" style={{ animationDelay: "200ms" }} />
            <div className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-pulse" style={{ animationDelay: "400ms" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
