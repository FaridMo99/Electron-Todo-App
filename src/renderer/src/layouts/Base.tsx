import { useTodos } from '../utils/hooks/queries'
import Sidebar from '../components/Sidebar'
import { Outlet, useLocation } from 'react-router-dom'
import { Loader2, Pen } from 'lucide-react'
import AddTodoPopup from '../components/AddTodoPopup'

function Base() {
  const { getTodos } = useTodos()
  const isLoading = false
  const { pathname } = useLocation()
  const end = pathname.split("/").pop() 

  return (
    <main
      className={`bg-black text-white w-screen h-screen flex ${isLoading ? 'justify-center' : 'justify-between'} items-center`}
    >
      {isLoading && <Loader2 size={60} className="text-white animate-spin self-center" />}
      {!isLoading && (
        <>
          <Sidebar todos={getTodos.todos ?? []} />
          <div className="w-full h-full overflow-scroll">
            <div className="w-full border-b overflow-hidden whitespace-nowrap text-ellipsis border-b-neutral-700 h-[13vh] font-semibold text-2xl flex justify-center items-center text-white">
              {end || "Home"}
            </div>
            <Outlet />
          </div>
        </>
      )}
      <footer>
        <AddTodoPopup />
      </footer>
    </main>
  )
}

export default Base