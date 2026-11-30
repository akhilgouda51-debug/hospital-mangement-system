# Hospital Management System — Spring Boot + H2

A self-contained Spring Boot mini project. The database is embedded H2, so you do **not** need to install, start, or configure MySQL separately.

## Technology
- Java 17
- Spring Boot 3.3.5
- Spring Web REST API
- Spring Data JPA / Hibernate
- H2 embedded database
- HTML5, Bootstrap 5 and Vanilla JavaScript

## Features
- Add, view, edit and delete patient records
- Patient fields: PatientID, PatientName, Age, Gender, AdmissionDate, Ailment, AssignedDoctor
- Input validation
- Admission-date range report
- Ailment keyword report
- Assigned-doctor report
- Doctor-wise patient count summary
- Responsive dashboard
- H2 database browser console

## Requirements
- JDK 17 or later
- Spring Tools Suite (STS)

No MySQL installation or separate backend/database setup is required. The backend and H2 database are included in this one Spring Boot project.

## Import into Spring Tools Suite
1. Extract `hospital-management-system.zip`.
2. Open Spring Tools Suite.
3. Choose **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `hospital-management-system` folder.
5. Select the project and click **Finish**.
6. Wait for Maven to download dependencies (internet required for the first build).
7. Open `HospitalManagementApplication.java`.
8. Right-click → **Run As → Spring Boot App**.

## Open the application
- Hospital dashboard: http://localhost:8080/
- Patient REST API: http://localhost:8080/api/v1/patients
- H2 database console: http://localhost:8080/h2-console

## H2 Console login
On the H2 Console login page, use:

| Setting | Value |
|---|---|
| Driver Class | `org.h2.Driver` |
| JDBC URL | `jdbc:h2:file:./data/hospitaldb` |
| User Name | `sa` |
| Password | Leave blank |

Click **Connect**. The `Patients` table is created automatically by Spring Data JPA when the application starts.

## Database storage
This project uses a file-based H2 database in the project's `data` folder. Patient records remain saved when you stop and restart the application. Keep the `data` folder if you want to keep your records. Do not delete it unless you want to reset the database.

## REST API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/patients` | Add patient |
| GET | `/api/v1/patients` | List all patients |
| GET | `/api/v1/patients/{patientId}` | Get patient by ID |
| PUT | `/api/v1/patients/{patientId}` | Update patient |
| DELETE | `/api/v1/patients/{patientId}` | Delete patient |
| GET | `/api/v1/patients/reports/admissions?start=2026-01-01&end=2026-12-31` | Admission date range |
| GET | `/api/v1/patients/reports/ailment?ailment=fever` | Search ailment keyword |
| GET | `/api/v1/patients/reports/doctor?doctor=Dr.%20Kumar` | Filter by assigned doctor |
| GET | `/api/v1/patients/reports/doctor-counts` | Doctor-wise patient counts |

## Example JSON
```json
{
  "patientName": "Rahul Sharma",
  "age": 35,
  "gender": "Male",
  "admissionDate": "2026-11-30",
  "ailment": "Fever",
  "assignedDoctor": "Dr. Kumar"
}
```

## Notes
- H2 runs inside the Spring Boot application; it is not a separate server.
- The database is file-based, not in-memory, so records persist across restarts.
- Bootstrap styling is loaded from jsDelivr CDN; an internet connection is needed for that styling.
