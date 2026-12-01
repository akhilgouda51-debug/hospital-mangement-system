Hospital Management System
A self-contained Hospital Management System mini project built with Spring Boot. It provides a web-based dashboard for managing patient records, searching patient information, and viewing doctor-wise patient summaries.
Dashboard Preview
![Hospital Management System Dashboard](dashboard.jpg)
Technology Stack
Java 17 or later
Spring Boot 3.3.5
Spring Web (REST API)
Spring Data JPA and Hibernate
H2 embedded database
HTML5, CSS, Bootstrap 5, and vanilla JavaScript
Features
Add new patient records
View all registered patients
Update existing patient details
Delete patient records
Validate patient input
Filter records by admission date range
Search patients by ailment keyword
Search patients by assigned doctor
View doctor-wise patient counts
Responsive patient dashboard
H2 database console for inspecting stored data
Patient Information
Each patient record contains:
Patient ID
Patient name
Age
Gender
Admission / appointment date
Ailment
Assigned doctor
Requirements
JDK 17 or later
Spring Tools Suite (STS) or another Java IDE
Internet connection for the first Maven dependency download
The H2 database runs within the Spring Boot application. No separate database server is required.
Getting Started
1. Import the project into Spring Tools Suite
Extract the project ZIP file.
Open Spring Tools Suite.
Select File → Import → Maven → Existing Maven Projects.
Browse to the extracted `hospital-management-system` folder.
Select the project and click Finish.
Wait for Maven to download the required dependencies.
2. Run the application
In the Package Explorer, open `src/main/java`.
Open `HospitalManagementApplication.java`.
Right-click the file and select Run As → Spring Boot App.
Wait until the console reports that Tomcat has started.
Application URLs
The current project run configuration starts Tomcat on port 8081.
Resource	URL
Patient dashboard	http://localhost:8081/
Patient REST API	http://localhost:8081/api/v1/patients
H2 database console	http://localhost:8081/h2-console
If you change `server.port` in `application.properties`, update the port in these URLs accordingly.
H2 Database Console
Open `http://localhost:8081/h2-console` and use the following connection settings:
Setting	Value
Driver Class	`org.h2.Driver`
JDBC URL	`jdbc:h2:file:./data/hospitaldb`
User Name	`sa`
Password	Leave blank (unless changed in configuration)
Click Connect to open the database. The patient table is created by Spring Data JPA when the application starts, provided the H2 datasource is configured correctly.
Database Storage
The configured H2 database uses file-based storage in the project's `data` directory. Keep this directory if you want to retain patient records between application restarts. Deleting the database files will reset the stored data.
REST API Endpoints
Base URL: `http://localhost:8081/api/v1/patients`
HTTP method	Endpoint	Description
`POST`	`/api/v1/patients`	Add a patient
`GET`	`/api/v1/patients`	List all patients
`GET`	`/api/v1/patients/{patientId}`	Get a patient by ID
`PUT`	`/api/v1/patients/{patientId}`	Update a patient
`DELETE`	`/api/v1/patients/{patientId}`	Delete a patient
`GET`	`/api/v1/patients/reports/admissions?start=2026-01-01&end=2026-12-31`	Filter by admission date range
`GET`	`/api/v1/patients/reports/ailment?ailment=fever`	Search by ailment keyword
`GET`	`/api/v1/patients/reports/doctor?doctor=Dr.%20Kumar`	Filter by assigned doctor
`GET`	`/api/v1/patients/reports/doctor-counts`	Get doctor-wise patient counts
Example Patient JSON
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
Project Structure
```text
hospital-management-system/
├── data/                 # File-based H2 database files
├── src/
│   └── main/
│       ├── java/         # Spring Boot application and Java source
│       └── resources/
│           ├── static/   # Dashboard HTML, CSS, and JavaScript
│           └── application.properties
├── dashboard.jpg         # Dashboard screenshot used in this README
├── pom.xml               # Maven dependencies and build configuration
└── README.md
```
Notes
H2 runs inside the Spring Boot application; it is not a separate server.
The database is file-based, so records can persist across restarts.
Bootstrap styling may be loaded from the jsDelivr CDN, which requires an internet connection.
Keep `dashboard.jpg` in the project root so the dashboard preview above displays correctly on GitHub.
