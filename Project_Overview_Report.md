# Child Vaccination Tracker - Project Overview Report

## 1. Introduction
The **Child Vaccination Tracker** is a full-stack mobile application designed to bridge the gap between parents and hospitals for scheduling, tracking, and managing child vaccinations. 

## 2. Technology Stack
*   **Frontend**: React Native, Expo, Expo Router (file-based routing), Tailwind (or specific UI components), Axios for API communication.
*   **Backend**: Node.js, Express.js.
*   **Database**: MongoDB (via Mongoose ODM).
*   **Authentication**: JWT (JSON Web Tokens) with Bcrypt for password hashing.
*   **Automation**: `node-cron` for scheduled background tasks.
*   **Email Services**: `nodemailer` for automated email notifications.

## 3. Architecture & Project Structure
The project is divided into two distinct repositories/folders:

### 3.1. Client (`/client`)
Built with modern React Native and Expo standards, utilizing standard Expo file-based routing.
*   **`app/`**: Contains the core routing and screens.
    *   **`auth/`**: Separate login and registration flows for Parents and Hospitals.
    *   **`(tabs)/`**: The authenticated core shell, containing contextual dashboards (`parent-dashboard`, `hospital-dashboard`), `explore` for finding hospitals, and `history`.
    *   **`child/`**: Screens for managing a child's profile (`add-child`, `edit-child`, `child-profile`, `vaccination-schedule`).
    *   **`appointment/`**: Screens for handling vaccination visits (`book-appointment`, `reschedule`, and dynamic appointment details `[id]`).

### 3.2. Server (`/server`)
A robust Node.js backend following MVC-like patterns (Models, Routes, Controllers).
*   **`models/`**: Mongoose schemas defining the data layer structure.
*   **`routes/`**: API endpoint definitions categorized by domain (`parentAuth`, `hospitalAuth`, `child`, `appointment`, `admin`).
*   **`controllers/`**: Logic tying the routes to the database.
*   **`utils/`**: Helper services like `cronJobs.js` (for automated background processing) and `emailService.js` (for SMTP emails).

## 4. Main Data Models & Database Schema

### 4.1. Parent
*   **Role**: Manages children and books appointments.
*   **Fields**: Name, email, phone, hashed password, address, and an array referencing their linked `Child` IDs.

### 4.2. Hospital
*   **Role**: Accepts appointments and administers vaccinations.
*   **Fields**: Name, email, phone, hashed password, registration number, address, 2dsphere location coordinates for geographical queries, operating hours, and facilities.

### 4.3. Child
*   **Role**: The central subject of the schedule.
*   **Fields**: Custom `childId`, parent reference, mandatory details (First Name, Last Name, DOB, Gender, Birth Weight, Birth Height, Blood Group), and optional medical history (Allergies, Medical Conditions, Notes).

### 4.4. Appointment
*   **Role**: The transaction linking a Parent, Child, Hospital, and a specific Vaccine.
*   **Fields**: unique `appointmentId`, references to (Child, Parent, Hospital), `vaccineId` & `vaccineName`, `appointmentDate`, `appointmentTime`.
*   **Status Lifecycle**: `Pending` -> `Confirmed` -> `Completed` (or `Rescheduled`/`Cancelled`). Tracks completion dates and cancellation/reschedule reasons.

## 5. End-to-End User Flow

### 5.1. Authentication & Onboarding Flow
1. **User Types**: Users launch the app and choose whether they are a Parent or a Hospital staff member.
2. **Registration**: 
   * Parents provide standard contact details.
   * Hospitals provide contact details plus verification info (registration numbers and location data).
3. **Login**: Authenticated via JWT which is then stored securely on the device.

### 5.2. Parent Flow
1. **Dashboard**: Parent sees an overview of upcoming appointments and their linked children.
2. **Child Management**: The parent adds a child by providing birth stats and medical details.
3. **Browsing**: Parents use the `Explore` tab to find verified hospitals using geographic/text search.
4. **Booking an Appointment**: 
   * Parent selects a hospital.
   * Parent selects the child needing the vaccine.
   * Parent picks the specific vaccine from the scheduled timeline and selects an available date/time slot.
5. **Managing Appointments**: A parent can view the appointment in their history, or choose to *reschedule* or *cancel* before the due date.

### 5.3. Hospital Flow
1. **Dashboard**: Hospital staff can view all incoming appointments for the day/upcoming week.
2. **Appointment Processing**: Hospitals can accept `Pending` appointments (changing status to `Confirmed`).
3. **Execution**: Post-vaccination, the hospital updates the status to `Completed`, logging the completed date for the child's permanent record.

## 6. Real-Time Interactions & Automation
*   **Cron Jobs**: Located in `server/utils/cronJobs.js`. Scheduled to run daily at 8:00 AM IST.
*   **24-Hour Reminders**: The system automatically queries `Appointment` records that are `Pending` or `Confirmed` happening exactly the next day and fires an email payload to the corresponding Parent using `nodemailer`. It tracks `reminderSent: true` to prevent duplicates.
*   **Email Confirmations**: Automated emails happen upon successful booking, status changes (i.e., a hospital confirms or cancels), and the 24-hr reminder.

## 7. Next Steps for Broad Analysis
To extend this report within ChatGPT, focus on:
1. Identifying potential scaling optimizations out of the monolithic Express DB layer structure.
2. Formulating a test plan for the automated Cron Reminders.
3. Reviewing the security of standard Email/Password authentication in the medical data context.
