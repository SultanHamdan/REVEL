// File: src/main/java/com/portal/config/WebConfig.java
package com.portal.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.config.CorsRegistry;
import org.springframework.web.reactive.config.EnableWebFlux;
import org.springframework.web.reactive.config.WebFluxConfigurer;

/**
 * WebFlux Configuration
 * --------------------------------------------------------------------
 * Configures CORS (Cross-Origin Resource Sharing) to allow
 * our React frontend to communicate with this backend.
 * --------------------------------------------------------------------
 * What is CORS?
 * - Browsers block requests from one origin to another for security
 * - Our React app runs on localhost:3000
 * - Our backend runs on localhost:8080
 * - CORS configuration allows this cross-origin communication
 */
@Configuration
@EnableWebFlux
public class WebConfig implements WebFluxConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000")  // React app
                .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);  // Cache preflight response for 1 hour
    }
}