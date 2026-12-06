package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.*;
import com.berdenggubat.backend.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FundraiserService {
    private final FundraiserRepository repo;
    private final OrganizationRepository orgRepo;
    private final SiteRepository siteRepo;

    public FundraiserService(FundraiserRepository repo, OrganizationRepository orgRepo, SiteRepository siteRepo) {
        this.repo = repo; this.orgRepo = orgRepo; this.siteRepo = siteRepo;
    }

    public Fundraiser create(Fundraiser f) {
        if (f.getTitle() == null || f.getTitle().isBlank()) throw new RuntimeException("Title is required");
        if (f.getTargetAmount() <= 0) throw new RuntimeException("Target amount must be greater than 0");
        if (f.getOrganization() == null || f.getSite() == null) throw new RuntimeException("Organization and site are required");

        Organization org = orgRepo.findById(f.getOrganization().getOrgId())
                .orElseThrow(() -> new RuntimeException("Organization not found"));
        if (!"VERIFIED".equalsIgnoreCase(org.getVerificationStatus()))
            throw new RuntimeException("Only verified organizations can create fundraisers");
        Site site = siteRepo.findById(f.getSite().getSiteId())
                .orElseThrow(() -> new RuntimeException("Site not found"));
        if (!repo.findBySiteSiteId(site.getSiteId()).isEmpty())
            throw new RuntimeException("This site already has a fundraiser");

        f.setOrganization(org);
        f.setSite(site);
        f.setCurrentAmount(0);
        f.setStatus("ACTIVE");
        Fundraiser saved = repo.save(f);

        if (site.getOrganization() == null) {   // the org now manages this site
            site.setOrganization(org);
            siteRepo.save(site);
        }
        return saved;
    }


    public List<Fundraiser> getAll() { return repo.findAll(); }
    public List<Fundraiser> getByOrg(int orgId) { return repo.findByOrganizationOrgId(orgId); }
    public List<Fundraiser> getBySite(int siteId) { return repo.findBySiteSiteId(siteId); }

    public Fundraiser getById(int id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Fundraiser not found"));
    }

    public Fundraiser update(int id, Fundraiser data) {
        if (data.getTitle() == null || data.getTitle().isBlank())
            throw new RuntimeException("Title is required");
        if (data.getTargetAmount() <= 0)
            throw new RuntimeException("Target amount must be greater than 0");

        Fundraiser fundraiser = getById(id);
        if (data.getTargetAmount() <= fundraiser.getCurrentAmount())
            throw new RuntimeException("Target amount must be greater than the amount already raised");

        fundraiser.setTitle(data.getTitle().trim());
        fundraiser.setTargetAmount(data.getTargetAmount());
        return repo.save(fundraiser);
    }

    // Used by the Donation feature once a payment is completed
    public Fundraiser addFunds(int id, double amount) {
        Fundraiser f = getById(id);
        if (!"ACTIVE".equals(f.getStatus())) throw new RuntimeException("Fundraiser is not accepting donations");
        if (amount <= 0) throw new RuntimeException("Amount must be greater than 0");
        f.setCurrentAmount(f.getCurrentAmount() + amount);
        if (f.getCurrentAmount() >= f.getTargetAmount()) f.setStatus("COMPLETED");
        return repo.save(f);
    }

    public Fundraiser updateStatus(int id, String status) {
        if (!List.of("ACTIVE", "PAUSED", "COMPLETED", "CLOSED").contains(status))
            throw new RuntimeException("Invalid status");
        Fundraiser f = getById(id);
        f.setStatus(status);
        return repo.save(f);
    }

    public void delete(int id) {
        Fundraiser f = getById(id);
        if (f.getCurrentAmount() > 0) throw new RuntimeException("Cannot delete a fundraiser that already received funds");
        repo.delete(f);
    }

    public List<Fundraiser> search(String keyword, String region, String province, String municipality) {
        return repo.search(nul(keyword), nul(region), nul(province), nul(municipality));
    }

    private String nul(String s) { return (s == null || s.isBlank()) ? null : s.trim(); }
}