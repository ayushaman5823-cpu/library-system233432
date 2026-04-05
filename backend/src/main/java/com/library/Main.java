package com.library;

import org.apache.catalina.Context;
import org.apache.catalina.startup.Tomcat;
import com.library.controller.AuthServlet;
import com.library.controller.BookServlet;
import com.library.controller.TransactionServlet;
import com.library.controller.UserServlet;
import java.io.File;

/**
 * Professional Entry Point for The Living Archive Backend.
 * Uses Embedded Tomcat to start the application as a simple Java class.
 */
public class Main {
    public static void main(String[] args) throws Exception {
        String webappDirLocation = "src/main/webapp/";
        Tomcat tomcat = new Tomcat();

        // The port that we should run on can be set via environment variable
        String webPort = System.getenv("PORT");
        if(webPort == null || webPort.isEmpty()) {
            webPort = "8081";
        }

        tomcat.setPort(Integer.valueOf(webPort));

        // Point to the webapp directory
        Context ctx = tomcat.addWebapp("/library-backend", new File(webappDirLocation).getAbsolutePath());
        
        // This is the CRITICAL fix for NoClassDefFoundError: 
        // Tell Tomcat to use the same classloader as our Main class so it can find Servlets/DAOs
        ctx.setParentClassLoader(Main.class.getClassLoader());

        // MANUALLY map servlets to bypass annotation scanning issues in Embedded Tomcat
        // This is much faster and 100% reliable for small projects.
        
        // 1. AuthServlet
        Tomcat.addServlet(ctx, "AuthServlet", new AuthServlet());
        ctx.addServletMappingDecoded("/api/auth/*", "AuthServlet");
        
        // 2. BookServlet
        Tomcat.addServlet(ctx, "BookServlet", new BookServlet());
        ctx.addServletMappingDecoded("/api/books", "BookServlet");
        
        // 3. UserServlet
        Tomcat.addServlet(ctx, "UserServlet", new UserServlet());
        ctx.addServletMappingDecoded("/api/users", "UserServlet");
        
        // 4. TransactionServlet
        Tomcat.addServlet(ctx, "TransactionServlet", new TransactionServlet());
        ctx.addServletMappingDecoded("/api/transactions", "TransactionServlet");

        System.out.println("Configuring app with basedir: " + new File("./" + webappDirLocation).getAbsolutePath());
        System.out.println("Mapped /api/auth/*, /api/books, /api/users, /api/transactions");

        // Standard Tomcat initialization
        tomcat.getConnector(); 
        
        System.out.println("Starting backend at http://localhost:" + webPort + "/library-backend");
        tomcat.start();
        tomcat.getServer().await();
    }
}
