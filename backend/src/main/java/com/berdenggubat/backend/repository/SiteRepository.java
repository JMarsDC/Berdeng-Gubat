package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.Site;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface SiteRepository extends JpaRepository<Site, Integer> {
    List<Site> findByOrganizationOrgId(int orgId);

    // sites that do not have a fundraiser yet (shown on the Organization dashboard)
    @Query("SELECT s FROM Site s WHERE s.siteId NOT IN (SELECT f.site.siteId FROM Fundraiser f) ORDER BY s.siteId DESC")
    List<Site> findAvailable();

    // keyword + geographic filter; any parameter may be null
    @Query("SELECT s FROM Site s WHERE " +
            "(:keyword IS NULL OR LOWER(s.siteName) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
            "(:region IS NULL OR s.region = :region) AND " +
            "(:province IS NULL OR s.province = :province) AND " +
            "(:municipality IS NULL OR s.municipality = :municipality)")
    List<Site> search(@Param("keyword") String keyword, @Param("region") String region,
                      @Param("province") String province, @Param("municipality") String municipality);
}