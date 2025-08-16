import type { Route } from "./+types/[taskId]"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Task Board" },
    { name: "description", content: "Welcome to the Task Board!" },
  ]
}

export default function TasksId({ params }: { params: { taskId: string } }) {
  return <>Tasks {params.taskId}</>
}
