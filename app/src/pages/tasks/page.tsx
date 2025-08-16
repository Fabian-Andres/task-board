import { columns, type Payment } from "./colums"
import { DataTable } from "./data-table"

export function TasksPage({ data }: { data: Payment[] }) {
  return (
    <div className=''>
      <div className='mb-5'>
        <h1 className='text-2xl font-bold'>Task Board</h1>
        <p>Welcome to the Task Board!</p>
      </div>

      <DataTable columns={columns} data={data} />
    </div>
  )
}
