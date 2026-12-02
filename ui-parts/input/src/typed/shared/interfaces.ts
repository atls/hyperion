import type { ChangeEventHandler } from 'react'
import type { Ref }                from 'react'
import type { RefObject }          from 'react'

export interface StringValueProps {
  defaultValue?: string
  onChange?: ChangeEventHandler<HTMLInputElement>
  onValueChange?: (value: string) => void
  value?: string
}

export interface UseStringValueOptions extends StringValueProps {
  normalize?: (value: string) => string
  normalizeEdit?: (input: HTMLInputElement, previousValue: string, inputType?: string) => void
  ref?: Ref<HTMLInputElement>
}

export interface StringValueState {
  inputRef: RefObject<HTMLInputElement | null>
  inputValueProps: { defaultValue: string; value?: never } | { defaultValue?: never; value: string }
  onChange: ChangeEventHandler<HTMLInputElement>
  setValue: (value: string) => void
  value: string
}
