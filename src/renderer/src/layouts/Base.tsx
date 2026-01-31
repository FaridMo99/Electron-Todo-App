import { useTodos } from '../utils/hooks/queries'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import {v4} from "uuid"

const mocktodo = {date:"now", content:"nefwwenfw", id:v4()}
export const mocktodos = [mocktodo, mocktodo, mocktodo, mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo,mocktodo]
function Base() {
  //const {todos, isLoading } = useTodos()
  const isLoading = false

  return (
    <main className={`bg-neutral-900 text-white w-screen h-screen flex ${isLoading ? "justify-center" : "justify-between"} items-center`}>
      {isLoading && <Loader2 size={60} className='text-white animate-spin self-center' />}
      {!isLoading && <>
        <Sidebar todos={mocktodos ?? []} />
        <div className='w-full h-full'>
          <Outlet />
        </div>
      </>}
    </main>
  )
}

export default Base