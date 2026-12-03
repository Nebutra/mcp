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
export const RingHairline = "inset 0 0 0 1px rgb(255 255 255 / 0.06)"; // Hairline override — more visible on dark background
export const OverlayFaint = "rgb(255 255 255 / 0.06)"; // Dark-mode faint overlay (6% white) — inverted from light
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
export const BrandPrimary = "#5c7cfa"; // Dark-mode brand primary — the identity blue lifted to nebutra-blue-400 so it stays visible on dark surfaces. This is the identity alias, not the functional fill: the dark solid fill is --blue-9 (#396ae2, white label 4.85:1). The two are deliberately separate now that the VI hex is no longer pinned into ramp slot 9.
export const BrandAccent = "#1af7c8"; // Dark-mode brand accent — nebutra-cyan-400 (L* 87.1). The functional bright fill is --cyan-9 (#0bf1c3, L* 85.41), the same hex in both modes; dark ink for it is --cyan-contrast at 10.35:1.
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
export const StatusInfo = "#5c7cfa"; // Dark-mode info color — equals dark brand-primary.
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
export const ScaleNeutral1 = "#0b0c0d";
export const ScaleNeutral2 = "#18191c";
export const ScaleNeutral3 = "#26272a";
export const ScaleNeutral4 = "#3f4044";
export const ScaleNeutral5 = "#515357";
export const ScaleNeutral6 = "#666666"; // subtle border — DERIVED: OKLab lerp step5 → step9 at t=0.25, chroma forced to 0. The achromatic result is deliberate and preserves the documented intent of color.nebutra-gray ('used where blue undertone clashes — primarily dark-mode borders, dividers, elevation hairlines'). What was broken was the LIGHTNESS: gray-900/800/700 are darker than the slate background tier they sit above, so the border read as a hole rather than a hairline.
export const ScaleNeutral7 = "#797979"; // default border — DERIVED: OKLab lerp step5 → step9 at t=0.50, chroma 0.
export const ScaleNeutral8 = "#8d8d8d"; // hovered border — DERIVED: OKLab lerp step5 → step9 at t=0.75, chroma 0.
export const ScaleNeutral9 = "#9fa1a5";
export const ScaleNeutral10 = "#d2d4d8";
export const ScaleNeutral11 = "#e4e5e8";
export const ScaleNeutral12 = "#f9fafb";
export const ScaleBlue1 = "#030815"; // app tint — L* 13.59, C 0.031, hue 264.
export const ScaleBlue2 = "#060f25"; // subtle background — L* 17.43, C 0.048.
export const ScaleBlue3 = "#09183b"; // component background default — L* 22.04, C 0.071.
export const ScaleBlue4 = "#0d2254"; // component background hover — L* 26.99, C 0.095.
export const ScaleBlue5 = "#132e6f"; // component background active — L* 32.46, C 0.118. Anchor for the derived border tier.
export const ScaleBlue6 = "#1c3c8a"; // subtle border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (deep scale, span 23.5 L*) at t=0.25. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 38.25, C 0.136.
export const ScaleBlue7 = "#254ba7"; // default border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (deep scale, span 23.5 L*) at t=0.50. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 44.21, C 0.155.
export const ScaleBlue8 = "#2f5ac4"; // hovered border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (deep scale, span 23.5 L*) at t=0.75. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 50.01, C 0.173.
export const ScaleBlue9 = "#396ae2"; // solid fill — L* 55.92, C 0.191, hue 264.3. White label 4.85:1. Same value as the dark shadcn --primary, so light and dark both take their deep fill from one source. Chroma ceiling for dark is 0.190; this is 0.191.
export const ScaleBlue10 = "#3f70e3"; // solid fill hover — L* 57.44, C 0.183. White label 4.53:1. The hover has to move UP in a dark ramp, which costs contrast, so the step is deliberately small (1.52 L*) to keep white above 4.5:1.
export const ScaleBlue11 = "#89aaee"; // secondary text — L* 74.01, C 0.106. 8.62:1 on step 1.
export const ScaleBlue12 = "#d2e0fd"; // primary text — L* 90.52, C 0.043. 15.08:1 on step 1.
export const ScaleBlueContrast = "#ffffff"; // Label ink for the solid fill tier. Absolute value, identical in both modes. 4.85:1 on step 9, 4.53:1 on step 10.
export const ScaleCyan1 = "#04100c"; // app tint — L* 15.90, C 0.021, hue 172.
export const ScaleCyan2 = "#091e18"; // subtle background — L* 21.54, C 0.030.
export const ScaleCyan3 = "#0f2e25"; // component background default — L* 27.46, C 0.041.
export const ScaleCyan4 = "#1c4035"; // component background hover — L* 34.10, C 0.046.
export const ScaleCyan5 = "#2b5347"; // component background active — L* 40.88, C 0.050. Anchor for the derived border tier.
export const ScaleCyan6 = "#307864"; // subtle border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (span 44.5 L*) at t=0.25. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 52.12, C 0.079.
export const ScaleCyan7 = "#309e82"; // default border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (span 44.5 L*) at t=0.50. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 63.04, C 0.107.
export const ScaleCyan8 = "#28c7a2"; // hovered border — DERIVED at build time (scripts/derive-border-tier.mjs): OKLab lerp of step 5 toward step9 (span 44.5 L*) at t=0.75. The value here is a placeholder anchor only; the preprocessor overwrites it. Lands at L* 74.30, C 0.136.
export const ScaleCyan9 = "#0bf1c3"; // solid fill — same bright value as light mode, the way Radix ships one hex for mint-9 in both modes: L* 85.41, C 0.164. Ink 10.35:1 against --cyan-contrast.
export const ScaleCyan10 = "#5af8ce"; // solid fill hover — L* 88.53, C 0.145, 3.12 L* above step 9 (Radix mint dark moves up 4.60 L*). Ink 11.34:1.
export const ScaleCyan11 = "#90fbdb"; // secondary text — L* 91.46, C 0.110. 15.68:1 on step 1.
export const ScaleCyan12 = "#bdfde8"; // primary text — L* 94.54, C 0.070. 16.95:1 on step 1.
export const ScaleCyanContrast = "#0d2b25"; // Label ink for the bright fill tier. Absolute near-black, identical in both modes. 10.35:1 on step 9, 11.34:1 on step 10.
export const ShadcnBackground = "220 11.1% 5.3%"; // House canvas. Light is gray-50 under white cards (two-surface layering, as Vercel #fafafa/#fff); dark is OKLCH L 0.16, inside the near-black band every reference measures (Linear L 0.14, Raycast #040506).
export const ShadcnForeground = "228 23.8% 95.9%";
export const ShadcnCard = "220 7.3% 8%";
export const ShadcnCardForeground = "228 23.8% 95.9%";
export const ShadcnPopover = "225 7.7% 10.2%";
export const ShadcnPopoverForeground = "228 23.8% 95.9%";
export const ShadcnPrimary = "228 23.8% 95.9%"; // House action fill = ink, not blue (owner decision 2026-09-24). Every measured reference ships a solid near-black primary (Vercel #171717, Figma #000) and keeps its one saturated hue for a single signal. Blue now lives on --ring (focus, selection) only.
export const ShadcnPrimaryForeground = "220 11.1% 5.3%"; // White, matching light mode and matching --blue-contrast. It was near-black (222 14% 9%) when --primary was a LIGHT fill at L* 68.3, where dark ink read 6.20:1. Once --primary became a deep fill at L* 55.9 the pairing inverted and measured 3.74:1, below AA — the fill moved and the ink did not. The deep-fill tier takes white in both modes; --blue-contrast says the same thing, and they must agree because --primary and --blue-9 are now the same value.
export const ShadcnSecondary = "225 6.2% 12.5%";
export const ShadcnSecondaryForeground = "228 23.8% 95.9%";
export const ShadcnMuted = "225 6.2% 12.5%";
export const ShadcnMutedForeground = "228 2.6% 62.5%";
export const ShadcnAccent = "225 6.2% 12.5%";
export const ShadcnAccentForeground = "228 23.8% 95.9%";
export const ShadcnDestructive = "0 63% 38%";
export const ShadcnDestructiveForeground = "210 18% 96%";
export const ShadcnDestructiveStrong = "0 80% 66%"; // Red as FOREGROUND on a dark surface. --destructive (0 63% 38%) is 2.15:1 on --card here — a fill only. Lightened to 5.18:1 on --card / 5.61:1 on --neutral-1, which sits alongside the light-mode 5.42:1 so red reads with the same weight in both themes. Use --destructive for fills with --destructive-foreground on top; use this for red text and icons.
export const ShadcnSuccess = "142 60% 42%";
export const ShadcnSuccessForeground = "222 14% 9%";
export const ShadcnInfoStrong = "228 95% 72%"; // Blue as foreground on a dark surface. --info already reads well over 4.5:1 here, so it deliberately equals it, as --success-strong and --warning-strong do in this theme.
export const ShadcnSuccessStrong = "142 60% 42%"; // Green as foreground on a dark surface. Needs no adjustment — 142 60% 42% is already 4.83:1 as ink on its own 10% tint — so it deliberately equals --success, matching how --warning-strong behaves in this theme.
export const ShadcnWarning = "38 80% 52%";
export const ShadcnWarningForeground = "222 14% 9%";
export const ShadcnWarningStrong = "38 80% 52%"; // Amber as foreground on a dark surface. Unlike light mode this needs no adjustment — 38 80% 52% is already 7.98:1 against --neutral-1 — so it deliberately equals --warning. The token exists in both themes so consumers can reference one name.
export const ShadcnInfo = "228 95% 72%";
export const ShadcnInfoForeground = "222 14% 9%";
export const ShadcnBorder = "220 3.6% 16.3%";
export const ShadcnInput = "220 3.6% 16.3%";
export const ShadcnRing = "222.6 87.3% 69%"; // The House blue. Focus rings, selection and links — the one saturated hue on a product screen. #2e65ee light / #6b93f5 dark.
export const ShadcnSidebar = "220 11.1% 5.3%";
export const ShadcnSidebarForeground = "228 23.8% 95.9%";
export const ShadcnSidebarPrimary = "228 23.8% 95.9%"; // Current-page accent in the sidebar. = blue-11 (#89aaee, L* 74.0, C 0.106), the ramp's measured secondary-text tier on dark (8.62:1 on step 1). Was 228 95% 72% — 95% chroma sat outside every measured band and matched no ramp step.
export const ShadcnSidebarPrimaryForeground = "220 11.1% 5.3%";
export const ShadcnSidebarAccent = "225 6.2% 12.5%";
export const ShadcnSidebarAccentForeground = "228 23.8% 95.9%";
export const ShadcnSidebarBorder = "225 6.2% 12.5%";
export const ShadcnSidebarRing = "222.6 87.3% 69%";
export const ShadcnChart1 = "228 95% 67%";
export const ShadcnChart2 = "168 96% 54%";
export const ShadcnChart3 = "228 100% 82%";
export const ShadcnChart4 = "168 100% 75%";
export const ShadcnChart5 = "228 100% 50%";
export const DsBlue200 = "oklch(25.45% 0.0811 255.8)";
export const DsBlue700 = "oklch(57.61% 0.2321 258.23)";
export const DsBlue900 = "oklch(71.7% 0.1648 250.79360374054167)";
export const DsRed200 = "oklch(25.93% 0.0834 19.02)";
export const DsRed700 = "oklch(62.56% 0.2234 23.03)";
export const DsRed900 = "oklch(69.96% 0.2136 22.03)";
export const DsAmber200 = "oklch(24.95% 0.0642 64.78)";
export const DsAmber700 = "oklch(81.87% 0.1969 76.46)";
export const DsAmber900 = "oklch(77.21% 0.1991 64.28)";
export const DsGreen200 = "oklch(27.12% 0.0895 150.09)";
export const DsGreen700 = "oklch(64.58% 0.199 147.27)";
export const DsGreen900 = "oklch(73.1% 0.2158 148.29)";
export const DsTeal300 = "oklch(31.5% 0.0767 180.99)";
export const DsTeal700 = "oklch(64.92% 0.1403 181.95)";
export const DsTeal900 = "oklch(74.56% 0.1765 182.8)";
export const DsPurple200 = "oklch(25.91% 0.0921 314.41)";
export const DsPurple700 = "oklch(55.5% 0.2186 306.12)";
export const DsPurple900 = "oklch(69.87% 0.2037 309.51)";
export const DsPink300 = "oklch(31.15% 0.1067 355.93)";
export const DsPink700 = "oklch(63.52% 0.2346 1.01)";
export const DsPink900 = "oklch(69.36% 0.2223 3.91)";
export const DsGray100 = "hsla(0, 0%, 10%, 1)";
export const DsGray200 = "hsla(0, 0%, 12%, 1)";
export const DsGray500 = "hsla(0, 0%, 27%, 1)";
export const DsGray600 = "hsla(0, 0%, 53%, 1)";
export const DsGray700 = "hsla(0, 0%, 56%, 1)";
export const DsGray1000 = "hsla(0, 0%, 93%, 1)";
export const DsBackground100 = "hsla(0, 0%, 4%, 1)";
export const DsTrialStart = "rgb(0, 112, 243)";
export const DsTrialEnd = "rgb(248, 28, 229)";
export const DsTurboStart = "#ff1e56";
export const DsTurboEnd = "#0096ff";
export const ElevationXs = "0 1px 2px 0 rgb(0 0 0 / 0.3)";
export const ElevationSm =
  "0 1px 3px 0 rgb(0 0 0 / 0.4), 0 1px 2px -1px rgb(0 0 0 / 0.4)";
