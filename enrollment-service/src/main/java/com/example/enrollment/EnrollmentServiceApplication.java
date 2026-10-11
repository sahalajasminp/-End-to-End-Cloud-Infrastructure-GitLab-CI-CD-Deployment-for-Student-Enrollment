package com.example.enrollment;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.web.client.RestClient;
@SpringBootApplication
public class EnrollmentServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(EnrollmentServiceApplication.class, args);
    }
    @Bean
    RestClient studentClient(@Value("${services.student-url}") String url) {
        return RestClient.builder().baseUrl(url).build();
    }
    @Bean
    RestClient courseClient(@Value("${services.course-url}") String url) {
        return RestClient.builder().baseUrl(url).build();
    }
}
