package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.*;
import com.berdenggubat.backend.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrganizationService {
    private final OrganizationRepository repo;
    private final UserRepository userRepo;
    private final AdminRepository adminRepo;
    private final UserService userService;

    public OrganizationService(
            OrganizationRepository repo,
            UserRepository userRepo,
            AdminRepository adminRepo,
            UserService userService)
    {
        this.repo = repo;
        this.userRepo = userRepo;
        this.adminRepo = adminRepo;
        this.userService = userService;
    }

    // A user applies to become an organization
    public Organization submit(Organization o) {
        if (o.getUser() == null) throw new RuntimeException("User is required");
        if (o.getOrgName() == null || o.getOrgName().isBlank()) throw new RuntimeException("Organization name is required");
        if (o.getContactNumber() == null || o.getContactNumber().isBlank()) throw new RuntimeException("Contact number is required");

        User user = userRepo.findById(o.getUser().getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!"USER".equals(user.getRole()))
            throw new RuntimeException("Only regular users can apply as an organization");
        if (repo.existsByUserUserIdAndVerificationStatusIn(user.getUserId(), List.of("PENDING", "VERIFIED")))
            throw new RuntimeException("You already have a pending or verified application");

        o.setUser(user);
        o.setReviewedBy(null);
        o.setVerificationStatus("PENDING");
        return repo.save(o);
    }

    public Organization getById(int id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Organization not found"));
    }
    public List<Organization> getPending() { return repo.findByVerificationStatus("PENDING"); }
    public List<Organization> getByUser(int userId) { return repo.findByUserUserId(userId); }

    // Admin approves: status -> VERIFIED and the applicant's role -> ORGANIZATION
    public Organization approve(int id, int adminId) {
        Organization o = review(id, adminId, "VERIFIED");
        userService.changeRole(o.getUser().getUserId(), "ORGANIZATION");
        return o;
    }

    public Organization reject(int id, int adminId) { return review(id, adminId, "REJECTED"); }

    private Organization review(int id, int adminId, String newStatus) {
        Organization o = getById(id);
        if (!"PENDING".equals(o.getVerificationStatus()))
            throw new RuntimeException("Only pending applications can be reviewed");
        Admin admin = adminRepo.findById(adminId).orElseThrow(() -> new RuntimeException("Admin not found"));
        o.setReviewedBy(admin);
        o.setVerificationStatus(newStatus);
        return repo.save(o);
    }

    public Organization updateDetails(int id, Organization data) {
        Organization o = getById(id);
        if ("REJECTED".equals(o.getVerificationStatus()))
            throw new RuntimeException("A rejected application cannot be edited");
        if (data.getOrgName() == null || data.getOrgName().isBlank()) throw new RuntimeException("Organization name is required");
        o.setOrgName(data.getOrgName());
        o.setContactNumber(data.getContactNumber());
        o.setAddress(data.getAddress());
        return repo.save(o);
    }
}