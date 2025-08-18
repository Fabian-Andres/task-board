import { act, renderHook } from "@testing-library/react"
import { useTasks } from "../../app/src/hooks/use-tasks"
import type { Task } from "../../app/src/types/tasks"

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key]
    }),
    clear: jest.fn(() => {
      store = {}
    }),
  }
})()

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
})

// Mock the API
jest.mock("../../app/src/lib/mock-api", () => ({
  mockApi: {
    fetchTasks: jest.fn(),
    createTask: jest.fn(),
    updateTask: jest.fn(),
    deleteTask: jest.fn(),
  },
}))

// Mock task utils
jest.mock("../../app/src/lib/task-utils", () => ({
  generateId: jest.fn(() => "mock-id"),
  sortTasks: jest.fn((tasks) => tasks),
  filterTasks: jest.fn((tasks) => tasks),
}))

import { mockApi } from "../../app/src/lib/mock-api"
import { generateId } from "../../app/src/lib/task-utils"

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Test Task 1",
    description: "First test task",
    status: "To Do",
    priority: "High",
    createdAt: new Date("2025-01-01"),
    updatedAt: new Date("2025-01-01"),
    dueDate: new Date("2025-01-15"),
  },
  {
    id: "2",
    title: "Test Task 2",
    description: "Second test task",
    status: "In Progress",
    priority: "Medium",
    createdAt: new Date("2025-01-02"),
    updatedAt: new Date("2025-01-02"),
  },
  {
    id: "3",
    title: "Test Task 3",
    description: "Third test task",
    status: "Done",
    priority: "Low",
    createdAt: new Date("2025-01-03"),
    updatedAt: new Date("2025-01-03"),
  },
]

