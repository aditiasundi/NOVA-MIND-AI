# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-02-13 - State synchronization in non-persistent layouts
**Learning:** In SPAs where layout components are mounted independently per page rather than as a single global parent wrapper, local state initialization runs fresh on each mount. However, for internal interactions like logging out on the same view, standard router navigation alone does not trigger a remount of the persistent layout structure on that route. Manually invoking the layout state update (e.g., `setHasToken(false)`) alongside route transitions is critical to prevent state desynchronization and ensure instant, reliable UI response.
**Action:** Always pair client-side layout storage updates with local component state updates in SPA headers to keep auth states instantly synchronized.
