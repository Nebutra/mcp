import * as react_jsx_runtime from 'react/jsx-runtime';

type LogoVariant = "color" | "app" | "inverse" | "mono" | "en" | "zh" | "zh-en" | "horizontal-en" | "horizontal-zh" | "vertical-en" | "vertical-zh" | "horizontal-en-mono" | "horizontal-zh-mono" | "vertical-en-mono" | "vertical-zh-mono";
/**
 * Logo edition (retained for backwards compatibility).
 *
 * All active surfaces now converge onto the v2.0 standard compliant edition
 * (standard `毓` glyph in `assets/logo/`). Legacy v1.0 classic files are archived
 * in `assets/archive/logo-v1-classic/`.
 */
type LogoEdition = "classic" | "compliant";
interface LogoProps {
    /**
     * Logo variant
     * @default "en" (Nebutra with English wordmark)
     */
    variant?: LogoVariant;
    /**
     * Logo edition (both resolve to the unified standard compliant set in `brand/logo`).
     * @default "compliant"
     */
    edition?: LogoEdition;
    /**
     * Logo size (width in pixels)
     * @default 120
     */
    size?: number;
    /**
     * Custom className
     */
    className?: string;
    /**
     * Invert colors for dark backgrounds.
     * When true, black becomes white (useful for dark mode).
     *
     * Note: For pure white logomark, use variant="inverse" instead.
     */
    inverted?: boolean;
}
/**
 * Resolve the CDN object for a logo variant.
 * All variants (including `*-mono` lockups) now live in the unified `brand/logo` set.
 * `public/` copies from `pnpm brand:sync` stay as seed, not consumption.
 */
declare function logoPublicSrc(variant: LogoVariant, _edition?: LogoEdition): string;
/**
 * Nebutra Logo Component
 *
 * Renders the official Nebutra brand logo from SVG assets (fixed VI fills).
 * Browser src is `https://cdn.nebutra.com/brand/logo{,-compliant}/…`.
 * `pnpm brand:sync` still copies seed files into each app `public/`.
 *
 * For product chrome that must recolor with Brand Package skins (roles.brand),
 * prefer LogomarkSVG / LogoEnSVG with default `text-brand-mark` instead of
 * raster VI color SVGs or `text-primary` (CTA / roles.action).
 *
 * @example
 * ```tsx
 * // Logomark only (square icon)
 * <Logo variant="inverse" size={40} />
 *
 * // Full logo with English wordmark
 * <Logo variant="en" size={150} />
 *
 * // Chinese wordmark
 * <Logo variant="zh" size={120} />
 * ```
 */
declare function Logo({ variant, edition, size, className, inverted, }: LogoProps): react_jsx_runtime.JSX.Element;
/**
 * Logomark only (the abstract icon without text)
 *
 * This uses the "color" or "inverse" variant which is just the icon.
 *
 * @example
 * ```tsx
 * <Logomark variant="inverse" size={32} />
 * ```
 */
declare function Logomark({ size, className, variant, edition, inverted, }: {
    size?: number;
    className?: string;
    variant?: "color" | "app" | "inverse" | "mono";
    edition?: LogoEdition;
    inverted?: boolean;
}): react_jsx_runtime.JSX.Element;
/**
 * Wordmark only (text "Nebutra" without the icon)
 *
 * Uses the "en" variant which has the full wordmark.
 * For icon + text, use Logo with variant="en".
 */
declare function Wordmark({ size, className, variant, edition, inverted, }: {
    size?: number;
    className?: string;
    variant?: "en" | "zh" | "zh-en";
    edition?: LogoEdition;
    inverted?: boolean;
}): react_jsx_runtime.JSX.Element;

export { Logo, type LogoEdition, type LogoProps, type LogoVariant, Logomark, Wordmark, Logo as default, logoPublicSrc };
