import type { Task, TaskPriority, TaskSort, TaskStatus } from "@/types"

export const TASK_STATUSES: TaskStatus[] = ["To Do", "In Progress", "Done"]
export const TASK_PRIORITIES: TaskPriority[] = ["Low", "Medium", "High"]

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
}

export const STATUS_COLORS: Record<TaskStatus, string> = {
  "To Do": "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  "In Progress":
    "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Done: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
}

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  Low: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  Medium:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  High: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function sortTasks(tasks: Task[], sort: TaskSort): Task[] {
  return [...tasks].sort((a, b) => {
    let comparison = 0

    switch (sort.field) {
      case "dueDate":
        const aDate = a.dueDate?.getTime() ?? Number.POSITIVE_INFINITY
        const bDate = b.dueDate?.getTime() ?? Number.POSITIVE_INFINITY
        comparison = aDate - bDate
        break
      case "priority":
        comparison = PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority]
        break
      case "createdAt":
        comparison = a.createdAt.getTime() - b.createdAt.getTime()
        break
    }

    return sort.direction === "desc" ? -comparison : comparison
  })
}

export function filterTasks(
  tasks: Task[],
  filters: { status?: TaskStatus; priority?: TaskPriority }
): Task[] {
  return tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false
    if (filters.priority && task.priority !== filters.priority) return false
    return true
  })
}
