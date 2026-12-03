/**
 * Do not edit directly, this file was auto-generated.
 */

export const ColorNebutraBlue50 = "#f0f4ff";
export const ColorNebutraBlue100 = "#dbe4ff";
export const ColorNebutraBlue200 = "#bac8ff";
export const ColorNebutraBlue300 = "#91a7ff";
export const ColorNebutraBlue400 = "#5c7cfa";
export const ColorNebutraBlue500 = "#0033fe"; // Base brand color — 云毓蓝
export const ColorNebutraBlue600 = "#002ad4";
export const ColorNebutraBlue700 = "#0021ab";
export const ColorNebutraBlue800 = "#001882";
export const ColorNebutraBlue900 = "#000f59";
export const ColorNebutraBlue950 = "#000830";
export const ColorNebutraCyan50 = "#e6fff8";
export const ColorNebutraCyan100 = "#b3ffec";
export const ColorNebutraCyan200 = "#80ffe0";
export const ColorNebutraCyan300 = "#4dfcd4";
export const ColorNebutraCyan400 = "#1af7c8";
export const ColorNebutraCyan500 = "#0bf1c3"; // Base brand accent — 云毓青
export const ColorNebutraCyan600 = "#09c9a3";
export const ColorNebutraCyan700 = "#07a183";
export const ColorNebutraCyan800 = "#057963";
export const ColorNebutraCyan900 = "#035143";
export const ColorNebutraCyan950 = "#012923";
export const ColorNebutraNeutral50 = "#f9fafb";
export const ColorNebutraNeutral100 = "#f3f4f6";
export const ColorNebutraNeutral200 = "#e4e5e8";
export const ColorNebutraNeutral300 = "#d2d4d8";
export const ColorNebutraNeutral400 = "#9fa1a5";
export const ColorNebutraNeutral500 = "#717377";
export const ColorNebutraNeutral600 = "#515357";
export const ColorNebutraNeutral700 = "#3f4044";
export const ColorNebutraNeutral800 = "#26272a";
export const ColorNebutraNeutral900 = "#18191c";
export const ColorNebutraNeutral950 = "#0b0c0d";
export const ColorNebutraGray50 = "#fafafa";
export const ColorNebutraGray100 = "#f5f5f5";
export const ColorNebutraGray200 = "#e5e5e5";
export const ColorNebutraGray300 = "#d4d4d4";
export const ColorNebutraGray400 = "#a3a3a3";
export const ColorNebutraGray500 = "#737373";
export const ColorNebutraGray600 = "#525252";
export const ColorNebutraGray700 = "#404040";
export const ColorNebutraGray800 = "#262626";
export const ColorNebutraGray900 = "#171717";
export const ColorNebutraGray950 = "#0a0a0a";
export const ColorWhite = "#ffffff";
export const ColorBlack = "#000000";
export const ColorTertiaryPurple = "#8b5cf6"; // Tertiary accent — data viz, infrastructure tags
export const ColorStatusDanger = "#ef4444";
export const ColorStatusWarning = "#f59e0b";
export const ColorStatusSuccess = "#22c55e"; // Tailwind green-500 — VI manual canonical success color (replaces drifted #10b981 emerald).
export const SizeContainerText = "896px"; // Reading-focused (hero copy, FAQ)
export const SizeContainerContent = "1152px"; // Pricing, blog
export const SizeContainerWide = "1400px"; // Feature bento, navbar
export const SizeBreakpointXs = "26.25rem"; // 420px — narrow-phone grid flip
export const SizeBreakpointTight = "67.5rem"; // 1080px — dense dashboard header horizontal
export const SizeBreakpointShell = "73.75rem"; // 1180px — three-pane shell threshold
export const SizeBreakpoint3xl = "112.5rem"; // 1800px — 4K / Studio Display friendliness
export const SizeRadiusNone = "0"; // Job: flush. Edge-to-edge surfaces — a full-bleed table row, a segment welded to its neighbour, an inset that must not round twice.
export const SizeRadiusXs = "0.125rem"; // Job: swatch. The smallest corner that still reads as intentional at 8-12px: chart legend keys, mark highlights, progress and sparkline bar caps. Added because 18 call sites had hand-written 1px, 2px and 3px corners with no step to reach for. Matches the bottom of the Tailwind scale, so rounded-xs and var(--radius-xs) agree.
export const SizeRadiusSm = "0.25rem"; // Job: inner. The corner of something nested inside a control — a thumbnail inside a chip, a swatch inside a tile, a code span inside a paragraph. One step inside md.
export const SizeRadiusMd = "0.375rem"; // Job: chip. 6px, the same value as the --radius-chip role step in recipe.css: tags, kbd, badges, dense menu items and other small labels. It is not the default control: buttons, inputs and select triggers use --radius-control (8px, the lg step).
export const SizeRadiusLg = "0.5rem"; // Job: control. 8px, the --radius-control role step: button, input, select trigger, and the containers that hold them (popover, dropdown surface, tooltip, toolbar, inline code block). Aliased as radius-button.
export const SizeRadiusXl = "0.75rem"; // Job: card. A discrete surface in a list or grid that carries its own padding and elevation. Aliased as radius-card.
export const SizeRadius2xl = "1rem"; // Job: panel. A region that holds cards — bento cell, dialog, sheet, dashboard section. Aliased as radius-panel.
export const SizeRadius3xl = "1.5rem"; // Job: frame. The outermost shell of a marketing or docs composition — mockup window, hero frame, screenshot chrome. The top of the ladder.
export const SizeRadiusFull = "9999px"; // Job: pill. Fully round by intent, not by size: avatar, dot, toggle track, tag. Kept as one step, not a pair, so there is exactly one way to say round.
export const SizeRadiusButton = "0.5rem"; // Intent alias for the container step. Reach for this in product code instead of lg so the shape can be re-tuned in one place.
export const SizeRadiusCard = "0.75rem"; // Intent alias for the card step. Reach for this in product code instead of xl.
export const SizeRadiusPanel = "1rem"; // Intent alias for the panel step. Reach for this in product code instead of 2xl.
export const DurationMicro = "100ms"; // Micro-feedback: hover, focus, toggle, button press
export const DurationFlow = "200ms"; // State flow: modal open, dropdown reveal, tab switch, default page transition
export const DurationReveal = "300ms"; // Content unveil: slide-in, expand, accordion, drawer
export const DurationCinematic = "500ms"; // Hero-grade entrance: landing reveal, large delight moments
export const EasingIn = "cubic-bezier(0.4, 0, 1, 1)";
export const EasingOut = "cubic-bezier(0.16, 1, 0.3, 1)";
export const EasingInOut = "cubic-bezier(0.4, 0, 0.2, 1)";
export const EasingSpring = "cubic-bezier(0.175, 0.885, 0.32, 1.275)";
export const SpringSnappyStiffness = 400;
export const SpringSnappyDamping = 30;
export const SpringSnappyMass = 1;
export const SpringSnappyDuration = "400ms"; // Settle time of the snappy spring — the time it takes to come within 0.1% of its target. Derived from stiffness, damping and mass.
export const SpringSnappyEasing =
  "linear(0, 0.019, 0.0683, 0.1382, 0.2207, 0.3095, 0.3997, 0.4877, 0.5708, 0.6474, 0.7165, 0.7775, 0.8304, 0.8754, 0.9129, 0.9437, 0.9683, 0.9876, 1.0022, 1.0129, 1.0202, 1.0249, 1.0275, 1.0284, 1.028, 1.0267, 1.0248, 1.0225, 1.02, 1.0174, 1.0149, 1.0125, 1.0103, 1.0083, 1.0066, 1.005, 1.0037, 1.0026, 1.0017, 1)"; // The snappy spring's response curve as a CSS linear() easing, sampled from the physics. Play it over the matching duration token.
