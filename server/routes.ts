import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertStudentSchema, insertAttendanceSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Student routes
  app.get("/api/students", async (_req, res) => {
    try {
      const students = await storage.getAllStudents();
      res.json(students);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch students" });
    }
  });

  app.get("/api/students/recent", async (_req, res) => {
    try {
      const students = await storage.getRecentStudentsWithAttendance();
      res.json(students);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recent students" });
    }
  });

  app.post("/api/students", async (req, res) => {
    try {
      const data = insertStudentSchema.parse(req.body);
      const student = await storage.createStudent(data);
      res.json(student);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid student data", details: error.errors });
      } else if (error instanceof Error && error.message === "Student ID already exists") {
        res.status(409).json({ error: "Student ID already exists" });
      } else {
        res.status(500).json({ error: "Failed to create student" });
      }
    }
  });

  app.put("/api/students/:id", async (req, res) => {
    try {
      const data = insertStudentSchema.partial().parse(req.body);
      const student = await storage.updateStudent(req.params.id, data);
      res.json(student);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid student data", details: error.errors });
      } else if (error instanceof Error && error.message === "Student not found") {
        res.status(404).json({ error: "Student not found" });
      } else if (error instanceof Error && error.message === "Student ID already exists") {
        res.status(409).json({ error: "Student ID already exists" });
      } else {
        res.status(500).json({ error: "Failed to update student" });
      }
    }
  });

  app.delete("/api/students/:id", async (req, res) => {
    try {
      await storage.deleteStudent(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete student" });
    }
  });

  // Attendance routes
  app.get("/api/attendance", async (_req, res) => {
    try {
      const records = await storage.getAllAttendanceRecords();
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch attendance records" });
    }
  });

  app.get("/api/attendance/date/:date", async (req, res) => {
    try {
      const records = await storage.getAttendanceByDate(req.params.date);
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch attendance by date" });
    }
  });

  app.get("/api/attendance/student/:studentId", async (req, res) => {
    try {
      const records = await storage.getAttendanceByStudent(req.params.studentId);
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch student attendance" });
    }
  });

  app.post("/api/attendance", async (req, res) => {
    try {
      const data = insertAttendanceSchema.parse(req.body);
      const record = await storage.createAttendanceRecord(data);
      res.json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid attendance data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create attendance record" });
      }
    }
  });

  app.post("/api/attendance/bulk", async (req, res) => {
    try {
      const bulkSchema = z.object({
        records: z.array(insertAttendanceSchema),
      });
      const { records } = bulkSchema.parse(req.body);
      const created = await storage.createBulkAttendance(records);
      res.json(created);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid bulk attendance data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create bulk attendance" });
      }
    }
  });

  // Stats route
  app.get("/api/stats", async (_req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
