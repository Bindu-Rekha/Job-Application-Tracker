JobTrack – MERN Stack Job Application Tracker

JobTrack is a full-stack web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) that helps job seekers organize, track, and manage their job applications in one centralized dashboard.

Features & Functionality

• Add Job Applications: Record company name, job role, application status (Applied, Interview, Selected, Rejected), and custom notes.
• Real-Time Status Dashboard: Automatically calculates and displays total applications alongside counts for Applied, Interview, Selected, and Rejected statuses.
• Persistent Storage: All job entries are stored in MongoDB Atlas with automatic timestamps (appliedDate, createdAt, updatedAt).
• Delete & Refresh Controls: Remove outdated entries and refresh live data from the backend API.
• Input Validation & Error Handling: Prevents empty submissions and handles invalid database requests gracefully.

Technologies Used

• Frontend: React.js (Vite), JavaScript (ES6+), CSS3, Fetch API
• Backend: Node.js, Express.js, CORS, Dotenv
• Database: MongoDB Atlas, Mongoose ODM
• AI Development Tool: Frigga Cloud CodeZero VS Code Extension (frigga.code0)

Application Architecture

The application follows a decoupled client–server REST architecture:
Show Code
• Data Flow: The React frontend (http://localhost:5173) sends HTTP requests (GET, POST, PUT, DELETE) to the Express REST API (http://localhost:5000/api/applications), which validates data via Mongoose and persists records in MongoDB Atlas.

Setup & Installation Instructions


Prerequisites

• Node.js (v18+ recommended) and npm
• A MongoDB Atlas connection URI

1. Clone the Repository

bash
git clone <your-github-repository-url>
cd Job-Application-Tracker
Use code with caution.

2. Backend Setup

bash
cd server
npm install
Use code with caution.
Create a .env file inside the server/ directory and add:
env
MONGO_URI=your_mongodb_connection_string
PORT=5000
Use code with caution.

3. Frontend Setup

bash
cd ../client
npm install
Use code with caution.

Instructions to Run the Application

1. Start the Backend Server (from server/):bash
node server.js
Use code with caution.
The server runs on http://localhost:5000.
2. Start the Frontend Development Server (in a new terminal, from client/):bash
npm run dev
Use code with caution.
Open the local URL shown in the terminal (typically http://localhost:5173).

Screenshots


JobTrack Dashboard


Overall AI Development Experience with Code0

Using the Frigga Cloud CodeZero (frigga.code0) extension inside VS Code streamlined code reviews, validation checks, and debugging across both the Express backend and React frontend. Having contextual AI feedback directly inside the editor helped catch subtle edge cases—such as Mongoose error handling and frontend response parsing order—while keeping full control over every code change.

Specific Tasks Completed Using Code0 (frigga.code0)


1. Express REST API Route & Error Handling Review (server/routes/applications.js)

• How Code0 Helped: Analyzed the GET, POST, PUT, and DELETE endpoints and verified HTTP status codes (200, 201, 400, 404), while pointing out that catch blocks returned 400 broadly without distinguishing invalid MongoDB ObjectIDs (CastError) from server errors.
• Independent Verification: Tested all CRUD routes locally with valid payloads, empty bodies, and non-existent IDs to verify accurate status responses and database persistence.
• Outcome: Confirmed reliable REST API behavior with clear JSON error messages for invalid requests.

2. Mongoose Schema & Field Validation Audit (server/models/Application.js)

• How Code0 Helped: Reviewed field constraints (company, role, status, notes, appliedDate) and timestamps, recommending optional maxlength limits on free-text notes and confirming Date.now defaults.
• Independent Verification: Inspected newly created documents in MongoDB Atlas and tested form submissions with missing required fields to ensure Mongoose rejected incomplete entries.
• Outcome: Verified strict schema enforcement and clean timestamp tracking on every stored application.

3. React State Management & API Error Handling Review (client/src/App.jsx)

• How Code0 Helped: Reviewed how App.jsx fetches applications, updates dashboard counts, and parses JSON responses, highlighting the importance of checking res.ok before calling res.json() and adding loading/error feedback states.
• Independent Verification: Tested adding, refreshing, and deleting applications in the browser UI and verified state updates across page reloads.
• Outcome: Achieved a responsive dashboard UI that accurately reflects live MongoDB data.

Known Limitations

• Currently single-user without JWT authentication or role-based access control.
• Inline editing of existing application notes/status in the UI is minimal compared to full modal editing.
• Search and status-filter controls can be added in future iterations for larger application lists.