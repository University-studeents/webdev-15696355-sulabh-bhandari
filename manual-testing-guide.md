# Manual accessibility and usability test guide

This is a test procedure, not test evidence. Leave observations blank until a real session has taken place. Follow your course's ethics and consent requirements. Do not collect names, contact details, health histories or other identifying/sensitive information. Use fictional form values only.

## Screen-reader check (Windows Narrator + Edge)

1. Start Windows Narrator with `Ctrl+Windows+Enter`, then open the site in Edge.
2. Use `Ctrl+Home`, then Tab through the opening controls. Confirm the skip link is announced and moves focus to the main content when activated.
3. Use heading navigation to review the page hierarchy; check the header, navigation, main content, sections and footer are discoverable.
4. Navigate to Services. Confirm the search field has a useful label and category filters announce their names and pressed states after selection.
5. Navigate to Events. Open an event registration dialog. Confirm the dialog title, event name, labelled fields, required state and close control are announced.
6. Submit the booking form with missing or malformed values. Confirm the relevant field and error text are announced. Correct the values using fictional data and submit; confirm the local-demo status is announced.
7. Close the dialog with Escape. Check focus returns to the event's Register button.
8. Repeat validation and status checks for the contact and feedback forms, including the feedback rating group.
9. Record the browser, Narrator version if available, date, any unexpected announcement/focus behavior, and whether the issue could be repeated. Do not claim WCAG conformance based on this check alone.

## Participant usability session

Use your course's required recruitment and consent process. Ask participants to use a device or assistive technology they normally use, where possible. Do not coach them through tasks unless they ask; if help is needed, record that the task required assistance. Do not ask participants to disclose personal wellbeing experiences.

### Neutral facilitator introduction

“We are evaluating this fictional website, not you. The forms and services are demonstrations. Please use fictional information only. You can stop at any point. As you try the tasks, please say what you expect and what you are looking for. I will not record your name or contact details.”

### Tasks

1. Find a local service related to mental wellbeing.
2. Find an event involving creative activities and open its registration form.
3. Find out what happens to information entered in this prototype.
4. Send a fictional general enquiry, and describe whether the confirmation makes it clear what happened.
5. Find the feedback form and submit a fictional rating and comment.

### Record after each task

| Task | Completed without help? | Where did the participant hesitate or go next? | Exact comment (optional, anonymous) | Issue to investigate |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

Record only what was observed in the session. Do not convert a single participant's experience into a general claim. Store any notes according to your course's requirements and remove them when no longer needed.

## After testing

- Fix reproducible barriers and retest the affected task.
- Keep anonymized notes separate from this code repository unless your course requires them here.
- Report the number and characteristics of participants only if genuinely collected and permitted by your course.
- Do not describe this guide, automated scans or browser accessibility-tree inspection as completed participant or screen-reader testing.
