import { TODOS_KEY } from '../../constants/constants'
import { Todo } from '../../types/types'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

async function fetchTodos(): Promise<Todo[]> {
  const data = await window.electronAPI.getStore(TODOS_KEY)
  return data || []
}

export function useTodos() {
  const queryClient = useQueryClient()
  const { data: todos = [], isLoading } = useQuery({
    queryKey: [TODOS_KEY],
    queryFn: fetchTodos,
  })

  const saveToDisk = useMutation({
    mutationFn: async (updatedList: Todo[]) => {
      await window.electronAPI.setStore(TODOS_KEY, updatedList)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TODOS_KEY] })
    }
  })

  const saveTodo = (todoToSave: Todo) => {
    const exists = todos.find(t => t.id === todoToSave.id)
    const newList = exists 
      ? todos.map(t => t.id === todoToSave.id ? todoToSave : t)
      : [...todos, todoToSave]
    
    saveToDisk.mutate(newList)
  }

  const deleteTodo = (id: string) => {
    const newList = todos.filter(t => t.id !== id)
    saveToDisk.mutate(newList)
  }

  return { 
    todos, 
    isLoading, 
    saveTodo, 
    deleteTodo,
    isSaving: saveToDisk.isPending,
    isDeleting:deleteTodo
  }
}