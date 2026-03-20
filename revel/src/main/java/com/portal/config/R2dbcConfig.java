// File: src/main/java/com/portal/config/R2dbcConfig.java
package com.portal.config;

import io.r2dbc.spi.ConnectionFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.r2dbc.config.EnableR2dbcAuditing;
import org.springframework.r2dbc.connection.R2dbcTransactionManager;
import org.springframework.transaction.ReactiveTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

/**
 * Thought of using JDBC, but it's not a grt idea.
 * What is R2DBC?
 * - R2DBC (Reactive Relational Database Connectivity) is a specification for
 *   reactive programming with SQL databases
 * - Unlike JDBC which blocks threads, R2DBC is non-blocking
 * - Perfect for WebFlux applications that need reactive data access
 * 
 * Why use R2DBC with WebFlux?
 * - Traditional JDBC blocks threads waiting for database responses
 * - R2DBC allows the thread to handle other requests while waiting
 * - This improves resource utilization and scalability
 */
@Configuration
@EnableR2dbcAuditing
@EnableTransactionManagement
public class R2dbcConfig {

    /**
     * This allows us to use @Transactional annotation in our services
     */
    @Bean
    public ReactiveTransactionManager transactionManager(ConnectionFactory connectionFactory) {
        return new R2dbcTransactionManager(connectionFactory);
    }
}