"use client"

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Calendar,
  CheckCircle2Icon,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleDashed,
  Edit,
  Eye,
  Loader,
  MoreHorizontal,
  Trash2,
} from "lucide-react"
import { memo, useCallback, useState } from "react"
import { NavLink } from "react-router"
import { Badge } from "~/src/components/ui/badge"
import type { Task, TaskStatus } from "~/src/types"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import dayjs from "dayjs"
import { Button } from "~/src/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/src/components/ui/select"
import { EditTaskDialog } from "./edit-task-dialog"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  onUpdateTask: (id: string, updates: Partial<Task>) => void
  onDeleteTask: (id: string) => void
  paginationInfo?: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    startItem: number
    endItem: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
  onPaginationChange?: (page: number, perPage?: number) => void
}

export const IconStatus = ({ status }: { status: TaskStatus }) => {
  if (status === "Done") {
    return <CheckCircle2Icon className='text-green-500' />
  }
  if (status === "In Progress") {
    return <Loader className='text-yellow-500' />
  }
  return <CircleDashed className='text-gray-500' />
}

const TaskRow = memo(function TaskRow({
  task,
  onEdit,
  onDelete,
}: {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}) {
  const handleEdit = useCallback(() => onEdit(task), [task, onEdit])
  const handleDelete = useCallback(() => onDelete(task.id), [task.id, onDelete])

  return (
    <TableRow className='hover:bg-muted/50'>
      <TableCell className='font-medium'>
        <NavLink
          to={`/tasks/${task.id}`}
          className='hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded'
          aria-label={`View details for task: ${task.title}`}
        >
          {task.title}
        </NavLink>
      </TableCell>
      <TableCell className='max-w-xs'>
        <p
          className='text-sm text-muted-foreground truncate'
          title={task.description}
        >
          {task.description || "—"}
        </p>
      </TableCell>
      <TableCell>
        <Badge variant='outline' className='text-muted-foreground px-1.5'>
          <IconStatus status={task.status} />
          {task.status}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge variant='outline' className='text-muted-foreground px-1.5'>
          {task.priority}
        </Badge>
      </TableCell>
      <TableCell className='text-sm text-muted-foreground'>
        {task.dueDate ? (
          <div className='flex items-center gap-1'>
            <Calendar className='h-3 w-3' aria-hidden='true' />
            {dayjs(task.dueDate).format("MMM D, YYYY")}
          </div>
        ) : (
          "—"
        )}
      </TableCell>
      <TableCell className='text-sm text-muted-foreground'>
        {dayjs(task.createdAt).format("MMM D, YYYY")}
      </TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant='ghost'
              size='sm'
              className='h-8 w-8 p-0'
              aria-label={`Open menu for task: ${task.title}`}
            >
              <MoreHorizontal className='h-4 w-4' />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuItem asChild>
              <NavLink to={`/tasks/${task.id}`}>
                <Eye className='mr-2 h-4 w-4' />
                View Details
              </NavLink>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleEdit}>
              <Edit className='mr-2 h-4 w-4' />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={handleDelete}
              className='text-destructive focus:text-destructive'
            >
              <Trash2 className='mr-2 h-4 w-4 text-destructive' />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  )
})

export function DataTable<TData, TValue>({
  columns,
  data,
  onUpdateTask,
  onDeleteTask,
  paginationInfo,
  onPaginationChange,
}: DataTableProps<TData, TValue>) {
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const handleEdit = useCallback((task: Task) => {
    setEditingTask(task)
  }, [])

  const handleCloseEdit = useCallback((open: boolean) => {
    if (!open) setEditingTask(null)
  }, [])

  const handlePageChange = useCallback(
    (page: number) => {
      onPaginationChange?.(page)
    },
    [onPaginationChange]
  )

  const handlePerPageChange = useCallback(
    (perPage: string) => {
      onPaginationChange?.(1, Number.parseInt(perPage))
    },
    [onPaginationChange]
  )

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className='space-y-4'>
      <div className='overflow-hidden rounded-md border'>
        <Table>
          <TableHeader className='bg-muted/40'>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className='px-4 py-3'>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table
                .getRowModel()
                .rows.map((row) => (
                  <TaskRow
                    key={row.id}
                    task={row.original as unknown as Task}
                    onEdit={handleEdit}
                    onDelete={onDeleteTask}
                  />
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {paginationInfo && paginationInfo.totalPages > 1 && (
        <div className='flex items-center justify-between'>
          <div className='flex items-center space-x-2'>
            <p className='text-sm text-muted-foreground'>
              Showing {paginationInfo.startItem} to {paginationInfo.endItem} of{" "}
              {paginationInfo.totalItems} tasks
            </p>
            <Select
              value={paginationInfo.itemsPerPage.toString()}
              onValueChange={handlePerPageChange}
            >
              <SelectTrigger className='w-[70px]'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='5'>5</SelectItem>
                <SelectItem value='10'>10</SelectItem>
                <SelectItem value='20'>20</SelectItem>
                <SelectItem value='50'>50</SelectItem>
              </SelectContent>
            </Select>
            <span className='text-sm text-muted-foreground'>per page</span>
          </div>

          <div className='flex items-center space-x-2'>
            <Button
              variant='outline'
              size='sm'
              onClick={() => handlePageChange(1)}
              disabled={!paginationInfo.hasPrevPage}
              aria-label='Go to first page'
            >
              <ChevronsLeft className='h-4 w-4' />
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() => handlePageChange(paginationInfo.currentPage - 1)}
              disabled={!paginationInfo.hasPrevPage}
              aria-label='Go to previous page'
            >
              <ChevronLeft className='h-4 w-4' />
            </Button>

            <div className='flex items-center space-x-1'>
              {Array.from(
                { length: Math.min(5, paginationInfo.totalPages) },
                (_, i) => {
                  let pageNumber: number
                  if (paginationInfo.totalPages <= 5) {
                    pageNumber = i + 1
                  } else if (paginationInfo.currentPage <= 3) {
                    pageNumber = i + 1
                  } else if (
                    paginationInfo.currentPage >=
                    paginationInfo.totalPages - 2
                  ) {
                    pageNumber = paginationInfo.totalPages - 4 + i
                  } else {
                    pageNumber = paginationInfo.currentPage - 2 + i
                  }

                  return (
                    <Button
                      key={pageNumber}
                      variant={
                        pageNumber === paginationInfo.currentPage
                          ? "default"
                          : "outline"
                      }
                      size='sm'
                      onClick={() => handlePageChange(pageNumber)}
                      className='w-8 h-8 p-0'
                      aria-label={`Go to page ${pageNumber}`}
                      aria-current={
                        pageNumber === paginationInfo.currentPage
                          ? "page"
                          : undefined
                      }
                    >
                      {pageNumber}
                    </Button>
                  )
                }
              )}
            </div>

            <Button
              variant='outline'
              size='sm'
              onClick={() => handlePageChange(paginationInfo.currentPage + 1)}
              disabled={!paginationInfo.hasNextPage}
              aria-label='Go to next page'
            >
              <ChevronRight className='h-4 w-4' />
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() => handlePageChange(paginationInfo.totalPages)}
              disabled={!paginationInfo.hasNextPage}
              aria-label='Go to last page'
            >
              <ChevronsRight className='h-4 w-4' />
            </Button>
          </div>
        </div>
      )}

      {editingTask && (
        <EditTaskDialog
          task={editingTask}
          open={!!editingTask}
          onOpenChange={handleCloseEdit}
          onUpdateTask={onUpdateTask}
        />
      )}
    </div>
  )
}
