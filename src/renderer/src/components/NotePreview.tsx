import { cn, formatDateFromMs } from '@renderer/utils'
import { NoteInfo } from '@shared/models'
import { ComponentProps } from 'react'

export type NotePreviewProps = NoteInfo & {
  isActive?: boolean
} & ComponentProps<'div'>

export const NotePreview = ({
  title,
  content,
  lastEditTime,
  isActive = false,
  className,
  ...props
}: NotePreviewProps) => {
  const date = formatDateFromMs(lastEditTime)

  return (
    <div className='border-b border-border/50 last:border-0'>
      <div
        className={cn(
          'cursor-pointer px-4 py-3 rounded-lg transition-all duration-200 mb-2 hover:scale-[1.02]',
          {
            'bg-primary shadow-lg': isActive,
            'hover:bg-primary/20 hover:shadow-md': !isActive
          },
          className
        )}
        {...props}
      >
        <h3 className="mb-2 font-bold truncate text-lg">{title}</h3>
        <span className="inline-block w-full text-xs font-medium text-left opacity-75">{date}</span>
      </div>
    </div>
  )
}
