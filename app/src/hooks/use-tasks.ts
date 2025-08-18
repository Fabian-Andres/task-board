"use client"

import { mockApi } from "@/lib/mock-api"
import { filterTasks, generateId, sortTasks } from "@/lib/task-utils"
import type {
  Task,
  TaskFilters,
  TaskPriority,
  TaskSort,
  TaskStatus,
} from "@/types"
import { useCallback, useEffect, useMemo, useState } from "react"

const TASKS_STORAGE_KEY = "tasks-storage"

const loadTasksFromStorage = (): Task[] => {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(TASKS_STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    // Convert date strings back to Date objects
    return parsed.map((task: Task) => ({
      ...task,
      dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
      createdAt: new Date(task.createdAt),
      updatedAt: new Date(task.updatedAt),
    }))
  } catch (error) {
    console.error("Failed to load tasks from localStorage:", error)
    return []
  }
}

const saveTasksToStorage = (tasks: Task[]) => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error("Failed to save tasks to localStorage:", error)
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<TaskFilters>({})
  const [sort, setSort] = useState<TaskSort>({
    field: "createdAt",
    direction: "desc",
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true)
      setError(null)

      try {
        // First try to load from localStorage
        const storedTasks = loadTasksFromStorage()

        if (storedTasks.length > 0) {
          // If we have stored tasks, use them immediately
          setTasks(storedTasks)
          setIsLoading(false)
        } else {
          // If no stored tasks, fetch from mock API
          const fetchedTasks = await mockApi.fetchTasks()
          setTasks(fetchedTasks)
          saveTasksToStorage(fetchedTasks)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load tasks")
        // Fallback to stored tasks if API fails
        const storedTasks = loadTasksFromStorage()
        setTasks(storedTasks)
      } finally {
        setIsLoading(false)
      }
    }

    loadInitialData()
  }, [])

  useEffect(() => {
    if (!isLoading && tasks.length > 0) {
      saveTasksToStorage(tasks)
    }
  }, [tasks, isLoading])

  const createTask = useCallback(
    async (taskData: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
      try {
        const newTask = await mockApi.createTask(taskData)
        console.log("🚀 ~ useTasks ~ newTask:", newTask)
        setTasks((prev) => [...prev, newTask])
        return newTask
      } catch (err) {
        // Fallback to local creation if API fails
        const now = new Date()
        const newTask: Task = {
          ...taskData,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        }
        setTasks((prev) => [...prev, newTask])
        return newTask
      }
    },
    []
  )

  const updateTask = useCallback(
    async (id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => {
      try {
        await mockApi.updateTask(id, updates)
        setTasks((prev) =>
          prev.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date() }
              : task
          )
        )
      } catch (err) {
        // Fallback to local update if API fails
        setTasks((prev) =>
          prev.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date() }
              : task
          )
        )
      }
    },
    []
  )

  const deleteTask = useCallback(async (id: string) => {
    try {
      await mockApi.deleteTask(id)
      setTasks((prev) => prev.filter((task) => task.id !== id))
    } catch (err) {
      // Fallback to local delete if API fails
      setTasks((prev) => prev.filter((task) => task.id !== id))
    }
  }, [])

  const getTask = useCallback(
    (id: string) => {
      return tasks.find((task) => task.id === id)
    },
    [tasks]
  )

  const updateFilters = useCallback((newFilters: TaskFilters) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }, [])

  const updateSort = useCallback((newSort: TaskSort) => {
    setSort(newSort)
  }, [])

  const updatePagination = useCallback((page: number, perPage?: number) => {
    setCurrentPage(page)
    if (perPage) setItemsPerPage(perPage)
  }, [])

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filters)
    return sortTasks(filtered, sort)
  }, [tasks, filters, sort])

  const paginatedTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredAndSortedTasks.slice(startIndex, endIndex)
  }, [filteredAndSortedTasks, currentPage, itemsPerPage])

  const paginationInfo = useMemo(() => {
    const totalItems = filteredAndSortedTasks.length
    const totalPages = Math.ceil(totalItems / itemsPerPage)
    const startItem =
      totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1
    const endItem = Math.min(currentPage * itemsPerPage, totalItems)

    return {
      currentPage,
      totalPages,
      totalItems,
      itemsPerPage,
      startItem,
      endItem,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
    }
  }, [filteredAndSortedTasks.length, currentPage, itemsPerPage])

  const taskStats = useMemo(() => {
    const total = tasks.length
    const byStatus = tasks.reduce(
      (acc, task) => {
        acc[task.status] = (acc[task.status] || 0) + 1
        return acc
      },
      {} as Record<TaskStatus, number>
    )

    const byPriority = tasks.reduce(
      (acc, task) => {
        acc[task.priority] = (acc[task.priority] || 0) + 1
        return acc
      },
      {} as Record<TaskPriority, number>
    )

    return { total, byStatus, byPriority }
  }, [tasks])

  return {
    tasks: paginatedTasks,
    allTasks: tasks,
    filteredTasks: filteredAndSortedTasks,
    filters,
    sort,
    taskStats,
    paginationInfo,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    getTask,
    updateFilters,
    updateSort,
    updatePagination,
  }
}