export const ElevationMd =
  "0 4px 6px -1px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.4)";
export const ElevationLg =
  "0 10px 15px -3px rgb(0 0 0 / 0.5), 0 4px 6px -4px rgb(0 0 0 / 0.5)";
export const ElevationXl =
  "0 20px 25px -5px rgb(0 0 0 / 0.6), 0 8px 10px -6px rgb(0 0 0 / 0.6)";
export const Elevation2xl = "0 25px 50px -12px rgb(0 0 0 / 0.8)";
export const ElevationBrand =
  "0 0 0 1px rgb(92 124 250 / 0.25), 0 4px 20px -2px rgb(92 124 250 / 0.3)";
export const ElevationBrandLg =
  "0 0 0 1px rgb(92 124 250 / 0.3), 0 8px 40px -4px rgb(92 124 250 / 0.4)";
export const ElevationAmbientSm =
  "0 1px 2px -1px rgb(0 0 0 / 0.4), 0 6px 16px -6px rgb(0 0 0 / 0.5)"; // Ambient elevation, small. Contact layer plus a wide soft pool — the marketing-surface counterpart to the tight xs..2xl product ramp.
export const ElevationAmbientMd =
  "0 2px 4px -2px rgb(0 0 0 / 0.4), 0 12px 32px -10px rgb(0 0 0 / 0.55)"; // Ambient elevation, medium. Default resting depth for a floating marketing card.
