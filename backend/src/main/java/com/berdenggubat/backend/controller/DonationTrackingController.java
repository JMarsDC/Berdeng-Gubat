package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.DonationTracking;
import com.berdenggubat.backend.service.DonationTrackingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/donation-tracking")
@CrossOrigin(origins = "http://localhost:5173")
public class DonationTrackingController {
    private final DonationTrackingService service;
    public DonationTrackingController(DonationTrackingService service) { this.service = service; }

    @PostMapping
    public DonationTracking record(@RequestBody DonationTracking d)
    { return service.record(d); }

    @GetMapping("/user/{userId}")
    public List<DonationTracking> byUser(@PathVariable int userId)
    { return service.getByUser(userId); }

    @GetMapping("/user/{userId}/total")
    public double total(@PathVariable int userId)
    { return service.totalCompleted(userId); }

    @PutMapping("/{id}/status")
    public DonationTracking status(@PathVariable int id, @RequestBody Map<String, String> body) {
        return service.updateStatus(id, body.get("paymentStatus"));
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e) { return ResponseEntity.badRequest().body(e.getMessage()); }
}