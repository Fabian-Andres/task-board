import type { Task, TaskPriority, TaskSort, TaskStatus } from "@/types"

export const TASK_STATUSES: TaskStatus[] = ["To Do", "In Progress", "Done"]
export const TASK_PRIORITIES: TaskPriority[] = ["Low", "Medium", "High"]

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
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
