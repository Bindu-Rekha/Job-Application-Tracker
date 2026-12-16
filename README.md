JobTrack – MERN Stack Job Application & Pipeline Tracker

JobTrack is a full-stack web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) that helps job seekers organize, track, and manage their job applications and interview pipeline in one centralized dashboard.

Features & Functionality

• Add Job Applications: Record company name, job role, application status (Applied, Interview, Selected, Rejected), and custom notes.
• Real-Time Status Dashboard & Conversion Analytics: Automatically calculates total applications, status-wise counts, Interview Conversion Rate (%), and renders a visual Application Pipeline Breakdown progress bar.
• Search & Status Filtering: Search applications instantly by company or role and filter by status tabs (All, Applied, Interview, Selected, Rejected).
• Inline Status Updates: Change an application's status directly from the dashboard card via a live dropdown connected to the PUT API.
• Persistent Storage: All job entries are stored in MongoDB Atlas with automatic timestamps (appliedDate, createdAt, updatedAt).

Technologies Used

• Frontend: React.js (Vite), JavaScript (ES6+), CSS3, Fetch API
• Backend: Node.js, Express.js, CORS, Dotenv
• Database: MongoDB Atlas, Mongoose ODM
• AI Development Tool: Frigga Cloud CodeZero VS Code Extension (frigga.code0)

Application Architecture

The application follows a decoupled client–server REST architecture:
• Client (client/): React frontend running on http://localhost:5173 that manages UI state, search/filter logic, pipeline analytics, and HTTP calls.
• Server (server/): Express REST API running on http://localhost:5000/api/applications handling GET, POST, PUT, and DELETE endpoints.
• Database (MongoDB Atlas): Mongoose ODM (server/models/Application.js) enforces schema validation and persists records.

Setup & Installation Instructions


Prerequisites

• Node.js (v18+ recommended) and npm
• A MongoDB Atlas connection URI

1. Clone the Repository

bash
git clone https://github.com/Bindu-Rekha/Job-Application-Tracker.git
cd Job-Application-Tracker
Use code with caution.

2. Backend Setup

bash
cd server
npm install
Use code with caution.
Create a .env file inside the server/ directory:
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
Open the local URL shown in the terminal (http://localhost:5173).

Screenshots


JobTrack Dashboard


Overall AI Development Experience with Code0

Using the Frigga Cloud CodeZero (frigga.code0) extension inside VS Code streamlined code reviews, validation checks, and debugging across both the Express backend and React frontend. Having contextual AI feedback directly inside the editor helped catch subtle edge cases—such as Mongoose error handling and frontend response parsing—while keeping full control over every code change.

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

• How Code0 Helped: Reviewed how App.jsx fetches applications, updates dashboard counts, and parses JSON responses, highlighting the importance of checking res.ok before calling res.json() and adding error feedback states.
• Independent Verification: Tested adding, filtering, updating status, and deleting applications in the browser UI and verified state updates across page reloads.
• Outcome: Achieved a responsive dashboard UI that accurately reflects live MongoDB data.

Known Limitations

• Currently single-user without JWT authentication or role-based access control.
• Inline editing of existing application notes in the UI is minimal compared to full modal editing.
• Pagination can be added in future iterations for very large application lists.
