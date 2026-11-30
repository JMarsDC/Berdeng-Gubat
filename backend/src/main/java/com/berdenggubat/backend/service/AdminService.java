package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.Admin;
import com.berdenggubat.backend.repository.AdminRepository;
import org.springframework.stereotype.Service;

@Service
public class AdminService {
    private final AdminRepository repo;
    public AdminService(AdminRepository repo) { this.repo = repo; }

    public Admin getByUserId(int userId) {
        return repo.findByUserUserId(userId)
                .orElseThrow(() -> new RuntimeException("This user has no admin record"));
    }
}