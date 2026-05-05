# Notebook-to-Reminder App: Revised Product Brief

## Core Idea

This app is for people who plan their day on paper and want those handwritten plans brought into their phone as reminders.

The product is not a full task manager, notes app, calendar, or productivity dashboard. Its main job is simple:

> Write your plan in a notebook. Scan it. Clean it up. Add reminders.

## Product Positioning

**Paper planning, phone reminders.**

Many users still prefer writing their daily plans by hand because it feels natural, focused, and personal. The problem is that paper plans do not follow them through the day. This app bridges that gap by turning a handwritten daily plan into editable reminder-ready tasks.

## Target User

The primary user is someone who writes 1-10 daily plans or tasks in a notebook and wants those tasks to show up on their phone with reminders.

They do not need advanced task management. They need a fast way to move today's handwritten plan into a usable digital reminder flow.

## Main User Flow

1. **Plan on paper**
   The user writes today's tasks in a physical notebook.

2. **Scan the notebook**
   The user opens the app and takes a photo or scan of the handwritten plan.

3. **Extract tasks**
   OCR converts the handwriting into text.

4. **Clean and edit**
   AI lightly cleans messy OCR output into clearer task wording. The user can edit, delete, or reorder tasks.

5. **Set reminders**
   The app suggests reminder times, and the user confirms or changes them.

6. **Save to phone**
   The app creates reminders or local notifications so the user's paper plan follows them through the day.

## Phase 1 Scope

Phase 1 should stay narrow and practical.

- Scan or take a photo of a notebook page.
- Run OCR to extract handwritten task text.
- Show extracted tasks as an editable list.
- Let users add, remove, edit, and reorder tasks.
- Let users set reminder times for tasks.
- Save reminders as phone notifications or reminders.
- Show today's imported plan.

## Phase 1.5 Twist

These features add personality without turning the app into a bloated productivity system.

### Planning Streak

Track consecutive days where the user scans or creates a daily plan.

Example:

- `5-day streak`
- `You planned today`
- `Keep your paper planning habit going`

The streak should be subtle. It supports the habit but should not become the main product.

### AI Task Cleanup

After OCR, AI rewrites messy or shorthand items into clearer reminders.

Examples:

- `call maya abt invoice tmr` -> `Call Maya about the invoice`
- `milk + eggs` -> `Buy milk and eggs`
- `read 20 pgs` -> `Read 20 pages`

The AI should be presented as a helper, not a chatbot.

### AI Time Suggestions

Suggest reminder times based on task wording and common daily patterns.

Examples:

- `Email Maya` -> `9:00 AM`
- `Buy milk` -> `6:00 PM`
- `Read 20 pages` -> `8:30 PM`

Users must always confirm or change suggested times.

## UI Direction

The interface should feel calm, modern, personal, and fast.

Recommended direction:

- Light, minimal base with warm paper-inspired details.
- Strong primary scan action on the home screen.
- Floating bottom navigation for top-level screens.
- Clean editable task rows with large tap targets.
- Reminder time chips for fast selection.
- Small streak card or chip on the home screen.
- Subtle AI cleanup/suggestion indicators.

The app should feel more like a daily planning ritual than a productivity dashboard.

## Key Screens

### Home: Today's Plan

Purpose: Start the daily capture flow and show today's reminder status.

Content:

- `Today's Plan`
- Current date
- Primary action: `Scan notebook`
- Planning streak chip
- Today's imported tasks or empty state
- Floating bottom nav: `Today`, `Scan`, `Plans`

### Scan / Preview

Purpose: Capture the notebook page clearly.

Content:

- Camera or photo preview
- Crop boundaries
- Retake option
- Primary action: `Extract tasks` or `Clean up with AI`

### Review Tasks

Purpose: Confirm OCR output before reminders are created.

Content:

- Header: `AI cleaned your plan`
- Editable task rows
- Delete and reorder controls
- Optional AI cleanup chip
- Primary action: `Set reminders`

### Reminder Setup

Purpose: Quickly assign reminder times to each task.

Content:

- Task list with suggested time chips
- Common quick times: `Morning`, `Afternoon`, `Evening`
- Custom time option
- Primary action: `Add reminders`

## What To Avoid

Avoid features that make the app feel like a full productivity suite.

- Project management
- Kanban boards
- Team collaboration
- Analytics dashboards
- Complex calendars
- Social features
- Chatbot-first AI
- Heavy gamification
- Finance-style charts or cards
- Too many tabs or settings

## Product Principle

If a feature does not help the user turn today's handwritten plan into reminders faster, it should wait.

The app wins if a user can scan a notebook page, clean up 1-10 tasks, and add reminders in under one minute.
