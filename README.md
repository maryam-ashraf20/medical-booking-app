# Medical Booking App

A responsive medical appointment booking application built with React. Users can browse doctors, view doctor details, book appointments, manage their bookings, and update their profile.

## Features

### Doctors
- Display a list of available doctors.
- Search doctors by name.
- Filter doctors by specialty.
- View detailed information about each doctor.

### Appointments
- Book a new appointment.
- View all appointments.
- Edit existing appointments.
- Delete appointments with confirmation.
- Prevent booking appointments in the past.
- Validate doctor working days and available time slots.
- Prevent duplicate appointment bookings.
- Display loading, error, empty, and success states.

### User Profile
- Update personal information.
- Save profile data using localStorage.
- Display appointment statistics.

### Additional Features
- Client-side routing using React Router.
- Dynamic routes for doctor details and appointment editing.
- 404 Not Found page.
- Global state management using Zustand.
- Form handling and validation using React Hook Form.
- API communication using Axios.
- Responsive user interface.

## Technologies Used

- React
- Vite
- JavaScript
- React Router DOM
- Zustand
- Axios
- React Hook Form
- JSON Server
- HTML
- CSS

## Project Structure

```text
medical-booking-app/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── stores/
│   ├── App.jsx
│   └── main.jsx
│
├── db.json
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/maryam-ashraf20/medical-booking-app.git
```

### 2. Navigate to the Project Folder

```bash
cd medical-booking-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Backend

Open a terminal and run:

```bash
npm run server
```

The JSON Server API should run at:

```text
http://localhost:3000
```

### 5. Start the Frontend

Open another terminal and run:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run server` | Start the JSON Server |
| `npm run build` | Build the production version |
| `npm run lint` | Run code quality checks |

## Data Storage

- Doctor and appointment data are managed through JSON Server.
- Appointment changes are stored in `db.json`.
- Profile information is saved in the browser's localStorage.

## Testing

The application has been manually tested for:

- Doctor listing, searching, and filtering.
- Doctor details navigation.
- Appointment creation.
- Appointment editing.
- Appointment deletion.
- Form validation.
- Duplicate booking prevention.
- Profile updates and persistence after refresh.
- Loading, error, and empty states.
- 404 page navigation.

## Future Improvements

- User authentication and authorization.
- Persistent profile storage through a backend API.
- Appointment notifications.
- Admin dashboard.
- Deployment with a hosted backend API.

## Screenshots

### Doctors Page
![Doctors Page]
(medical-booking-app\screenshots\DoctorsPage.png)

### Doctor Details
![Doctor Details](medical-booking-app\screenshots\DoctorDetail.png)

### Book Appointment
![Booking Page]
(medical-booking-app\screenshots\bookingPage.png)

### My Appointments
![Appointments Page](medical-booking-app\screenshots\AppointmentsPage.png)

### Profile
![Profile Page]
(medical-booking-app\screenshots\Profile.png)


### Dark Mode
![Dark Mode]
(medical-booking-app\screenshots\DarkMode.png)


## Author

**Mariam Ashraf**

Computer Science & Artificial Intelligence Student
