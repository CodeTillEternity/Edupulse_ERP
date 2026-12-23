# Multi-stage production build for EduPulse ERP Backend
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn -B -q dependency:go-offline

COPY src ./src
RUN mvn -B package -DskipTests

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

RUN addgroup -S edupulse && adduser -S edupulse -G edupulse \
    && apk add --no-cache curl

COPY --from=build /app/target/*.jar app.jar
RUN mkdir -p /app/uploads && chown -R edupulse:edupulse /app

USER edupulse
EXPOSE 8081

HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=3 \
  CMD curl -fsS http://localhost:8081/actuator/health || exit 1

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=55.0", "-XX:+UseSerialGC", "-Xss256k", "-jar", "app.jar"]
