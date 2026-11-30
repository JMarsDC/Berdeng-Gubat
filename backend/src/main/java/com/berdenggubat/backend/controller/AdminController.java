package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.Admin;
import com.berdenggubat.backend.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admins")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {
    private final AdminService service;

    public AdminController(AdminService service)
    { this.service = service; }

    @GetMapping("/user/{userId}")
    public Admin byUser(@PathVariable int userId) {
        return service.getByUserId(userId); }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e)
    { return ResponseEntity.badRequest().body(e.getMessage()); }
}