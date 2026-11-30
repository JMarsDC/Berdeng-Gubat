package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.Fundraiser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;


public interface FundraiserRepository extends JpaRepository<Fundraiser, Integer> {
    List<Fundraiser> findByOrganizationOrgId(int orgId);
    List<Fundraiser> findBySiteSiteId(int siteId);
    List<Fundraiser> findByStatus(String status);

    // Dashboard search: ACTIVE fundraisers filtered by keyword + location (any param may be null)
    @Query("SELECT f FROM Fundraiser f WHERE f.status = 'ACTIVE' AND " +
            "(:keyword IS NULL OR LOWER(f.site.siteName) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "   OR LOWER(f.title) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
            "(:region IS NULL OR f.site.region = :region) AND " +
            "(:province IS NULL OR f.site.province = :province) AND " +
            "(:municipality IS NULL OR f.site.municipality = :municipality) " +
            "ORDER BY f.fundraiserId DESC")
    List<Fundraiser> search(@Param("keyword") String keyword, @Param("region") String region,
                            @Param("province") String province, @Param("municipality") String municipality);
}