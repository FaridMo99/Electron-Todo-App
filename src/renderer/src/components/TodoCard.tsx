import { Todo } from '../types/types'
import { Trash2 } from 'lucide-react'
import { Card, CardContent, CardFooter } from './ui/card'
import { Button } from './ui/button'
import { MouseEvent, useState } from 'react'
import { useTodos } from '../utils/hooks/queries'
import toast from 'react-hot-toast'
import { toastStyles } from '../constants/settings'

function TodoCard({ todo }: { todo: Todo }) {
    const [showButton, setShowButton] = useState<boolean>(false)
    const {deleteTodo} = useTodos()

    function clickHandler(_e:MouseEvent<HTMLButtonElement>) {
        deleteTodo(todo.id)
        toast.success("Deleted successfully", toastStyles)
    }


  return (
      <Card
          onMouseEnter={() => setShowButton(true)}
          onMouseLeave={()=>setShowButton(false)}
          className='w-full flex flex-col bg-neutral-950 border-none text-white'>
          <CardContent>
              {todo.content}
          </CardContent>
          <CardFooter className='flex h-4 justify-end'>
              {showButton && <Button onClick={clickHandler}  className='cursor-pointer' variant={"outline"}>
                  <Trash2 className='text-black'/>
              </Button>}
          </CardFooter>
    </Card>
  )
}

export default TodoCard