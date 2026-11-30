package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.SiteTracking;
import com.berdenggubat.backend.service.SiteTrackingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/site-tracking")
@CrossOrigin(origins = "http://localhost:5173")
public class SiteTrackingController {
    private final SiteTrackingService service;
    public SiteTrackingController(SiteTrackingService service) { this.service = service; }

    @PostMapping
    public SiteTracking track(@RequestBody SiteTracking st)
    { return service.track(st); }

    @GetMapping("/user/{userId}")
    public List<SiteTracking> byUser(@PathVariable int userId)
    { return service.getByUser(userId); }

    @GetMapping("/site/{siteId}")
    public List<SiteTracking> bySite(@PathVariable int siteId)
    { return service.getBySite(siteId); }

    @PutMapping("/{id}/progress")
    public SiteTracking progress(@PathVariable int id, @RequestBody Map<String, String> body) {
        return service.updateProgress(id, body.get("progressReport"));
    }

    @DeleteMapping("/{id}")
    public String untrack(@PathVariable int id) { service.untrack(id); return "Removed"; }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e) { return ResponseEntity.badRequest().body(e.getMessage()); }
}