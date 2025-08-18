"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { useTasks } from "@/hooks/use-tasks"
import dayjs from "dayjs"
import { ArrowLeft, CalendarDays, Clock, Edit, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { NavLink, useNavigate } from "react-router"
import { Separator } from "~/src/components/ui/separator"
import { IconStatus } from "~/src/pages/tasks/data-table"
import { EditTaskDialog } from "~/src/pages/tasks/edit-task-dialog"
import type { Route } from "./+types/[taskId]"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Task Board" },
    { name: "description", content: "Welcome to the Task Board!" },
  ]
}

export default function TasksId({ params }: { params: { taskId: string } }) {
  const id = params.taskId
  const { getTask, updateTask, deleteTask } = useTasks()
  const [task, setTask] = useState(id ? getTask(id) : null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      const foundTask = getTask(id)
      setTask(foundTask)
    }
  }, [id, getTask])

  if (!task) {
    return (
      <div className='container mx-auto px-4 py-8 max-w-4xl'>
        <Card>
          <CardContent className='flex flex-col items-center justify-center py-12'>
            <div className='text-center'>
              <h2 className='text-xl font-semibold mb-2'>Task Not Found</h2>
              <p className='text-muted-foreground mb-4'>
                The task you're looking for doesn't exist or may have been
                deleted.
              </p>
              <Button asChild>
                <NavLink to='/' className='flex items-center gap-2'>
                  <ArrowLeft className='h-4 w-4' />
                  Back to Tasks
                </NavLink>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id)
      navigate("/")
    }
  }

  const handleUpdate = (id: string, updates: Partial<typeof task>) => {
    updateTask(id, updates)
    // Refresh the task data
    const updatedTask = getTask(id)
    setTask(updatedTask)
  }

  return (
    <div className='container mx-auto px-4 py-8 max-w-4xl space-y-6'>
      {/* Header Section */}
      <div className='flex items-start justify-between'>
        <div className='flex-1 min-w-0'>
          <div className='flex items-start justify-between'>
            <div className='flex-1 space-y-3'>
              <div className='flex items-center gap-3'>
                <h1 className='text-3xl font-bold text-foreground leading-tight'>
                  {task.title}
                </h1>
              </div>

              <div className='flex items-center gap-3'>
                <Badge
                  variant='outline'
                  className='text-muted-foreground px-1.5'
                >
                  <IconStatus status={task.status} />
                  {task.status}
                </Badge>

                <Badge
                  variant='outline'
                  className='text-muted-foreground px-1.5'
                >
                  {task.priority} Priority
                </Badge>
              </div>
            </div>

            <div className='flex gap-2'>
              <Button
                variant='outline'
                size='sm'
                className='gap-2'
                onClick={() => setIsEditDialogOpen(true)}
              >
                <Edit className='h-4 w-4' />
                Edit
              </Button>
              <Button
                variant='destructive'
                size='sm'
                className='gap-2'
                onClick={handleDelete}
              >
                <Trash2 className='h-4 w-4' />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Task Details Section */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        {/* Main Content */}
        <div className='lg:col-span-2 space-y-6'>
          <Card>
            <CardHeader>
              <h2 className='text-xl font-semibold text-foreground'>
                Description
              </h2>
            </CardHeader>
            <CardContent>
              <div className='bg-muted/50 rounded-lg p-4'>
                <p className='text-muted-foreground leading-relaxed'>
                  {task.description}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className='space-y-6'>
          <Card>
            <CardContent className='space-y-4'>
              <div className='space-y-3'>
                <div className='flex items-center gap-3'>
                  <CalendarDays className='h-4 w-4 text-muted-foreground' />
                  <div>
                    <p className='text-sm font-medium text-foreground'>
                      Due Date
                    </p>
                    <p className='text-sm text-muted-foreground'>
                      {dayjs(task.dueDate).format("MMM D, YYYY")}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className='flex items-center gap-3'>
                  <Clock className='h-4 w-4 text-muted-foreground' />
                  <div>
                    <p className='text-sm font-medium text-foreground'>
                      Created
                    </p>
                    <p className='text-sm text-muted-foreground'>
                      {dayjs(task.createdAt).format("MMM D, YYYY")}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className='flex items-center gap-3'>
                  <Clock className='h-4 w-4 text-muted-foreground' />
                  <div>
                    <p className='text-sm font-medium text-foreground'>
                      Last Updated
                    </p>
                    <p className='text-sm text-muted-foreground'>
                      {dayjs(task.updatedAt).format("MMM D, YYYY")}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Edit Dialog */}
        {isEditDialogOpen && (
          <EditTaskDialog
            task={task}
            open={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            onUpdateTask={handleUpdate}
          />
        )}
      </div>
    </div>
  )
}
