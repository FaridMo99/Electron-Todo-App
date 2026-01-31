import { Plus } from 'lucide-react'
import { Button } from './ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from './ui/dialog'
import { Field, FieldGroup } from './ui/field'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { useRef, useState, type SubmitEvent } from 'react'
import { useTodos } from '../utils/hooks/queries'
import { Todo } from '../types/types'
import { v4 } from 'uuid'

function AddTodoPopup() {
  const datee = new Date()
  const closeRef = useRef<HTMLButtonElement>(null)
    const [date, setDate] = useState<string>(datee.getDate().toString())
    const [content, setContent] = useState<string>("")
    const { saveTodo } = useTodos()

  function submitHandler(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
        const todo: Todo = {
            id: v4(),
            date,
            content
        }

    saveTodo.mutate(todo)
    setDate("")
    setContent('')
    closeRef.current?.click()
    }


  return (
    <Dialog>
      <form id='add' onSubmit={submitHandler}>
        <DialogTrigger asChild>
            <Button className='bg-darkSecond hover:bg-darkSecond/60 rounded-full fixed bottom-4 right-4 w-14 h-14'>
                <Plus/>
            </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm bg-black text-white">
          <DialogHeader>
            <DialogTitle>Todo</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="date">Date:</Label>
                          <Input
                              value={date}
                              onChange={(e)=> setDate(e.target.value)}
                              required id="date" name="date" />
            </Field>
            <Field>
              <Label htmlFor="content">Content:</Label>
                          <Textarea
                              onChange={e=> setContent(e.target.value)}
                              value={content}
                              id="content" name="content" required />
            </Field>
          </FieldGroup>
          <DialogFooter className='flex justify-center items-center'>
            <DialogClose asChild>
              <Button ref={closeRef} disabled={saveTodo.isPending} className='w-20'>Cancel</Button>
            </DialogClose>
            <Button form='add' disabled={!date.trim() || !content || saveTodo.isPending} className='w-20' type="submit">Save</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default AddTodoPopup