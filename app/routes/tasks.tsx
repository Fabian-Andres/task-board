import { TasksPage } from "~/src/pages/tasks/page"
import type { Route } from "./+types/tasks"
import type { Payment } from "~/src/pages/tasks/colums"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Task Board" },
    { name: "description", content: "Welcome to the Task Board!" },
  ]
}

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
    // ...
  ]
}

export default async function Page() {
  const data = await getData()

  return <TasksPage data={data} />
}
