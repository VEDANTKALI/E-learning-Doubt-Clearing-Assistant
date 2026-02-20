import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.doubts.list.path, async (req, res) => {
    const allDoubts = await storage.getDoubts();
    res.json(allDoubts);
  });

  app.get(api.doubts.get.path, async (req, res) => {
    const doubt = await storage.getDoubt(Number(req.params.id));
    if (!doubt) {
      return res.status(404).json({ message: "Doubt not found" });
    }
    res.json(doubt);
  });

  app.post(api.doubts.create.path, async (req, res) => {
    try {
      const input = api.doubts.create.input.parse(req.body);
      
      const doubt = await storage.createDoubt(input);
      
      try {
        const response = await openai.chat.completions.create({
          model: "gpt-5.1",
          messages: [
            {
              role: "system",
              content: "You are an expert E-learning Doubt Clearing Assistant. Provide a clear, concise, and helpful answer to the student's question based on their course and description. Format the response with markdown if necessary."
            },
            {
              role: "user",
              content: `Course: ${input.course}\nTitle: ${input.title}\nDescription: ${input.description}`
            }
          ]
        });
        
        const answer = response.choices[0]?.message?.content || "I couldn't generate an answer at this time.";
        const resolvedDoubt = await storage.updateDoubtAnswer(doubt.id, answer);
        res.status(201).json(resolvedDoubt);
      } catch (aiError) {
        console.error("AI Generation failed:", aiError);
        const resolvedDoubt = await storage.updateDoubtAnswer(doubt.id, "Sorry, the AI assistant encountered an error and could not generate an answer.");
        res.status(201).json(resolvedDoubt);
      }
      
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const existing = await storage.getDoubts();
  if (existing.length === 0) {
    await storage.createDoubt({
      course: "Introduction to React",
      title: "What is a hook?",
      description: "I am confused about what a React hook actually does and when to use it."
    }).then(d => storage.updateDoubtAnswer(d.id, "A React Hook is a special function that lets you \"hook into\" React features from functional components. For example, `useState` lets you add state, and `useEffect` lets you perform side effects. You should use them when you need to manage state or lifecycle events in functional components."));
    
    await storage.createDoubt({
      course: "Python Data Science",
      title: "Pandas vs Numpy",
      description: "Should I use Pandas or Numpy for standard tabular data?"
    }).then(d => storage.updateDoubtAnswer(d.id, "For standard tabular data (like CSVs or Excel files), **Pandas** is the preferred library. It provides the `DataFrame` object which is designed specifically for tabular data with heterogeneous types (columns can be different data types). **NumPy** is better suited for homogeneous numerical array computations and mathematical operations."));
  }

  return httpServer;
}