describe("useTasks Hook", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorageMock.clear()
    ;(mockApi.fetchTasks as jest.Mock).mockResolvedValue(mockTasks)
    ;(mockApi.createTask as jest.Mock).mockImplementation((taskData) => {
      const newTask: Task = {
        ...taskData,
        id: "new-task-id",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      return Promise.resolve(newTask)
    })
    ;(mockApi.updateTask as jest.Mock).mockResolvedValue(undefined)
    ;(mockApi.deleteTask as jest.Mock).mockResolvedValue(undefined)
    ;(generateId as jest.Mock).mockReturnValue("generated-id")
  })

  describe("Initial State", () => {
    it("should initialize with loading state", () => {
      const { result } = renderHook(() => useTasks())

      expect(result.current.isLoading).toBe(true)
      expect(result.current.allTasks).toEqual([])
      expect(result.current.tasks).toEqual([])
      expect(result.current.error).toBe(null)
    })

    it("should load tasks from API when localStorage is empty", async () => {
      const { result } = renderHook(() => useTasks())

      // Wait for async operations
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 100))
      })

      expect(mockApi.fetchTasks).toHaveBeenCalledTimes(1)
      expect(result.current.isLoading).toBe(false)
      expect(result.current.allTasks).toEqual(mockTasks)
    })

    it("should load tasks from localStorage when available", async () => {
      const storedTasks = JSON.stringify(mockTasks)
      localStorageMock.setItem("tasks-storage", storedTasks)
      localStorageMock.getItem.mockReturnValue(storedTasks)

      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      rerender()

      expect(result.current.isLoading).toBe(false)
      expect(result.current.allTasks).toHaveLength(3)
    })
  })

  describe("Task Statistics", () => {
    it("should calculate task statistics correctly", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      rerender()

      expect(result.current.taskStats.total).toBe(3)
      expect(result.current.taskStats.byStatus["To Do"]).toBe(1)
      expect(result.current.taskStats.byStatus["In Progress"]).toBe(1)
      expect(result.current.taskStats.byStatus["Done"]).toBe(1)
      expect(result.current.taskStats.byPriority["High"]).toBe(1)
      expect(result.current.taskStats.byPriority["Medium"]).toBe(1)
      expect(result.current.taskStats.byPriority["Low"]).toBe(1)
    })
  })

  describe("Task CRUD Operations", () => {
    it("should create a new task successfully", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      // Wait for initial load
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      const newTaskData = {
        title: "New Task",
        description: "A new task description",
        status: "To Do" as const,
        priority: "Medium" as const,
      }

      let createdTask: Task | undefined

      await act(async () => {
        createdTask = await result.current.createTask(newTaskData)
      })

      rerender()

      expect(mockApi.createTask).toHaveBeenCalledWith(newTaskData)
      expect(createdTask).toBeDefined()
      expect(createdTask?.title).toBe("New Task")
      expect(result.current.allTasks).toHaveLength(4)
    })

    it("should update an existing task", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      const updates = {
        title: "Updated Task Title",
        status: "In Progress" as const,
      }

      await act(async () => {
        await result.current.updateTask("1", updates)
      })

      rerender()

      expect(mockApi.updateTask).toHaveBeenCalledWith("1", updates)
      const updatedTask = result.current.getTask("1")
      expect(updatedTask?.title).toBe("Updated Task Title")
      expect(updatedTask?.status).toBe("In Progress")
    })

    it("should delete a task", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      const initialCount = result.current.allTasks.length

      await act(async () => {
        await result.current.deleteTask("1")
      })

      rerender()

      expect(mockApi.deleteTask).toHaveBeenCalledWith("1")
      expect(result.current.allTasks).toHaveLength(initialCount - 1)
      expect(result.current.getTask("1")).toBeUndefined()
    })

    it("should get a task by ID", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      rerender()

      const task = result.current.getTask("1")
      expect(task).toBeDefined()
      expect(task?.title).toBe("Test Task 1")

      const nonExistentTask = result.current.getTask("999")
      expect(nonExistentTask).toBeUndefined()
    })
  })

  describe("Filtering and Sorting", () => {
    it("should update filters", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      const newFilters = {
        status: "To Do" as const,
        priority: "High" as const,
      }

      act(() => {
        result.current.updateFilters(newFilters)
      })

      rerender()

      expect(result.current.filters).toEqual(newFilters)
    })

    it("should update sort", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      const newSort = {
        field: "dueDate" as const,
        direction: "asc" as const,
      }

      act(() => {
        result.current.updateSort(newSort)
      })

      rerender()

      expect(result.current.sort).toEqual(newSort)
    })
  })

  describe("Pagination", () => {
    it("should handle pagination correctly", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      rerender()

      // Initial pagination state
      expect(result.current.paginationInfo.currentPage).toBe(1)
      expect(result.current.paginationInfo.totalItems).toBe(3)
      expect(result.current.paginationInfo.itemsPerPage).toBe(10)

      // Update pagination
      act(() => {
        result.current.updatePagination(2, 2)
      })

      rerender()

      expect(result.current.paginationInfo.currentPage).toBe(2)
      expect(result.current.paginationInfo.itemsPerPage).toBe(2)
    })

    it("should calculate pagination info correctly", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      // Set items per page to 2
      act(() => {
        result.current.updatePagination(1, 2)
      })

      rerender()

      const paginationInfo = result.current.paginationInfo
      expect(paginationInfo.totalPages).toBe(2) // 3 items / 2 per page = 2 pages
      expect(paginationInfo.hasNextPage).toBe(true)
      expect(paginationInfo.hasPrevPage).toBe(false)
      expect(paginationInfo.startItem).toBe(1)
      expect(paginationInfo.endItem).toBe(2)
    })
  })

  describe("Error Handling", () => {
    it("should handle API errors gracefully during fetch", async () => {
      // Clear localStorage to force API call
      localStorage.clear()
      localStorageMock.clear()
      localStorageMock.getItem.mockReturnValue(null)

      const error = new Error("API Error")
      ;(mockApi.fetchTasks as jest.Mock).mockRejectedValue(error)

      const { result } = renderHook(() => useTasks())

      // Wait for the async operation to complete
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 100))
      })

      expect(result.current.error).toBe("API Error")
      expect(result.current.isLoading).toBe(false)
    })

    it("should fallback to local operations when API fails", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      // Mock API failure for create operation
      ;(mockApi.createTask as jest.Mock).mockRejectedValue(
        new Error("API Error")
      )

      const newTaskData = {
        title: "Fallback Task",
        description: "Should work even if API fails",
        status: "To Do" as const,
        priority: "Low" as const,
      }

      let createdTask: Task | undefined

      await act(async () => {
        createdTask = await result.current.createTask(newTaskData)
      })

      rerender()

      // Should still create task locally
      expect(createdTask).toBeDefined()
      expect(createdTask?.title).toBe("Fallback Task")
      expect(createdTask?.id).toBe("generated-id")
      expect(result.current.allTasks).toHaveLength(4)
    })
  })

  describe("Local Storage Integration", () => {
    it("should save tasks to localStorage after operations", async () => {
      const { result, rerender } = renderHook(() => useTasks())

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0))
      })

      rerender()

      // localStorage should be called to save tasks
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        "tasks-storage",
        expect.any(String)
      )
    })
  })
})
