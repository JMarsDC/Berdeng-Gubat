package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.Organization;
import com.berdenggubat.backend.service.OrganizationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/organizations")
@CrossOrigin(origins = "http://localhost:5173")
public class OrganizationController {
    private final OrganizationService service;
    public OrganizationController(OrganizationService service) { this.service = service; }

    @PostMapping
    public Organization submit(@RequestBody Organization o) { return service.submit(o); }

    @GetMapping("/pending")
    public List<Organization> pending() { return service.getPending(); }

    @GetMapping("/{id}")
    public Organization one(@PathVariable int id) { return service.getById(id); }

    @GetMapping("/user/{userId}")
    public List<Organization> byUser(@PathVariable int userId) { return service.getByUser(userId); }

    @PutMapping("/{id}/approve")
    public Organization approve(@PathVariable int id, @RequestBody Map<String, Integer> body) {
        return service.approve(id, body.get("adminId"));
    }

    @PutMapping("/{id}/reject")
    public Organization reject(@PathVariable int id, @RequestBody Map<String, Integer> body) {
        return service.reject(id, body.get("adminId"));
    }

    @PutMapping("/{id}")
    public Organization update(@PathVariable int id, @RequestBody Organization o) { return service.updateDetails(id, o); }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e) { return ResponseEntity.badRequest().body(e.getMessage()); }
}