# ArtisanConnect – MERN-Based Artisan Marketplace & Learning Platform

**A unified digital platform connecting artisans, learners, and customers through e-commerce, skill development, and exhibition management.**

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![Frontend](https://img.shields.io/badge/Frontend-React-blue)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-brightgreen)
![Database](https://img.shields.io/badge/Database-MongoDB-darkgreen)
![Development](https://img.shields.io/badge/Development-In%20Progress-orange)

---

## 1. Project Overview

ArtisanConnect is a full-stack MERN application designed to provide artisans with a digital platform to showcase and sell their handmade products, share their expertise through online courses, and participate in exhibitions.

The platform connects three primary user groups:

- **Artisans:** Manage profiles, showcase products, create courses, monitor orders, and participate in exhibitions.
- **Students:** Discover learning opportunities, enroll in courses, access learning content, and track progress.
- **Customers:** Explore handmade products, place orders, discover nearby artisans, and book exhibition tickets.

The application incorporates role-based access control, RESTful APIs, MongoDB data management, media uploads, geolocation-based discovery, and marketplace workflows.

### Problem Statement

Traditional artisans often face challenges in reaching customers, promoting their work, accessing digital marketplaces, and sharing their skills with a wider audience.

Existing platforms may address product selling or online learning independently, leaving artisans without a unified solution.

### Proposed Solution

ArtisanConnect brings product commerce, skill development, and exhibition management into a single platform. It provides separate workflows for artisans, students, and customers while maintaining centralized authentication and data management.

### Project Objectives

- Build a centralized digital marketplace for handmade products.
- Enable artisans to create and manage online courses.
- Provide students with course enrollment and progress-tracking functionality.
- Simplify product discovery and order management.
- Support exhibition participation and ticket booking.
- Implement secure authentication and role-based authorization.
- Provide a scalable full-stack architecture using the MERN stack.

---

## 2. Key Features

### 2.1 Authentication and Role-Based Access Control

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access for artisans, students, and administrators.
- Protected backend routes.
- Role-specific application workflows.

### 2.2 Artisan Management

- Create and manage artisan profiles.
- Showcase handmade products.
- Create and manage courses.
- Monitor enrolled students.
- Manage product orders and sales.
- Participate in exhibitions.
- Upload profile images and product/course media.

### 2.3 Online Learning Management

- Browse and search available courses.
- Filter and explore course listings.
- Access free demonstration content.
- Enroll in courses.
- Access enrolled course content.
- Track course progress.
- Submit course reviews.

### 2.4 Product Marketplace

- Browse handmade products.
- Search and filter product listings.
- View product information and pricing.
- Add products to the shopping cart.
- Place orders with shipping details.
- Manage product inventory.
- Review purchased products.

### 2.5 Exhibition Management

- Browse available exhibitions.
- View exhibition information.
- Submit participation requests.
- Book exhibition tickets.
- Manage ticket availability.
- Support ticket check-in workflows.

### 2.6 Location-Based Artisan Discovery

- Use browser geolocation to obtain the customer's location.
- Discover nearby artisans.
- Use MongoDB geospatial queries for location-based searching.

### 2.7 Media Management

- Upload images using Multer.
- Integrate Cloudinary for media storage.
- Support product, course, and profile image management.

### 2.8 Search and Messaging

- Search across supported marketplace content.
- Backend messaging models and API functionality are available for messaging-related workflows.
- A complete real-time chat interface is not currently included.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP Requests | Axios |
| Notifications | React Hot Toast |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Media Uploads | Multer, Cloudinary |
| Security | Helmet, express-mongo-sanitize, express-rate-limit |
| Validation | Validator and server-side validation |
| Development Tools | Git, GitHub, VS Code |
| AI Development Assistant | Code0 / CodeZero |
| Payment Workflow | Mock payment integration |

---

## 4. System Architecture

ArtisanConnect follows a client-server architecture.

The React frontend communicates with the Express backend through RESTful APIs. The backend handles authentication, authorization, business logic, validation, and database operations.

MongoDB stores application data, while Cloudinary handles supported media storage.

### Architecture Diagram

```mermaid
flowchart TD
    A[Users: Artisan / Student / Customer / Admin]

    A --> B[React Frontend]
    B --> C[Axios API Requests]

    C --> D[Node.js + Express Backend]

    D --> E[Authentication Middleware]
    E --> F[Role-Based Authorization]
    F --> G[Controllers and Business Logic]

    G --> H[Mongoose Models]
    H --> I[(MongoDB Database)]

    G --> J[Cloudinary]
    G --> K[Geolocation and Search]
    G --> L[Order and Ticket Workflows]

    I --> G
    J --> G
    G --> D
    D --> B
```

### Request Processing Flow

1. The user interacts with the React frontend.
2. Axios sends an HTTP request to the backend.
3. Express routes receive and process the request.
4. Authentication middleware verifies the JWT where required.
5. Authorization middleware checks the user's role and permissions.
6. Controllers execute application business logic.
7. Mongoose communicates with MongoDB.
8. The backend returns an appropriate API response.
9. The frontend updates the interface.

---

## 5. Project Structure

The repository is organized into separate frontend and backend applications.

```text
ArtisanConnect/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── docs/
│   ├── screenshots/
│   ├── code0-evidence/
│   └── demo-video.mp4
│
├── .gitignore
└── README.md
```

*Note: The structure above represents the logical organization of the application. Keep the actual directory and file names aligned with the repository.*

---

## 6. Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm.
- MongoDB local installation or MongoDB Atlas account.
- Git.
- A code editor such as Visual Studio Code.
- Cloudinary account for media upload functionality.

### Step 1: Clone the Repository

```bash
git clone https://github.com/RuchiraRS/ArtisanConnect.git

cd ArtisanConnect
```

### Step 2: Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file by copying `.env.example`.

**Windows:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Configure the backend environment variables:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/artisanconnect

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRE=7d
COOKIE_EXPIRE_DAYS=7

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

MAX_FILE_UPLOAD_MB=25

PAYMENT_GATEWAY=mock
```

Replace the placeholder values with your own configuration.

**Security notes:**

- Never commit `.env` files.
- Never expose JWT secrets or Cloudinary credentials.
- Use a unique, sufficiently long JWT secret.
- Use a dedicated test database for automated tests.
- Do not run destructive seed scripts against production data.

### Step 3: Configure the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file from `.env.example`.

**Windows:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Make sure the frontend API URL matches the backend address.

### Step 4: Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend should be accessible at:

```text
http://localhost:5000
```

### Step 5: Start the Frontend

From the `client` directory:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

The frontend should now communicate with the backend through the configured API URL.

---

## 7. Database Configuration and Seeding

ArtisanConnect uses MongoDB with Mongoose for data modeling and database operations.

The application stores information related to:

- Users and authentication.
- Artisan profiles.
- Products.
- Courses.
- Enrollments.
- Orders.
- Exhibitions.
- Tickets.
- Reviews.
- Messaging-related records.

### Seed Data

The backend includes seed scripts for inserting demonstration data.

Run the seed command only against a dedicated development database:

```bash
cd server
npm run seed
```

The seed script may clear existing collections before inserting sample records.



---

## 8. API Documentation

The backend exposes RESTful APIs for the application's main business workflows.

The following table documents the API resource areas. Refer to the Express route files for the exact HTTP methods, URL paths, request schemas, and response formats.

| API Module | Responsibility |
|---|---|
| Authentication | Registration, login, user authentication |
| Artisan | Artisan profiles and management |
| Courses | Course creation, retrieval, and management |
| Enrollments | Student course enrollment and access |
| Reviews | Product and course reviews |
| Products | Product listing and management |
| Orders | Order creation and order management |
| Exhibitions | Exhibition management |
| Tickets | Ticket booking and check-in |
| Uploads | Image and media uploads |
| Search | Marketplace search functionality |
| Messages | Messaging-related backend operations |

### API Testing

Use Postman or another API client to test the backend endpoints.

For protected routes, include the authentication token in the request:

```http
Authorization: Bearer <JWT_TOKEN>
```

Verify:

- Successful responses.
- Invalid request handling.
- Authentication failures.
- Authorization failures.
- Missing resources.
- Invalid identifiers.
- Database and business-logic errors.

---

## 9. Security and Validation

Security and data integrity are important aspects of ArtisanConnect.

### Existing Security Mechanisms

The backend uses:

- JWT-based authentication.
- bcrypt password hashing.
- Role-based access middleware.
- Helmet security headers.
- MongoDB query sanitization.
- Rate limiting.
- Environment-based configuration.
- CORS configuration.
- Protected API routes.

### Security Improvements and Validation Work

The following areas are included in the development and verification scope for this assessment:

**Resource Ownership Protection**

- Restrict updates to authorized resource owners and permitted roles.
- Use allowlisted update fields.
- Prevent modification of protected ownership identifiers.
- Reject unauthorized update attempts.

**Order Inventory Integrity**

- Validate product identifiers and quantities.
- Reject zero, negative, fractional, or excessive quantities.
- Use atomic conditional stock updates.
- Keep inventory changes consistent with order creation.
- Handle concurrent purchase requests.

**Exhibition Ticket Integrity**

- Validate ticket quantities.
- Prevent bookings beyond available exhibition capacity.
- Use atomic capacity reservations.
- Maintain consistency between ticket creation and capacity updates.
- Prevent duplicate ticket check-ins.

**Error Handling**

- Handle invalid input.
- Distinguish authentication and authorization errors.
- Handle missing resources.
- Avoid exposing sensitive internal error details.

*Implementation status: Update this section to reflect only the security improvements that have actually been implemented and tested in the submitted version.*

---

## 10. Automated Testing

Automated testing is used to verify the correctness of backend functionality and prevent regressions.

### Testing Tools

The proposed backend testing setup uses:

- Jest – JavaScript testing framework.
- Supertest – HTTP integration testing.
- MongoDB test database – Isolated database environment.
- MongoMemoryReplSet – An option for transaction-related tests requiring replica-set behavior.

Use versions compatible with the existing Node.js and project dependencies.

### Test Coverage Plan

| Test Module | Scenarios |
|---|---|
| Authentication | Valid login, invalid password, missing credentials, invalid token |
| Authorization | Role access, unauthorized access, resource ownership |
| Products | Creation, retrieval, validation, updates |
| Enrollments | Enrollment, duplicate enrollment, invalid course, access control |
| Orders | Successful purchase, invalid quantity, insufficient stock, rollback |
| Tickets | Booking, capacity validation, concurrent bookings, duplicate check-in |

### Run Automated Tests

From the backend directory:

```bash
cd server
npm test
```

If Jest is configured:

```bash
npm test -- --runInBand
```

### Test Execution Results

Fill this table after running the actual test suite.

| Metric | Result |
|---|---|
| Total tests executed | To be updated |
| Passed | To be updated |
| Failed | To be updated |
| Skipped | To be updated |
| Test execution date | To be updated |

### Manual Testing

In addition to automated tests, manually verify:

- User registration and login.
- Role-specific navigation.
- Product browsing and order placement.
- Course browsing and enrollment.
- Course progress tracking.
- Exhibition ticket booking.
- Backend validation and error responses.
- Frontend-backend connectivity.

**Important:** Do not report a test as passed unless it has actually been executed successfully.

---

## 11. AI-Assisted Development Using Code0

Code0 / CodeZero was used as an AI-assisted development tool during the improvement and testing of ArtisanConnect.

The purpose of using Code0 was to support code analysis, identify potential issues, assist with implementation, debug failures, and improve code quality while retaining independent verification of the changes.

### Development Activities

The following activities form the assessment's AI-assisted development workflow.

#### Activity 1: Resource Ownership and Authorization

**Objective:** Identify unrestricted update operations that could allow users to modify resources belonging to other users.

**Code0 assistance:**
- Review product, course, and exhibition update controllers.
- Identify unrestricted request-body assignments.
- Review authentication and authorization checks.
- Suggest allowlisted update fields.
- Improve ownership validation.

**Independent verification:**
- Test resource-owner updates.
- Test unauthorized user updates.
- Attempt to modify protected ownership fields.
- Verify that resource ownership remains unchanged.

**Evidence:** `docs/code0-evidence/activity-1-ownership/`

**Final outcome:** [Document actual changes and test results.]

#### Activity 2: Order Inventory Integrity

**Objective:** Prevent stock inconsistencies caused by failed orders and concurrent purchase requests.

**Code0 assistance:**
- Review order creation logic.
- Identify stock update and order creation failure scenarios.
- Analyze race conditions.
- Suggest atomic conditional stock updates.
- Review transaction-based rollback handling.

**Independent verification:**
- Test successful orders.
- Test insufficient inventory.
- Test invalid quantities.
- Test concurrent purchases.
- Verify stock consistency after failed operations.

**Evidence:** `docs/code0-evidence/activity-2-inventory/`

**Final outcome:** [Document actual changes and test results.]

#### Activity 3: Exhibition Ticket Capacity

**Objective:** Prevent exhibition overbooking and duplicate check-ins.

**Code0 assistance:**
- Review ticket booking logic.
- Analyze exhibition capacity updates.
- Identify concurrent booking scenarios.
- Review ticket creation and capacity consistency.
- Improve check-in validation.

**Independent verification:**
- Test bookings within capacity.
- Test bookings beyond available capacity.
- Test simultaneous booking requests.
- Test repeated check-ins.

**Evidence:** `docs/code0-evidence/activity-3-tickets/`

**Final outcome:** [Document actual changes and test results.]

#### Activity 4: Automated Backend Testing

**Objective:** Introduce automated tests for important application workflows.

**Code0 assistance:**
- Review existing testing infrastructure.
- Assist with Jest and Supertest setup.
- Generate integration test cases.
- Identify test database requirements.
- Review authentication, authorization, and business-logic tests.

**Independent verification:**
- Execute the test suite.
- Inspect passed and failed test cases.
- Verify database isolation.
- Correct invalid test assumptions.

**Evidence:** `docs/code0-evidence/activity-4-testing/`

**Final outcome:** [Document actual test count and results.]

#### Activity 5: Debugging and Code Quality Review

**Objective:** Analyze implementation issues and improve the reliability of the application.

**Code0 assistance:**
- Analyze actual test failures.
- Trace errors to controllers, models, middleware, or database operations.
- Suggest targeted fixes.
- Review error handling.
- Identify possible regressions.

**Independent verification:**
- Inspect generated code changes.
- Rerun affected tests.
- Run the complete test suite.
- Manually verify important application workflows.

**Evidence:** `docs/code0-evidence/activity-5-debugging/`

**Final outcome:** [Document actual fixes and verification results.]

### AI Usage Principles

The following practices were followed during AI-assisted development:

- Used Code0 for targeted development tasks.
- Reviewed suggested code before accepting changes.
- Verified changes against existing application requirements.
- Executed tests rather than relying only on generated test code.
- Avoided exposing API keys, passwords, and other secrets.
- Maintained control over final implementation decisions.

---

## 12. Application Screenshots

Add actual screenshots of the running application in the `docs/screenshots/` directory.

| Screenshot | Description |
|---|---|
| `marketplace.png` | Product marketplace and product listings |
| `courses.png` | Course listing and learning interface |
| `artisan-dashboard.png` | Artisan dashboard |
| `exhibition-booking.png` | Exhibition and ticket booking interface |
| `automated-tests.png` | Actual automated test execution output |

### Marketplace

![Marketplace Screenshot](/marketplace.png)

### Course Management and Learning

![Courses Screenshot](/courses.png)

### Artisan Dashboard

![Artisan Dashboard Screenshot](artisan-connect.png)

### Exhibition Booking

![Exhibition Screenshot](exhibition.png)

### Automated Testing

![Automated Testing Screenshot](docs/screenshots/automated-tests.png)

*Replace these image paths with the actual screenshots before submission.*

---


## 13. Deployment

ArtisanConnect can be deployed using separate frontend and backend hosting services.

### Suggested Deployment Architecture

| Component | Suggested Platform |
|---|---|
| React Frontend | Vercel |
| Express Backend | Render |
| Database | MongoDB Atlas |
| Media Storage | Cloudinary |
| Source Code | GitHub |

### Frontend Deployment

1. Import the GitHub repository into Vercel.
2. Set the frontend root directory to `client`.
3. Configure the build command:

```bash
npm run build
```

4. Configure the output directory:

```text
dist
```

5. Set the frontend environment variable:

```env
VITE_API_URL=https://your-backend-domain/api
```

6. Deploy and verify the frontend.

### Backend Deployment

1. Create a backend service using the GitHub repository.
2. Set the root directory to `server`.
3. Configure the start command:

```bash
npm start
```

4. Configure environment variables in the hosting dashboard.
5. Set the MongoDB Atlas connection string.
6. Configure the frontend origin in `CLIENT_URL`.
7. Verify database connectivity and API functionality.

### Deployment Verification

After deployment, verify:

- Frontend loads successfully.
- Backend starts successfully.
- Database connection works.
- Authentication works.
- CORS is configured correctly.
- Media uploads work.
- Product and course APIs work.
- Order and ticket workflows work.


---

## 14. Known Limitations and Future Enhancements

### Current Limitations

- The payment workflow uses a mock payment configuration; it does not represent a verified production payment gateway.
- The messaging backend is available, but a complete real-time chat interface is not implemented.
- Cloudinary functionality requires valid account credentials.
- Geolocation-based discovery requires browser permission and location availability.
- Automated test coverage and transaction behavior depend on the actual test and MongoDB deployment configuration.
- Production deployment and all live workflows must be independently verified.

### Future Enhancements

- Integrate a production payment gateway.
- Implement real-time messaging using WebSockets.
- Introduce advanced analytics for artisans.
- Add notifications for orders, enrollments, and exhibitions.
- Improve product recommendation functionality.
- Add more comprehensive automated test coverage.
- Improve accessibility and responsive UI behavior.
- Introduce production monitoring and logging.

---

## 15. Git and Version Control

The project is maintained using Git and GitHub.

Repository:

https://github.com/RuchiraRS/ArtisanConnect

### Create a Development Branch

```bash
git checkout -b assessment/security-testing-improvements
```

### Review Changes

```bash
git status
git diff
```

### Commit Changes

```bash
git add .
git commit -m "Improve security and backend reliability"
```

### Push Changes

```bash
git push -u origin assessment/security-testing-improvements
```

Before submitting, ensure that:

- All intended changes are committed.
- `.env` files are excluded from Git.
- No credentials or private tokens are exposed.
- README instructions are accurate.
- Screenshots and demonstration links are accessible.
- The repository is publicly accessible if required by the assessment.

---

## 16. Assessment Requirement Mapping

| Assessment Criterion | Project Evidence |
|---|---|
| Technical Implementation – 25% | MERN architecture, backend security, business-logic improvements |
| Code Quality – 20% | Allowlisted updates, validation, error handling, maintainable controllers |
| Problem Solving – 15% | Ownership protection, inventory consistency, ticket-capacity handling |
| AI Tool Usage – 15% | Five documented Code0 development activities |
| Functionality and Testing – 10% | Automated tests and manual workflow verification |
| GitHub and Documentation – 10% | Public repository, README, setup guide, screenshots, demo |
| Independent Understanding – 5% | Explanation of implementation decisions and independent verification |

---

## 17. Author

**Ruchira Raviraj Sonar**


---

## 18. Conclusion

ArtisanConnect demonstrates the development of a full-stack marketplace and learning platform using the MERN stack.

By combining product commerce, online learning, artisan management, and exhibition workflows, the application provides a unified digital environment for artisans, students, and customers.

The assessment improvements focus on strengthening backend security, protecting data integrity, handling concurrent business operations, introducing automated testing, and using AI-assisted development responsibly.

The objective is to deliver an application that is not only functional but also maintainable, testable, and reliable.
