package com.example.enrollment;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
@Entity
@Table(name = "enrollments")
public class Enrollment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotNull private Long studentId;
    @NotNull private Long courseId;
    private String status = "ENROLLED";
    public Enrollment() {}
    public Enrollment(Long studentId, Long courseId) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.status = "ENROLLED";
    }
    public Long getId() { return id; }
    public Long getStudentId() { return studentId; }
    public Long getCourseId() { return courseId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