export const SpringSmoothStiffness = 170;
export const SpringSmoothDamping = 26;
export const SpringSmoothMass = 1;
export const SpringSmoothDuration = "704ms"; // Settle time of the smooth spring — the time it takes to come within 0.1% of its target. Derived from stiffness, damping and mass.
export const SpringSmoothEasing =
  "linear(0, 0.0237, 0.0815, 0.1581, 0.243, 0.3295, 0.413, 0.4911, 0.5624, 0.6262, 0.6825, 0.7318, 0.7743, 0.8109, 0.8421, 0.8686, 0.8909, 0.9097, 0.9254, 0.9385, 0.9494, 0.9584, 0.9659, 0.9721, 0.9772, 0.9814, 0.9848, 0.9877, 0.99, 0.9918, 0.9934, 0.9946, 0.9957, 0.9965, 0.9972, 0.9977, 0.9981, 0.9985, 0.9988, 1)"; // The smooth spring's response curve as a CSS linear() easing, sampled from the physics. Play it over the matching duration token.
export const SpringBouncyStiffness = 300;
export const SpringBouncyDamping = 14;
export const SpringBouncyMass = 1;
export const SpringBouncyDuration = "892ms"; // Settle time of the bouncy spring — the time it takes to come within 0.1% of its target. Derived from stiffness, damping and mass.
export const SpringBouncyEasing =
  "linear(0, 0.0698, 0.2438, 0.4703, 0.705, 0.9145, 1.0779, 1.1862, 1.2402, 1.2475, 1.22, 1.1709, 1.1126, 1.0553, 1.0064, 0.9701, 0.9477, 0.9383, 0.9397, 0.9487, 0.962, 0.9768, 0.9905, 1.0018, 1.0097, 1.0142, 1.0155, 1.0145, 1.0118, 1.0083, 1.0046, 1.0014, 0.9988, 0.9971, 0.9963, 0.9962, 0.9966, 0.9973, 0.9982, 1)"; // The bouncy spring's response curve as a CSS linear() easing, sampled from the physics. Play it over the matching duration token.
