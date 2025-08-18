"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  CheckCircle2Icon,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleDashed,
  Loader,
} from "lucide-react"
import { useCallback, useState } from "react"
import { Button } from "~/src/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/src/components/ui/select"
import type { Task, TaskStatus } from "~/src/types"
import { EditTaskDialog } from "./edit-task-dialog"
import { TaskRow } from "./task-row"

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
