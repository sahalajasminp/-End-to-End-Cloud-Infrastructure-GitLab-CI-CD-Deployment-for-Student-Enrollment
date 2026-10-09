package com.example.enrollment;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/enrollments")
public class EnrollmentController {
 private final EnrollmentRepository repo; private final RestClient students; private final RestClient courses;
 public EnrollmentController(EnrollmentRepository repo,RestClient studentClient,RestClient courseClient){this.repo=repo;this.students=studentClient;this.courses=courseClient;}
 public record EnrollmentRequest(@NotNull Long studentId,@NotNull Long courseId){}
 @GetMapping public List<Enrollment> all(){return repo.findAll();}
 @GetMapping("/{id}") public Enrollment one(@PathVariable Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Enrollment not found"));}
 @GetMapping("/student/{studentId}") public List<Enrollment> byStudent(@PathVariable Long studentId){return repo.findByStudentId(studentId);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED)
 public Enrollment enroll(@Valid @RequestBody EnrollmentRequest request){
  verifyExists(students,"/api/students/{id}",request.studentId(),"Student");
  verifyExists(courses,"/api/courses/{id}",request.courseId(),"Course");
  if(repo.existsByStudentIdAndCourseId(request.studentId(),request.courseId()))throw new ResponseStatusException(HttpStatus.CONFLICT,"Student is already enrolled in this course");
  return repo.save(new Enrollment(request.studentId(),request.courseId()));
 }
 @PutMapping("/{id}") public Enrollment update(@PathVariable Long id,@Valid @RequestBody EnrollmentRequest request){
  Enrollment existing=one(id);
  verifyExists(students,"/api/students/{id}",request.studentId(),"Student");
  verifyExists(courses,"/api/courses/{id}",request.courseId(),"Course");
  if(repo.existsByStudentIdAndCourseIdAndIdNot(request.studentId(),request.courseId(),id))
   throw new ResponseStatusException(HttpStatus.CONFLICT,"Student is already enrolled in this course");
  existing.setStudentId(request.studentId()); existing.setCourseId(request.courseId());
  return repo.save(existing);
 }
 private void verifyExists(RestClient client,String path,Long id,String label){
  try { client.get().uri(path,id).retrieve().toBodilessEntity(); }
  catch(RestClientResponseException ex){
   if(ex.getStatusCode().value()==404)throw new ResponseStatusException(HttpStatus.BAD_REQUEST,label+" ID does not exist");
   throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,label+" service returned an error");
  } catch(Exception ex){throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,label+" service is unavailable");}
 }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){if(!repo.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Enrollment not found");repo.deleteById(id);}
}
