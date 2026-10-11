package com.example.enrollment;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {
    private final EnrollmentRepository repository;
    private final RestClient studentClient;
    private final RestClient courseClient;

    public EnrollmentController(EnrollmentRepository repository,
                                RestClient studentClient, RestClient courseClient) {
        this.repository = repository;
        this.studentClient = studentClient;
        this.courseClient = courseClient;
    }

    public record CreateEnrollmentRequest(@NotNull Long studentId, @NotNull Long courseId) {}

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Enrollment create(@Valid @RequestBody CreateEnrollmentRequest request) {
        try {
            studentClient.get().uri("/api/students/{id}", request.studentId())
                    .retrieve().toBodilessEntity();
            courseClient.get().uri("/api/courses/{id}", request.courseId())
                    .retrieve().toBodilessEntity();
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Student/course not found or dependent service unavailable");
        }
        return repository.save(new Enrollment(request.studentId(), request.courseId()));
    }

    @GetMapping
    public List<Enrollment> getAll() { return repository.findAll(); }

    @GetMapping("/{id}")
    public Enrollment getById(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found"));
    }

    @GetMapping("/student/{studentId}")
    public List<Enrollment> getByStudent(@PathVariable Long studentId) {
        return repository.findByStudentId(studentId);
    }

    @PutMapping("/{id}/status")
    public Enrollment updateStatus(@PathVariable Long id, @RequestParam String status) {
        Enrollment enrollment = getById(id);
        enrollment.setStatus(status);
        return repository.save(enrollment);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id))
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found");
        repository.deleteById(id);
    }
}
