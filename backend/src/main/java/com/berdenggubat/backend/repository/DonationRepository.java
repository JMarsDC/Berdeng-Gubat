//MELOCOTON: 12/2/2026

package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.Donation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonationRepository extends JpaRepository<
        Donation,
        Integer
        > {
        List<Donation> findByUserUserIdOrderByDonatedAtDesc(int userUserId);
        List<Donation> findByFundraiserFundraiserIdOrderByDonatedAtDesc(int fundraiserId);
}
