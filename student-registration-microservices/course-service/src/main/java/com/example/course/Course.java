package com.example.course;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
@Entity
public class Course {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank @Column(unique=true) private String code;
 @NotBlank private String title;
 @NotNull @PositiveOrZero private BigDecimal fee;
 @NotNull @Min(1) private Integer durationMonths;
 protected Course(){}
 public Course(String code,String title,BigDecimal fee,Integer durationMonths){this.code=code;this.title=title;this.fee=fee;this.durationMonths=durationMonths;}
 public Long getId(){return id;} public String getCode(){return code;} public String getTitle(){return title;} public BigDecimal getFee(){return fee;} public Integer getDurationMonths(){return durationMonths;}
 public void setCode(String v){code=v;} public void setTitle(String v){title=v;} public void setFee(BigDecimal v){fee=v;} public void setDurationMonths(Integer v){durationMonths=v;}
}
