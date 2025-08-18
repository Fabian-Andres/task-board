"use client"

import { ArrowLeft, Container } from "lucide-react"
import { NavLink, useLocation } from "react-router"
import { Button } from "./ui/button"

export function Navigation() {
  const { pathname } = useLocation()
  const isTaskDetail = pathname.startsWith("/tasks/") && pathname !== "/tasks"

  return (
    <nav
      className='border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'
      role='navigation'
      aria-label='Main navigation'
    >
      <div className='container mx-auto px-4 py-3 max-w-7xl'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-4 h-8'>
            <NavLink
              to='/'
              className='flex items-center gap-2 font-semibold text-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded'
              data-nav='tasks'
              aria-label='Go to task board'
            >
              <Container className='h-5 w-5' aria-hidden='true' />
              Task Manager
            </NavLink>
          </div>
          {isTaskDetail && (
            <Button
              variant='link'
              size='sm'
              asChild
              aria-label='Go back to task list'
            >
              <NavLink to='/' className='flex items-center gap-2'>
                <ArrowLeft className='h-4 w-4' aria-hidden='true' />
                Back to Tasks
              </NavLink>
            </Button>
          )}
        </div>
      </div>
    </nav>
  )
}
