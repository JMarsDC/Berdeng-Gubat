package com.berdenggubat.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tree_tracker")
public class TreeTracker {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int trackerId;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private int treesFunded;
    private LocalDateTime lastDonation;

    public TreeTracker() {}

    public void updateTreesFunded(int count) { this.treesFunded = count; }

    public int getTrackerId() { return trackerId; }
    public void setTrackerId(int trackerId) { this.trackerId = trackerId; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public int getTreesFunded() { return treesFunded; }
    public LocalDateTime getLastDonation() { return lastDonation; }
    public void setLastDonation(LocalDateTime lastDonation) { this.lastDonation = lastDonation; }
}