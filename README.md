# Trello-Pro

A collaborative, real-time Kanban project management mobile application built with **React Native (Expo SDK)**, **JavaScript**, and **Firebase**. Trello-Pro enables teams to create boards, manage tasks across workflow stages, assign members, and enforce Role-Based Access Control (RBAC) with instant real-time synchronization.

---

## Overview

Trello-Pro brings Kanban workflows to mobile devices with live state updates across all connected team members. Users can create and switch between project boards, move tasks through workflow columns (**Backlog**, **In Progress**, **Completed**), assign work to board members, and control access based on member roles.

---

## Tech Stack

- **Frontend Framework:** React Native via [Expo SDK](https://expo.dev/)
- **Language:** JavaScript
- **Backend-as-a-Service:** [Firebase](https://firebase.google.com/)
  - **Firebase Authentication:** User registration, sign-in, and session management
  - **Firebase Realtime Database:** Real-time data storage and active listener synchronization

---

## Key Features

### Project Management
- **Project Creation:** Create new Kanban project boards by defining a project title.
- **Workspace Switching:** View and switch between owned boards and boards shared via invitation.

### Kanban Board & Task Operations
- **Task Generation:** Create task cards with titles and task details.
- **Task Assignment:** Assign tasks to registered members of the active board.
- **Workflow Status Updates:** Move tasks across workflow states including **Backlog**, **In Progress**, and **Completed**.

### Collaboration & Real-Time Sync
- **Board Invitations:** Invite and add team members to project boards.
- **Real-Time Data Sync:** Active database listeners broadcast task, status, and board updates immediately without manual refreshes.

---

## User Roles & Permissions (RBAC)

Trello-Pro enforces role-based permissions per project board:

| Feature / Action | Admin | Editor | Viewer |
| :--- | :---: | :---: | :---: |
| **View Board & Tasks** | Yes | Yes | Yes |
| **Create & Edit Tasks** | Yes | Yes | No |
| **Change Task Status** | Yes | Yes | No |
| **Assign Tasks** | Yes | Yes | No |
| **Invite / Add Users to Board** | Yes | No | No |

---

## Architecture & Data Modeling

### System Architecture
Trello-Pro uses a direct client-to-backend model where the React Native app communicates with Firebase Authentication and Firebase Realtime Database. Firebase Security Rules validate incoming read/write requests against the user's assigned role before permitting changes.

### Data Models
- **Users:** User IDs, email addresses, and display names.
- **Projects:** Unique project IDs, board names, creation timestamps, and owner metadata.
- **Project Members:** Role mappings (`Admin`, `Editor`, or `Viewer`) linking users to specific projects.
- **Tasks:** Task records containing project ID, title, description, workflow column status, and assigned user ID.

---

## Prerequisites

- **Node.js** and **npm** installed locally
- **Expo Go** on a physical iOS/Android device, or a configured **Android Studio Emulator** / **Xcode Simulator**
- A **Firebase Project** created in the Firebase Console with Authentication and Realtime Database enabled

---

## Getting Started

### 1. Clone or Download the Project

Navigate into the project root directory in your terminal:

```bash
cd trello-pro
```

### 2. Install Dependencies

Install all required Expo, React Native, and Firebase packages from the project root:

```bash
npm install
```

### 3. Configure Firebase

Create a Firebase configuration file in the project root and add your credentials from the Firebase Web Console:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Run the Application

Start the Expo development server:

```bash
npx expo start
```

- **Physical Device:** Scan the terminal QR code using **Expo Go** (Android) or the **Camera** app / **Expo Go** (iOS).
- **Emulator / Simulator:** Launch your Android Studio Emulator or Xcode Simulator from the Expo CLI prompt.
