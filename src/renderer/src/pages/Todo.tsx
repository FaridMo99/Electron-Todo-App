import { useTodos } from "../utils/hooks/queries"
import { toastStyles } from "../constants/settings"
import toast from "react-hot-toast"
import { useParams, useNavigate } from "react-router-dom"
import { Loader2 } from "lucide-react"
import TodoCard from "../components/TodoCard"

function Todo() {
  const { todoDate: date } = useParams()
    const navigate = useNavigate()
    const { getTodos } = useTodos()

    if (!date) {
        navigate("/")
        toast.error("Todo doesnt exist", toastStyles)
    }

    const filteredTodos = getTodos.todos.filter(todo => todo.date === date)

  return (
    <main className="w-full h-full flex flex-col gap-4 items-center p-4">
      {getTodos.isLoading && (
        <div className="w-full h-full flex justify-center items-center">
          <Loader2 size={40} className="animate-spin" />
        </div>
      )}
      {!getTodos.isLoading &&
        filteredTodos.map((todo, index) => <TodoCard key={index} todo={todo} />)}
    </main>
  )
}

export default Todo