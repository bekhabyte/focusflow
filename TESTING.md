# FocusFlow Testing Guide

## Manual Testing Checklist

### Initial Load
- [ ] App loads with 10 default habits on first launch
- [ ] All default habits are visible in daily view
- [ ] Dark mode toggle is available in header
- [ ] Navigation tabs (Home, Weekly, Management) are visible

### Daily View (Home)
- [ ] Today's date is displayed correctly
- [ ] Daily target shows default value of 5
- [ ] Progress bar is at 0%
- [ ] All 10 active habits are displayed
- [ ] Each habit has a checkbox
- [ ] Habit names are readable and properly formatted

### Habit Completion
- [ ] Clicking a checkbox marks habit as completed
- [ ] Completed habit shows line-through styling
- [ ] Points counter updates in real-time
- [ ] Progress bar updates to show percentage
- [ ] Unchecking a habit decreases point count
- [ ] Message "Good work. You did enough today." shows when target is met
- [ ] Message "Some progress logged..." shows for partial progress

### Daily Target
- [ ] Can change daily target via input field
- [ ] Target persists after page refresh
- [ ] Cannot set target below 1
- [ ] Cannot set target above active habit count

### End-of-Day Reflection
- [ ] Reflection textarea is visible
- [ ] Can type reflection text
- [ ] Clicking "Save Reflection" saves the text
- [ ] "Saved!" confirmation message appears
- [ ] Reflection persists after page refresh
- [ ] Reflection is optional (no warning if empty)

### Weekly View
- [ ] Shows last 7 days including today
- [ ] Each day shows correct date format (e.g., "Mon, Dec 29")
- [ ] Each day shows points earned
- [ ] Visual bars reflect points (longer bar = more points)
- [ ] Days with no data show 0 points

### Habit Management
- [ ] "Add Habit" input field is visible
- [ ] Can type new habit name
- [ ] Clicking "Add" creates new habit
- [ ] New habit appears in list
- [ ] New habit appears in daily view
- [ ] Shows total habits and active/paused counts

### Edit Habit
- [ ] Clicking "Edit" shows input field
- [ ] Can modify habit name
- [ ] Clicking "Save" updates habit name
- [ ] Clicking "Cancel" discards changes
- [ ] Pressing Enter saves changes
- [ ] Pressing Escape cancels editing
- [ ] Updated name shows in daily view

### Delete Habit
- [ ] Clicking "Delete" shows "Confirm?" button
- [ ] Clicking "Confirm?" removes habit
- [ ] Deleted habit disappears from daily view
- [ ] Confirmation auto-resets after 3 seconds if not clicked

### Pause/Unpause Habit
- [ ] Clicking "Pause" hides habit from daily view
- [ ] Paused habit shows "(Paused)" label in management
- [ ] Paused habit appears dimmed
- [ ] Active count decreases when paused
- [ ] Clicking "Unpause" shows habit in daily view again
- [ ] Active count increases when unpaused
- [ ] Paused habits don't count toward max points

### Reorder Habits
- [ ] Up arrow moves habit up in order
- [ ] Down arrow moves habit down in order
- [ ] First habit's up arrow is disabled
- [ ] Last habit's down arrow is disabled
- [ ] Order changes reflected in daily view
- [ ] Order persists after page refresh

### Dark/Light Mode
- [ ] Clicking sun/moon icon toggles dark mode
- [ ] Background changes to dark/light
- [ ] Text colors update appropriately
- [ ] All components respect dark mode
- [ ] Preference persists after page refresh
- [ ] Transitions are smooth and calm

### Data Persistence
- [ ] Refresh page - all habits remain
- [ ] Refresh page - completions remain
- [ ] Refresh page - daily target remains
- [ ] Refresh page - reflection remains
- [ ] Refresh page - dark mode preference remains
- [ ] Refresh page - habit order remains
- [ ] Refresh page - paused status remains

### Daily Reset
- [ ] Close browser and reopen next day
- [ ] All habit checkboxes should be unchecked
- [ ] Previous day's data should be in weekly view
- [ ] New day starts with 0 points

### Responsive Design
- [ ] Test on mobile viewport (375px)
- [ ] Test on tablet viewport (768px)
- [ ] Test on desktop viewport (1440px)
- [ ] All elements remain readable
- [ ] No horizontal scrolling
- [ ] Touch targets are large enough on mobile

### Edge Cases
- [ ] Add habit with very long name (should wrap or truncate gracefully)
- [ ] Add habit with emoji (should display correctly)
- [ ] Delete all habits (should show empty state message)
- [ ] Pause all habits (daily view should show "no active habits" message)
- [ ] Set target to 1, then delete all habits except one
- [ ] Complete all habits (progress bar should show 100%)

### Accessibility
- [ ] Tab through all interactive elements
- [ ] Focus indicators are visible
- [ ] Checkboxes are keyboard accessible
- [ ] Buttons are keyboard accessible
- [ ] Color contrast meets WCAG standards
- [ ] Dark mode has sufficient contrast

### Browser Compatibility
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test in Edge
- [ ] No console errors in any browser

## Automated Testing (Future)

Consider adding these tests:
- Unit tests for storage utilities
- Component tests for each React component
- Integration tests for full user flows
- E2E tests with Playwright or Cypress

## Performance

- [ ] Initial load time < 2 seconds
- [ ] Checkbox interactions feel instant
- [ ] No lag when typing in inputs
- [ ] Smooth animations and transitions
- [ ] localStorage operations are fast

## Known Limitations

1. Data stored in localStorage (cleared if user clears browser data)
2. No cross-device sync (planned for future)
3. No export/import functionality (planned for future)
4. No browser notifications implementation yet
5. Habits reset at midnight based on local timezone

## Bug Reporting

If you find bugs, please note:
- Browser and version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
