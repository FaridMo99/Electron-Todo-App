import { NavLink } from "react-router-dom"
import type { Todo } from "../types/types"

function Sidebar({ todos }: { todos: Todo[] }) {
  
  return (
    <aside className="bg-neutral-950 scrollbar-hidden h-screen w-[40vw] md:w-[30vw] shadow-md shadow-gray-900 flex flex-col items-center pt-4 overflow-y-scroll gap-4">
      {todos.map(todo => (
        <NavLink to={`/${todo.date}`} className={({ isActive }) => `
        cursor-pointer pl-1 py-1 w-8/10 hover:bg-neutral-800 rounded
            ${isActive 
              ? 'bg-neutral-800' 
            : ''}
              `}>
          {todo.date}
        </NavLink>
      ))}    
    </aside>
  )
}

export default Sidebar