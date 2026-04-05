# Stage 1: Build Java App
FROM maven:3.8.4-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn package -DskipTests

# Stage 2: Run with OpenJDK
FROM openjdk:17-slim
WORKDIR /app
COPY --from=build /app/target/library-backend-1.0-SNAPSHOT.war ./app.war
COPY --from=build /app/target/classes ./classes
# We need the dependencies and the Main class.
# Since we are using Embedded Tomcat, we need to run com.library.Main
# The maven-war-plugin doesn't necessarily include everything for a stand-alone run 
# so we might need to use the target folder structure.
COPY --from=build /app/target/lib ./lib
# Alternatively, use the 'exec:java' approach if dependencies are properly copied.
# But for a container, it's better to have a fat jar or all libs in a folder.

# Let's use a simpler approach: build a fat jar or use Maven in the runtime?
# No, let's just use the build artifacts.
# In pom.xml, we have exec-maven-plugin.
# For Docker, we'll just use the build stage to compile and then run with java.
ENTRYPOINT ["java", "-cp", "app.war:lib/*", "com.library.Main"]
