import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TaskPriority, TaskStatus } from "@/types"
import { AlertCircle, BarChart3, CheckCircle2, Loader } from "lucide-react"
import { memo } from "react"

interface TaskStatsProps {
  stats: {
    total: number
    byStatus: Record<TaskStatus, number>
    byPriority: Record<TaskPriority, number>
  }
}

export const TaskStats = memo(function TaskStats({ stats }: TaskStatsProps) {
  const completionRate =
    stats.total > 0
      ? Math.round(((stats.byStatus["Done"] || 0) / stats.total) * 100)
      : 0

  return (
    <div
      className='grid grid-cols-2 lg:grid-cols-4 gap-4'
      role='region'
      aria-label='Task statistics'
    >
      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-sm font-medium'>Total Tasks</CardTitle>
          <BarChart3
            className='h-4 w-4 text-muted-foreground'
            aria-hidden='true'
          />
        </CardHeader>
        <CardContent>
          <div
            className='text-2xl font-bold'
            aria-label={`${stats.total} total tasks`}
          >
            {stats.total}
          </div>
          <p className='text-xs text-muted-foreground'>
            {completionRate}% completion rate
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-sm font-medium'>Completed</CardTitle>
          <CheckCircle2 className='h-4 w-4 text-green-500' aria-hidden='true' />
        </CardHeader>
        <CardContent>
          <div
            className='text-2xl font-bold text-green-500'
            aria-label={`${stats.byStatus["Done"] || 0} completed tasks`}
          >
            {stats.byStatus["Done"] || 0}
          </div>
          <p className='text-xs text-muted-foreground'>Tasks finished</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-sm font-medium'>In Progress</CardTitle>
          <Loader className='h-4 w-4 text-blue-500' aria-hidden='true' />
        </CardHeader>
        <CardContent>
          <div
            className='text-2xl font-bold text-blue-500'
            aria-label={`${stats.byStatus["In Progress"] || 0} tasks in progress`}
          >
            {stats.byStatus["In Progress"] || 0}
          </div>
          <p className='text-xs text-muted-foreground'>Currently working on</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-sm font-medium'>High Priority</CardTitle>
          <AlertCircle className='h-4 w-4 text-red-500' aria-hidden='true' />
        </CardHeader>
        <CardContent>
          <div
            className='text-2xl font-bold text-red-500'
            aria-label={`${stats.byPriority["High"] || 0} high priority tasks`}
          >
            {stats.byPriority["High"] || 0}
          </div>
          <p className='text-xs text-muted-foreground'>Urgent tasks</p>
        </CardContent>
      </Card>
    </div>
  )
})
