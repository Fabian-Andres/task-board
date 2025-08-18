import { Skeleton } from "@/components/ui/skeleton"

export function TaskTableSkeleton() {
  return (
    <div className='rounded-md shadow-sm border'>
      <div className='p-0'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-sm'>
            <thead className='bg-muted/40'>
              <tr>
                {[
                  "Title",
                  "Description",
                  "Status",
                  "Priority",
                  "Due Date",
                  "Created",
                ].map((header, i) => (
                  <th
                    key={i}
                    className='px-2 py-2.5 text-left font-medium text-muted-foreground'
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, rowIndex) => (
                <tr key={rowIndex} className='border-t'>
                  <td className='px-2 py-3'>
                    <Skeleton className='h-4 w-40' />
                  </td>
                  <td className='px-2 py-3'>
                    <Skeleton className='h-4 w-60' />
                  </td>
                  <td className='px-2 py-3'>
                    <Skeleton className='h-5 w-20 rounded-full' />
                  </td>
                  <td className='px-2 py-3'>
                    <Skeleton className='h-5 w-16 rounded-md' />
                  </td>
                  <td className='px-2 py-3'>
                    <Skeleton className='h-4 w-24' />
                  </td>
                  <td className='px-2 py-3'>
                    <Skeleton className='h-4 w-24' />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export function TaskStatsSkeleton() {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className='rounded-xl border p-6'>
          <div className='flex items-center justify-between space-y-4 pb-2'>
            <Skeleton className='h-4 w-20' />
            <Skeleton className='h-4 w-4' />
          </div>
          <div className='space-y-1'>
            <Skeleton className='h-8 w-12' />
            <Skeleton className='h-3 w-24' />
          </div>
        </div>
      ))}
    </div>
  )
}
