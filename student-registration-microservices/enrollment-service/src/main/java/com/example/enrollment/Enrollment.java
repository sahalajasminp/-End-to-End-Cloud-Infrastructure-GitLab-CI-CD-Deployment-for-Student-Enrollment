package com.example.enrollment;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.Instant;
@Entity
@Table(uniqueConstraints=@UniqueConstraint(columnNames={"student_id","course_id"}))
public class Enrollment {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotNull @Column(name="student_id",nullable=false) private Long studentId;
 @NotNull @Column(name="course_id",nullable=false) private Long courseId;
 private Instant enrolledAt;
 protected Enrollment(){}
 public Enrollment(Long studentId,Long courseId){this.studentId=studentId;this.courseId=courseId;this.enrolledAt=Instant.now();}
 public Long getId(){return id;} public Long getStudentId(){return studentId;} public Long getCourseId(){return courseId;} public Instant getEnrolledAt(){return enrolledAt;}
 public void setStudentId(Long studentId){this.studentId=studentId;}
 public void setCourseId(Long courseId){this.courseId=courseId;}
}
