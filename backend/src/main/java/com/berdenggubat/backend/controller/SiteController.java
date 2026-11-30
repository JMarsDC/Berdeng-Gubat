package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.Site;
import com.berdenggubat.backend.service.SiteService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sites")
@CrossOrigin(origins = "http://localhost:5173")
public class SiteController {
    private final SiteService service;

    public SiteController(SiteService service)
    { this.service = service; }

    @PostMapping
    public Site create(@RequestBody Site s)
    { return service.create(s); }

    @GetMapping("/available")
    public List<Site> available()
    { return service.getAvailable(); }

    @PutMapping("/{id}/description")
    public Site description(@PathVariable int id, @RequestBody Map<String, String> body) {
        return service.updateDescription(id, body.get("description"));
    }

    // GET /api/sites?keyword=mangrove&region=VII&province=Cebu&municipality=Carmen
    @GetMapping
    public List<Site> search(@RequestParam(required = false) String keyword,
                             @RequestParam(required = false) String region,
                             @RequestParam(required = false) String province,
                             @RequestParam(required = false) String municipality
    ) {
        return service.search(keyword, region, province, municipality);
    }

    @GetMapping("/{id}")
    public Site one(@PathVariable int id)
    { return service.getById(id); }

    @GetMapping("/org/{orgId}")
    public List<Site> byOrg(@PathVariable int orgId)
    { return service.getByOrg(orgId); }

    @PutMapping("/{id}")
    public Site update(@PathVariable int id, @RequestBody Site s)
    { return service.update(id, s); }

    @PutMapping("/{id}/progress")
    public Site progress(@PathVariable int id, @RequestBody Map<String, String> body) {
        return service.updateProgress(id, body.get("progressReport"));
    }

    @PutMapping("/{id}/assign-org")
    public Site assign(@PathVariable int id, @RequestBody Map<String, Integer> body) {
        return service.assignOrganization(id, body.get("orgId"));
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable int id)
    { service.delete(id); return "Deleted"; }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e) { return ResponseEntity.badRequest().body(e.getMessage()); }
}