import { type RouteConfig, index, route } from "@react-router/dev/routes"

export default [
  index("routes/tasks.tsx"),
  route("tasks", "routes/tasks.tsx", { id: "tasks" }),
  route("tasks/:taskId", "routes/[taskId].tsx"),
  route("*", "routes/404.tsx"), // Catch-all route for unmatched URLs
] satisfies RouteConfig
