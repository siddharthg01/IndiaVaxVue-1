# Design Guidelines: India Vaccination Dashboard

## Design Approach
**System-Based Approach** using Material Design principles adapted for data visualization, chosen for its strong visual feedback systems and proven patterns for information-dense applications. This dashboard prioritizes clarity, interactivity, and data comprehension.

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background: 210 20% 98% (off-white)
- Surface: 0 0% 100% (white)
- Primary: 210 70% 45% (deep blue - data authority)
- Gradient Scale (for map visualization):
  - Lowest: 210 80% 95% (very light blue)
  - Low: 210 70% 75% 
  - Medium: 210 70% 55%
  - High: 210 70% 40%
  - Highest: 210 80% 25% (deep blue)
- Text Primary: 220 20% 15%
- Text Secondary: 220 15% 45%

**Dark Mode:**
- Background: 220 20% 10%
- Surface: 220 18% 15%
- Primary: 210 80% 60% (bright blue for contrast)
- Gradient Scale:
  - Lowest: 210 60% 25%
  - Low: 210 70% 35%
  - Medium: 210 75% 50%
  - High: 210 80% 65%
  - Highest: 210 85% 75%
- Text Primary: 210 20% 95%
- Text Secondary: 210 15% 70%

### B. Typography
- **Primary Font**: Inter (Google Fonts) - excellent for data readability
- **Headers**: font-semibold, tracking-tight
  - Dashboard Title: text-3xl lg:text-4xl
  - Section Headers: text-xl lg:text-2xl
- **Data Labels**: font-medium, text-sm lg:text-base
- **Metrics/Numbers**: font-bold, tabular-nums for alignment
- **Body Text**: font-normal, text-sm, leading-relaxed

### C. Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for consistency
- Component padding: p-4 to p-8
- Section gaps: gap-6 to gap-8
- Card spacing: space-y-4
- Grid gutters: gap-4 lg:gap-6

**Dashboard Structure:**
- Container: max-w-7xl mx-auto px-4 lg:px-6
- Two-column grid on desktop (lg:grid-cols-2) for map + chart
- Single column stack on mobile
- Fixed header with dashboard controls
- Legend positioned near map (top-right corner)

### D. Component Library

**Map Component:**
- SVG India map with state boundaries (stroke-width: 1-1.5px)
- States fill with gradient colors based on total vaccination data
- Hover state: Increase brightness by 10-15%, add subtle glow
- Active/selected state: Bold stroke (2-3px) in primary color
- Tooltip: Floating card (rounded-lg, shadow-lg) showing state name + all vaccination metrics

**Chart Component:**
- Horizontal bar chart (better for long state names)
- Bars use primary color with 70% opacity base, 100% on hover
- Grid lines: subtle (opacity-20 in light, opacity-10 in dark)
- Axes: clean typography with text-secondary color
- Hover highlight: Scale bar slightly (scale-105) + full opacity

**Legend Component:**
- Horizontal gradient bar showing color scale
- 5 labeled breakpoints with vaccination count ranges
- Position: Absolute top-right of map container
- Rounded border, subtle shadow, semi-transparent background

**Data Cards:**
- Summary metrics at top (total vaccinations, average, etc.)
- Rounded-xl cards with surface background
- Icon + number + label layout
- Subtle border (border border-gray-200 dark:border-gray-700)

**Interactive Elements:**
- Smooth transitions: transition-all duration-200 ease-in-out
- Cursor changes: cursor-pointer on interactive elements
- Focus rings: ring-2 ring-primary ring-offset-2 for accessibility

### E. Interaction Patterns

**Hover Synchronization:**
- Map hover → Highlight corresponding chart bar
- Chart hover → Highlight corresponding map state
- Both show tooltip with detailed data

**State Management:**
- Track active/hovered state across components
- Use React context or prop drilling for coordination
- Debounce rapid hover events (100ms)

**Responsive Behavior:**
- Mobile: Stack map above chart, full-width
- Tablet: Side-by-side with adjusted proportions
- Desktop: Optimal 50-50 or 60-40 split (map larger)

---

## Visual Hierarchy

1. **Primary Focus**: SVG Map (largest visual element, gradient draws attention)
2. **Secondary**: Chart Component (complements map data)
3. **Tertiary**: Summary cards, legend, filters
4. **Supporting**: Headers, labels, tooltips

**Visual Weight Distribution:**
- Map: 40% of viewport height on desktop
- Chart: 35% of viewport height
- Summary/controls: Remaining space

---

## Accessibility & Performance

- Ensure all interactive elements are keyboard navigable
- ARIA labels for map regions and chart elements
- High contrast ratios (minimum 4.5:1 for text)
- Smooth animations with reduced motion support
- SVG optimization: Minimal path complexity, reuse definitions
- Lazy load chart library only when needed

---

## Images

**No hero images** - This is a data-focused dashboard where the map and chart visualizations are the primary visual elements. The SVG map itself serves as the main visual anchor.