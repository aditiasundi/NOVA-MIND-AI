# Palette's Journal - Critical UX/a11y Learnings

## 2025-02-18 - Keyboard Navigation and ARIA Tab Roles on Chat Sidebar
**Learning:** Selecting active modes or filters in a sidebar acts conceptually like a tab switcher. Without grouping them under `role="tablist"` and assigning `role="tab"` and `aria-selected` to the buttons, screen readers cannot properly convey the relationship between the options and the selected state. Furthermore, high-contrast, offset focus-visible ring styles (`focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950`) are required to prevent keyboard-focused elements from becoming invisible on dark glassmorphism backgrounds.
**Action:** Always group custom filter/mode buttons using proper ARIA tab lists and explicitly define offset focus rings for high-contrast accessibility in dark-themed layouts.
