import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendMessageSchema, feedbackSchema, type Message } from "@shared/schema";
import { getChatResponse } from "./anthropic";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/chat", async (req, res) => {
    try {
      const validation = sendMessageSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: validation.error.errors[0]?.message || "Invalid message" 
        });
      }

      const { message } = validation.data;

      const aiResponse = await getChatResponse(message);

      const responseMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: aiResponse,
        timestamp: Date.now(),
      };

      res.json({ message: responseMessage });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to process message" 
      });
    }
  });

  app.post("/api/feedback", async (req, res) => {
    try {
      const validation = feedbackSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid feedback data" 
        });
      }

      const { messageId, feedback } = validation.data;

      await storage.updateMessageFeedback(messageId, feedback);

      res.json({ success: true });
    } catch (error) {
      console.error("Feedback error:", error);
      res.status(500).json({ 
        error: "Failed to submit feedback" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
