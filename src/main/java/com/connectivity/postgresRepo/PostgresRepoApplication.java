package com.connectivity.postgresRepo;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class PostgresRepoApplication {

    public static void main(String[] args) {
        SpringApplication.run(PostgresRepoApplication.class, args);
    }

    @Bean
    CommandLineRunner demo(UserRepository repo) {
        return args -> {
            System.out.println("=== Saving users ===");
            repo.save(new User("Alice", "alice@example.com"));
            repo.save(new User("Bob", "bob@example.com"));

            System.out.println("=== All users ===");
            repo.findAll().forEach(System.out::println);

            System.out.println("=== Find by name ===");
            repo.findByName("Alice").forEach(System.out::println);
        };
    }
}