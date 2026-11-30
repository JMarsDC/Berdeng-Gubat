package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.Fundraiser;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FundraiserRepository extends JpaRepository<Fundraiser, Integer> {
    List<Fundraiser> findByOrganizationOrgId(int orgId);
    List<Fundraiser> findBySiteSiteId(int siteId);
    List<Fundraiser> findByStatus(String status);
}