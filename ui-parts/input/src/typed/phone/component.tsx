'use client'

import type { ReactNode }       from 'react'

import type { PhoneInputProps } from './interfaces.js'

import { PhoneIcon }            from '@atls-ui-parts/icons'

import { Input }                from '../../component.js'
import { useStringValue }       from '../shared/index.js'
import { formatPhoneEdit }      from './format.js'
import { formatPhoneValue }     from './format.js'

export const PhoneInput = ({
  autoComplete = 'tel',
  defaultCountry,
  defaultValue,
  onChange,
  onValueChange,
  placeholder = '+7 (999) 999 99-99',
  ref,
  value,
  ...props
}: PhoneInputProps): ReactNode => {
  const state = useStringValue({
    defaultValue,
    normalize: (nextValue) => formatPhoneValue(nextValue, defaultCountry),
    normalizeEdit: (input, previousValue, inputType) => {
      const edit = formatPhoneEdit({
        caret: input.selectionStart ?? input.value.length,
        country: defaultCountry,
        inputType,
        previousValue,
        value: input.value,
      })

      if (edit.value !== input.value) {
        input.value = edit.value
        input.setSelectionRange(edit.caret, edit.caret)
      }
    },
    onChange,
    onValueChange,
    ref,
    value,
  })

  return (
    <Input
      {...props}
      {...state.inputValueProps}
      ref={state.inputRef}
      autoComplete={autoComplete}
      inputMode='tel'
      leadingAddon={<PhoneIcon />}
      placeholder={placeholder}
      type='tel'
      onChange={state.onChange}
    />
  )
}
