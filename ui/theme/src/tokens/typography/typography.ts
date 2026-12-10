import type { TypographyOptions }     from './interfaces.js'
import type { TypographyProperties }  from './interfaces.js'
import type { TypographyRoleOptions } from './interfaces.js'

import { scienceGothicFontFaces }     from './fontFaces.js'
import { scienceGothicFontFamily }    from './fontFaces.js'
import { fontSizes }                  from './fontSizes.js'
import { fontWeights }                from './fontWeights.js'
import { letterSpacings }             from './letterSpacings.js'
import { lineHeights }                from './lineHeights.js'

/** Apply a resulting role directly as the style of a Hyperion Web Text, Title or Paragraph. */
export const createTypography = <Family extends string>({
  families,
  defaultFamily,
  fontFaces = [],
  roles,
}: TypographyOptions<Family>) => {
  const style = (
    role: TypographyRoleOptions<Family> | undefined,
    defaults: Required<Omit<TypographyProperties, 'fontFamily'>>
  ): TypographyProperties => ({
    fontFamily: families[role?.fontFamily ?? defaultFamily].join(', '),
    fontSize: role?.fontSize ?? defaults.fontSize,
    fontWeight: role?.fontWeight ?? defaults.fontWeight,
    lineHeight: role?.lineHeight ?? defaults.lineHeight,
    letterSpacing: role?.letterSpacing ?? defaults.letterSpacing,
  })

  return {
    fontFamily: families[defaultFamily].join(', '),
    fontFaces,
    display: {
      lg: style(roles?.display?.lg, {
        fontSize: fontSizes.xl6,
        lineHeight: lineHeights.xl4,
        fontWeight: fontWeights.semiBold,
        letterSpacing: letterSpacings.md,
      }),
      md: style(roles?.display?.md, {
        fontSize: fontSizes.xl5,
        lineHeight: lineHeights.xl3,
        fontWeight: fontWeights.semiBold,
        letterSpacing: letterSpacings.md,
      }),
      sm: style(roles?.display?.sm, {
        fontSize: fontSizes.xl4,
        lineHeight: lineHeights.xl2,
        fontWeight: fontWeights.semiBold,
        letterSpacing: letterSpacings.md,
      }),
    },
    heading: {
      lg: style(roles?.heading?.lg, {
        fontSize: fontSizes.xl3,
        lineHeight: lineHeights.xl,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.md,
      }),
      md: style(roles?.heading?.md, {
        fontSize: fontSizes.xl2,
        lineHeight: lineHeights.lg,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.md,
      }),
      sm: style(roles?.heading?.sm, {
        fontSize: fontSizes.xl,
        lineHeight: lineHeights.md,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.md,
      }),
    },
    title: {
      lg: style(roles?.title?.lg, {
        fontSize: fontSizes.lg,
        lineHeight: lineHeights.sm,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.md,
      }),
      md: style(roles?.title?.md, {
        fontSize: fontSizes.md,
        lineHeight: lineHeights.sm,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.md,
      }),
    },
    body: {
      lg: style(roles?.body?.lg, {
        fontSize: fontSizes.md,
        lineHeight: lineHeights.sm,
        fontWeight: fontWeights.regular,
        letterSpacing: letterSpacings.md,
      }),
      md: style(roles?.body?.md, {
        fontSize: fontSizes.sm,
        lineHeight: lineHeights.xs,
        fontWeight: fontWeights.regular,
        letterSpacing: letterSpacings.md,
      }),
      sm: style(roles?.body?.sm, {
        fontSize: fontSizes.xs,
        lineHeight: lineHeights.xs2,
        fontWeight: fontWeights.regular,
        letterSpacing: letterSpacings.md,
      }),
    },
    label: {
      lg: style(roles?.label?.lg, {
        fontSize: fontSizes.md,
        lineHeight: lineHeights.xs,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.lg,
      }),
      md: style(roles?.label?.md, {
        fontSize: fontSizes.sm,
        lineHeight: lineHeights.xs,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.lg,
      }),
      sm: style(roles?.label?.sm, {
        fontSize: fontSizes.xs,
        lineHeight: lineHeights.xs2,
        fontWeight: fontWeights.medium,
        letterSpacing: letterSpacings.lg,
      }),
    },
    caption: style(roles?.caption, {
      fontSize: fontSizes.xs2,
      lineHeight: lineHeights.xs2,
      fontWeight: fontWeights.regular,
      letterSpacing: letterSpacings.xl,
    }),
    overline: style(roles?.overline, {
      fontSize: fontSizes.xs3,
      lineHeight: lineHeights.xs3,
      fontWeight: fontWeights.medium,
      letterSpacing: letterSpacings.xl,
    }),
  } as const
}

export type TypographyTokens = ReturnType<typeof createTypography>

export const typography = {
  ...createTypography({
    defaultFamily: 'primary',
    families: { primary: [scienceGothicFontFamily] },
    fontFaces: scienceGothicFontFaces,
  }),
  fontFamily: scienceGothicFontFamily,
} as const
