# Hospital Management System - Backend

This project is the backend API for a comprehensive Hospital Management System, built using the MERN stack (Node.js, Express, MongoDB). It provides robust features for managing user roles (Admin, Doctor, Patient), booking appointments, and handling internal messaging.

## 🚀 Features

- **Multi-Role Authentication**: Secure login and registration for Patients, Doctors, and Admins using JWT and Bcrypt.
- **Appointment Management**: Patients can book appointments, and Admins can update their status (Pending, Accepted, Rejected).
- **Messaging System**: A contact form for users to send messages to the administration.
- **Profile Management**: Users can manage their profiles and upload avatars.
- **Cloudinary Integration**: Secure and efficient image uploads and storage.
- **Comprehensive Error Handling**: Custom middleware for consistent error responses.

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) & [Bcrypt](https://github.com/kelektiv/node.bcrypt.js)
- **File Storage**: [Cloudinary](https://cloudinary.com/)
- **Others**: CORS, Cookie-Parser, Dotenv, Validator.

## 📁 Project Structure

```text
├── config/             # Environment configurations
├── controllers/        # Business logic for routes
├── database/           # DB connection setup
├── middlewares/        # Custom middlewares (auth, error)
├── models/             # Mongoose schemas
├── router/             # Express routes
├── utils/              # Helper functions
├── app.js              # Express app configuration
└── server.js           # Server entry point
```

## ⚙️ Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `config` directory with the following keys:
   ```env
   PORT=4000
   MONGO_URI=your_mongodb_uri
   FRONTEND_URL_USER=your_frontend_user_url
   FRONTEND_URL_ADMIN=your_frontend_admin_url
   JWT_SECRET_KEY=your_secret_key
   JWT_EXPIRES=7d
   COOKIE_EXPIRE=7
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Run the application**:
   - For development: `npm run dev`
   - For production: `npm start`

## 🛣️ API Endpoints (Summary)

### Authentication & Users
- `POST /api/v1/user/patient/register` - Register a new patient
- `POST /api/v1/user/login` - User login
- `POST /api/v1/user/admin/addnew` - Add a new admin (Admin only)
- `GET /api/v1/user/doctors` - Get all doctors
- `GET /api/v1/user/me` - Get current user profile
- `POST /api/v1/user/doctor/addnew` - Register a new doctor (Admin only)

### Appointments
- `POST /api/v1/appointment/post` - Book an appointment
- `GET /api/v1/appointment/getall` - Get all appointments (Admin only)
- `PUT /api/v1/appointment/update/:id` - Update appointment status
- `DELETE /api/v1/appointment/delete/:id` - Delete an appointment

### Messages
- `POST /api/v1/message/send` - Send a message
- `GET /api/v1/message/getall` - Get all messages (Admin only)

## 📄 License

This project is licensed under the [ISC License](LICENSE).
