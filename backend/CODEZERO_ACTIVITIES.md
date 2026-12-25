# CodeZero AI Development Activities – DevTrack

## Project Information

**Project:** DevTrack – Developer Task & Issue Management System
**Technology:** MERN Stack
**AI Development Tool:** CodeZero AI IDE
**AI Provider:** OpenRouter
**Purpose:** Repository analysis, security review, API review, and testing checklist generation.done

---

## Activity 1: Technical Architecture Analysis

**Objective:** Understand the complete architecture of the DevTrack project.

**Prompt Used:**

```text
Analyze my DevTrack MERN project repository.
Explain its complete folder structure, frontend architecture,
backend architecture, MongoDB models, authentication flow,
API routes, and how Admin and Developer roles interact.

Do not modify any files. Give me a structured technical overview.
```

**Key Findings:**

- Identified frontend and backend folder structures.
- Reviewed React pages and components.
- Analyzed Express routes, controllers, and middleware.
- Identified User, Task, and Issue MongoDB models.
- Understood JWT authentication and role-based authorization.
- Identified Admin and Developer responsibilities.

**Outcome:** Obtained a structured understanding of the complete project architecture.

---

## Activity 2: Authentication and Security Review

**Objective:** Review authentication, authorization, and security implementation.

**Prompt Used:**

```text
Review the authentication and authorization implementation
in my DevTrack project.

Inspect authController.js, authMiddleware.js, authRoutes.js,
User.js, and the frontend login flow.

Explain how passwords are hashed, JWT tokens are generated
and verified, and how Admin and Developer roles are protected.

Identify any security weaknesses and suggest improvements.
Do not modify any files.
```

**Key Findings:**

- Password hashing using bcrypt.
- JWT token generation and verification.
- Role-based access control.
- JWT stored in localStorage.
- Unrestricted CORS configuration.
- Missing frontend route guards.
- No authentication rate limiting.
- Missing security headers.

**Outcome:** Identified security strengths and areas requiring improvement.

---

## Activity 3: API and Backend Code Review

**Objective:** Analyze API endpoints, database operations, validations, and possible bugs.

**Prompt Used:**

```text
Perform a detailed API review of my DevTrack project.

Inspect taskController.js, issueController.js,
taskRoutes.js, issueRoutes.js, Task.js and Issue.js.

Explain every API endpoint, HTTP method, request body,
authentication middleware, role permissions, database
operations, and response.

Identify missing validations, edge cases, and possible bugs.
Do not modify any files.
```

**Key Findings:**

- Reviewed task and issue API endpoints.
- Examined HTTP methods and role permissions.
- Identified missing pagination and filtering.
- Identified invalid MongoDB ObjectId handling as a potential issue.
- Reviewed request validation and error handling.
- Examined database reference handling and edge cases.

**Outcome:** Obtained an API review with recommendations for improving reliability and maintainability.

---

## Activity 4: Testing and Quality Review

**Objective:** Prepare a practical manual testing checklist.

**Prompt Used:**

```text
Review the testing and overall code quality of my DevTrack
MERN project.

Inspect the frontend and backend source files.

Identify important test cases for:
1. Admin login and Developer login
2. Task creation and assignment
3. Task status updates
4. Issue reporting and resolution
5. Invalid inputs and unauthorized access
6. API error handling

Create a practical manual testing checklist.
Identify any untested edge cases.

Do not modify any files.
```

**Key Findings:**

- Prepared authentication test cases.
- Identified unauthorized access scenarios.
- Reviewed task and issue workflow test cases.
- Identified invalid input and error-handling scenarios.
- Listed untested edge cases.
- Suggested future regression and automated testing.

**Outcome:** Generated a manual testing checklist for future verification and improvements.

---

## Manual End-to-End Testing Performed

The following core workflows were manually tested in the application:

| Test Scenario                    | Result |
| -------------------------------- | ------ |
| Admin login                      | Passed |
| Admin creates and assigns a task | Passed |
| Developer login                  | Passed |
| Developer views assigned task    | Passed |
| Developer updates task status    | Passed |
| Developer reports an issue       | Passed |
| Admin views reported issue       | Passed |
| Admin updates issue status       | Passed |
| Data persists after page refresh | Passed |

**Note:** The above results represent manually verified core workflows. Additional edge cases and security test cases remain to be tested.

---

## Overall Conclusion

CodeZero was used as an AI-assisted development tool to understand, analyze, and review the DevTrack MERN application.

Four activities were performed:

1. Technical Architecture Analysis
2. Authentication and Security Review
3. API and Backend Code Review
4. Testing and Quality Review

The activities helped identify implementation strengths, potential security weaknesses, API validation gaps, and future improvements.

**No project source files were intentionally modified during these four read-only CodeZero review activities.**
