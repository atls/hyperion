import type { Theme }       from '@atls-ui/theme'
import type { Meta }        from '@storybook/react'
import type { StoryObj }    from '@storybook/react'

import { expect }           from 'storybook/test'
import { within }           from 'storybook/test'

import { Text }             from '@atls-ui-parts/text'
import { ThemeProvider }    from '@atls-ui-parts/theme'
import { useTheme }         from '@atls-ui-parts/theme'
import { createTypography } from '@atls-ui/theme'
import { lightTheme }       from '@atls-ui/theme'

const editorial: Theme = {
  ...lightTheme,
  typography: createTypography({
    defaultFamily: 'body',
    families: { body: ['Georgia', 'serif'] },
    roles: {
      body: {
        md: { fontSize: '19px', fontWeight: 400, lineHeight: '30px', letterSpacing: '0.2px' },
      },
    },
  }),
}

const technical: Theme = {
  ...lightTheme,
  typography: createTypography({
    defaultFamily: 'body',
    families: { body: ['Arial', 'sans-serif'], code: ['Menlo', 'Consolas', 'monospace'] },
    roles: {
      body: {
        md: {
          fontFamily: 'code',
          fontSize: '15px',
          fontWeight: 600,
          lineHeight: '22px',
          letterSpacing: '0.6px',
        },
      },
    },
  }),
}

const sentence = 'Every letter takes its place on the line.'

const SampleText = () => {
  const { typography } = useTheme()
  return <Text style={typography.body.md}>{sentence}</Text>
}

const meta = {
  title: 'Theme/Typography',
  render: ({ theme, width }: { theme: Theme; width: number }) => (
    <ThemeProvider theme={theme}>
      <div style={{ width }}>
        <SampleText />
      </div>
    </ThemeProvider>
  ),
} satisfies Meta<{ theme: Theme; width: number }>

export default meta

export const Editorial: StoryObj<typeof meta> = {
  args: { theme: editorial, width: 560 },
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText(sentence)
    await expect(text).toHaveStyle({
      fontFamily: 'Georgia, serif',
      fontSize: '19px',
      fontWeight: '400',
      lineHeight: '30px',
      letterSpacing: '0.2px',
    })
  },
}

export const Technical: StoryObj<typeof meta> = {
  args: { theme: technical, width: 280 },
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText(sentence)
    await expect(text).toHaveStyle({
      fontFamily: 'Menlo, Consolas, monospace',
      fontSize: '15px',
      fontWeight: '600',
      lineHeight: '22px',
      letterSpacing: '0.6px',
    })
  },
}
