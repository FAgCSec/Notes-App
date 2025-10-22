import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export type ActionButtonProps = ComponentProps<'button'>

export const ActionButton = ({ className, children, ...props }: ActionButtonProps) => {
  return (
    <button
      className={twMerge(
        'px-3 py-2 rounded-lg border border-border hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}