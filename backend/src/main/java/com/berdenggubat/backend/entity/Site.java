package com.berdenggubat.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "sites")
public class Site {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int siteId;

    @ManyToOne
    @JoinColumn(name = "org_id")                      // nullable: a site can exist before an org is assigned
    private Organization organization;

    @ManyToOne
    @JoinColumn(name = "admin_id", nullable = false)  // the admin who created it
    private Admin admin;

    private String siteName;
    private String region;
    private String province;
    private String municipality;
    private String description;
    private int targetTrees;
    private String progressReport;

    public Site() {}

    public int getSiteId() {
        return siteId;
    }

    public void setSiteId(int siteId) {
        this.siteId = siteId;
    }

    public Organization getOrganization() {
        return organization;
    }

    public void setOrganization(Organization organization) {
        this.organization = organization;
    }

    public Admin getAdmin() {
        return admin;
    }

    public void setAdmin(Admin admin) {
        this.admin = admin;
    }

    public String getSiteName() {
        return siteName;
    }

    public void setSiteName(String siteName) {
        this.siteName = siteName;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public String getProvince() {
        return province;
    }

    public void setProvince(String province) {
        this.province = province;
    }

    public String getMunicipality() {
        return municipality;
    }

    public void setMunicipality(String municipality) {
        this.municipality = municipality;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getTargetTrees() {
        return targetTrees;
    }

    public void setTargetTrees(int targetTrees) {
        this.targetTrees = targetTrees;
    }

    public String getProgressReport() {
        return progressReport;
    }

    public void setProgressReport(String progressReport) {
        this.progressReport = progressReport;
    }

}