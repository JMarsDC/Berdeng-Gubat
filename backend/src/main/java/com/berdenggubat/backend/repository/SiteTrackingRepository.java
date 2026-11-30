package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.SiteTracking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SiteTrackingRepository extends JpaRepository<SiteTracking, Integer> {
    List<SiteTracking> findByUserUserId(int userId);
    List<SiteTracking> findBySiteSiteId(int siteId);
    boolean existsByUserUserIdAndSiteSiteId(int userId, int siteId);
}