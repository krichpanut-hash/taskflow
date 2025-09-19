import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertTaskSchema, insertGroupSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Groups API
  app.get("/api/groups", async (req, res) => {
    try {
      const groups = await storage.getGroups();
      res.json(groups);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch groups" });
    }
  });

  app.post("/api/groups", async (req, res) => {
    try {
      console.log("POST /api/groups - Request body:", req.body);
      const validatedData = insertGroupSchema.parse(req.body);
      console.log("POST /api/groups - Validated data:", validatedData);
      const group = await storage.createGroup(validatedData);
      console.log("POST /api/groups - Created group:", group);
      res.status(201).json(group);
    } catch (error) {
      console.error("POST /api/groups - Error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid group data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create group" });
      }
    }
  });

  app.patch("/api/groups/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const group = await storage.updateGroup(id, updates);
      if (!group) {
        res.status(404).json({ error: "Group not found" });
        return;
      }
      res.json(group);
    } catch (error) {
      res.status(500).json({ error: "Failed to update group" });
    }
  });

  app.delete("/api/groups/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteGroup(id);
      if (!success) {
        res.status(404).json({ error: "Group not found" });
        return;
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete group" });
    }
  });

  // Tasks API
  app.get("/api/tasks", async (req, res) => {
    try {
      const tasks = await storage.getTasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      console.log("POST /api/tasks - Request body:", req.body);
      const validatedData = insertTaskSchema.parse(req.body);
      console.log("POST /api/tasks - Validated data:", validatedData);
      const task = await storage.createTask(validatedData);
      console.log("POST /api/tasks - Created task:", task);
      res.status(201).json(task);
    } catch (error) {
      console.error("POST /api/tasks - Error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid task data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create task" });
      }
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const task = await storage.updateTask(id, updates);
      if (!task) {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteTask(id);
      if (!success) {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
