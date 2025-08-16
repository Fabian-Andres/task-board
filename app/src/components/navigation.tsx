import { Container } from "lucide-react"
import { NavLink } from "react-router"

export function Navigation() {
  return (
    <nav
      className='border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'
      role='navigation'
      aria-label='Main navigation'
    >
      <div className='container mx-auto px-4 py-3 max-w-7xl'>
        <div className='flex items-center'>
          <div className='flex items-center gap-4'>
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
        </div>
      </div>
    </nav>
  )
}
