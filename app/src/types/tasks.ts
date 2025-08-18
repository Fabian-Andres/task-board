export type TaskStatus = "To Do" | "In Progress" | "Done"
export type TaskPriority = "Low" | "Medium" | "High"

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface TaskFilters {
  status?: TaskStatus
  priority?: TaskPriority
}

export type SortField = "dueDate" | "priority" | "createdAt"
export type SortDirection = "asc" | "desc"

export interface TaskSort {
  field: SortField
  direction: SortDirection
}

export interface TaskFormData {
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string // ISO string for form handling
}

export interface PaginationInfo {
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}
export interface TaskStats {
  total: number
  completed: number
  inProgress: number
  todo: number
  overdue: number
}
