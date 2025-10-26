# Student Attendance Management Application - Design Guidelines

## Design Approach

**Selected Framework:** Material Design-inspired dashboard system, drawing inspiration from modern productivity tools like Linear, Notion, and administrative platforms like Google Classroom.

**Rationale:** This is a data-intensive utility application requiring efficient workflows, clear information hierarchy, and intuitive data visualization. The design prioritizes usability, scannability, and quick task completion over visual flair.

## Typography System

**Font Stack:** Inter (via Google Fonts CDN) for all text
- Page Headers: text-3xl md:text-4xl, font-bold
- Section Titles: text-xl md:text-2xl, font-semibold
- Card Headers: text-lg, font-semibold
- Body Text: text-base, font-normal
- Labels/Metadata: text-sm, font-medium
- Captions/Helper Text: text-xs, font-normal

## Layout & Spacing System

**Tailwind Spacing Units:** Consistent use of 2, 4, 6, 8, 12, and 16 for spacing
- Component padding: p-4 to p-8
- Section spacing: space-y-6 to space-y-8
- Card gaps: gap-4 to gap-6
- Page containers: max-w-7xl mx-auto px-4 md:px-6

**Grid Strategy:**
- Dashboard: 3-column grid (lg:grid-cols-3) for stat cards
- Student list: 2-column (md:grid-cols-2) on tablets, single on mobile
- Attendance table: Full-width responsive tables with horizontal scroll on mobile

## Core Components

### Navigation
**Top Navigation Bar:**
- Fixed header with h-16
- Logo/brand on left, navigation items center, user profile right
- Shadow elevation for depth
- Icons from Heroicons (via CDN)

**Sidebar (Desktop):**
- Fixed left sidebar, w-64
- Collapsible to icon-only view (w-16)
- Navigation items with icons + labels
- Active state with subtle background
- Hidden on mobile, replaced with bottom sheet navigation

### Dashboard Cards
**Stat Cards:**
- Elevated cards with rounded-lg, p-6
- Icon in top-left (h-10 w-10)
- Large number display (text-3xl, font-bold)
- Descriptive label below (text-sm)
- Trend indicator (up/down arrow with percentage)

**Quick Action Cards:**
- Grid layout with hover elevation
- Icon-first design
- Call-to-action text
- Subtle border, rounded corners

### Data Tables
**Attendance Tables:**
- Full-width with sticky header
- Alternating row backgrounds for scannability
- Fixed left column (student name) on horizontal scroll
- Status badges (Present/Absent/Late) with distinct visual treatment
- Row actions on hover (right-aligned icons)
- Pagination footer with items-per-page selector

### Forms
**Input Fields:**
- Floating labels for all text inputs
- Clear focus states with border emphasis
- Helper text below fields (text-sm)
- Error states with icon + message
- Grouped related fields with space-y-4

**Buttons:**
- Primary: px-6 py-2.5, rounded-md, font-medium
- Secondary: Outlined variant with border-2
- Icon buttons: p-2, rounded-full for actions
- Button groups with gap-2

### Status Indicators
**Attendance Status Badges:**
- Pill-shaped (rounded-full), px-3 py-1
- Text in uppercase (text-xs, font-semibold, tracking-wide)
- Icons prefixing text for quick scanning
- Consistent sizing across all contexts

### Modals & Overlays
**Modal Dialogs:**
- Centered overlay with backdrop blur
- Max-width constraint (max-w-2xl)
- Header with title + close button
- Content area with p-6
- Footer with action buttons (right-aligned)

**Toast Notifications:**
- Top-right positioned (fixed, top-4, right-4)
- Auto-dismiss after 3-5 seconds
- Icon + message + close button
- Slide-in animation

## Page Layouts

### Dashboard Page
- Hero stats section: 3-column grid of key metrics (total students, present today, attendance rate)
- Recent activity feed: 2-column layout (recent attendance + upcoming classes)
- Quick actions: Prominent "Mark Attendance" button
- Charts section: Attendance trends over time (line chart)

### Student Management Page
- Search bar with filters (grade, class, status)
- Grid/List toggle view
- Student cards in grid: Avatar, name, student ID, class, attendance rate
- Bulk actions toolbar when items selected

### Attendance Marking Page
- Class selector dropdown at top
- Date picker with today as default
- Student list with large, easy-to-tap status buttons
- Sticky "Submit Attendance" button at bottom
- Progress indicator showing marked/total students

### Reports Page
- Filter panel on left (date range, class, student)
- Export options (PDF, CSV) in header
- Main content: Tables and charts
- Print-optimized layout option

## Iconography

**Icon Library:** Heroicons (via CDN)
- Navigation: outline variant
- Actions: solid variant for primary, outline for secondary
- Status indicators: solid with badge positioning
- Size consistency: h-5 w-5 for inline, h-6 w-6 for standalone

## Responsive Behavior

**Breakpoints:**
- Mobile: base to md (< 768px) - Single column, bottom nav
- Tablet: md to lg (768px - 1024px) - 2-column grids, sidebar overlay
- Desktop: lg+ (> 1024px) - Full sidebar, 3-column grids

**Mobile Optimizations:**
- Bottom navigation bar (fixed)
- Simplified tables with accordion rows
- Floating action button for primary actions
- Swipe gestures for status changes

## Accessibility

- Semantic HTML throughout (nav, main, article, aside)
- ARIA labels for icon-only buttons
- Keyboard navigation support (Tab, Enter, Escape)
- Focus indicators on all interactive elements
- Minimum touch target size: 44x44px
- Color is never the only status indicator

## Animation Principles

**Minimal, Purposeful Motion:**
- Page transitions: None (instant navigation)
- Modal entry: Fade + slight scale (duration-200)
- Toast notifications: Slide from right (duration-300)
- Hover states: Immediate feedback, no transitions
- Loading states: Subtle spinner or skeleton screens

## Component Hierarchy

1. Primary actions: Elevated buttons, high contrast
2. Secondary actions: Outlined or ghost buttons
3. Tertiary actions: Icon buttons or links
4. Data presentation: Cards > Tables > Lists
5. Feedback: Toast > Inline message > Modal

This design system creates a professional, efficient interface optimized for daily administrative tasks while maintaining clarity and ease of use across all user roles.