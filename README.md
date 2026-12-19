# Smart Parking Management System

A local parking desk demo built with React, Spring Boot and MySQL. Create parking slots, record vehicle entry and exit, and review parking history.

[Try the parking simulation](https://vamshi0011.github.io/#park) to see how the lowest free slot is assigned. The browser example uses eight slots and releases cars in arrival order. The full application below uses vehicle numbers and a MySQL database.

## How a parking session works

1. Create the available slots in the dashboard.
2. Enter a vehicle number to start a session.
3. Use the same number at exit. The backend calculates the fee and releases the slot.
4. Check the session in parking history.

The fee is 20 per completed hour with a one-hour minimum. For example, 45 minutes and 90 minutes both cost 20. Two hours cost 40.

## Run locally

Use JDK 17, Maven, MySQL, Node.js and npm. Create a local database named `parkingdb` and a dedicated database user with access to that database. Spring creates or updates the tables at startup.

Set `PARKING_DB_USER` and `PARKING_DB_PASSWORD` in the backend process environment. In PowerShell, from the project root, use the following commands. The password prompt keeps the password out of command history.

```powershell
$env:PARKING_DB_USER = Read-Host "Local MySQL username"
$env:PARKING_DB_PASSWORD = (Get-Credential -UserName $env:PARKING_DB_USER -Message "Local MySQL credentials").GetNetworkCredential().Password
cd backend
mvn spring-boot:run
```

The API runs on port 8080. After the first startup, use your local database client to create a demo user in the `users` table with a username and a disposable password. This is a separate account from the MySQL user.

In another terminal, from the project root, start the dashboard.

```sh
cd frontend/parking-dashboard
npm ci
npm start
```

Open [the dashboard](http://localhost:3000) and sign in with the demo user. Use port 3000 to match the backend's allowed origin.

## Project map

| Component | Responsibility |
| --- | --- |
| [React dashboard](frontend/parking-dashboard/src/components) | Login, slot creation, vehicle entry and exit |
| [API client](frontend/parking-dashboard/src/services/api.js) | Requests to the Spring Boot server |
| [Parking service](backend/src/main/java/com/smartparking/service/ParkingService.java) | Allocation and session history |
| [Fee calculator](backend/src/main/java/com/smartparking/util/FeeCalculator.java) | Duration and billing rules |

## Demo limitations

Use only synthetic vehicle numbers and disposable credentials. The current login compares plaintext passwords and the parking API lacks server-side access control. Keep the demo local. Before deployment, add password hashing, server-side authorization and tests for simultaneous parking requests.
