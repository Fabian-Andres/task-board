"use client"

import dayjs from "dayjs"
import { CalendarIcon } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "~/src/lib/utils"

interface DatePickerProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  disabledDates?: (date: Date) => boolean
  className?: string
  required?: boolean
  error?: string
  id?: string
  name?: string
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Select date",
  disabled = false,
  disabledDates,
  className,
  required = false,
  error,
  id,
  name,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  const handleSelect = (date: Date | undefined) => {
    onChange?.(date)
    setOpen(false)
  }

  const clearDate = () => {
    onChange?.(undefined)
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant='outline'
            id={id}
            name={name}
            disabled={disabled}
            className={cn(
              "w-full justify-start text-left font-normal",
              !value && "text-muted-foreground",
              error && "border-destructive"
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
          >
            <CalendarIcon className='mr-2 h-4 w-4' />
            {value ? (
              dayjs(value).format("MMM D, YYYY")
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-0' align='start'>
          <Calendar
            mode='single'
            selected={value}
            onSelect={handleSelect}
            disabled={disabledDates}
            initialFocus
          />
          {value && (
            <div className='p-3 border-t'>
              <Button
                variant='outline'
                size='sm'
                className='w-full'
                onClick={clearDate}
                type='button'
              >
                Clear date
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
      {error && (
        <p id={`${id}-error`} className='text-sm text-destructive'>
          {error}
        </p>
      )}
    </div>
  )
}
