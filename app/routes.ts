import { type RouteConfig, index, route } from "@react-router/dev/routes"

export default [
  index("routes/tasks.tsx"),
  route("tasks", "routes/tasks.tsx", { id: "tasks" }),
  route("tasks/:taskId", "routes/[taskId].tsx"),
] satisfies RouteConfig
