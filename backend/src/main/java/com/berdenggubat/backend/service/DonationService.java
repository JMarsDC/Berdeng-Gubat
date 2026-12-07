package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.*;
import com.berdenggubat.backend.repository.*;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DonationService {
    private final DonationRepository repo;
    private final UserRepository userRepo;
    private final FundraiserRepository fundraiserRepo;
    private final DonationTrackingRepository trackingRepo;
    private final FundraiserService fundraiserService;

    private static final double MIN_DONATION = 100; //melocoton: constant 100 as MINIMUM FEE

    public DonationService(
            DonationRepository repo,
            UserRepository userRepo,
            FundraiserRepository fundraiserRepo,
            DonationTrackingRepository trackingRepo,
            FundraiserService fundraiserService
    ){
        this.repo = repo;
        this.userRepo = userRepo;
        this.fundraiserRepo = fundraiserRepo;
        this.trackingRepo = trackingRepo;
        this.fundraiserService = fundraiserService;
    }

    @Transactional
    public Donation donate(
            Donation d
    ){
        if (d.getUser() == null || d.getFundraiser() == null)
            throw new RuntimeException("User and fundraiser are required");

        //melocoton: minimum amount argument is here, to limit the donation as the constant MIN_DONATION
        if (d.getPaymentAmount() == null || d.getPaymentAmount() < MIN_DONATION)
            throw new RuntimeException("Minimum amount must be PHP " + (int)MIN_DONATION);
        if (!List.of(
                "GCASH", "PAYMAYA", "BANK_TRANSFER"
                    ).contains(
                            d.getPaymentMethod()
                        )
        )
            throw new RuntimeException("Invalid payment method");

        User user = userRepo.findById(
                d.getUser().getUserId()
                ).orElseThrow(
                        () -> new RuntimeException("User not found")
        );
        Fundraiser f = fundraiserRepo.findById(
                d.getFundraiser().getFundraiserId()
                ).orElseThrow(
                        () -> new RuntimeException("Fundraiser not found")
        );
        if (!"ACTIVE".equals(f.getStatus()))
            throw new RuntimeException("Fundraiser is not accepting donations");

        d.setUser(user);
        d.setFundraiser(f);
        d.setPaymentStatus("PENDING");
        d.setDonatedAt(LocalDateTime.now());
        Donation saved = repo.save(d);

        DonationTracking t = new DonationTracking();
        t.setDonation(saved);
        t.setUser(user);
        t.setPaymentAmount(saved.getPaymentAmount());
        t.setPaymentMethod(saved.getPaymentMethod());
        t.setPaymentStatus(saved.getPaymentStatus());
        t.setDonatedAt(saved.getDonatedAt());
        trackingRepo.save(t);
        return saved;
    }

    // Confirm or fail a payment
    @Transactional
    public Donation updateStatus(int id, String status) {
        if (!List.of("PENDING", "COMPLETED", "FAILED").contains(status))
            throw new RuntimeException("Invalid status");
        Donation d = getById(id);
        if ("COMPLETED".equals(d.getPaymentStatus()))
            throw new RuntimeException("A completed donation cannot be changed");

        d.setPaymentStatus(status);

        if ("COMPLETED".equals(status)) // the money reaches the fundraiser
            fundraiserService.addFunds(
                    d.getFundraiser().getFundraiserId(),
                    d.getPaymentAmount()
            );
        Donation saved = repo.save(d);
        
        trackingRepo.findByDonationDonationId(id).ifPresent(
                t -> { // keep the tracking row in sync
                t.setPaymentStatus(status);
                trackingRepo.save(t);
                }
        );
        return saved;
    }

    public Donation getById(
            int id
    ) {
        return repo.findById(id).orElseThrow(
                () -> new RuntimeException("Donation not found")
        );
    }

    public List<Donation> getByUser(
            int userId
    ) {
        return repo.findByUserUserIdOrderByDonatedAtDesc(userId);
    }
    public List<Donation> getByFundraiser(
            int fundraiserId
    ) {
        return repo.findByFundraiserFundraiserIdOrderByDonatedAtDesc(fundraiserId);
    }
    // No delete on purpose: donation history is never removed (same rule as DonationTracking).
}
