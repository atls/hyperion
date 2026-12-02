import assert               from 'node:assert/strict'
import { describe }         from 'node:test'
import { it }               from 'node:test'

import { formatPhoneEdit }  from './format.js'
import { formatPhoneValue } from './format.js'

describe('formatPhoneValue', () => {
  it('formats an international US number', () => {
    assert.equal(formatPhoneValue('+14155552671'), '+1 415 555 2671')
  })

  it('formats an international UK number', () => {
    assert.equal(formatPhoneValue('+442071838750'), '+44 20 7183 8750')
  })

  it('formats a national number only with an explicit default country', () => {
    assert.equal(formatPhoneValue('4155552671', 'US'), '(415) 555-2671')
  })

  it('does not assume Russia for a national number', () => {
    assert.equal(formatPhoneValue('4155552671'), '4155552671')
  })

  it('drops unsupported characters', () => {
    assert.equal(formatPhoneValue('abc+1 (415) 555-2671'), '+1 415 555 2671')
  })

  it('keeps an empty value empty', () => {
    assert.equal(formatPhoneValue(''), '')
  })
})

describe('formatPhoneEdit', () => {
  it('backspaces through the closing parenthesis of a US area code', () => {
    assert.deepEqual(
      formatPhoneEdit({
        caret: 4,
        country: 'US',
        inputType: 'deleteContentBackward',
        previousValue: '(415)',
        value: '(415',
      }),
      { caret: 2, value: '41' }
    )
  })

  it('deletes the next digit through a formatting character', () => {
    assert.deepEqual(
      formatPhoneEdit({
        caret: 4,
        country: 'US',
        inputType: 'deleteContentForward',
        previousValue: '(415) 555-2671',
        value: '(415 555-2671',
      }),
      { caret: 4, value: '(415) 552-671' }
    )
  })

  it('keeps the caret after the inserted digit when formatting changes', () => {
    assert.deepEqual(
      formatPhoneEdit({
        caret: 4,
        country: 'US',
        inputType: 'insertText',
        previousValue: '(415) 555-2671',
        value: '(4195) 555-2671',
      }),
      { caret: 3, value: '41955552671' }
    )
  })
})
