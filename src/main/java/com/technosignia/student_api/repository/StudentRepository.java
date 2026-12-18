package com.technosignia.student_api.repository;
import org.springframework.data.jpa.repository.JpaRepository;

import com.technosignia.student_api.entity.Student;

public interface StudentRepository
        extends JpaRepository<Student, Long> {

}