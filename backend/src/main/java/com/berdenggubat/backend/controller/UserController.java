package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.User;
import com.berdenggubat.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public User getProfile(@PathVariable int id) {
        return userService.getById(id);
    }

    @PutMapping("/{id}")
    public User updateProfile(@PathVariable int id, @RequestBody User user) {
        return userService.updateProfile(id, user);
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e) {
        return ResponseEntity.badRequest().body(e.getMessage());
    }
}