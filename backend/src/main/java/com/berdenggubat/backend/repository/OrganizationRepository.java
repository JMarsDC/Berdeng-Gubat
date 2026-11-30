package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.Organization;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Collection;
import java.util.List;

public interface OrganizationRepository extends JpaRepository<Organization, Integer> {
    List<Organization> findByUserUserId(int userId);
    List<Organization> findByVerificationStatus(String status);
    boolean existsByUserUserIdAndVerificationStatusIn(int userId, Collection<String> statuses);
}