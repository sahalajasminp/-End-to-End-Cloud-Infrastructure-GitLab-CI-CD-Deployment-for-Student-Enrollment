package com.example.course;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.math.BigDecimal;
@Configuration
class CourseSeed {
 @Bean CommandLineRunner seedCourses(CourseRepository repo){
  return args -> {
   if(repo.count()==0){
    repo.save(new Course("JAVA-101","Java Programming",new BigDecimal("12000.00"),3));
    repo.save(new Course("DEVOPS-201","DevOps Engineering",new BigDecimal("18000.00"),6));
    repo.save(new Course("CLOUD-101","Cloud Fundamentals",new BigDecimal("15000.00"),4));
   }
  };
 }
}
