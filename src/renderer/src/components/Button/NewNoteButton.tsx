import { ActionButton, ActionButtonProps } from '@/components'
import { createEmptyNoteAtom } from '@renderer/store'
import { useSetAtom } from 'jotai'
import { LuPlus   } from 'react-icons/lu'

export const NewNoteButton = ({ ...props }: ActionButtonProps) => {
  const createEmptyNote = useSetAtom(createEmptyNoteAtom)

  const handleCreation = async () => {
    await createEmptyNote()
  }

  return (
    <ActionButton 
      className='flex justify-center items-center gap-2 bg-primary hover:bg-primary/90 px-4 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5' 
      onClick={handleCreation} 
      {...props}
    >
      <LuPlus className="w-5 h-5" />
      <span className="text-sm text-primary-foreground font-bold">Crear nueva nota</span>
    </ActionButton>
  )
}