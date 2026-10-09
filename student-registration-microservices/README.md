# Student Registration Microservices (DevOps Project)

A beginner-friendly Java 21 + Spring Boot REST API project with three independently deployable services:
- Student Service (8081): student registration CRUD
- Course Service (8082): course catalogue CRUD and demo seed data
- Enrollment Service (8083): enroll a student in a course; calls Student and Course REST APIs to validate IDs

## Technology
Java 21, Spring Boot 3.5.x, Maven, Spring Web/REST, Spring Data JPA, H2 database for local demo, Docker, Docker Compose, GitLab CI/CD.

> Demo note: H2 in-memory databases are used to keep the first run simple. Data is lost when a service restarts. For a production-like setup, use persistent PostgreSQL/MySQL per service, external secrets, authentication, and service timeouts/retries.

## Run locally
Install JDK 21 and Maven 3.9+.

From the project root:
```bash
mvn clean test
mvn -pl student-service spring-boot:run
```
Open separate terminals for the other two services:
```bash
mvn -pl course-service spring-boot:run
mvn -pl enrollment-service spring-boot:run
```
For easiest full-stack run, use Docker Compose:
```bash
docker compose up --build
```
Compose maps ports 8081, 8082, 8083 to the host and configures Enrollment Service to call the other services by Compose DNS names.

## REST API reference
### Students (`http://localhost:8081`)
- `POST /api/students` create
- `GET /api/students` list
- `GET /api/students/{id}` read
- `PUT /api/students/{id}` update
- `DELETE /api/students/{id}` delete

Create body:
```json
{"fullName":"Anu Nair","email":"anu@example.com","phone":"9876543210"}
```

### Courses (`http://localhost:8082`)
- `POST /api/courses` create
- `GET /api/courses` list
- `GET /api/courses/{id}` read
- `PUT /api/courses/{id}` update
- `DELETE /api/courses/{id}` delete

Create body:
```json
{"code":"AWS-101","title":"AWS Fundamentals","fee":9999.00,"durationMonths":2}
```
Three demo courses are inserted automatically on first start if the course database is empty.

### Enrollments (`http://localhost:8083`)
- `POST /api/enrollments` create enrollment; validates student and course by calling their REST APIs
- `PUT /api/enrollments/{id}` update the student/course assignment; validates both IDs and prevents duplicates
- `GET /api/enrollments` list all
- `GET /api/enrollments/{id}` read one
- `GET /api/enrollments/student/{studentId}` list a student's enrollments
- `DELETE /api/enrollments/{id}` delete

Enrollment body:
```json
{"studentId":1,"courseId":1}
```
The IDs must exist. Duplicate student/course enrollment returns HTTP 409.

## Test with curl
Create a student:
```bash
curl -i -X POST http://localhost:8081/api/students -H "Content-Type: application/json" -d '{"fullName":"Anu Nair","email":"anu@example.com","phone":"9876543210"}'
```
List courses:
```bash
curl -i http://localhost:8082/api/courses
```
Enroll student 1 in course 1:
```bash
curl -i -X POST http://localhost:8083/api/enrollments -H "Content-Type: application/json" -d '{"studentId":1,"courseId":1}'
```
Check enrollment:
```bash
curl -i http://localhost:8083/api/enrollments
```
Health endpoints:
- `http://localhost:8081/actuator/health`
- `http://localhost:8082/actuator/health`
- `http://localhost:8083/actuator/health`

## GitLab CI/CD
The included `.gitlab-ci.yml` runs:
1. `test`: Maven tests
2. `package`: packages all services and saves JAR artifacts
3. `image`: builds and pushes three Docker images to GitLab Container Registry tagged with the commit SHA

Push the project to your GitLab repository:
```bash
git init
git add .
git commit -m "Initial student registration microservices"
git branch -M main
git remote add origin https://gitlab.com/YOUR-GROUP/YOUR-PROJECT.git
git push -u origin main
```
In GitLab, check **Build > Pipelines** and **Deploy > Container Registry**. The built-in `CI_REGISTRY`, `CI_REGISTRY_USER`, and `CI_REGISTRY_PASSWORD` variables are used for registry login. Docker-in-Docker requires a compatible Linux Docker runner with privileged mode enabled. If your runner does not allow privileged DinD, use a shell runner with Docker installed or a rootless BuildKit approach and adapt the pipeline.

## Suggested next improvements
1. Add unit/integration tests for controller and service logic.
2. Replace H2 with persistent MySQL/PostgreSQL.
3. Add API Gateway, centralized config, authentication/authorization, and Swagger/OpenAPI.
4. Deploy to a Linux VM or Kubernetes only after CI and local Docker Compose work.


## Complete CRUD example: update an enrollment
```bash
curl -i -X PUT http://localhost:8083/api/enrollments/1 \
  -H "Content-Type: application/json" \
  -d '{"studentId":1,"courseId":2}'
```
This changes enrollment 1 to student 1 and course 2. Both IDs must exist, and duplicate student/course combinations are rejected.
