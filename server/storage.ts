import {
  type Student,
  type InsertStudent,
  type AttendanceRecord,
  type InsertAttendance,
  type AttendanceStats,
  type StudentWithAttendance,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getStudent(id: string): Promise<Student | undefined>;
  getAllStudents(): Promise<Student[]>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: string, student: Partial<InsertStudent>): Promise<Student>;
  deleteStudent(id: string): Promise<void>;
  
  createAttendanceRecord(record: InsertAttendance): Promise<AttendanceRecord>;
  createBulkAttendance(records: InsertAttendance[]): Promise<AttendanceRecord[]>;
  getAllAttendanceRecords(): Promise<AttendanceRecord[]>;
  getAttendanceByDate(date: string): Promise<AttendanceRecord[]>;
  getAttendanceByStudent(studentId: string): Promise<AttendanceRecord[]>;
  
  getStats(): Promise<AttendanceStats>;
  getRecentStudentsWithAttendance(): Promise<StudentWithAttendance[]>;
}

export class MemStorage implements IStorage {
  private students: Map<string, Student>;
  private attendanceRecords: Map<string, AttendanceRecord>;

  constructor() {
    this.students = new Map();
    this.attendanceRecords = new Map();
  }

  async getStudent(id: string): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async getAllStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const existingStudent = Array.from(this.students.values()).find(
      (s) => s.studentId === insertStudent.studentId
    );
    if (existingStudent) {
      throw new Error("Student ID already exists");
    }
    
    const id = randomUUID();
    const student: Student = { ...insertStudent, id };
    this.students.set(id, student);
    return student;
  }

  async updateStudent(id: string, updateData: Partial<InsertStudent>): Promise<Student> {
    const student = this.students.get(id);
    if (!student) {
      throw new Error("Student not found");
    }

    if (updateData.studentId && updateData.studentId !== student.studentId) {
      const existingStudent = Array.from(this.students.values()).find(
        (s) => s.studentId === updateData.studentId && s.id !== id
      );
      if (existingStudent) {
        throw new Error("Student ID already exists");
      }
    }

    const updatedStudent: Student = { ...student, ...updateData };
    this.students.set(id, updatedStudent);
    return updatedStudent;
  }

  async deleteStudent(id: string): Promise<void> {
    this.students.delete(id);
    Array.from(this.attendanceRecords.entries()).forEach(([key, record]) => {
      if (record.studentId === id) {
        this.attendanceRecords.delete(key);
      }
    });
  }

  async createAttendanceRecord(insertRecord: InsertAttendance): Promise<AttendanceRecord> {
    const id = randomUUID();
    const record: AttendanceRecord = { ...insertRecord, id };
    this.attendanceRecords.set(id, record);
    return record;
  }

  async createBulkAttendance(records: InsertAttendance[]): Promise<AttendanceRecord[]> {
    const created: AttendanceRecord[] = [];
    for (const record of records) {
      const id = randomUUID();
      const attendanceRecord: AttendanceRecord = { ...record, id };
      this.attendanceRecords.set(id, attendanceRecord);
      created.push(attendanceRecord);
    }
    return created;
  }

  async getAllAttendanceRecords(): Promise<AttendanceRecord[]> {
    return Array.from(this.attendanceRecords.values());
  }

  async getAttendanceByDate(date: string): Promise<AttendanceRecord[]> {
    return Array.from(this.attendanceRecords.values()).filter(
      (record) => record.date === date
    );
  }

  async getAttendanceByStudent(studentId: string): Promise<AttendanceRecord[]> {
    return Array.from(this.attendanceRecords.values()).filter(
      (record) => record.studentId === studentId
    );
  }

  async getStats(): Promise<AttendanceStats> {
    const today = new Date().toISOString().split("T")[0];
    const todayRecords = await this.getAttendanceByDate(today);
    
    const totalStudents = this.students.size;
    const presentToday = todayRecords.filter((r) => r.status === "present").length;
    const absentToday = todayRecords.filter((r) => r.status === "absent").length;
    const lateToday = todayRecords.filter((r) => r.status === "late").length;
    
    const attendanceRate = totalStudents > 0 
      ? ((presentToday + lateToday) / totalStudents) * 100 
      : 0;

    return {
      totalStudents,
      presentToday,
      absentToday,
      lateToday,
      attendanceRate,
    };
  }

  async getRecentStudentsWithAttendance(): Promise<StudentWithAttendance[]> {
    const students = await this.getAllStudents();
    const today = new Date().toISOString().split("T")[0];
    
    const studentsWithAttendance = students.map((student) => {
      const attendanceRecords = Array.from(this.attendanceRecords.values())
        .filter((r) => r.studentId === student.id)
        .sort((a, b) => b.date.localeCompare(a.date));
      
      const lastAttendance = attendanceRecords[0];
      const totalRecords = attendanceRecords.length;
      const presentCount = attendanceRecords.filter((r) => r.status === "present" || r.status === "late").length;
      const attendanceRate = totalRecords > 0 ? (presentCount / totalRecords) * 100 : 0;

      return {
        ...student,
        lastAttendance,
        attendanceRate,
      };
    });

    return studentsWithAttendance.sort((a, b) => {
      if (!a.lastAttendance && !b.lastAttendance) return 0;
      if (!a.lastAttendance) return 1;
      if (!b.lastAttendance) return -1;
      return b.lastAttendance.date.localeCompare(a.lastAttendance.date);
    });
  }
}

export const storage = new MemStorage();
