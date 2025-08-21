import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import path from "path";
import { storage } from "./storage";
import { insertStorySchema, updateStorySchema, type InteractiveElement } from "@shared/schema";
import { z } from "zod";

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req: any, file: any, cb: any) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Upload drawing and create story
  app.post("/api/stories", upload.single('drawing'), async (req: Request & { file?: any }, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // Convert file buffer to base64 data URL
      const originalImageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
      
      // Create initial story with processing status
      const newStory = await storage.createStory({
        title: "Your Magical Story",
        storyText: [],
        originalImageUrl,
        status: "processing",
        interactiveElements: [],
      });

      // Simulate AI processing
      setTimeout(async () => {
        try {
          // Mock story generation (in real app, this would call AI service)
          const mockStoryText = [
            "Once upon a time, there was a brave character who lived in a magical world filled with wonder and excitement.",
            "This character loved to explore colorful meadows and make friends with all the creatures of the forest.",
            "One sunny morning, they discovered that something magical was about to happen in their enchanted kingdom!",
            "With courage in their heart and magic in their spirit, they set off on the greatest adventure of their life."
          ];

          const mockInteractiveElements: InteractiveElement[] = [
            {
              id: "main-character",
              type: "character",
              x_ratio: 0.4,
              y_ratio: 0.6,
              animation: "bounce",
              sound: "boing.mp3"
            },
            {
              id: "sun",
              type: "background",
              x_ratio: 0.85,
              y_ratio: 0.15,
              animation: "pulse",
              sound: "twinkle.mp3"
            },
            {
              id: "tree",
              type: "background",
              x_ratio: 0.2,
              y_ratio: 0.45,
              animation: "float",
              sound: "nature.mp3"
            }
          ];

          await storage.updateStory(newStory.id, {
            title: "The Adventures of Your Character",
            storyText: mockStoryText,
            characterImageUrl: originalImageUrl, // In real app, this would be extracted character
            backgroundImageUrl: originalImageUrl, // In real app, this would be processed background
            interactiveElements: mockInteractiveElements,
            status: "completed"
          });
        } catch (error) {
          console.error("Error processing story:", error);
          await storage.updateStory(newStory.id, {
            status: "failed"
          });
        }
      }, 3000); // 3 second processing simulation

      res.json({ 
        jobId: newStory.id,
        status: "processing"
      });
    } catch (error) {
      console.error("Error creating story:", error);
      res.status(500).json({ message: "Failed to process drawing" });
    }
  });

  // Get story status and data
  app.get("/api/stories/:jobId", async (req, res) => {
    try {
      const { jobId } = req.params;
      const story = await storage.getStory(jobId);
      
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }

      res.json({
        jobId: story.id,
        status: story.status,
        title: story.title,
        storyText: story.storyText,
        characterImageUrl: story.characterImageUrl,
        backgroundImageUrl: story.backgroundImageUrl,
        interactiveElements: story.interactiveElements,
        createdAt: story.createdAt
      });
    } catch (error) {
      console.error("Error fetching story:", error);
      res.status(500).json({ message: "Failed to fetch story" });
    }
  });

  // Get all stories
  app.get("/api/stories", async (req, res) => {
    try {
      const stories = await storage.getAllStories();
      res.json(stories);
    } catch (error) {
      console.error("Error fetching stories:", error);
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
