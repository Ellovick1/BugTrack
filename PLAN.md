# BugTrack: Frontend Development Plan

Project Name: BugTrack
Assessment: ChainDustry Stage 1 Frontend Development
Developer: Ezekiel Elom
Estimated Development Time: 4 - 6 hours

## 1. Project Overview

My plan is to build a simple and user-friendly bug-tracking application called BugTrack.

The purpose of this application is to help users record software bugs, monitor their progress, update their details, and remove bugs that are no longer needed.

I want to make sure the application is easy to navigate, works well on different screen sizes, and saves information even when the browser is refreshed.

## 2. Technologies I Plan to Use

For this project, I plan to use the following technologies:

`React.js`: To build the application's user interface using reusable components and manage updates to the application efficiently.
JavaScript: To handle the application's functionality, including adding, editing, deleting, searching, and filtering bugs.

`HTML (JSX)`: To structure the application's interface within React components.

`CSS`: To style the application and make it responsive across mobile, tablet, and desktop screens.

`LocalStorage`: To save bug information in the browser so that changes are not lost when the page is refreshed.

I chose React.js because it makes it easier to organize the application into smaller, reusable components and manage changes to bug data without reloading the page.

My goal is to keep the application simple, organized, and easy to maintain while meeting all the assessment requirements.

## 3. Data Requirements

I will use the provided bugtrack-starter-data.json file containing the eight initial bugs.

Each bug will have the following information:

ID: A unique identifier for each bug.
Title: A short description of the bug.
Description: More detailed information explaining the bug.
Severity: Low, Medium, or High.
Status: Open, In Progress, or Resolved.
Creation Date: The date the bug was created.

When a new bug is added, the application will automatically generate a unique ID, set its status to Open, and record its creation date.

I will also ensure users cannot change the bug ID or creation date when editing an existing bug.

## 4. Application Layout and Components

I plan to divide the application into sections to make it easy to use.

### A. Header Section

This will display the application name, BugTrack, and a short description of what the application does.

### B. Dashboard Section

This section will display four summary cards:

Total Bugs
Open Bugs
In Progress Bugs
Resolved Bugs

The numbers will automatically update whenever bugs are added, deleted, or their statuses are changed.

### C. Search and Filter Section

I will include a search bar that allows users to find bugs by their titles.

There will also be two dropdown filters:

Severity filter (All, Low, Medium, High)
Status filter (All, Open, In Progress, Resolved)

Users will be able to search and apply both filters at the same time.

### D. Bug List Section

This section will display all the bugs and their important details, including their titles, descriptions, severity, status, and creation dates.

Each bug will also have options to edit or delete it.

### E. Add/Edit Bug Form

I will create a form that allows users to add new bugs or edit existing ones.

The form will include input fields for the bug title, description, and severity.

When editing an existing bug, users will also be able to update its status.

## 5. Adding and Editing Bugs

When adding a bug, I will ensure that:

The title is required and contains between 1 and 100 characters.
The description is required and contains between 1 and 500 characters.
The severity must be Low, Medium, or High.
The bug receives a unique ID.
The default status is Open.

When editing a bug, the existing details will appear in the form so users can make changes.

The application will validate the information before saving the changes.

6. Deleting Bugs

Each bug will have a Delete button.

Before a bug is permanently removed, the application will display a confirmation message asking the user whether they want to proceed.

This will help prevent accidental deletion.

Once a bug is deleted, the bug list and dashboard counts will update automatically.

7. Search and Filtering Logic

I plan to implement a simple search and filtering system using JavaScript.

The search function will check bug titles without considering uppercase or lowercase letters.

For example, searching for "login" should also display bugs containing "Login" or "LOGIN" in their titles.

The severity and status filters will work alongside the search function.

Only bugs that match all selected conditions will be displayed.

If no bugs match the search or filters, the application will display a message such as "No bugs found."

8. Data Storage Strategy

I will use the browser's localStorage to save application data.

When the application opens for the first time, it will load the eight sample bugs from the provided JSON file.

After that, any changes made by the user will be saved in localStorage.

This includes:

Adding new bugs
Editing existing bugs
Updating bug statuses
Deleting bugs

Whenever the page is refreshed, the application will load the saved data instead of resetting to the original sample data.

9. Responsive Design and Accessibility

I want the application to work properly on mobile phones, tablets, and desktop computers.

I will use CSS Flexbox, Grid, and media queries to adjust the layout for different screen sizes.

I will test the application at:

Mobile: 360px
Tablet: 768px
Desktop: 1280px

I will also make sure buttons, input fields, and dropdowns are accessible using a keyboard.

The application should not require users to scroll horizontally to view content.

10. Testing Plan

After implementing the application's features, I will test them to make sure everything works correctly.

My testing will include:

Confirming that the eight sample bugs appear when the application first loads.
Checking that dashboard counts are correct.
Adding a new bug and confirming it appears in the list.
Trying to submit empty or invalid form fields to verify validation.
Editing an existing bug and confirming the changes are saved.
Deleting a bug and checking that confirmation is required.
Searching for bugs using uppercase and lowercase letters.
Combining severity and status filters with search.
Refreshing the page to confirm that saved changes remain available.
Testing the application on mobile, tablet, and desktop screen sizes.
Checking that the main features can be accessed using a keyboard.

I will document the test results and include evidence in my submission.

11. Development Timeline

Since the assessment allows approximately 4–6 hours of actual development across five days, I plan to organize my work as follows:

Day	Planned Activities
Day 1	Review project requirements, prepare PLAN.md, inspect sample data, and set up project files.
Day 2	Build the main layout, bug list, and dashboard summary cards.
Day 3	Implement adding, editing, deleting, and form validation.
Day 4	Implement search, filtering, and localStorage persistence.
Day 5	Complete responsive design, test features, fix bugs, and prepare submission documentation.

I will try to keep the development process organized so that I have enough time to test the application before submission.

12. Expected Outcome

By the end of this project, I expect to have a working BugTrack application that allows users to manage software bugs easily.

The application should be simple, responsive, accessible, and capable of saving bug information locally.

My main focus will be to meet all the required features, write code that I understand, and be able to explain my implementation during the live assessment.

