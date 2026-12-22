# Protected dashboard UI contract

The protected destinations are /dashboard, /dashboard/portfolio and /dashboard/portfolio/card. All three use the same shell and session checks. The [specification](../spec.md) owns navigation order and copy. The [model](../data-model.md) owns data semantics.

## Entry and recovery · FR-001, FR-014

Keep the public-safe header geometry and centered AuthLoading while verification is pending. Never mount private controls outside the owner boundary. Retain the exact two loading lines, reduced-motion ripple behavior, existing timeout handling, missing-session redirect, invalid-session recovery, mismatch link and error retry. No timers for decoration. For a pending section reserve its final footprint, mark it busy and hide decorative skeletons from assistive technology. Announce completion or failure once. A known unavailable source renders its explanation immediately.

## Header and navigation · FR-002–005, FR-015

| Surface | Behavior |
| --- | --- |
| Header left | RocketMark and PrepRocket form one named Dashboard link, followed by a labelled expand/collapse or open-navigation button with state and controlled region |
| Header right | ThemeToggle, flexible space for later notifications, authenticated avatar and name in one menu trigger. No bell, count, disabled notification button or empty tab stop |
| Profile menu | My Profile focuses the visible private summary heading. Settings and Manage Account open the same Clerk account manager. Sign Out ends the current session and returns Home. No duplicate submissions. Announce failure, possible continued access and retry |
| Sidebar | Use all six groups and 17 entries from FR-005. The current destination alone has active styling and aria-current. Settings and Sign Out share header handlers. Other 13 entries share visible Coming soon group labels and announce availability individually without links. Keep the 17 entries visible together at reviewed sizes. No avatar, user block or profile menu |
| Compact mode | Retain accessible group labels, icon names and availability. Focusable unavailable items announce disabled status, ignore activation and expose the same label and status on hover or focus. Escape dismisses tooltips |
| Drawer | Same navigation content, visible title and close button. Trap focus, isolate background, dismiss on Escape or outside press. Return focus to opener on dismissal. Close before navigation or account actions |

Use menu arrow keys, Enter, Space and Escape. Restore focus to the trigger on cancellation. For destination actions suppress competing focus restoration and focus the target or newly opened dialog. On drawer-to-desktop resize close the overlay and move focus to a visible equivalent. Keep the theme and account actions available with the drawer closed. Use a skip link, labelled navigation and one main heading. Long names may truncate visually with the full accessible name and a readable menu label.

## Main region · FR-006–013, FR-015

1. Greet the student. Pair goal and company status with today's mission and one action. Without records use a general study suggestion, state that progress is not being saved and provide “Review subjects” to scroll and focus the subject heading. No simulated task completion.
2. Give Continue learning a concise empty explanation when there is no valid destination. Group statistics, overall streak, activity heatmap with legend and text equivalent, subject measures and recent activity. Collapse redundant unavailable messages into one explanation per related group. Keep all seven subject labels visible.
3. Place coding availability, rewards and the private PrepRocket profile below study priorities. The profile heading remains focusable even when history is unavailable. The full future PrepRocket Profile destination remains marked Coming soon. No connect, sync, share or award controls.

Use a single reading order on phones and align related summaries in columns when space allows. Prefer spacing and dividers over a card per metric. Preserve neutral theme tokens, visible focus, 24 CSS pixel minimum targets and non-colour status text. Disable nonessential transitions with reduced motion.
