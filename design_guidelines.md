# Chatbot Application Design Guidelines

## Design Approach: Utility-First with Modern Chat Patterns

**Selected Approach:** Design System (Linear + Material Design inspired)
- **Justification:** Chat applications require clarity, efficiency, and familiar interaction patterns. Users need to focus on conversation content, not decorative elements.
- **Key Principle:** "Conversation-first design" - every element supports natural dialogue flow and readability.

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 222 15% 8% (deep charcoal)
- Surface: 222 15% 12% (chat container)
- Border: 222 10% 20% (subtle dividers)
- Text Primary: 0 0% 95% (high contrast)
- Text Secondary: 0 0% 60% (timestamps, labels)

**Accent Colors:**
- Primary: 210 100% 55% (blue - user messages, active states)
- AI Response: 222 15% 16% (slightly elevated surface)
- Success: 142 76% 36% (positive feedback)
- Destructive: 0 84% 60% (negative feedback)

**Light Mode:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Border: 220 13% 91%
- Text Primary: 222 47% 11%
- Text Secondary: 215 16% 47%

### B. Typography

**Font Stack:** 
- Primary: 'Inter', system-ui, sans-serif (via Google Fonts)
- Code/Monospace: 'JetBrains Mono' (for any code snippets in responses)

**Hierarchy:**
- Chat Messages: text-base (16px), font-normal, leading-relaxed
- Timestamps: text-xs (12px), font-medium, tracking-wide, uppercase
- Input Field: text-base, font-normal
- Feedback Labels: text-sm (14px), font-medium

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8
- Message padding: p-4
- Container spacing: p-6 to p-8
- Element gaps: gap-4
- Input area: p-4 to p-6

**Chat Container:**
- Max-width: max-w-4xl (optimal reading width for conversations)
- Messages area: Full height minus input (use flex-1 with overflow-y-auto)
- Input area: Fixed at bottom, h-auto with min-h-[80px]

### D. Component Library

**1. Message Bubbles:**
- User Messages: Right-aligned, blue background, white text, rounded-2xl with rounded-br-md
- AI Messages: Left-aligned, elevated surface, rounded-2xl with rounded-bl-md
- Spacing between: space-y-4
- Include timestamp below each message (text-xs, opacity-60)

**2. Input Area:**
- Textarea: Resizable vertically, min-h-[60px], max-h-[200px]
- Send Button: Primary blue, positioned absolute bottom-right within input container
- Disabled state: Reduced opacity during API calls

**3. Feedback System:**
- Position: Below each AI message
- Style: Inline flex with gap-2
- Thumbs icons: 16px, interactive on hover with scale-110 transform
- States: Default (gray), Active (green/red), Disabled (opacity-50)

**4. Loading States:**
- Typing Indicator: Three animated dots in AI message bubble
- Animation: Pulse effect with staggered delays (animate-pulse)
- Skeleton: Use for entire message area during first load

**5. Navigation/Header:**
- Height: h-16
- Content: App title, optional settings icon
- Border bottom: border-b with subtle color
- Sticky: sticky top-0 with backdrop-blur

**6. Empty State:**
- Centered in message area when no conversation
- Icon: Chat bubble or sparkles (from Heroicons)
- Text: "Start a conversation" with suggested prompts below
- Suggested prompts: Clickable chips/pills with hover states

### E. Interaction Patterns

**Message Submission:**
- Enter key: Send message (Shift+Enter for new line)
- Button click: Always available
- Auto-focus: Return focus to input after sending

**Feedback Collection:**
- Single-select: Once user picks thumbs up/down, lock that message's feedback
- Visual confirmation: Icon fills with color, brief scale animation
- No undo: Keep UI simple, feedback is final

**Scroll Behavior:**
- Auto-scroll: To bottom on new messages
- Smooth scrolling: scroll-smooth class on container
- Scroll indicator: Show when not at bottom (optional floating button)

**Responsive Breakpoints:**
- Mobile (<640px): Single column, full-width messages, padding reduced to p-4
- Tablet (≥640px): Slightly wider messages, p-6 spacing
- Desktop (≥1024px): Centered max-w-4xl container, p-8 spacing

---

## Accessibility & UX Enhancements

- **Focus States:** Visible 2px blue ring on all interactive elements
- **ARIA Labels:** Proper labels for feedback buttons, send button
- **Keyboard Navigation:** Tab through feedback options, Enter to submit
- **Error States:** Red border on input for validation errors, error message below
- **Loading Affordance:** Disable input during API calls, show loading in button

---

## Images

**No hero images required** - This is a utility application focused on conversation. Any imagery should be:
- App logo/icon in header (32px × 32px)
- Empty state illustration (200px × 200px, centered)
- Optional: Avatar icons for User (8px blue dot) and AI (sparkle icon from Heroicons)

---

## Visual Refinements

- **Shadows:** Subtle elevation for messages - shadow-sm for user, shadow-md for AI responses
- **Transitions:** duration-200 ease-in-out for all interactive states
- **Border Radius:** Consistent rounded-2xl for messages, rounded-lg for inputs and buttons
- **Backdrop Effects:** Use backdrop-blur-md on sticky header for depth when scrolling