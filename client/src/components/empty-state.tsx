import { MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onPromptClick: (prompt: string) => void;
}

const suggestedPrompts = [
  "Explain quantum computing in simple terms",
  "Write a creative short story",
  "Help me plan a healthy meal prep",
  "Suggest productivity tips for remote work",
];

export function EmptyState({ onPromptClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-12" data-testid="empty-state">
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
        <Sparkles className="h-10 w-10 text-primary" />
      </div>
      
      <h2 className="text-2xl font-semibold text-foreground mb-2">
        Start a conversation
      </h2>
      
      <p className="text-base text-muted-foreground mb-8 text-center max-w-md">
        Ask me anything! I'm here to help with questions, creative writing, analysis, and more.
      </p>

      <div className="flex flex-col gap-2 w-full max-w-md">
        <span className="text-sm font-medium text-muted-foreground mb-1">
          Try asking:
        </span>
        {suggestedPrompts.map((prompt, index) => (
          <Button
            key={index}
            variant="outline"
            className="justify-start text-left h-auto py-3 px-4 hover-elevate active-elevate-2"
            onClick={() => onPromptClick(prompt)}
            data-testid={`prompt-${index}`}
          >
            <MessageCircle className="h-4 w-4 mr-3 shrink-0 text-muted-foreground" />
            <span className="text-sm">{prompt}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
