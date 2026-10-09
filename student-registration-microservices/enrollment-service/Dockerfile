FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY pom.xml .
COPY student-service ./student-service
COPY course-service ./course-service
COPY enrollment-service ./enrollment-service
RUN mvn -B -pl enrollment-service -am -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /workspace/enrollment-service/target/enrollment-service-1.0.0.jar app.jar
EXPOSE 8083
ENTRYPOINT ["java","-jar","/app/app.jar"]
