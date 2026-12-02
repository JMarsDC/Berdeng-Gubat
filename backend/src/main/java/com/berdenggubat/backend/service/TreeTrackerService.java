package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.*;
import com.berdenggubat.backend.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TreeTrackerService {
    private static final double PESOS_PER_TREE = 100;

    private final TreeTrackerRepository repo;
    private final UserRepository userRepo;
    private final DonationTrackingRepository donationRepo;

    public TreeTrackerService(TreeTrackerRepository repo, UserRepository userRepo,
                              DonationTrackingRepository donationRepo) {
        this.repo = repo; this.userRepo = userRepo; this.donationRepo = donationRepo;
    }

    // One tracker per user: create it the first time it is needed
    public TreeTracker getOrCreate(int userId) {
        return repo.findByUserUserId(userId).orElseGet(() -> {
            User u = userRepo.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            TreeTracker t = new TreeTracker();
            t.setUser(u);
            return repo.save(t);
        });
    }

    // Recalculate trees from COMPLETED donations (1 tree = 100 pesos)
    public TreeTracker sync(int userId) {
        TreeTracker t = getOrCreate(userId);
        List<DonationTracking> done = donationRepo.findByUserUserIdOrderByDonatedAtDesc(userId)
                .stream().filter(d -> "COMPLETED".equals(d.getPaymentStatus())).toList();
        double total = done.stream().mapToDouble(DonationTracking::getPaymentAmount).sum();
        t.updateTreesFunded((int) (total / PESOS_PER_TREE));
        t.setLastDonation(done.isEmpty() ? null : done.get(0).getDonatedAt());
        return repo.save(t);
    }

    public TreeTracker getByUser(int userId) { return sync(userId); }
}