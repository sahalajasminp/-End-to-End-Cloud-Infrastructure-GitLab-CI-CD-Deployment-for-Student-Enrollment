package com.example.student;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity
public class Student {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank @Size(max=100) private String fullName;
 @NotBlank @Email @Column(unique=true) private String email;
 @NotBlank private String phone;
 protected Student() {}
 public Student(String fullName, String email, String phone) { this.fullName=fullName; this.email=email; this.phone=phone; }
 public Long getId(){return id;} public String getFullName(){return fullName;} public String getEmail(){return email;} public String getPhone(){return phone;}
 public void setFullName(String v){fullName=v;} public void setEmail(String v){email=v;} public void setPhone(String v){phone=v;}
}
