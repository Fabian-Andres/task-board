"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { useTasks } from "@/hooks/use-tasks"
import { AlertCircle, Plus } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import {
  TaskStatsSkeleton,
  TaskTableSkeleton,
} from "~/src/components/task-skeleton"
import { columns } from "./colums"
import { CreateTaskDialog } from "./create-task-dialog"
import { DataTable } from "./data-table"
import { TaskFilters } from "./task-filters"
import { TaskStats } from "./task-stats"

export function TasksPage() {
  const {
    tasks,
    filters,
    sort,
    taskStats,
    paginationInfo,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    updateFilters,
    updateSort,
    updatePagination,
  } = useTasks()
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)

  const handleOpenCreateDialog = useCallback(() => {
    setIsCreateDialogOpen(true)
  }, [])

  const handleCloseCreateDialog = useCallback((open: boolean) => {
    setIsCreateDialogOpen(open)
  }, [])

  const handlePaginationChange = useCallback(
    (page: number, perPage?: number) => {
      updatePagination(page, perPage)
    },
    [updatePagination]
  )

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl/Cmd + N to create new task
      if ((event.ctrlKey || event.metaKey) && event.key === "n") {
        event.preventDefault()
        setIsCreateDialogOpen(true)
      }
      // Escape to close dialogs
      if (event.key === "Escape" && isCreateDialogOpen) {
        setIsCreateDialogOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isCreateDialogOpen])

  return (
    <div className='flex flex-col gap-8'>
      {/* Head content */}
      <section className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>
            Task Management Dashboard
          </h1>
          <p className='text-muted-foreground mt-2'>
            Organize and track your tasks efficiently
          </p>
        </div>
        <Button
          onClick={handleOpenCreateDialog}
          className='flex items-center gap-2'
          aria-label='Create new task (Ctrl+N)'
          title='Create new task (Ctrl+N)'
          disabled={isLoading} // Disable button while loading
        >
          <Plus className='h-4 w-4' aria-hidden='true' />
          Create Task
        </Button>
      </section>

      {error && (
        <Alert variant='destructive'>
          <AlertCircle className='h-4 w-4' />
          <AlertDescription>
            {error}. Using cached data if available.
          </AlertDescription>
        </Alert>
      )}

      {/* Stats */}
      <section aria-label='Task statistics'>
        {isLoading ? <TaskStatsSkeleton /> : <TaskStats stats={taskStats} />}
      </section>

      {/* Filters and Sorting */}
      <section aria-label='Task filters and sorting'>
        <TaskFilters
          filters={filters}
          sort={sort}
          onFiltersChange={updateFilters}
          onSortChange={updateSort}
        />
      </section>

      {/* Task List */}
      <section aria-label='Task list'>
        {isLoading ? (
          <TaskTableSkeleton />
        ) : (
          <DataTable
            columns={columns}
            data={tasks}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
            paginationInfo={paginationInfo}
            onPaginationChange={handlePaginationChange}
          />
        )}
      </section>

      {/* Create Task Dialog */}
      <CreateTaskDialog
        open={isCreateDialogOpen}
        onOpenChange={handleCloseCreateDialog}
        onCreateTask={createTask}
      />
    </div>
  )
}
