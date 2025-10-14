# NxLearn Design Guidelines

## Design Approach: Modern SaaS Dashboard System
**Selected Framework:** Linear + Material Design 3 hybrid  
**Rationale:** Enterprise learning platform requiring clean information hierarchy, efficient workflows, and professional aesthetics coherent with NXG suite identity.

**Core Principles:**
- Data clarity over decoration
- Efficient task completion flows
- Consistent visual language across NXG suite
- Professional yet approachable interface

---

## Color Palette

### Light Mode
- **Primary Brand:** 236 72% 56% (vibrant blue for NXG identity)
- **Primary Hover:** 236 72% 48%
- **Secondary:** 262 52% 47% (purple accent for learning context)
- **Background Base:** 0 0% 100%
- **Background Elevated:** 220 13% 97%
- **Background Subtle:** 220 13% 95%
- **Border Default:** 220 13% 91%
- **Text Primary:** 222 47% 11%
- **Text Secondary:** 215 16% 47%
- **Success:** 142 71% 45%
- **Warning:** 38 92% 50%
- **Error:** 0 84% 60%

### Dark Mode
- **Primary Brand:** 236 72% 60%
- **Primary Hover:** 236 72% 68%
- **Secondary:** 262 52% 55%
- **Background Base:** 222 47% 11%
- **Background Elevated:** 217 33% 17%
- **Background Subtle:** 215 28% 14%
- **Border Default:** 217 19% 27%
- **Text Primary:** 210 40% 98%
- **Text Secondary:** 215 20% 65%
- **Success:** 142 71% 45%
- **Warning:** 38 92% 50%
- **Error:** 0 84% 60%

---

## Typography

**Font Stack:**
- **Primary:** 'Inter', system-ui, sans-serif (via Google Fonts)
- **Monospace:** 'JetBrains Mono', monospace (for code/data)

**Scale:**
- **Display (Dashboard Headers):** text-3xl md:text-4xl, font-bold, tracking-tight
- **H1 (Page Titles):** text-2xl md:text-3xl, font-semibold
- **H2 (Section Headers):** text-xl md:text-2xl, font-semibold
- **H3 (Card Titles):** text-lg font-medium
- **Body Large:** text-base font-normal
- **Body:** text-sm font-normal
- **Caption:** text-xs font-medium, text-secondary

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16  
- **Micro spacing:** p-2, gap-2 (within components)
- **Standard spacing:** p-4, gap-4 (between elements)
- **Section spacing:** p-6, py-8 (cards, containers)
- **Layout spacing:** p-8, gap-12 (major sections)

**Grid Structure:**
- **Sidebar:** w-64 (256px) fixed on desktop
- **Main Content:** flex-1 with max-w-7xl centered
- **Cards/Modules:** Grid system - grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Dashboard Widgets:** grid-cols-1 md:grid-cols-2 xl:grid-cols-4

---

## Component Library

### Navigation
- **Sidebar:** Fixed left navigation with collapsible sections, active state with subtle left border accent
- **Top Bar:** Breadcrumb navigation + user profile + notifications (h-16)
- **Mobile:** Slide-out drawer with overlay

### Data Display
- **Tables:** Striped rows, hover states, sortable headers, sticky header on scroll
- **Cards:** Elevated surfaces (shadow-sm), rounded-lg borders, subtle hover lift
- **Statistics Widgets:** Large number displays with trend indicators and sparklines
- **Progress Indicators:** Linear progress bars with percentage labels, circular progress for course completion

### Forms & Input
- **Input Fields:** Consistent height (h-10), focus ring in primary color, floating labels optional
- **Select Dropdowns:** Native styling enhanced with Headless UI for consistency
- **File Upload:** Drag-drop zones with visual feedback and preview thumbnails
- **Rich Text Editor:** Toolbar with common formatting options for course content

### Course Components
- **Video Player:** Custom controls, playback speed, transcript toggle, progress tracking
- **Quiz Interface:** Question cards with radio/checkbox inputs, immediate feedback on submission
- **Certificate Display:** PDF preview with download/share actions
- **Course Card:** Thumbnail, title, progress bar, assigned date, action buttons

### Feedback Elements
- **Toasts:** Top-right notifications with icons, auto-dismiss
- **Modals:** Centered overlays with backdrop blur, max-w-2xl
- **Loading States:** Skeleton screens for data-heavy components, spinner for actions

---

## Dashboard Layouts

### Admin Dashboard
- 4-column stats grid (courses created, active users, completion rate, avg score)
- Recent activity feed (2/3 width) + quick actions sidebar (1/3 width)
- Course management table with inline actions

### Employee Portal
- Hero section with greeting and next course to complete
- Assigned courses grid (3 columns) with progress indicators
- Completed courses archive with certificate access

### Course Builder
- Two-panel layout: content tree (1/3) + editor workspace (2/3)
- Floating toolbar for adding videos, PDFs, quiz questions
- Live preview toggle

---

## Interactions

**Hover States:** Subtle opacity changes (hover:opacity-90) for interactive elements, scale-105 for cards  
**Active States:** Scale-95 for buttons, slight darken for backgrounds  
**Transitions:** transition-all duration-200 for smooth interactions  
**Focus:** 2px ring in primary color with offset for accessibility

**Animations (minimal):**
- Slide-in for sidebar/modals: translate-x animations
- Fade-in for content loading: opacity transitions
- Progress bar fills: width transitions with ease-out

---

## Accessibility
- WCAG AA contrast ratios maintained in both modes
- Keyboard navigation support with visible focus indicators
- ARIA labels for all interactive elements
- Alt text for images and icons
- Form validation with clear error messaging