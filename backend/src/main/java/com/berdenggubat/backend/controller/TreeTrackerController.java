package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.TreeTracker;
import com.berdenggubat.backend.service.TreeTrackerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tree-tracker")
@CrossOrigin(origins = "http://localhost:5173")
public class TreeTrackerController {
    private final TreeTrackerService service;
    public TreeTrackerController(TreeTrackerService service) { this.service = service; }

    @GetMapping("/user/{userId}")
    public TreeTracker byUser(@PathVariable int userId) { return service.getByUser(userId); }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e) { return ResponseEntity.badRequest().body(e.getMessage()); }
}