package com.example.course;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.math.BigDecimal;
import java.util.List;
@RestController @RequestMapping("/api/courses")
public class CourseController {
 private final CourseRepository repo;
 public CourseController(CourseRepository repo){this.repo=repo;}
 @GetMapping public List<Course> all(){return repo.findAll();}
 @GetMapping("/{id}") public Course one(@PathVariable Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Course not found"));}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Course create(@Valid @RequestBody Course c){return repo.save(c);}
 @PutMapping("/{id}") public Course update(@PathVariable Long id,@Valid @RequestBody Course input){Course c=one(id);c.setCode(input.getCode());c.setTitle(input.getTitle());c.setFee(input.getFee());c.setDurationMonths(input.getDurationMonths());return repo.save(c);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){if(!repo.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Course not found");repo.deleteById(id);}
}
