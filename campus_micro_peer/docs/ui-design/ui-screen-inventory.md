
# UI/UX Screen Inventory for Figma

This is a screen checklist and design brief. Create the actual editable frames in Figma and paste the Figma URL into Jira.

## Shared design system
- Define primary/secondary colors, typography, spacing, button styles, form fields, cards, status chips and responsive breakpoints.
- Provide desktop web and mobile layouts.
- Include loading, empty, validation-error and success states.
- Ensure keyboard accessibility, contrast and clear labels.

## SCRUM-15: Authentication
1. Login: university email, password, show/hide password, forgot password, register link.
2. Registration: full name, email, password, confirm password, semester selection.
3. Semester selection: Semester 1–8.
4. Validation/error states: invalid email, weak password, mismatched password, duplicate account.

## SCRUM-16: Dashboard
1. Header: logo, search, notifications, profile.
2. Welcome card: student name and current semester.
3. Eight-semester navigation.
4. Recent learning materials.
5. Open tutoring requests.
6. Study groups.
7. Quick actions: upload material, request help, create group.

## SCRUM-17: Learning materials
1. Semester overview.
2. Material library with search, module/type filters and pagination.
3. Material details.
4. Upload material form.
5. Upload success/error state.
Show a clear note: students can browse all semesters but upload only to their registered semester.

## SCRUM-18: Tutoring and groups
1. Tutoring request feed.
2. Create tutoring request form.
3. Tutoring request details.
4. Offer help form with proposed date/time and session type.
5. Requester's offer list and accept/decline action.
6. Confirmed session details.
7. Study group list.
8. Create group form.
9. Group details and member list.
10. Join/request-to-join state.

## Navigation suggestion
Dashboard | Semesters & Materials | Tutoring Help | Study Groups | Notifications | Profile

## Figma handoff
Use consistent component names and include a prototype link demonstrating:
- Registration → semester selection → dashboard
- Dashboard → semester → material details
- Create tutoring request → receive offer → accept → session
- Browse groups → group details → join
