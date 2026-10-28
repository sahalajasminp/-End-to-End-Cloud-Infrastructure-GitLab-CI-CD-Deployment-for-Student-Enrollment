FROM maven:3.9-eclipse-temurin-21 As builder
WORKDIR  /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", " enrollment-service-0.0.1-SNAPSHOT.jar"]
