# Team Planner

A modern, responsive task management application built with **Next.js, React, TypeScript, and Tailwind CSS**.

Team Planner allows users to manage tasks across separate Personal and Team workspaces, with role-based permissions and task limits.

## Live Demo

🚀 **[View Team Planner](https://team-planner-ruby.vercel.app/)**

## GitHub Repository

💻 **[View Source Code](https://github.com/muhammadhilal494/team-planner)**

## Features

- **Separate Workspaces:** Switch between Personal and Team workspaces without mixing tasks.
- **Task Management:** Add, edit, complete, and delete tasks.
- **Task Details:** Each task includes a title, due date, and status.
- **Task Status:** To do, Doing, and Done.
- **Role-Based Permissions:**
  - **Owner:** Full access to all task operations.
  - **Member:** Can add, edit, and complete tasks but cannot delete them.
  - **Guest:** View-only access.
- **Task Limit:** Maximum of 5 tasks per workspace, with an Upgrade message when the limit is reached.
- **Fake API:** Simulates API requests with a 1-second delay and a 20% failure rate.
- **Loading & Error States:** Includes loading indicators, error messages, retry functionality, and empty states.
- **Data Persistence:** Tasks remain saved after refreshing the page.
- **Responsive Design:** Works on desktop, tablet, and mobile devices.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide React
- LocalStorage

## Getting Started

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/muhammadhilal494/team-planner.git
```

### 2. Navigate to the project directory

```bash
cd team-planner
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run linting, if configured |

## Deployment

The application is deployed on **Vercel**.

**Live URL:** https://team-planner-ruby.vercel.app/

## Author

**Muhammad Hilal**

GitHub: [@muhammadhilal494](https://github.com/muhammadhilal494)