import { type User, type InsertUser, type Task, type InsertTask, type Group, type InsertGroup } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Group methods
  getGroups(): Promise<Group[]>;
  getGroup(id: string): Promise<Group | undefined>;
  createGroup(group: InsertGroup): Promise<Group>;
  updateGroup(id: string, updates: Partial<InsertGroup>): Promise<Group | undefined>;
  deleteGroup(id: string): Promise<boolean>;
  
  // Task methods
  getTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, updates: Partial<InsertTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private groups: Map<string, Group>;
  private tasks: Map<string, Task>;

  constructor() {
    this.users = new Map();
    this.groups = new Map();
    this.tasks = new Map();
    
    // Initialize with demo data
    this.initializeDemoData();
  }

  private async initializeDemoData() {
    // Create demo groups
    const workGroup = await this.createGroup({
      name: "การปฏิบัติงาน",
      description: "งานที่ต้องทำในที่ทำงาน",
      color: "blue",
    });

    const studyGroup = await this.createGroup({
      name: "เรื่องที่ต้องเรียน",
      description: "หัวข้อที่ต้องศึกษาและเรียนรู้",
      color: "green",
    });

    const stockGroup = await this.createGroup({
      name: "หุ้นที่ต้องศึกษา",
      description: "ข้อมูลหุ้นและการลงทุนที่ต้องวิเคราะห์",
      color: "purple",
    });

    // Create demo tasks
    const demoTasks: InsertTask[] = [
      {
        title: "Design liquid glass interface",
        description: "Create a modern glass morphism design for the task manager",
        completed: true,
        groupId: workGroup.id,
        priority: "high",
        dueDate: new Date(),
      },
      {
        title: "Implement task filtering",
        description: "Add filters for all, active, and completed tasks",
        completed: false,
        groupId: workGroup.id,
        priority: "medium",
        dueDate: new Date(Date.now() + 86400000),
      },
      {
        title: "เรียน React และ TypeScript",
        description: "ศึกษา React hooks และ TypeScript fundamentals",
        completed: false,
        groupId: studyGroup.id,
        priority: "high",
        dueDate: new Date(Date.now() + 172800000),
      },
      {
        title: "วิเคราะห์หุ้น PTT",
        description: "ศึกษาข้อมูลพื้นฐานและเทคนิคของหุ้น PTT",
        completed: false,
        groupId: stockGroup.id,
        priority: "medium",
        dueDate: new Date(Date.now() + 259200000),
      },
    ];

    for (const task of demoTasks) {
      await this.createTask(task);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      ...insertTask,
      description: insertTask.description ?? null,
      completed: insertTask.completed ?? false,
      priority: insertTask.priority ?? "medium",
      dueDate: insertTask.dueDate ?? null,
      groupId: insertTask.groupId ?? null,
      id,
      createdAt: new Date(),
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<InsertTask>): Promise<Task | undefined> {
    const existingTask = this.tasks.get(id);
    if (!existingTask) return undefined;
    
    const updatedTask: Task = {
      ...existingTask,
      ...updates,
    };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  // Group methods
  async getGroups(): Promise<Group[]> {
    return Array.from(this.groups.values()).sort((a, b) => 
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }

  async getGroup(id: string): Promise<Group | undefined> {
    return this.groups.get(id);
  }

  async createGroup(insertGroup: InsertGroup): Promise<Group> {
    const id = randomUUID();
    const group: Group = {
      ...insertGroup,
      description: insertGroup.description ?? null,
      color: insertGroup.color ?? "blue",
      id,
      createdAt: new Date(),
    };
    this.groups.set(id, group);
    return group;
  }

  async updateGroup(id: string, updates: Partial<InsertGroup>): Promise<Group | undefined> {
    const existingGroup = this.groups.get(id);
    if (!existingGroup) return undefined;
    
    const updatedGroup: Group = {
      ...existingGroup,
      ...updates,
    };
    this.groups.set(id, updatedGroup);
    return updatedGroup;
  }

  async deleteGroup(id: string): Promise<boolean> {
    // Also delete all tasks in this group
    const tasksToDelete = Array.from(this.tasks.values())
      .filter(task => task.groupId === id)
      .map(task => task.id);
    
    tasksToDelete.forEach(taskId => this.tasks.delete(taskId));
    
    return this.groups.delete(id);
  }
}

export const storage = new MemStorage();
