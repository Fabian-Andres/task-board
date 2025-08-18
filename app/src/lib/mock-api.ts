import type { Task } from "@/types"
import { generateId } from "./task-utils"

// Mock initial data
const MOCK_TASKS: Task[] = [
  {
    id: "1",
    title: "Setup project structure",
    description: "Create the basic folder structure and configuration files",
    status: "Done",
    priority: "High",
    dueDate: new Date("2025-10-15"),
    createdAt: new Date("2025-09-10"),
    updatedAt: new Date("2025-09-12"),
  },
  {
    id: "2",
    title: "Implement task CRUD operations",
    description: "Build create, read, update, delete functionality for tasks",
    status: "In Progress",
    priority: "High",
    dueDate: new Date("2025-08-20"),
    createdAt: new Date("2025-08-12"),
    updatedAt: new Date("2025-08-14"),
  },
  {
    id: "3",
    title: "Add filtering and sorting",
    description:
      "Implement task filtering by status and priority, plus sorting options",
    status: "To Do",
    priority: "Medium",
    dueDate: new Date("2025-08-25"),
    createdAt: new Date("2025-08-14"),
    updatedAt: new Date("2025-08-14"),
  },
  {
    id: "4",
    title: "Write unit tests",
    description: "Add comprehensive test coverage for components and hooks",
    status: "To Do",
    priority: "Medium",
    createdAt: new Date("2025-08-15"),
    updatedAt: new Date("2025-08-15"),
  },
  {
    id: "5",
    title: "Optimize performance",
    description: "Review and optimize component re-renders and memory usage",
    status: "To Do",
    priority: "Low",
    dueDate: new Date("2025-20-01"),
    createdAt: new Date("2025-08-16"),
    updatedAt: new Date("2025-08-16"),
  },
  {
    id: "6",
    title: "Implement user authentication",
    description: "Add login and registration functionality with JWT tokens",
    status: "To Do",
    priority: "High",
    dueDate: new Date("2025-08-30"),
    createdAt: new Date("2025-08-17"),
    updatedAt: new Date("2025-08-17"),
  },
  {
    id: "7",
    title: "Design responsive UI",
    description: "Create mobile-friendly layouts and components",
    status: "In Progress",
    priority: "Medium",
    dueDate: new Date("2025-20-05"),
    createdAt: new Date("2025-08-18"),
    updatedAt: new Date("2025-08-19"),
  },
  {
    id: "8",
    title: "Set up CI/CD pipeline",
    description: "Configure automated testing and deployment workflows",
    status: "To Do",
    priority: "Low",
    createdAt: new Date("2025-08-19"),
    updatedAt: new Date("2025-08-19"),
  },
]

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  async fetchTasks(): Promise<Task[]> {
    // Simulate loading time between 800ms and 2000ms
    await delay(Math.random() * 1200 + 800)

    // Simulate occasional network errors (5% chance)
    if (Math.random() < 0.05) {
      throw new Error("Failed to fetch tasks from server")
    }

    return MOCK_TASKS
  },

  async createTask(
    taskData: Omit<Task, "id" | "createdAt" | "updatedAt">
  ): Promise<Task> {
    await delay(Math.random() * 500 + 300)

    const now = new Date()
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    }

    return newTask
  },

  async updateTask(
    id: string,
    updates: Partial<Omit<Task, "id" | "createdAt">>
  ): Promise<Task> {
    await delay(Math.random() * 400 + 200)

    // This would normally fetch the existing task and update it
    const updatedTask: Task = {
      id,
      title: "Updated Task",
      description: "Updated description",
      status: "In Progress",
      priority: "Medium",
      createdAt: new Date(),
      updatedAt: new Date(),
      ...updates,
    }

    return updatedTask
  },

  async deleteTask(id: string): Promise<void> {
    await delay(Math.random() * 300 + 200)

    // Simulate occasional delete errors (3% chance)
    if (Math.random() < 0.03) {
      throw new Error("Failed to delete task")
    }
  },
}
