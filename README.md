📘 COMP3123 – Assignment 2
==========================

ReactJS Frontend for Employee Management System
-----------------------------------------------

This repository contains the **Assignment 2 (Frontend)** for the Employee Management System.It consumes the **Node/Express + MongoDB backend from Assignment 1** and provides a fully functional user interface built with **React**, **React-Bootstrap**, **Axios**, and **React Router**.

🚀 Features
-----------

###  Authentication

*   Login using email & password
    
*   Signup page for creating new users
    
*   Authentication stored in context
    
*   Protected routes using
    

### Employee Management (CRUD)

*   List all employees
    
*   View employee details
    
*   Add new employee
    
*   Edit existing employee
    
*   Delete employee
    
*   Upload **profile pictures** using FormData
    

###  Employee Search

*   Filter by **department**
    
*   Filter by **position**
    
*   Clear button resets filters and reloads full list
    

###  UI/UX

*   Built with **React-Bootstrap** components
    
*   Responsive layout
    
*   Clean navbar with logout
    
*   Class + function components
    
*   Validation + error messages
    

🛠️ Tech Stack
--------------

| Technology              | Usage                                                             |
| ----------------------- | ----------------------------------------------------------------- |
| **React**               | Frontend UI                                                       |
| **React Router**        | Page navigation                                                   |
| **Axios**               | API communication                                                 |
| **React-Bootstrap**     | UI components                                                     |
| **Context API**         | Authentication state                                              |
| **Class Components**    | EmployeeTable component                                           |
| **Function Components** | All pages & navbar                                                |
| **Hooks**               | `useState`, `useEffect`, `useContext`, `useNavigate`, `useParams` |


🔗 Backend API Used (Assignment 1)
----------------------------------
| Method | Endpoint                        | Purpose            |
| ------ | ------------------------------- | ------------------ |
| POST   | `/api/v1/user/signup`           | Register user      |
| POST   | `/api/v1/user/login`            | Login              |
| GET    | `/api/v1/emp/employees`         | List all employees |
| GET    | `/api/v1/emp/employees/search`  | Search employees   |
| POST   | `/api/v1/emp/employees`         | Create employee    |
| GET    | `/api/v1/emp/employees/:eid`    | Get employee by ID |
| PUT    | `/api/v1/emp/employees/:eid`    | Update employee    |
| DELETE | `/api/v1/emp/employees?eid=xxx` | Delete employee    |


⚙️ Environment Setup
--------------------

Create a .env file in the root:
`
REACT_APP_API_BASE_URL=http://localhost:3000/api/v1   `

When deploying (Vercel), update the URL accordingly.


▶️ Running the Project (Local)
------------------------------
``` bash
npm install
    
npm start
    
http://localhost:3001
```

Make sure your **backend** is also running.

🧪 React Concepts Used (Required for Assignment)
------------------------------------------------

| Concept                   | Where Used                                                        |
| ------------------------- | ----------------------------------------------------------------- |
| **State**                 | Login, Signup, List, Form pages                                   |
| **Props**                 | EmployeeTable receives employee data + actions                    |
| **Hooks**                 | `useState`, `useEffect`, `useContext`, `useNavigate`, `useParams` |
| **React Router**          | All routing in `App.js`                                           |
| **Class Component**       | `EmployeeTable.js`                                                |
| **Function Components**   | All pages & navbar                                                |
| **Axios**                 | All API requests through `client.js`                              |
| **Material/Bootstrap UI** | React-Bootstrap everywhere                                        |
| **Context API**           | AuthContext for handling login state                              |

## 🌐 Live Demo

Frontend (Assignment 2) deployed on Vercel:  
https://101508691-comp3123-assignment2-reac.vercel.app


Backend API used:  
https://one01508691-comp3123-assignment1.onrender.com/api/v1

🏁 Final Notes
--------------

*   Fully meets **Assignment 2** requirements
    
*   Works with Assignment 1 backend
    
*   Clean commit history
    
*   Responsive UI with working CRUD + search + login/logout
    
*   Supports image upload
    