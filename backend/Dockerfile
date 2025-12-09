FROM maven:3.9.9-eclipse-temurin-21-alpine AS build

WORKDIR /app

COPY pom.xml ./
RUN mvn dependency:go-offline

COPY src ./src

RUN mvn clean package -DskipTests=true


FROM eclipse-temurin:21-jdk-alpine

WORKDIR /app
VOLUME /tmp

COPY --from=build /app/target/demo-0.0.1-SNAPSHOT.jar /app/app.jar

EXPOSE 8080


ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar /app/app.jar"]
