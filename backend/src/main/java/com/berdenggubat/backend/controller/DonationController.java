package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.Donation;
import com.berdenggubat.backend.service.DonationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/donations")
@CrossOrigin(origins = "http://localhost:5173")

public class DonationController {
    private final DonationService service;
    public DonationController(
            DonationService service
    ) {
        this.service = service;
    }

    @PostMapping
    public Donation donate(
            @RequestBody Donation d
    ) {
        return service.donate(d);
    }

    @GetMapping("/{id}")
    public Donation one(
            @PathVariable int id
    ) {
        return service.getById(id);
    }

    @GetMapping("/user/{userId}")
    public List<Donation> byUser(
            @PathVariable int userId
    ) {
        return service.getByUser(userId);
    }

    @GetMapping("/fundraiser/{fundraiserId}")
    public List<Donation> byFundraiser(
            @PathVariable int fundraiserId
    ) {
        return service.getByFundraiser(fundraiserId);
    }

    @PutMapping("/{id}/status")
    public Donation status(
            @PathVariable int id,
            @RequestBody Map<String, String> body
    ) {
        return service.updateStatus(
                id,
                body.get("paymentStatus")
        );
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(
            RuntimeException e
    ) { return ResponseEntity.badRequest().body(
            e.getMessage()
    );
    }
}

