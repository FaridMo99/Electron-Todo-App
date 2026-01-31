import { NavLink, useLocation } from "react-router-dom"
import type { Todo } from "../types/types"
import { Home } from "lucide-react"

function Sidebar({ todos }: { todos: Todo[] }) {
  const { pathname } = useLocation()
  const uniqueDates = [...new Set(todos.map((todo) => todo.date))]

  return (
    <aside className="bg-black scrollbar-hidden h-screen w-[40vw] md:w-[30vw] border-r border-r-neutral-700 flex flex-col items-center pt-4 overflow-y-scroll gap-4">
      <NavLink
        to="/"
        title="Home"
        className={({ isActive }) => `
        cursor-pointer px-4 font-bold gap-2 w-8/10 h-14 flex justify-center items-center overflow-scroll hover:outline-darkSecond/30 hover:outline hover:bg-card rounded
            ${isActive ? 'bg-card outline outline-neutral-800' : ''}
              `}
      >
        {({ isActive }) => (
          <Home className={isActive ? 'text-darkSecond' : 'text-white'} />
        )}
      </NavLink>
      {uniqueDates.map((date, index) => (
        <NavLink
          title={date}
          key={index}
          to={`/${date}`}
          className={({ isActive }) => `
        cursor-pointer px-4 font-bold gap-2 w-8/10 h-14 flex items-center overflow-scroll hover:outline-darkSecond/30 hover:outline hover:bg-card rounded
            ${isActive ? 'bg-card outline outline-neutral-800' : ''}
              `}
        >
          {pathname.split('/')[1] === date && (
            <span className="rounded-full shrink-0 bg-darkSecond w-2 h-2" />
          )}
          {date}
        </NavLink>
      ))}
    </aside>
  )
}

export default Sidebar