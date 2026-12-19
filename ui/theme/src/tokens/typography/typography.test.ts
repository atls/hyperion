import type { Theme }             from '@atls-ui/theme'
import type { TypographyOptions } from '@atls-ui/theme'

import assert                     from 'node:assert/strict'
import { describe }               from 'node:test'
import { it }                     from 'node:test'

import { createTypography }       from '@atls-ui/theme'
import { darkTheme }              from '@atls-ui/theme'
import { lightTheme }             from '@atls-ui/theme'
import { scienceGothicFontFaces } from '@atls-ui/theme/tokens'
import { typography }             from '@atls-ui/theme/tokens'

describe('public typography', () => {
  it('preserves both standard themes, existing roles and their scales', () => {
    assert.equal(lightTheme.typography, typography)
    assert.equal(darkTheme.typography, typography)
    const style = (
      fontSize: string,
      fontWeight: number,
      lineHeight: string,
      letterSpacing = '0'
    ) => ({
      fontFamily: 'Science Gothic',
      fontSize,
      fontWeight,
      lineHeight,
      letterSpacing,
    })
    assert.deepEqual(typography, {
      fontFamily: 'Science Gothic',
      fontFaces: scienceGothicFontFaces,
      display: {
        lg: style('48px', 600, '56px'),
        md: style('40px', 600, '48px'),
        sm: style('32px', 600, '40px'),
      },
      heading: {
        lg: style('28px', 500, '36px'),
        md: style('24px', 500, '32px'),
        sm: style('20px', 500, '28px'),
      },
      title: { lg: style('18px', 500, '24px'), md: style('16px', 500, '24px') },
      body: {
        lg: style('16px', 400, '24px'),
        md: style('14px', 400, '20px'),
        sm: style('12px', 400, '16px'),
      },
      label: {
        lg: style('16px', 500, '20px', '0.25px'),
        md: style('14px', 500, '20px', '0.25px'),
        sm: style('12px', 500, '16px', '0.25px'),
      },
      caption: style('11px', 400, '16px', '0.5px'),
      overline: style('10px', 500, '12px', '0.5px'),
    })
  })

  it('resolves partial role overrides independently for each theme', () => {
    const options = {
      defaultFamily: 'body',
      families: { body: ['Georgia', 'serif'], caption: ['Menlo', 'monospace'] },
      roles: { caption: { fontFamily: 'caption', fontWeight: 700 } },
    } satisfies TypographyOptions<'body' | 'caption'>
    const custom: Theme = { ...lightTheme, typography: createTypography(options) }
    const other = createTypography({ defaultFamily: 'system', families: { system: ['system-ui'] } })
    assert.deepEqual(custom.typography.caption, {
      ...typography.caption,
      fontFamily: 'Menlo, monospace',
      fontWeight: 700,
    })
    assert.deepEqual(custom.typography.heading.md, {
      ...typography.heading.md,
      fontFamily: 'Georgia, serif',
    })
    assert.equal(other.caption.fontFamily, 'system-ui')
    assert.equal(typography.caption.fontFamily, 'Science Gothic')
  })
})
