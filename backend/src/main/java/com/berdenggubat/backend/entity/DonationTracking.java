package com.berdenggubat.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "donation_tracking")
public class DonationTracking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int donationTrackingId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private Double paymentAmount;
    private String paymentMethod;   // GCASH, PAYMAYA, BANK_TRANSFER
    private String paymentStatus;   // PENDING, COMPLETED, FAILED
    private LocalDateTime donatedAt;

    // TODO: Uncomment once Green dev creates Donation
    // (MELOCOTON) ALREADY UNCOMMENTED: 12/2/2026
     @OneToOne
     @JoinColumn(name = "donation_id")
     private Donation donation;

    // TODO: Uncomment once Red dev creates TreeTracker
    // @ManyToOne
    // @JoinColumn(name = "tracker_id")
    // private TreeTracker treeTracker;

    // TODO: Uncomment once Green dev creates Donation
    // (MELOCOTON) ALREADY UNCOMMENTED: 12/2/2026
     public Donation getDonation() { return donation; }
     public void setDonation(Donation donation) { this.donation = donation; }

    // TODO: Uncomment once Red dev creates TreeTracker
    // public TreeTracker getTreeTracker() { return treeTracker; }
    // public void setTreeTracker(TreeTracker treeTracker) { this.treeTracker = treeTracker; }

    public DonationTracking() {}

    public int getDonationTrackingId() {
        return donationTrackingId;
    }

    public void setDonationTrackingId(int donationTrackingId) {
        this.donationTrackingId = donationTrackingId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Double getPaymentAmount() {
        return paymentAmount;
    }

    public void setPaymentAmount(Double paymentAmount) {
        this.paymentAmount = paymentAmount;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public LocalDateTime getDonatedAt() {
        return donatedAt;
    }

    public void setDonatedAt(LocalDateTime donatedAt) {
        this.donatedAt = donatedAt;
    }
}