export const StaggerTight = "30ms"; // Dense lists and table rows; the cascade reads as one gesture.
export const StaggerNormal = "60ms"; // Default for card grids and menu items.
export const StaggerLoose = "100ms"; // A handful of large elements where each arrival should be seen.
export const DistanceXs = "2px"; // Press sink, swap nudge
export const DistanceSm = "8px"; // Enter / exit rise
export const DistanceMd = "16px"; // Shared-element and panel travel
export const DistanceLg = "32px"; // Hero entrance
export const TrackingDisplay = "-0.04em"; // Hero H1
export const TrackingHeading = "-0.03em"; // Section H2/H3
export const TrackingTight = "-0.015em"; // Body emphasis
export const TrackingLabel = "0.07em"; // Uppercase micro-labels. 0.07em is Vercel's measured eyebrow value (0.071em); open tracking keeps small caps legible.
export const LeadingDisplay = "1.05";
export const LeadingHeading = "1.15";
export const Type2xsSize = "0.6875rem";
export const Type2xsLeading = "1.45";
export const Type2xsTracking = "0.01em";
export const TypeXsSize = "0.75rem";
export const TypeXsLeading = "1.4";
export const TypeXsTracking = "0.005em";
export const TypeUiSize = "0.8125rem";
export const TypeUiLeading = "1.45";
export const TypeUiTracking = "0em";
export const TypeSmSize = "0.875rem";
export const TypeSmLeading = "1.5";
export const TypeSmTracking = "0em";
export const TypeBaseSize = "1rem";
export const TypeBaseLeading = "1.6";
export const TypeBaseTracking = "-0.005em";
export const TypeLgSize = "1.125rem";
export const TypeLgLeading = "1.55";
export const TypeLgTracking = "-0.01em";
export const TypeXlSize = "1.25rem";
export const TypeXlLeading = "1.45";
export const TypeXlTracking = "-0.012em";
export const Type2xlSize = "1.5rem";
export const Type2xlLeading = "1.33";
export const Type2xlTracking = "-0.015em";
export const Type3xlSize = "1.875rem";
export const Type3xlLeading = "1.25";
export const Type3xlTracking = "-0.02em";
export const Type4xlSize = "2.25rem";
export const Type4xlLeading = "1.15";
export const Type4xlTracking = "-0.022em";
export const Type5xlSize = "3rem";
export const Type5xlLeading = "1.08";
export const Type5xlTracking = "-0.028em";
export const Type6xlSize = "3.75rem";
export const Type6xlLeading = "1.04";
export const Type6xlTracking = "-0.032em";
export const Type7xlSize = "4.5rem";
export const Type7xlLeading = "1";
export const Type7xlTracking = "-0.035em";
export const Type8xlSize = "6rem";
export const Type8xlLeading = "1";
export const Type8xlTracking = "-0.04em";
export const Type9xlSize = "8rem";
export const Type9xlLeading = "1";
export const Type9xlTracking = "-0.045em";
export const TypeDisplaySize = "1.25rem";
export const TypeDisplayLeading = "1.45";
export const TypeDisplayTracking = "-0.012em";
export const TypeBodySize = "0.875rem";
export const TypeBodyLeading = "1.5";
export const TypeBodyTracking = "0em";
export const TypeLabelSize = "0.75rem";
export const TypeLabelLeading = "1.4";
export const TypeLabelTracking = "0.005em";
export const TypeMetaSize = "0.6875rem";
export const TypeMetaLeading = "1.45";
export const TypeMetaTracking = "0.01em";
export const LayerRaised = "10"; // Within a component: an element lifted over its siblings.
export const LayerSticky = "20"; // Sticky headers and table heads.
export const LayerFloating = "30"; // Floating toolbars and canvas chrome anchored to content.
export const LayerNav = "40"; // App navigation and the shell's top bar.
export const LayerDrawer = "60"; // Mobile navigation drawers and their toggles.
export const LayerBanner = "90"; // Page-level banners: cookie consent, announcements.
export const LayerSkipLink = "100"; // The skip link — above page chrome whenever it is focused.
export const LayerPanel = "200"; // App-owned floating panels that are not overlays (locale switcher, search flyouts).
export const LayerBackdrop = "1040"; // Overlay tier. Mirrors overlayZIndex in @nebutra/ui; a test keeps them equal.
export const LayerModal = "1050"; // Dialogs and sheets.
export const LayerPopover = "1060"; // Popovers, menus, selects.
export const LayerTooltip = "1070"; // Tooltips.
export const LayerDevtools = "9999"; // Developer and debug surfaces only — never product UI.
export const RingHairline = "inset 0 0 0 1px rgb(255 255 255 / 0.04)"; // Etched-glass hairline (light mode value, dark mode override in themes/dark.json)
export const OverlayFaint = "rgb(0 0 0 / 0.06)"; // Light-mode faint overlay (6% black)
export const FontFamilySans =
  'var(--font-geist-sans, "Geist"), var(--font-misans, "MiSans"), "PingFang SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
