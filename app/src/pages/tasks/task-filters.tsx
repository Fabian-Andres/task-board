"use client"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/task-utils"
import type {
  SortField,
  TaskFilters as TaskFiltersType,
  TaskPriority,
  TaskSort,
  TaskStatus,
} from "@/types"
import { ArrowDown, ArrowUp, ArrowUpDown, X } from "lucide-react"
import { memo, useCallback } from "react"

interface TaskFiltersProps {
  filters: TaskFiltersType
  sort: TaskSort
  onFiltersChange: (filters: TaskFiltersType) => void
  onSortChange: (sort: TaskSort) => void
}

export const TaskFilters = memo(function TaskFilters({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
}: TaskFiltersProps) {
  const handleStatusFilter = useCallback(
    (status: string) => {
      onFiltersChange({
        ...filters,
        status: status === "all" ? undefined : (status as TaskStatus),
      })
    },
    [filters, onFiltersChange]
  )

  const handlePriorityFilter = useCallback(
    (priority: string) => {
      onFiltersChange({
        ...filters,
        priority: priority === "all" ? undefined : (priority as TaskPriority),
      })
    },
    [filters, onFiltersChange]
  )

  const handleSortChange = useCallback(
    (field: string) => {
      const newField = field as SortField
      const newDirection =
        sort.field === newField && sort.direction === "asc" ? "desc" : "asc"
      onSortChange({ field: newField, direction: newDirection })
    },
    [sort, onSortChange]
  )

  const clearFilters = useCallback(() => {
    onFiltersChange({})
  }, [onFiltersChange])

  const hasActiveFilters = filters.status || filters.priority

  const getSortIcon = useCallback(
    (field: SortField) => {
      if (sort.field !== field) return <ArrowUpDown className='h-4 w-4' />
      return sort.direction === "asc" ? (
        <ArrowUp className='h-4 w-4' />
      ) : (
        <ArrowDown className='h-4 w-4' />
      )
    },
    [sort]
  )

  return (
    <div
      className='flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between'
      role='region'
      aria-label='Task filters and sorting controls'
    >
      <div className='flex flex-wrap gap-3 items-center'>
        <div className='flex items-center gap-2'>
          <label htmlFor='status-filter' className='text-sm font-medium'>
            Status:
          </label>
          <Select
            value={filters.status || "all"}
            onValueChange={handleStatusFilter}
          >
            <SelectTrigger
              id='status-filter'
              className='w-[140px]'
              aria-label={`Filter by status, currently ${filters.status || "all statuses"}`}
            >
              <SelectValue placeholder='All statuses' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All statuses</SelectItem>
              {TASK_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='flex items-center gap-2'>
          <label htmlFor='priority-filter' className='text-sm font-medium'>
            Priority:
          </label>
          <Select
            value={filters.priority || "all"}
            onValueChange={handlePriorityFilter}
          >
            <SelectTrigger
              id='priority-filter'
              className='w-[140px]'
              aria-label={`Filter by priority, currently ${filters.priority || "all priorities"}`}
            >
              <SelectValue placeholder='All priorities' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All priorities</SelectItem>
              {TASK_PRIORITIES.map((priority) => (
                <SelectItem key={priority} value={priority}>
                  {priority}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {hasActiveFilters && (
          <Button
            variant='outline'
            size='sm'
            onClick={clearFilters}
            className='flex items-center gap-1 bg-transparent'
            aria-label='Clear all active filters'
          >
            <X className='h-3 w-3' />
            Clear filters
          </Button>
        )}
      </div>

      <div
        className='flex items-center gap-2'
        role='group'
        aria-label='Sort options'
      >
        <span className='text-sm font-medium'>Sort by:</span>
        <div className='flex gap-1'>
          <Button
            variant={sort.field === "dueDate" ? "default" : "outline"}
            size='sm'
            onClick={() => handleSortChange("dueDate")}
            className='flex items-center gap-1'
            aria-label={`Sort by due date ${sort.field === "dueDate" ? (sort.direction === "asc" ? "ascending" : "descending") : ""}`}
            aria-pressed={sort.field === "dueDate"}
          >
            Due Date
            {getSortIcon("dueDate")}
          </Button>
          <Button
            variant={sort.field === "priority" ? "default" : "outline"}
            size='sm'
            onClick={() => handleSortChange("priority")}
            className='flex items-center gap-1'
            aria-label={`Sort by priority ${sort.field === "priority" ? (sort.direction === "asc" ? "ascending" : "descending") : ""}`}
            aria-pressed={sort.field === "priority"}
          >
            Priority
            {getSortIcon("priority")}
          </Button>
          <Button
            variant={sort.field === "createdAt" ? "default" : "outline"}
            size='sm'
            onClick={() => handleSortChange("createdAt")}
            className='flex items-center gap-1'
            aria-label={`Sort by created date ${sort.field === "createdAt" ? (sort.direction === "asc" ? "ascending" : "descending") : ""}`}
            aria-pressed={sort.field === "createdAt"}
          >
            Created
            {getSortIcon("createdAt")}
          </Button>
        </div>
      </div>
    </div>
  )
})
