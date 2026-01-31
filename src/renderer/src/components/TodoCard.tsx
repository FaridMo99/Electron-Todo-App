import { Todo } from '../types/types'
import { Loader2, Trash2 } from 'lucide-react'
import { Card, CardContent, CardFooter } from './ui/card'
import { Button } from './ui/button'
import { MouseEvent, useState } from 'react'
import { useTodos } from '../utils/hooks/queries'

function TodoCard({ todo }: { todo: Todo }) {
    const [showButton, setShowButton] = useState<boolean>(false)
    const { deleteTodo } = useTodos()

    function clickHandler(_e:MouseEvent<HTMLButtonElement>) {
        deleteTodo.mutate(todo.id)
    }


  return (
      <Card
          onMouseEnter={() => setShowButton(true)}
          onMouseLeave={()=>setShowButton(false)}
          className='w-full flex flex-col bg-card border-neutral-800 hover:border-darkSecond/30 text-white'>
          <CardContent className='wrap-anywhere'>
              {todo.content}
          </CardContent>
          <CardFooter className='flex h-4 justify-end'>
              {showButton && <Button disabled={deleteTodo.isPending} onClick={clickHandler}  className='cursor-pointer bg-neutral-900'>
                  {deleteTodo.isPending ? <Loader2 className='animate-spin' /> : <Trash2 className='text-red-700'/>}
              </Button>}
          </CardFooter>
    </Card>
  )
}

export default TodoCard