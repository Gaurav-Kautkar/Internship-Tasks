
package com.technosignia.student_api.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BasicApiController {

    @GetMapping("/api/hello")
    public String hello() {
        return "Hello World! Welcome to Spring Boot Day 17.";
    }

@GetMapping("/api/sample-student")
public Map<String, Object> getSampleStudent() {

    Map<String, Object> student = new HashMap<>();

    student.put("id", 101);
    student.put("name", "Rahul Sharma");
    student.put("email", "rahul@gmail.com");
    student.put("course", "MCA");

    return student;
}

}