export const FontFamilyCn =
  'var(--font-geist-sans, "Geist"), var(--font-misans, "MiSans"), "PingFang SC", "Microsoft YaHei", sans-serif'; // CJK-locale stack — same order as sans, minus the Latin-only system faces
export const FontFamilyDisplay =
  'var(--font-dm-sans, "DM Sans"), var(--font-misans, "MiSans"), "PingFang SC", sans-serif';
export const FontFamilyHeading =
  'var(--font-dm-sans, "DM Sans"), var(--font-misans, "MiSans"), "PingFang SC", sans-serif';
export const FontFamilyMono =
  'var(--font-geist-mono, "Geist Mono"), ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace';
export const FontWeightBody = "400";
export const FontWeightMedium = "500";
export const FontWeightHeading = "500";
export const FontFeatureSans = '"ss01" 1';
export const FontFeatureHeading = "normal";
export const FontFeatureNumeric = "tabular-nums";
export const TransitionDefault = {
  duration: "200ms",
  timingFunction: "ease-out",
  delay: "0ms",
}; // Default state-flow transition — 200ms ease-out (matches 200ms). Used by --transition shorthand.
export const BrandPrimary = "#0033fe"; // Brand primary — 云毓蓝
export const BrandAccent = "#0bf1c3"; // Brand accent — 云毓青
export const BrandTertiary = "#8b5cf6";
export const BrandGradientStart = "hsl(var(--primary))"; // Legacy alias of --primary (shadcn product blue). Prefer bg-primary / Button default.
export const BrandGradientEnd = "hsl(var(--primary))"; // Legacy alias of --primary. Prefer hover:bg-primary/90.
export const BrandGradientPrimary = "hsl(var(--primary))"; // Legacy --brand-gradient. Same color as --primary — not a second palette. App CTAs should use Button / bg-primary.
export const BrandGradientReverse = "hsl(var(--primary))"; // Legacy alias of --primary.
export const BrandGradientVertical = "hsl(var(--primary))"; // Legacy alias of --primary.
export const BrandGradientRadial = "hsl(var(--primary))"; // Legacy alias of --primary.
export const BrandGradientLogo =
  "radial-gradient(90% 140% at 74% 8%, rgb(255 255 255 / 0.38) 0%, rgb(186 245 255 / 0.18) 45%, transparent 75%), radial-gradient(72% 115% at 14% 92%, rgb(30 78 242 / 0.34) 0%, transparent 70%), linear-gradient(135deg, #0033fe 0%, #2b7ef5 14%, #33acea 50%, #2bd0da 86%, #0bf1c3 100%)"; // Brand VI Silk-Refraction diffuse gradient (云毓蓝→温润丝绸冰川青→云毓青). Keeps #0033fe/#0bf1c3 anchors at corners while 72% Glacier Silk center (#2b7ef5 → #33acea → #2bd0da) + oblique skylight eliminates harsh neon banding. Brand VI assets only — not product CTAs.
export const BrandGradientLogoReverse =
  "radial-gradient(90% 140% at 26% 92%, rgb(255 255 255 / 0.38) 0%, rgb(186 245 255 / 0.18) 45%, transparent 75%), radial-gradient(72% 115% at 86% 8%, rgb(30 78 242 / 0.34) 0%, transparent 70%), linear-gradient(135deg, #0bf1c3 0%, #2bd0da 14%, #33acea 50%, #2b7ef5 86%, #0033fe 100%)"; // Brand VI reverse Silk-Refraction gradient with symmetric 72% Glacier Silk cushion.
