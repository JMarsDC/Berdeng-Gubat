package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.DonationTracking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DonationTrackingRepository extends JpaRepository<DonationTracking, Integer> {
    List<DonationTracking> findByUserUserIdOrderByDonatedAtDesc(int userId);
}