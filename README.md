\# DevTrack – Developer Task \& Issue Management System



A MERN stack web application designed to help development teams manage tasks, track progress, and report software issues efficiently.



\## 🚀 Features



\### Admin

\- Secure Admin login

\- Create and assign tasks to developers

\- View all tasks and reported issues

\- Update task status

\- Manage and resolve reported issues

\- Dashboard with task and issue statistics



\### Developer

\- Secure Developer login

\- View assigned tasks

\- Update task progress

\- Report software issues

\- View reported issues



\## 🛠️ Technologies Used



\*\*Frontend:\*\* React.js, HTML, CSS, JavaScript, Axios



\*\*Backend:\*\* Node.js, Express.js



\*\*Database:\*\* MongoDB Atlas, Mongoose



\*\*Authentication:\*\* JSON Web Token (JWT)



\*\*Development Tools:\*\* VS Code, Postman, Git, GitHub



\## 📁 Project Structure



```text

DevTrack/

│

├── backend/

│   ├── config/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── server.js

│   └── package.json

│

├── frontend/

│   ├── src/

│   │   ├── components/

│   │   ├── pages/

│   │   ├── services/

│   │   ├── App.jsx

│   │   └── App.css

│   └── package.json

│

└── .gitignore

```



\## ⚙️ Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/anjalichaure-8055/DevTrack.git

cd DevTrack

```



\### 2. Backend setup



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secret\_key

ADMIN\_NAME=your\_admin\_name

ADMIN\_EMAIL=your\_admin\_email

ADMIN\_PASSWORD=your\_admin\_password

```



Start the backend:



```bash

npm run dev

```



\### 3. Frontend setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the local URL displayed by Vite, usually:



`http://localhost:5173`



\## 🔗 API Endpoints



\### Authentication

| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/auth/register` | Register a developer |

| POST | `/api/auth/login` | Login |

| GET | `/api/auth/developers` | Get developers (Admin) |



\### Tasks

| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/tasks` | Create a task |

| GET | `/api/tasks` | Get all tasks (Admin) |

| GET | `/api/tasks/my-tasks` | Get assigned tasks |

| PUT | `/api/tasks/:id/status` | Update task status |



\### Issues

| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/issues` | Report an issue |

| GET | `/api/issues` | Get all issues (Admin) |

| GET | `/api/issues/my-issues` | Get reported issues |

| PUT | `/api/issues/:id/status` | Update issue status |



## 🧪 Testing

Backend API endpoints were tested using Postman during development.

The following core end-to-end workflows were manually verified:

- Admin login
- Admin creates and assigns a task to a developer
- Developer login and views assigned tasks
- Developer updates task status
- Developer reports an issue
- Admin views and resolves the reported issue
- Task and issue data persist after page refresh

**Testing Status:** Core application workflows successfully verified. Additional edge-case, security, and automated testing remain as future improvements.



\## 🔐 Security



\- JWT-based authentication

\- Role-based access control

\- Password hashing

\- Environment variables for sensitive configuration

\- `.env` and `node\_modules` excluded through `.gitignore`
## 📸 Application Screenshots

### 1. Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### 2. Developer Dashboard
![Developer Dashboard](screenshots/developer-dashboard.png)

### 3. Task Creation and Assignment
![Task Assignment](screenshots/task-assignment.png)

### 4. Issue Reporting and Management
![Issue Management](screenshots/issue-management.png)



\## 👩‍💻 Author



\*\*Anjali Chaure\*\*



B.Tech – Information Technology



GitHub: https://github.com/anjalichaure-8055



\---



\*DevTrack – Simplifying developer task and issue management.\*

