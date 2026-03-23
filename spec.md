# Vedarix Health Dashboard

## Current State
Project previously contained a prank website. Now rebuilding as a health dashboard.

## Requested Changes (Diff)

### Add
- Full health dashboard UI called "Vedarix"
- Sidebar with logo and navigation: Dashboard, Ask AI, Find Doctors, My Appointments, Medical Records, Prescriptions, Health Monitoring, Settings
- Top bar: Vedarix logo, notifications icon, user name "John", profile dropdown (Profile | Settings | Logout)
- Welcome section: heading "Welcome Back, John 👋", description, "Get Started" button
- Quick Actions cards: Book Appointment, Ask AI Health Agent, Upload Medical Records, Health Monitoring — each with icon, description, action button
- Upcoming Appointments: Dr. Rahul Sharma, Cardiologist, 15 Sept 2026, 10:30 AM — with Join Consultation, Reschedule, Cancel buttons
- AI Health Insights section with recommendation text and "Find Doctor" button
- Medical Records list: Blood Test Report (10 Sept), Prescription (12 Sept), Upload New Record button
- Health Tip card with hydration tip
- Stats section: Total Appointments 12, AI Health Queries 28, Medical Records Stored 15

### Modify
- Nothing (clean rebuild)

### Remove
- All previous prank website content

## Implementation Plan
- Static React frontend dashboard with sidebar layout
- Dark theme matching design preview: near-black bg, blue accents
- Responsive two-column card grid in main content
- No backend needed — all static content
