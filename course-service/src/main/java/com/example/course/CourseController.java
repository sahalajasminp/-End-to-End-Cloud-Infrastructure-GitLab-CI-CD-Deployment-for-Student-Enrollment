package com.example.course;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseRepository repository;
    public CourseController(CourseRepository repository) { this.repository = repository; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course create(@Valid @RequestBody Course course) {
        if (repository.existsByCourseCode(course.getCourseCode()))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Course code already exists");
        return repository.save(course);
    }

    @GetMapping
    public List<Course> getAll() { return repository.findAll(); }

    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
    }

    @PutMapping("/{id}")
    public Course update(@PathVariable Long id, @Valid @RequestBody Course input) {
        Course course = getById(id);
        if (!course.getCourseCode().equals(input.getCourseCode())
                && repository.existsByCourseCode(input.getCourseCode()))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Course code already exists");
        course.setCourseCode(input.getCourseCode());
        course.setTitle(input.getTitle());
        course.setDurationWeeks(input.getDurationWeeks());
        return repository.save(course);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id))
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found");
        repository.deleteById(id);
    }
}
