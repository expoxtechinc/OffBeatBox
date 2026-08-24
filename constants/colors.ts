/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#F5F5F0',
    tint: '#C7F36B',

    // Core surfaces
    background: '#0B0D12',
    foreground: '#F5F5F0',

    // Cards / elevated surfaces
    card: '#151820',
    cardForeground: '#F5F5F0',

    // Primary action color (buttons, links, active states)
    primary: '#C7F36B',
    primaryForeground: '#10130B',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#202631',
    secondaryForeground: '#F5F5F0',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#202631',
    mutedForeground: '#9BA3B1',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#2B3443',
    accentForeground: '#F5F5F0',

    // Destructive actions (delete, error states)
    destructive: '#FF6B6B',
    destructiveForeground: '#FFFFFF',

    // Borders and input outlines
    border: '#2A303D',
    input: '#2A303D',
  },

  dark: {
    text: '#F5F5F0',
    tint: '#C7F36B',
    background: '#0B0D12',
    foreground: '#F5F5F0',
    card: '#151820',
    cardForeground: '#F5F5F0',
    primary: '#C7F36B',
    primaryForeground: '#10130B',
    secondary: '#202631',
    secondaryForeground: '#F5F5F0',
    muted: '#202631',
    mutedForeground: '#9BA3B1',
    accent: '#2B3443',
    accentForeground: '#F5F5F0',
    destructive: '#FF6B6B',
    destructiveForeground: '#FFFFFF',
    border: '#2A303D',
    input: '#2A303D',
  },
  radius: 18,
};

export default colors;
