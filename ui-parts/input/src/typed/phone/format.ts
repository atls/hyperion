import type { CountryCode }           from 'libphonenumber-js'

import { AsYouType }                  from 'libphonenumber-js'
import { parseIncompletePhoneNumber } from 'libphonenumber-js'

interface PhoneEdit {
  caret: number
  country?: CountryCode
  inputType?: string
  previousValue: string
  value: string
}

export const formatPhoneValue = (value: string, defaultCountry?: CountryCode): string => {
  if (!value) {
    return ''
  }

  return new AsYouType(defaultCountry).input(value)
}

const locateCaret = (formattedValue: string, phoneOffset: number): number => {
  if (phoneOffset === 0) {
    return 0
  }

  let phoneCharacters = 0

  for (const [index, character] of Array.from(formattedValue).entries()) {
    if (/[+\d]/.test(character)) {
      phoneCharacters += 1

      if (phoneCharacters === phoneOffset) {
        return index + 1
      }
    }
  }

  return formattedValue.length
}

export const formatPhoneEdit = ({
  caret,
  country,
  inputType,
  previousValue,
  value,
}: PhoneEdit): { caret: number; value: string } => {
  const phone = parseIncompletePhoneNumber(value)
  let nextValue = value
  let phoneOffset = parseIncompletePhoneNumber(value.slice(0, caret)).length
  const backward = inputType === 'deleteContentBackward'
  const forward = inputType === 'deleteContentForward'
  const deletedFormatting =
    (backward || forward) &&
    value.length < previousValue.length &&
    phone === parseIncompletePhoneNumber(previousValue)

  if (deletedFormatting) {
    const deletionIndex = backward ? phoneOffset - 1 : phoneOffset

    if (deletionIndex >= 0 && deletionIndex < phone.length) {
      nextValue = phone.slice(0, deletionIndex) + phone.slice(deletionIndex + 1)
      phoneOffset = deletionIndex
    }
  }

  const formattedValue = formatPhoneValue(nextValue, country)

  return {
    caret:
      caret === value.length && !deletedFormatting
        ? formattedValue.length
        : locateCaret(formattedValue, phoneOffset),
    value: formattedValue,
  }
}