export const StatusDanger = "#ef4444";
export const StatusWarning = "#f59e0b";
export const StatusSuccess = "#22c55e";
export const StatusInfo = "#0033fe"; // VI: Info = Brand Blue
export const ContainerText = "896px";
export const ContainerContent = "1152px";
export const ContainerWide = "1400px";
export const RadiusDefault = "0.375rem"; // Geist-matching 6px
export const MotionDurationMicro = "100ms";
export const MotionDurationFlow = "200ms";
export const MotionDurationReveal = "300ms";
export const MotionDurationCinematic = "500ms";
export const MotionEnterDuration = "var(--motion-duration-reveal)";
export const MotionEnterEasing = "var(--motion-ease-out)";
export const MotionEnterDistance = "var(--distance-sm)";
export const MotionExitDuration = "var(--motion-duration-flow)";
export const MotionExitEasing = "var(--motion-ease-in)";
export const MotionExitDistance = "var(--distance-sm)";
export const MotionSwapDuration = "var(--motion-duration-flow)";
export const MotionSwapEasing = "var(--motion-ease-in-out)";
export const MotionSwapDistance = "var(--distance-xs)";
export const MotionSharedDuration = "var(--spring-smooth-duration)";
export const MotionSharedEasing = "var(--spring-smooth-easing)";
export const MotionSharedDistance = "var(--distance-md)";
export const MotionPressDuration = "var(--motion-duration-micro)";
export const MotionPressEasing = "var(--motion-ease-out)";
export const MotionPressDistance = "var(--distance-xs)";
export const MotionPressScale = "0.97"; // Scale applied while pressed.
export const FocusRingDefault = "0 0 0 2px hsl(var(--ring) / 0.4)"; // Single-layer translucent focus ring (2026 pattern). Legacy box-shadow consumers stay compatible; modern surfaces should prefer the global :focus-visible outline rule in static/base.css.
export const ScaleNeutral1 = "#ffffff"; // app background
export const ScaleNeutral2 = "#f9fafb"; // subtle background
export const ScaleNeutral3 = "#f3f4f6"; // component bg default
export const ScaleNeutral4 = "#e4e5e8"; // component bg hover
export const ScaleNeutral5 = "#d2d4d8"; // component bg active
export const ScaleNeutral6 = "#b9bbbf"; // subtle border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp step5 → step9 at t=0.25. The $value here is a placeholder anchor only; the preprocessor overwrites it.
export const ScaleNeutral7 = "#a0a2a6"; // default border — DERIVED: OKLab lerp step5 → step9 at t=0.50.
export const ScaleNeutral8 = "#888a8e"; // hovered border — DERIVED: OKLab lerp step5 → step9 at t=0.75.
export const ScaleNeutral9 = "#717377"; // solid fill
export const ScaleNeutral10 = "#515357"; // solid fill hover
export const ScaleNeutral11 = "#3f4044"; // secondary text
export const ScaleNeutral12 = "#18191c"; // primary text
export const ScaleBlue1 = "#fafcfe"; // app tint — L* 99.01, C 0.003, hue 264. Radix blue-1 sits at L* 99.31 C 0.003.
export const ScaleBlue2 = "#f2f6fd"; // subtle background — L* 97.21, C 0.010.
export const ScaleBlue3 = "#e7eefc"; // component background default — L* 94.79, C 0.020.
export const ScaleBlue4 = "#d8e4fb"; // component background hover — L* 91.69, C 0.034.
export const ScaleBlue5 = "#c6d7fa"; // component background active — L* 87.77, C 0.052. Anchor for the derived border tier.
export const ScaleBlue6 = "#9fbcf9"; // subtle border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (deep scale, span 32.3 L*) at t=0.25. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 79.61, C 0.093.
export const ScaleBlue7 = "#79a1f7"; // default border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (deep scale, span 32.3 L*) at t=0.50. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 71.63, C 0.134.
export const ScaleBlue8 = "#5384f3"; // hovered border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (deep scale, span 32.3 L*) at t=0.75. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 63.47, C 0.175.
export const ScaleBlue9 = "#2e65ee"; // solid fill — L* 55.50, C 0.215, hue 264.0. White label 4.99:1, inside the 4.7-5.4 band comparable products ship. Same value as shadcn --primary so the deep solid fill has one source, not two. The VI hex #0033FE (C 0.290, L* 48.4) stays the identity token --brand-primary and is deliberately NOT pinned into this ramp slot: pinning it left steps 6-9 only 3.5 L* apart with chroma climbing to 0.290.
export const ScaleBlue10 = "#2253d4"; // solid fill hover — L* 49.52, C 0.205. White label 6.45:1.
export const ScaleBlue11 = "#1740ad"; // secondary text — L* 42.04, C 0.180. 8.60:1 on step 1.
export const ScaleBlue12 = "#031654"; // primary text — L* 23.91, C 0.115. 16.38:1 on step 1.
export const ScaleBlueContrast = "#ffffff"; // Label ink for the solid fill tier. Absolute value, identical in both modes: a deep fill always takes white, never the scale's own step 12, which is light in dark mode. 4.99:1 on step 9, 6.45:1 on step 10.
export const ScaleCyan1 = "#f9fdfb"; // app tint — L* 99.05, C 0.005, hue 172.
export const ScaleCyan2 = "#effbf7"; // subtle background — L* 97.81, C 0.014.
export const ScaleCyan3 = "#daf9ee"; // component background default — L* 95.68, C 0.035.
export const ScaleCyan4 = "#c3f6e4"; // component background hover — L* 93.29, C 0.058.
export const ScaleCyan5 = "#a3f2d8"; // component background active — L* 90.27, C 0.086. Anchor for the derived border tier.
export const ScaleCyan6 = "#8eefd1"; // subtle border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step10 (bright scale: |L9-L5| = 4.9 L* < 6.0, so the tier continues toward step 10) at t=0.25. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 88.38, C 0.102.
export const ScaleCyan7 = "#77ecc9"; // default border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step10 (bright scale: |L9-L5| = 4.9 L* < 6.0, so the tier continues toward step 10) at t=0.50. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 86.50, C 0.119.
export const ScaleCyan8 = "#5be8c2"; // hovered border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step10 (bright scale: |L9-L5| = 4.9 L* < 6.0, so the tier continues toward step 10) at t=0.75. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 84.42, C 0.134.
export const ScaleCyan9 = "#0bf1c3"; // solid fill — bright scale, so the fill is LIGHT and takes dark ink: L* 85.41, C 0.164, hue 172.1. Ink 10.35:1 against --cyan-contrast. Step 9 legitimately sits above step 8 on a bright scale, exactly as Radix mint does (8 at L* 72.2, 9 at L* 87.0).
export const ScaleCyan10 = "#33e5bb"; // solid fill hover — L* 82.61, C 0.150. 2.80 L* below step 9, matching Radix mint's own 2.95 L* step9-to-step10 drop, so hovering the bright fill deepens it slightly instead of collapsing past its own border tier. The previous value was 10.87 L* below step 9 and landed DARKER than step 8. Ink 9.40:1.
export const ScaleCyan11 = "#027a61"; // secondary text — L* 51.64, C 0.100. 5.17:1 on step 1.
export const ScaleCyan12 = "#004133"; // primary text — L* 33.45, C 0.065. 11.35:1 on step 1.
export const ScaleCyanContrast = "#0d2b25"; // Label ink for the bright fill tier. Absolute near-black, identical in both modes, carrying a trace of the scale hue. A bright fill needs an explicit dark ink; comparing white against the scale's own step 12 picks white in dark mode, where step 12 is light, and measures 1.52:1. 10.35:1 on step 9, 9.40:1 on step 10.
export const ShadcnBackground = "210 20% 98%"; // House canvas. Light is gray-50 under white cards (two-surface layering, as Vercel #fafafa/#fff); dark is OKLCH L 0.16, inside the near-black band every reference measures (Linear L 0.14, Raycast #040506).
export const ShadcnForeground = "225 7.7% 10.2%";
export const ShadcnCard = "0 0% 100%";
export const ShadcnCardForeground = "225 7.7% 10.2%";
export const ShadcnPopover = "0 0% 100%";
export const ShadcnPopoverForeground = "225 7.7% 10.2%";
export const ShadcnPrimary = "225 7.7% 10.2%"; // House action fill = ink, not blue (owner decision 2026-09-24). Every measured reference ships a solid near-black primary (Vercel #171717, Figma #000) and keeps its one saturated hue for a single signal. Blue now lives on --ring (focus, selection) only.
export const ShadcnPrimaryForeground = "0 0% 100%";
export const ShadcnSecondary = "220 14.3% 95.9%";
export const ShadcnSecondaryForeground = "225 7.7% 10.2%";
export const ShadcnMuted = "220 14.3% 95.9%";
export const ShadcnMutedForeground = "220 3.5% 41%";
export const ShadcnAccent = "220 14.3% 95.9%";
export const ShadcnAccentForeground = "225 7.7% 10.2%"; // Softer brand blue — desaturated to match --primary, avoids 100% saturation glare on focus/accent
export const ShadcnDestructive = "0 84% 45%";
export const ShadcnDestructiveForeground = "0 0% 100%";
export const ShadcnDestructiveStrong = "0 84% 45%"; // Red as FOREGROUND. In light mode --destructive already passes (5.42:1 on white), so this equals it; the token exists so consumers reference one name across themes. In DARK, --destructive is 0 63% 38% = 2.15:1 on --card, unreadable as text — see dark.json. Mirrors --warning-strong.
export const ShadcnSuccess = "142 71% 29%";
export const ShadcnSuccessForeground = "0 0% 100%";
export const ShadcnInfoStrong = "228 80% 47%"; // Blue as FOREGROUND. --info (228 85% 56%) is a fill: as ink on its own 10% tint it read 4.34:1 (badge teal-subtle, landing review 2026-10-15). Darkened to 5.9:1 on white, 5.2:1 on the tint, alongside the other *-strong inks.
export const ShadcnSuccessStrong = "142 71% 27%"; // Green as FOREGROUND. --success (142 71% 29%) is 5.15:1 on white but only 4.49:1 as ink on its own 10% tint — one hundredth under AA, which is where badge green-subtle sat. Darkened two points: 5.71:1 on white, 4.99:1 on the tint, alongside --warning-strong (5.40) and --destructive-strong (5.42) so the three status foregrounds read with the same weight. Completes the trio; use --success for fills with --success-foreground on top.
export const ShadcnWarning = "38 92% 50%";
export const ShadcnWarningForeground = "222 47% 11%";
export const ShadcnWarningStrong = "38 92% 30%"; // Amber as FOREGROUND on a light surface. --warning is a fill: at 38 92% 50% it is 2.04:1 against --neutral-2, so it is unreadable as text or as an icon stroke. This darkened step is 5.17:1, which sits between --success (4.92) and --destructive (5.19) so the three status colours read with the same weight. Use --warning for fills with --warning-foreground on top; use this for amber text and icons. Destructive and success need no equivalent — they already pass AA as foreground.
export const ShadcnInfo = "228 85% 56%";
export const ShadcnInfoForeground = "0 0% 100%";
export const ShadcnBorder = "225 8% 90.2%";
export const ShadcnInput = "225 8% 90.2%";
export const ShadcnRing = "222.8 85% 55.7%"; // The House blue. Focus rings, selection and links — the one saturated hue on a product screen. #2e65ee light / #6b93f5 dark.
export const ShadcnSidebar = "210 20% 98%";
export const ShadcnSidebarForeground = "225 7.7% 10.2%";
export const ShadcnSidebarPrimary = "225 7.7% 10.2%"; // Current-page accent in the sidebar (icon tint + edge). Same value as --primary: the sidebar carried the superseded 228 85% 56% (#2f56ee, C 0.232), which the action-blue measurement trimmed to C 0.215.
export const ShadcnSidebarPrimaryForeground = "0 0% 100%";
export const ShadcnSidebarAccent = "220 14.3% 95.9%";
export const ShadcnSidebarAccentForeground = "225 7.7% 10.2%";
export const ShadcnSidebarBorder = "225 8% 90.2%";
export const ShadcnSidebarRing = "222.8 85% 55.7%";
export const ShadcnChart1 = "228 100% 50%";
export const ShadcnChart2 = "168 91% 49%";
export const ShadcnChart3 = "263 70% 66%";
export const ShadcnChart4 = "168 91% 70%";
export const ShadcnChart5 = "228 100% 35%";
export const DsBlue200 = "oklch(96.29% 0.0195 250.59)";
export const DsBlue700 = "oklch(57.61% 0.2508 258.23)";
export const DsBlue900 = "oklch(53.18% 0.2399 256.9900584162342)";
export const DsRed200 = "oklch(95.41% 0.0299 14.252646656611997)";
export const DsRed700 = "oklch(62.56% 0.2524 23.03)";
export const DsRed900 = "oklch(54.99% 0.232 25.29)";
export const DsAmber200 = "oklch(96.81% 0.0495 90.24227879900472)";
export const DsAmber700 = "oklch(81.87% 0.1969 76.46)";
export const DsAmber900 = "oklch(52.79% 0.1496 54.65)";
export const DsGreen200 = "oklch(96.92% 0.037 147.15)";
export const DsGreen700 = "oklch(64.58% 0.1746 147.27)";
export const DsGreen900 = "oklch(51.75% 0.1453 147.65)";
export const DsTeal300 = "oklch(94.92% 0.0478 182.07)";
export const DsTeal700 = "oklch(64.92% 0.1572 181.95)";
export const DsTeal900 = "oklch(52.08% 0.1251 182.93)";
export const DsPurple200 = "oklch(96.73% 0.0228 309.8)";
export const DsPurple700 = "oklch(55.5% 0.3008 306.12)";
export const DsPurple900 = "oklch(47.18% 0.2579 304)";
export const DsPink300 = "oklch(93.83% 0.0451 356.29)";
export const DsPink700 = "oklch(63.52% 0.238 1.01)";
export const DsPink900 = "oklch(53.5% 0.2058 2.84)";
export const DsGray100 = "hsla(0, 0%, 95%, 1)";
export const DsGray200 = "hsla(0, 0%, 92%, 1)";
export const DsGray500 = "hsla(0, 0%, 79%, 1)";
export const DsGray600 = "hsla(0, 0%, 66%, 1)";
export const DsGray700 = "hsla(0, 0%, 56%, 1)";
export const DsGray1000 = "hsla(0, 0%, 9%, 1)";
export const DsBackground100 = "hsla(0, 0%, 100%, 1)";
export const DsTrialStart = "rgb(0, 112, 243)";
export const DsTrialEnd = "rgb(248, 28, 229)";
export const DsTurboStart = "#ff1e56";
export const DsTurboEnd = "#0096ff";
export const ElevationXs = "0 1px 2px 0 rgb(0 0 0 / 0.05)";
export const ElevationSm =
  "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)";
