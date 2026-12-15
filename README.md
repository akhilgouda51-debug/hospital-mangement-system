cloud link http://hospita-management-system-production.up.railway.app/


# 🏥 Hospital Management System

A web-based Hospital Management System developed using Spring Boot. This project provides an easy-to-use dashboard for managing patient records, appointments, and hospital information.

## 📸 Dashboard Preview

![Hospital Management System Dashboard](https://github.com/akhilgouda51-debug/hospital-mangement-system/blob/0ec915a0292ff33af5662c87a6182faf83bc75d7/spring1.jpg)


![Hospital Management System Dashboard](https://github.com/akhilgouda51-debug/hospital-mangement-system/blob/6a49047e0bd2af408aad25a4a610655014b1f6ea/spring2.jpg)


![Hospital Management System Dashboard](https://github.com/akhilgouda51-debug/hospital-mangement-system/blob/56922abffcbdb2b0a569ae8cb18d09ee20eb7700/spring3.png)


![Hospital Management System Dashboard](https://github.com/akhilgouda51-debug/hospital-mangement-system/blob/f853d085dd85cfdc6e30bcd8b73eca18ff1733ec/spring4.jpg)


![Hospital Management System Dashboard](https://github.com/akhilgouda51-debug/hospital-mangement-system/blob/087237e5363f2d3626289f95814447c148f0696b/spring5.jpg)



## 🚀 Technologies Used

- Java 17+
- Spring Boot 3.3.5
- Spring Web (REST API)
- Spring Data JPA
- Hibernate
- H2 Database
- HTML5
- CSS3
- Bootstrap 5
- JavaScript

## ✨ Features

- Add new patient records
- View all registered patients
- Update existing patient details
- Delete patient records
- Search patients by admission date
- Search patients by ailment
- Search patients by assigned doctor
- Doctor-wise patient count summary
- Input validation
- Responsive dashboard
- H2 database console

## 📋 Patient Details

The system manages the following patient information:

- Patient ID
- Patient Name
- Age
- Gender
- Admission Date
- Ailment
- Assigned Doctor

## ⚙️ Requirements

- JDK 17 or later
- Spring Tools Suite (STS)
- Maven
- Web browser

No separate backend or database installation is required when using the embedded H2 configuration.

## 📥 Project Installation

1. Download or clone this repository.

2. Open Spring Tools Suite.

3. Select **File → Import → Maven → Existing Maven Projects**.

4. Browse to the extracted project folder.

5. Select the project and click **Finish**.

6. Wait for Maven to download all dependencies.

7. Open `HospitalManagementApplication.java`.

8. Right-click and select **Run As → Spring Boot App**.

## 🌐 Application URLs

| Component | URL |
|---|---|
| Hospital Dashboard | http://localhost:8081/ |
| Patient REST API | http://localhost:8081/api/v1/patients |
| H2 Database Console | http://localhost:8081/h2-console |

## 🗄️ H2 Database Configuration

The project uses a file-based H2 database.

| Setting | Value |
|---|---|
| Driver Class | org.h2.Driver |
| JDBC URL | jdbc:h2:file:./data/hospitaldb |
| Username | sa |
| Password | Leave blank |

The database is automatically initialized by Spring Data JPA.

Patient records are stored in the project's `data` folder and remain available after restarting the application.

## 🔗 REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/patients | Add a patient |
| GET | /api/v1/patients | Get all patients |
| GET | /api/v1/patients/{patientId} | Get patient by ID |
| PUT | /api/v1/patients/{patientId} | Update patient |
| DELETE | /api/v1/patients/{patientId} | Delete patient |
| GET | /api/v1/patients/reports/admissions | Admission date report |
| GET | /api/v1/patients/reports/ailment | Search by ailment |
| GET | /api/v1/patients/reports/doctor | Search by doctor |
| GET | /api/v1/patients/reports/doctor-counts | Doctor-wise patient count |

## 📝 Example JSON Request

```json
{
  "patientName": "Rahul Sharma",
  "age": 35,
  "gender": "Male",
  "admissionDate": "2026-11-30",
  "ailment": "Fever",
  "assignedDoctor": "Dr. Kumar"
}
