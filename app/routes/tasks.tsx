import { TasksPage } from "~/src/pages/tasks/page"
import type { Route } from "./+types/tasks"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Task Board" },
    { name: "description", content: "Welcome to the Task Board!" },
  ]
}

export default function Page() {
  return <TasksPage />
}
