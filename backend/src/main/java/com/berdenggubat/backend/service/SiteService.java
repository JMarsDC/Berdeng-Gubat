package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.*;
import com.berdenggubat.backend.repository.*;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SiteService {
    private final SiteRepository repo;
    private final AdminRepository adminRepo;
    private final OrganizationRepository orgRepo;

    public List<Site> getAvailable() { return repo.findAvailable(); }

    // The organization edits the description/announcement text of a site
    public Site updateDescription(int id, String description) {
        if (description == null || description.isBlank()) throw new RuntimeException("Description cannot be empty");
        Site s = getById(id);
        s.setDescription(description.trim());
        return repo.save(s);
    }

    public SiteService(
            SiteRepository repo,
            AdminRepository adminRepo,
            OrganizationRepository orgRepo
    ) {
        this.repo = repo;
        this.adminRepo = adminRepo;
        this.orgRepo = orgRepo;
    }

    public Site create(Site s) {
        if (s.getAdmin() == null) throw new RuntimeException("Admin is required");
        if (s.getSiteName() == null || s.getSiteName().isBlank()) throw new RuntimeException("Site name is required");
        if (isBlank(s.getRegion()) || isBlank(s.getProvince()) || isBlank(s.getMunicipality()))
            throw new RuntimeException("Region, province and municipality are required");
        if (s.getTargetTrees() <= 0) throw new RuntimeException("Target trees must be greater than 0");

        s.setAdmin(adminRepo.findById(s.getAdmin().getAdminId())
                .orElseThrow(() -> new RuntimeException("Admin not found")));
        s.setOrganization(s.getOrganization() == null ? null : verifiedOrg(s.getOrganization().getOrgId()));
        s.setProgressReport("Not started");
        return repo.save(s);
    }

    // keyword + region/province/municipality filter (blank = ignore)
    public List<Site> search(String keyword, String region, String province, String municipality) {
        return repo.search(nul(keyword), nul(region), nul(province), nul(municipality));
    }

    public Site getById(int id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Site not found"));
    }
    public List<Site> getByOrg(int orgId) { return repo.findByOrganizationOrgId(orgId); }

    public Site update(int id, Site data) {
        Site s = getById(id);
        if (isBlank(data.getSiteName())) throw new RuntimeException("Site name is required");
        if (data.getTargetTrees() <= 0) throw new RuntimeException("Target trees must be greater than 0");
        s.setSiteName(data.getSiteName());
        s.setRegion(data.getRegion());
        s.setProvince(data.getProvince());
        s.setMunicipality(data.getMunicipality());
        s.setDescription(data.getDescription());
        s.setTargetTrees(data.getTargetTrees());
        return repo.save(s);
    }

    public Site assignOrganization(int id, int orgId) {
        Site s = getById(id);
        s.setOrganization(verifiedOrg(orgId));
        return repo.save(s);
    }

    public Site updateProgress(int id, String report) {
        if (isBlank(report)) throw new RuntimeException("Progress report cannot be empty");
        Site s = getById(id);
        s.setProgressReport(report);
        return repo.save(s);
    }

    public void delete(int id) {
        Site s = getById(id);
        try { repo.delete(s); }
        catch (DataIntegrityViolationException e) {
            throw new RuntimeException("Site is still used by fundraisers or trackers");
        }
    }

    private Organization verifiedOrg(int orgId) {
        Organization o = orgRepo.findById(orgId).orElseThrow(() -> new RuntimeException("Organization not found"));
        if (!"VERIFIED".equals(o.getVerificationStatus()))
            throw new RuntimeException("Only verified organizations can manage sites");
        return o;
    }
    private boolean isBlank(String s) { return s == null || s.isBlank(); }
    private String nul(String s) { return isBlank(s) ? null : s.trim(); }
}