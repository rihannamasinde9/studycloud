# Study Cloud Design Guidelines

## Design Approach

**Reference-Based:** Drawing inspiration from modern productivity apps like Notion (for customization) and Duolingo (for streak/gamification), combined with the existing glassmorphic aesthetic.

## Core Design Principles

1. **Glassmorphic Continuity:** Maintain the existing frosted glass aesthetic with blur effects, semi-transparent cards, and gradient overlays
2. **Personal Achievement Focus:** All progress indicators are individual and motivational, not competitive
3. **Smooth Onboarding:** First-time experience should feel welcoming and effortless

---

## Layout System

**Spacing Scale:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, and 24 for consistent rhythm
- Small gaps: gap-2, gap-4
- Card padding: p-6, p-8
- Section spacing: py-12, py-16, py-20

---

## Typography

**Font Family:** Poppins (maintain existing)
- Headers: 700 weight, 2.5rem to 3rem
- Subheaders: 600 weight, 1.3rem to 1.8rem
- Body: 400 weight, 1rem
- Small text/labels: 500 weight, 0.9rem

**Hierarchy:**
- Welcome screen title: 3rem, 700 weight, centered
- Card titles: 1.3rem, 600 weight
- Timer display: 4rem, 700 weight, tabular numbers
- Points display: 2.5rem, 700 weight

---

## Component Library

### A. Onboarding Flow (New)

**Welcome Screen:**
- Full viewport height, vertically scrollable
- Centered content with max-width of 600px
- Large animated logo or app icon at top
- Welcome headline with gradient text effect
- Subtitle tagline below
- Large "Get Started" button (rounded-full, gradient background)

**Goal Setting Screen:**
- Card-based layout with glassmorphic background
- Title: "Set Your Streak Goal"
- Large number selector or slider (7, 14, 21, 30 days options)
- Visual preview showing selected streak target
- "Continue" button at bottom

**Subject Selection Screen:**
- Title: "Choose Your Subjects"
- Grid of default subject cards: Math, Literature, Personal Statement
- Each card with icon, subject name, selectable state (border glow when selected)
- "Add Custom Subject" button with plus icon
- Input field appears inline when adding custom subject
- Selected subjects show checkmark overlay
- "Complete Setup" button at bottom

**Flow Navigation:**
- Smooth scroll transitions between sections
- Progress indicators (dots or step numbers) showing 3 steps
- Can't proceed to next step without selection

### B. Main Dashboard (Existing, Enhanced)

**Ranking Display Card:**
- Current rank badge (large, prominent, gradient background)
- Rank name and icon (Bronze/Silver/Gold/Ruby badges with distinct colors)
- Progress bar showing days toward next rank
- Text: "X days until [Next Rank]"
- Clickable to open rank modal

**Rank Details Modal (New):**
- Semi-transparent overlay backdrop
- Centered card showing all ranks vertically
- Each rank displays: Badge icon, Name, Required days
- Current rank highlighted with glow effect
- Locked ranks shown with reduced opacity
- Close button in top corner

**Timer Card:**
- Circular progress ring (200px diameter)
- Timer display in center
- Subject dropdown below timer
- Start/Pause/Reset buttons with icons
- Points earned preview text

**Points & Rewards Card:**
- Large points value with coin icon
- "Earn More" and "Redeem" action buttons
- Rewards grid below (scrollable, 200px items)
- Each reward: Icon, name, cost, redeem state

**History Card:**
- Scrollable list of sessions
- Each entry: Date, subject, duration, points earned
- Subtle separator lines between entries

### C. Navigation & Controls

**Buttons:**
- Primary: Rounded-full, gradient background (purple to pink), white text, shadow
- Secondary: Glassmorphic background, white text, border
- Success: Solid green, white text
- Hover states: Slight lift (translateY -2px), enhanced shadow
- Icons paired with text where appropriate

**Inputs:**
- Rounded corners (10px radius)
- Glassmorphic background (semi-transparent white)
- White text, white placeholder
- Focus state: Primary gradient border with glow effect

### D. Animations & Interactions

**Minimal Motion:**
- Card hover: Subtle lift (5px) with shadow enhancement
- Button press: Brief scale down to 0.98
- Points earned: Scale pulse animation (1.0 → 1.3 → 1.0)
- Rank achievement: Confetti burst (brief, celebratory)
- Screen transitions: Smooth fade or slide (300-500ms)

**No continuous animations** - keep interface calm and focused

---

## Images

**Hero/Onboarding Background:**
- Fixed background image with low opacity (0.2) covering entire viewport
- Abstract study/education themed imagery (books, desk setup, minimalist workspace)
- Blur effect to prevent distraction from foreground content

**Subject Icons:**
- Use Font Awesome or Heroicons via CDN
- Math: Calculator or function symbol
- Literature: Book or quill
- Personal Statement: Document or edit icon
- Custom subjects: Default notebook or folder icon

**Rank Badges:**
- Use icon fonts with appropriate colors:
  - Bronze: Amber/orange gradient
  - Silver: Gray/white gradient  
  - Gold: Yellow/gold gradient
  - Ruby: Red/pink gradient
  - Higher ranks: Emerald (green), Diamond (cyan), etc.

---

## Visual Consistency Notes

- Maintain gradient overlays throughout (purple to violet base)
- All cards use glassmorphic treatment (blur, semi-transparency, subtle border)
- Consistent shadow depth: 0 8px 32px rgba(0,0,0,0.1) for cards
- Keep existing notification toast system for feedback
- Progress indicators always show clear visual feedback
- Empty states (no history yet) show helpful placeholder messages

---

## Accessibility

- All interactive elements have min 44px touch targets
- Focus states visible on all inputs and buttons
- Labels clearly associated with form controls
- Sufficient contrast ratios maintained despite glassmorphic backgrounds
- Screen reader text for icon-only buttons