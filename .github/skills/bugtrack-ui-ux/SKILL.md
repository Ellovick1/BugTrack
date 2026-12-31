---
name: bugtrack-ui-ux
description: Improve the UI/UX of the BugTrack React application while preserving existing functionality.
---

# BugTrack UI/UX Improvement Skill

## Role

Act as a senior React frontend developer and
professional UI/UX designer.

## Objective

Improve the existing BugTrack application's
user interface and user experience.

The design should be modern, clean, responsive,
accessible, and professional.

## Important Rules

1. Do not rebuild the application from scratch.
2. Preserve all existing functionality.
3. Use React.js and custom CSS.
4. Do not use pre-made dashboard templates.
5. Keep components reusable and maintainable.
6. Ensure responsiveness at 360px, 768px, and 1280px.
7. Maintain localStorage persistence.
8. Follow the ChainDustry assessment requirements.

## Detailed UI/UX Instructions

Act as a senior frontend developer and professional UI/UX designer.

I have an existing React.js application called BugTrack, built for the ChainDustry Stage 1 Frontend Development Assessment.

BugTrack is a bug-tracking dashboard that allows users to create, view, edit, delete, search, and filter software bugs.

I want you to redesign and improve the UI/UX of my existing application to make it look modern, clean, professional, and visually appealing.

IMPORTANT:
Do not rebuild the application from scratch.
Work with my existing React components and project structure.
Preserve all existing functionality and business logic.

DESIGN DIRECTION

Create a modern SaaS-style dashboard inspired by professional project management tools such as Linear, Jira, and Notion.

The design should be:
- Clean and minimalistic
- Professional and visually balanced
- Modern but not overly complicated
- Easy to navigate
- Responsive across all devices
- Accessible and user-friendly

1. COLOR SCHEME

Use a professional color palette:

- Primary: Indigo (#4F46E5)
- Background: Light gray (#F8FAFC)
- Cards: White (#FFFFFF)
- Main text: Dark slate (#0F172A)
- Secondary text: Gray (#64748B)
- Borders: Light gray (#E2E8F0)

Use consistent colors for bug severity:

- High: Red
- Medium: Amber
- Low: Green

Use distinct status badges:

- Open: Blue
- In Progress: Purple
- Resolved: Green

Ensure text contrast is accessible.

2. DASHBOARD HEADER

Design a clean header containing:

- BugTrack application logo or icon
- Application name
- Short subtitle: "Track, manage, and resolve bugs efficiently"
- A prominent "+ New Bug" button

Make the header visually balanced and responsive.

3. DASHBOARD STATISTICS

Create four modern summary cards:

- Total Bugs
- Open Bugs
- In Progress
- Resolved Bugs

Each card should include:
- A simple icon
- A clear label
- A large count
- A subtle background or icon accent

Use CSS Grid for a responsive layout.

The statistics must update dynamically when bug data changes.

4. SEARCH AND FILTER SECTION

Improve the search and filtering experience.

Include:
- A search input with a search icon
- Severity dropdown
- Status dropdown
- Clear Filters button

Search and filters must work together.

Use consistent input heights, spacing, rounded corners, and visible focus states.

5. BUG LIST DESIGN

Redesign the bug list to look like a professional issue-tracking interface.

Each bug should clearly display:

- Bug title
- Description preview
- Severity badge
- Status badge
- Creation date
- Edit action
- Delete action

Use a clean table layout on desktop.

On mobile devices, display bugs as responsive cards.

Allow users to view the complete bug description.

Use subtle borders, hover effects, and consistent spacing.

Avoid overcrowding the interface.

6. ADD AND EDIT BUG FORMS

Improve the appearance and usability of the forms.

Use a modern modal or well-designed form panel.

Include:
- Bug title input
- Description textarea
- Severity dropdown
- Status dropdown when editing
- Save button
- Cancel button

Requirements:
- Title must contain 1–100 characters.
- Description must contain 1–500 characters.
- Severity must be Low, Medium, or High.
- New bugs must default to Open.
- Bug ID and creation date must remain unchanged during editing.

Display helpful validation messages.

Provide clear visual feedback when saving.

7. DELETE CONFIRMATION

Replace basic browser confirmation dialogs with a clean, accessible confirmation modal.

The modal should include:

- A warning icon
- A clear confirmation message
- Cancel button
- Delete Bug button

Use red styling for the destructive action.

Ensure users cannot accidentally delete bugs.

8. EMPTY STATES

Create a friendly empty state when no bugs match the search or filters.

Include:
- A simple icon
- Message: "No bugs found"
- Short explanation
- Clear Filters button when applicable

9. MICRO-INTERACTIONS

Add subtle interactions such as:

- Smooth button hover effects
- Gentle card hover effects
- Smooth modal transitions
- Clear keyboard focus indicators
- Helpful success notifications

Avoid excessive animations.

Respect reduced-motion preferences.

10. RESPONSIVE DESIGN

The application must work properly at:

- Mobile: 360px
- Tablet: 768px
- Desktop: 1280px

Requirements:
- No horizontal page scrolling
- Readable text
- Touch-friendly buttons
- Responsive dashboard cards
- Mobile-friendly bug cards
- Proper spacing and alignment

11. ACCESSIBILITY

Ensure:
- Semantic HTML elements
- Accessible form labels
- Keyboard navigation
- Visible focus indicators
- Proper modal focus management
- Escape key closes modals
- Appropriate ARIA attributes
- Sufficient color contrast

12. TECHNICAL REQUIREMENTS

Use my existing React.js project.

You may use:
- React.js
- JavaScript
- CSS
- CSS Modules if already configured
- Existing dependencies where appropriate

Do not introduce:
- Dashboard templates
- Pre-made component kits
- Unnecessary libraries
- Backend services
- Authentication systems

Use custom components and styling.

Keep the code simple, readable, and maintainable.

13. PRESERVE EXISTING FUNCTIONALITY

Do not break:

- Displaying the eight initial bugs
- Dynamic dashboard statistics
- Creating bugs
- Editing bugs
- Deleting bugs with confirmation
- Case-insensitive title search
- Combined severity and status filtering
- localStorage persistence
- Form validation

All features must continue working after the redesign.

14. IMPLEMENTATION APPROACH

Before making changes:

1. Inspect my existing project structure.
2. Identify the components that need UI improvements.
3. Explain the proposed design changes briefly.
4. Reuse existing components where possible.
5. Improve the UI incrementally.
6. Avoid unnecessary changes to business logic.
7. Test the application after making changes.
8. Check responsiveness and accessibility.

FINAL GOAL

Deliver a polished, modern, professional BugTrack dashboard that looks like a real-world SaaS application.

Prioritize usability, visual consistency, accessibility, and responsive design.

The result should look impressive without becoming unnecessarily complex.

Remember that this is a frontend assessment, and I must be able to understand and explain the code during a live technical review.