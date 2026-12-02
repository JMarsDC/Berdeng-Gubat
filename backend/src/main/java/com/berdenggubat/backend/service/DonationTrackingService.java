package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.*;
import com.berdenggubat.backend.repository.*;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class DonationTrackingService {
    private final DonationTrackingRepository repo;
    private final UserRepository userRepo;
    private final TreeTrackerService treeTrackerService;

    public DonationTrackingService(DonationTrackingRepository repo,
                                   UserRepository userRepo,
                                   TreeTrackerService treeTrackerService) {
        this.repo = repo;
        this.userRepo = userRepo;
        this.treeTrackerService = treeTrackerService;
    }

    public DonationTracking record(DonationTracking d) {
        if (d.getUser() == null) throw new RuntimeException("User is required");
        if (d.getPaymentAmount() == null || d.getPaymentAmount() <= 0)
            throw new RuntimeException("Amount must be greater than 0");
        if (!List.of("GCASH", "PAYMAYA", "BANK_TRANSFER").contains(d.getPaymentMethod()))
            throw new RuntimeException("Invalid payment method");

        User user = userRepo.findById(d.getUser().getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        d.setUser(user);
        d.setPaymentStatus("PENDING");
        d.setDonatedAt(LocalDateTime.now());
        return repo.save(d);
    }

    public List<DonationTracking> getByUser(int userId) {
        return repo.findByUserUserIdOrderByDonatedAtDesc(userId);
    }

    public DonationTracking updateStatus(int id, String status) {
        if (!List.of("PENDING", "COMPLETED", "FAILED").contains(status))
            throw new RuntimeException("Invalid status");
        DonationTracking d = repo.findById(id).orElseThrow(() -> new RuntimeException("Record not found"));
        if ("COMPLETED".equals(d.getPaymentStatus()))
            throw new RuntimeException("A completed donation cannot be changed");
        d.setPaymentStatus(status);
        boolean completed = "COMPLETED".equals(status);
        if (completed) d.setTreeTracker(treeTrackerService.getOrCreate(d.getUser().getUserId()));
        DonationTracking saved = repo.save(d);
        if (completed) treeTrackerService.sync(d.getUser().getUserId());
        return saved;
    }

    // Total of completed donations (used by the Tree Tracker later)
    public double totalCompleted(int userId) {
        return repo.findByUserUserIdOrderByDonatedAtDesc(userId).stream()
                .filter(d -> "COMPLETED".equals(d.getPaymentStatus()))
                .mapToDouble(DonationTracking::getPaymentAmount).sum();
    }
    // No delete on purpose: donation history is never removed.


}