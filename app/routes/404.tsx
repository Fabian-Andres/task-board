import { NavLink } from "react-router"
import type { Route } from "./+types/404"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "404 - Page Not Found" },
    {
      name: "description",
      content: "The page you're looking for doesn't exist.",
    },
  ]
}

export default function NotFound() {
  return (
    <div className='flex flex-col items-center justify-center min-h-[400px] text-center'>
      <div className='space-y-4'>
        <h1 className='text-6xl font-bold'>404</h1>
        <h2 className='text-2xl font-semibold'>Page Not Found</h2>
        <p className='text-muted-foreground max-w-md'>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className='pt-4'>
          <NavLink
            to='/tasks'
            className='inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
          >
            Go back to Task Board
          </NavLink>
        </div>
      </div>
    </div>
  )
}
