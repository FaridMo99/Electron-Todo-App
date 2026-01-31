import toast from 'react-hot-toast'
import { TODOS_KEY } from '../../constants/constants'
import { Todo } from '../../types/types'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toastStyles } from '../../constants/settings'

async function fetchTodos(): Promise<Todo[]> {
  const data = await window.electronAPI.getStore(TODOS_KEY)
  return data || []
}
async function updateDisk(newList: Todo[]) {
  await window.electronAPI.setStore(TODOS_KEY, newList)
}

export function useTodos() {
  const queryClient = useQueryClient()
  const { data: todos = [], ...todosRest } = useQuery({
    queryKey: [TODOS_KEY],
    queryFn: fetchTodos,
  })



    const saveTodo = useMutation({
      mutationFn: async (todoToSave: Todo) => {
        const exists = todos.find((t) => t.id === todoToSave.id)
        const newList = exists
          ? todos.map((t) => (t.id === todoToSave.id ? todoToSave : t))
          : [...todos, todoToSave]
        return updateDisk(newList)
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [TODOS_KEY] })
        toast.success('Saved!', toastStyles)
      }
    })

    const deleteTodo = useMutation({
      mutationFn: async (id: string) => {
        const newList = todos.filter((t) => t.id !== id)
        return updateDisk(newList)
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [TODOS_KEY] })
        toast.success('Deleted!', toastStyles)
      }
    })

  return { 
    getTodos: {
      todos,
      ...todosRest
    },
    saveTodo, 
    deleteTodo,
  }
}