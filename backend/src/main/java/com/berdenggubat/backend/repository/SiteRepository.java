package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.Site;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface SiteRepository extends JpaRepository<Site, Integer> {
    List<Site> findByOrganizationOrgId(int orgId);

    // keyword + geographic filter; any parameter may be null
    @Query("SELECT s FROM Site s WHERE " +
            "(:keyword IS NULL OR LOWER(s.siteName) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
            "(:region IS NULL OR s.region = :region) AND " +
            "(:province IS NULL OR s.province = :province) AND " +
            "(:municipality IS NULL OR s.municipality = :municipality)")
    List<Site> search(@Param("keyword") String keyword, @Param("region") String region,
                      @Param("province") String province, @Param("municipality") String municipality);
}