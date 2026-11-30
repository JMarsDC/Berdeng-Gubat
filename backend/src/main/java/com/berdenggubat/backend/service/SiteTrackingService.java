package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.*;
import com.berdenggubat.backend.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SiteTrackingService {
    private final SiteTrackingRepository repo;
    private final UserRepository userRepo;
    private final SiteRepository siteRepo;

    public SiteTrackingService(SiteTrackingRepository repo, UserRepository userRepo, SiteRepository siteRepo) {
        this.repo = repo; this.userRepo = userRepo; this.siteRepo = siteRepo;
    }

    // A user starts tracking a site
    public SiteTracking track(SiteTracking st) {
        if (st.getUser() == null || st.getSite() == null) throw new RuntimeException("User and site are required");
        User user = userRepo.findById(st.getUser().getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Site site = siteRepo.findById(st.getSite().getSiteId())
                .orElseThrow(() -> new RuntimeException("Site not found"));
        if (repo.existsByUserUserIdAndSiteSiteId(user.getUserId(), site.getSiteId()))
            throw new RuntimeException("You are already tracking this site");

        st.setUser(user);
        st.setSite(site);
        st.setProgressReport("No progress yet");
        return repo.save(st);
    }

    public List<SiteTracking> getByUser(int userId) { return repo.findByUserUserId(userId); }
    public List<SiteTracking> getBySite(int siteId) { return repo.findBySiteSiteId(siteId); }

    public SiteTracking updateProgress(int id, String report) {
        if (report == null || report.isBlank()) throw new RuntimeException("Progress report cannot be empty");
        SiteTracking st = repo.findById(id).orElseThrow(() -> new RuntimeException("Tracking record not found"));
        st.setProgressReport(report);
        return repo.save(st);
    }

    public void untrack(int id) {
        if (!repo.existsById(id)) throw new RuntimeException("Tracking record not found");
        repo.deleteById(id);
    }
}