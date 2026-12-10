import type { AtRule }     from 'csstype'
import type { Properties } from 'csstype'

export type FontFace = AtRule.FontFace

export type TypographyProperties = Pick<
  Properties,
  'fontFamily' | 'fontSize' | 'fontWeight' | 'letterSpacing' | 'lineHeight'
>

/** Each entry is one CSS family, in preferred fallback order. */
export type FontFamilyStack = readonly [string, ...Array<string>]

export interface TypographyRoleOptions<Family extends string> extends Omit<
  TypographyProperties,
  'fontFamily'
> {
  fontFamily?: Family
}

type RoleScale<Size extends string, Family extends string> = Partial<
  Record<Size, TypographyRoleOptions<Family>>
>

interface TypographyRoles<Family extends string> {
  display?: RoleScale<'lg' | 'md' | 'sm', Family>
  heading?: RoleScale<'lg' | 'md' | 'sm', Family>
  title?: RoleScale<'lg' | 'md', Family>
  body?: RoleScale<'lg' | 'md' | 'sm', Family>
  label?: RoleScale<'lg' | 'md' | 'sm', Family>
  caption?: TypographyRoleOptions<Family>
  overline?: TypographyRoleOptions<Family>
}

export interface TypographyOptions<Family extends string> {
  families: Record<Family, FontFamilyStack>
  defaultFamily: NoInfer<Family>
  fontFaces?: Array<FontFace>
  roles?: TypographyRoles<NoInfer<Family>>
}
