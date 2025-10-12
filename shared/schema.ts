import { z } from "zod";

export const messageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.number(),
  feedback: z.enum(["positive", "negative"]).optional(),
});

export const conversationSchema = z.object({
  id: z.string(),
  messages: z.array(messageSchema),
});

export const sendMessageSchema = z.object({
  message: z.string().min(1, "Message cannot be empty").max(4000, "Message is too long"),
});

export const feedbackSchema = z.object({
  messageId: z.string(),
  feedback: z.enum(["positive", "negative"]),
});

export type Message = z.infer<typeof messageSchema>;
export type Conversation = z.infer<typeof conversationSchema>;
export type SendMessage = z.infer<typeof sendMessageSchema>;
export type Feedback = z.infer<typeof feedbackSchema>;