export const ElevationAmbientLg =
  "0 4px 8px -4px rgb(0 0 0 / 0.4), 0 24px 56px -18px rgb(0 0 0 / 0.6)"; // Ambient elevation, large. One step up from md; use for hover of a md surface, not as a resting default.
export const ElevationGlassSm =
  "inset 0 1px 0 rgb(255 255 255 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.4), 0 6px 16px -6px rgb(0 0 0 / 0.5)"; // Ambient-sm plus a lit top edge, for translucent panels over a blurred backdrop.
export const ElevationGlassMd =
  "inset 0 1px 0 rgb(255 255 255 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.4), 0 12px 32px -10px rgb(0 0 0 / 0.55)"; // Ambient-md plus a lit top edge.
export const ElevationGlassLg =
  "inset 0 1px 0 rgb(255 255 255 / 0.08), 0 4px 8px -4px rgb(0 0 0 / 0.4), 0 24px 56px -18px rgb(0 0 0 / 0.6)"; // Ambient-lg plus a lit top edge.
export const ElevationSheen = "inset 0 1px 0 rgb(0 0 0 / 0.12)"; // Top-edge sheen for solid inverted fills (bg-foreground). Lifts with light on a dark fill, with shade on a light one.
export const ElevationAmbientGlow = "0 0 80px rgb(255 255 255 / 0.06)"; // Centred offsetless halo — the only non-directional step on the ramp. Inverted from the light value: a black halo has nothing to darken against a dark surround, so the halo becomes light. Keep the alpha low; this is separation, not a bloom.
export const ElevationGlowAccent =
  "0 8px 32px rgb(0 0 0 / 0.4), 0 0 60px color-mix(in srgb, var(--brand-accent) 8%, transparent)"; // Identical to the light value by design. The pool is theme-invariant black because glow-accent surfaces are fixed dark glass in both themes; only the accent halo shifts, via --brand-accent.
export const ElevationGlowAccentLg =
  "0 12px 48px rgb(0 0 0 / 0.5), 0 0 80px color-mix(in srgb, var(--brand-accent) 12%, transparent)"; // Hover escalation of glow-accent. Identical to the light value by design.
export const ElevationGlowAccentSm =
  "0 0 20px color-mix(in srgb, var(--brand-accent) 10%, transparent)"; // Accent halo alone, no pool. Identical to the light value by design.
export const ElevationGlowPrimary =
  "0 20px 25px -5px hsl(var(--primary) / 0.05), 0 8px 10px -6px hsl(var(--primary) / 0.05)"; // xl geometry tinted with the action fill at 5 percent. Same reference as light; --primary carries the dark channels.
