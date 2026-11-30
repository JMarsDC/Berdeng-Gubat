package com.berdenggubat.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "site_tracking")
public class SiteTracking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int siteTrackingId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "site_id", nullable = false)
    private Site site;

    private String progressReport;

    // TODO: Uncomment once Red dev creates TreeTracker
    // @ManyToOne
    // @JoinColumn(name = "tracker_id")
    // private TreeTracker treeTracker;

    // TODO: Uncomment once Red dev creates TreeTracker
    // public TreeTracker getTreeTracker() { return treeTracker; }
    // public void setTreeTracker(TreeTracker treeTracker) { this.treeTracker = treeTracker; }

    public SiteTracking() {}

    public int getSiteTrackingId() {
        return siteTrackingId;
    }

    public void setSiteTrackingId(int siteTrackingId) {
        this.siteTrackingId = siteTrackingId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Site getSite() {
        return site;
    }

    public void setSite(Site site) {
        this.site = site;
    }

    public String getProgressReport() {
        return progressReport;
    }

    public void setProgressReport(String progressReport) {
        this.progressReport = progressReport;
    }
}