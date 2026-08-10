# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2026-08-10 - Dynamic Context-Aware Header Navigation and Focus Outlines
**Learning:** In full-stack web applications with split public/authenticated workspaces, student-facing pages often lack basic back-navigation or consistent layout, creating a confusing and trapping user experience. Implementing a unified `<Layout>` that dynamically adjusts navigation menu items and authentication CTA buttons based on active localStorage state ensures absolute navigation consistency. Pairing these dynamic menus with explicit focus-ring styles (`focus-visible:ring-2`) and descriptive screen-reader labels (`aria-label`) delivers high usability without compromising sleek design aesthetics.
**Action:** Always encapsulate public and authenticated page groups with a shared stateful layout, and ensure all dynamic interactive elements carry proper keyboard focus styling.
