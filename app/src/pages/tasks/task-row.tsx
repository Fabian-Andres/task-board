import dayjs from "dayjs"
import { Calendar, Edit, Eye, MoreHorizontal, Trash2 } from "lucide-react"
import { memo, useCallback } from "react"
import { NavLink } from "react-router"
import { Badge } from "~/src/components/ui/badge"
import { Button } from "~/src/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/src/components/ui/dropdown-menu"
import { TableCell, TableRow } from "~/src/components/ui/table"
import type { Task } from "~/src/types"
import { IconStatus } from "./data-table"

export const TaskRow = memo(function TaskRow({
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