export const ElevationMd =
  "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)";
export const ElevationLg =
  "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)";
export const ElevationXl =
  "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)";
export const Elevation2xl = "0 25px 50px -12px rgb(0 0 0 / 0.25)";
export const ElevationBrand =
  "0 0 0 1px rgb(0 51 254 / 0.15), 0 4px 20px -2px rgb(0 51 254 / 0.2)";
export const ElevationBrandLg =
  "0 0 0 1px rgb(0 51 254 / 0.2), 0 8px 40px -4px rgb(0 51 254 / 0.3)";
export const ElevationAmbientSm =
  "0 1px 2px -1px hsl(222 47% 11% / 0.06), 0 6px 16px -6px hsl(222 47% 11% / 0.12)"; // Ambient elevation, small. Contact layer plus a wide soft pool — the marketing-surface counterpart to the tight xs..2xl product ramp.
export const ElevationAmbientMd =
  "0 2px 4px -2px hsl(222 47% 11% / 0.06), 0 12px 32px -10px hsl(222 47% 11% / 0.14)"; // Ambient elevation, medium. Default resting depth for a floating marketing card.
export const ElevationAmbientLg =
  "0 4px 8px -4px hsl(222 47% 11% / 0.06), 0 24px 56px -18px hsl(222 47% 11% / 0.16)"; // Ambient elevation, large. One step up from md; use for hover of a md surface, not as a resting default.
