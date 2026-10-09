package com.example.enrollment;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;
@Configuration
public class ApiClientConfig {
 @Bean RestClient studentClient(@Value("${services.student-url:http://localhost:8081}") String url){return RestClient.builder().baseUrl(url).build();}
 @Bean RestClient courseClient(@Value("${services.course-url:http://localhost:8082}") String url){return RestClient.builder().baseUrl(url).build();}
}
