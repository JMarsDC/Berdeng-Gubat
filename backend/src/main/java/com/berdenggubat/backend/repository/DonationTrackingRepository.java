package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.DonationTracking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

//MELOCOTON: 2/12/2026
//adding one more import
import java.util.Optional;




public interface DonationTrackingRepository extends JpaRepository<DonationTracking, Integer> {
    List<DonationTracking> findByUserUserIdOrderByDonatedAtDesc(int userId);

    //MELOCOTON: 2/12/2026
    //adding one more method

    Optional<DonationTracking> findByDonationDonationId(int donationId);
}