export const ElevationGlassSm =
  "inset 0 1px 0 rgb(255 255 255 / 0.5), 0 1px 2px -1px hsl(222 47% 11% / 0.06), 0 6px 16px -6px hsl(222 47% 11% / 0.12)"; // Ambient-sm plus a lit top edge, for translucent panels over a blurred backdrop.
export const ElevationGlassMd =
  "inset 0 1px 0 rgb(255 255 255 / 0.5), 0 2px 4px -2px hsl(222 47% 11% / 0.06), 0 12px 32px -10px hsl(222 47% 11% / 0.14)"; // Ambient-md plus a lit top edge.
export const ElevationGlassLg =
  "inset 0 1px 0 rgb(255 255 255 / 0.5), 0 4px 8px -4px hsl(222 47% 11% / 0.06), 0 24px 56px -18px hsl(222 47% 11% / 0.16)"; // Ambient-lg plus a lit top edge.
export const ElevationSheen = "inset 0 1px 0 rgb(255 255 255 / 0.2)"; // Top-edge sheen for solid inverted fills (bg-foreground). Lifts with light on a dark fill, with shade on a light one.
export const ElevationAmbientGlow = "0 0 80px hsl(222 47% 11% / 0.1)"; // Centred offsetless halo — the only non-directional step on the ramp. For a translucent panel that needs separation from its backdrop without reading as lifted off a surface. In dark mode this inverts to a low-alpha light halo, because a black halo cannot read against a dark surround.
export const ElevationGlowAccent =
  "0 8px 32px rgb(0 0 0 / 0.4), 0 0 60px color-mix(in srgb, var(--brand-accent) 8%, transparent)"; // Directional pool plus a wide brand-accent halo, for fixed dark-glass surfaces. The pool is theme-invariant black on purpose: the surfaces that carry an accent halo present the same dark glass in both themes, so a theme-flipping pool would lighten in light mode exactly where the panel needs the most separation. Accent sourced from --brand-accent, so it follows the light and dark accent values.
export const ElevationGlowAccentLg =
  "0 12px 48px rgb(0 0 0 / 0.5), 0 0 80px color-mix(in srgb, var(--brand-accent) 12%, transparent)"; // Hover escalation of glow-accent. Deeper pool, wider and stronger accent halo.
export const ElevationGlowAccentSm =
  "0 0 20px color-mix(in srgb, var(--brand-accent) 10%, transparent)"; // Accent halo alone, no pool. For a small accent-tinted chip or icon plate inside a glow-accent surface.
export const ElevationGlowPrimary =
  "0 20px 25px -5px hsl(var(--primary) / 0.05), 0 8px 10px -6px hsl(var(--primary) / 0.05)"; // xl geometry tinted with the action fill at 5 percent. For the emphasised card in a set (a highlighted plan) where the lift should read as coloured rather than neutral.
