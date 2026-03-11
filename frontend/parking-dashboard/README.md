# Smart Parking Management System

## Overview
The Smart Parking Management System is a full-stack web application developed to simplify parking space management in an organized and efficient way. The system allows administrators to manage parking slots, monitor vehicle entry and exit, track parking history, and automatically calculate parking fees based on the duration of parking.

The application is designed with a backend developed using Spring Boot and a frontend built with React. A MySQL database is used to store and manage parking data such as vehicles, slots, and parking sessions.

## Key Features
* Admin login system for secure access to the parking dashboard  
* Automatic parking slot allocation for incoming vehicles  
* Vehicle entry and exit management  
* Parking fee calculation based on entry and exit time  
* Real-time dashboard showing total, available, and occupied slots  
* Parking history tracking with vehicle details and timestamps  
* Vehicle search functionality  
* Ability to clear or manage parking records  

## Technology Stack
Backend  
Java  
Spring Boot  
Spring Data JPA  
REST APIs  
Maven  

Frontend  
React.js  
JavaScript  
Axios  
HTML  
CSS  

Database  
MySQL  

Tools Used  
VS Code  
Git  
GitHub  
Postman  

## Project Structure

smart-parking-system
│
├── backend
│   ├── src
│   ├── pom.xml
│
├── frontend
│   ├── src
│   ├── package.json
│
├── README.md
└── .gitignore


## How to Run the Project

### Backend
1. Navigate to the backend folder

cd backend


2. Run the Spring Boot application

mvn spring-boot:run


Backend will run on:

http://localhost:8080


### Frontend
1. Navigate to the frontend folder

cd frontend


2. Install dependencies

npm install


3. Start the React application

npm start


Frontend will run on:

http://localhost:3000


## Database Setup
Create a database in MySQL:


CREATE DATABASE parkingdb;


Configure the database connection in application.properties:


spring.datasource.url=jdbc:mysql://localhost:3306/parkingdb
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update


## Purpose of the Project
This project was developed to demonstrate full-stack application development using modern technologies. It focuses on building a practical system that applies backend APIs, frontend interaction, and database management in a real-world use case.

## Author
Vamshi Badugu
Computer Science Engineering Graduate