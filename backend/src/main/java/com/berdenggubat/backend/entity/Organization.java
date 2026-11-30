package com.berdenggubat.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "organizations")
public class Organization {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int orgId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;               // the applicant / owner

    @ManyToOne
    @JoinColumn(name = "reviewed_by")
    private Admin reviewedBy;        // set when an admin approves/rejects

    private String orgName;
    private String verificationStatus;  // PENDING, VERIFIED, REJECTED
    private String contactNumber;
    private String address;

    public Organization() {}

    public int getOrgId() {
        return orgId;
    }

    public void setOrgId(int orgId) {
        this.orgId = orgId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Admin getReviewedBy() {
        return reviewedBy;
    }

    public void setReviewedBy(Admin reviewedBy) {
        this.reviewedBy = reviewedBy;
    }

    public String getOrgName() {
        return orgName;
    }

    public void setOrgName(String orgName) {
        this.orgName = orgName;
    }

    public String getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(String verificationStatus) {
        this.verificationStatus = verificationStatus;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }
}