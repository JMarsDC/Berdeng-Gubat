package com.berdenggubat.backend.controller;

import com.berdenggubat.backend.entity.Fundraiser;
import com.berdenggubat.backend.service.FundraiserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/fundraisers")
@CrossOrigin(origins = "http://localhost:5173")
public class FundraiserController {
    private final FundraiserService service;
    public FundraiserController(FundraiserService service) { this.service = service; }

    @GetMapping("/search")
    public List<Fundraiser> search(@RequestParam(required = false) String keyword,
                                   @RequestParam(required = false) String region,
                                   @RequestParam(required = false) String province,
                                   @RequestParam(required = false) String municipality) {
        return service.search(keyword, region, province, municipality);
    }

    @PostMapping
    public Fundraiser create(@RequestBody Fundraiser f)
    { return service.create(f); }

    @GetMapping
    public List<Fundraiser> all()
    { return service.getAll(); }

    @GetMapping("/{id}")
    public Fundraiser one(@PathVariable int id)
    { return service.getById(id); }

    @PutMapping("/{id}")
    public Fundraiser update(@PathVariable int id, @RequestBody Fundraiser fundraiser)
    { return service.update(id, fundraiser); }

    @GetMapping("/org/{orgId}")
    public List<Fundraiser> byOrg(@PathVariable int orgId)
    { return service.getByOrg(orgId); }

    @GetMapping("/site/{siteId}")
    public List<Fundraiser> bySite(@PathVariable int siteId)
    { return service.getBySite(siteId); }

    @PutMapping("/{id}/status")
    public Fundraiser status(@PathVariable int id, @RequestBody Map<String, String> body) {
        return service.updateStatus(id, body.get("status"));
    }

    @PutMapping("/{id}/add-funds")
    public Fundraiser addFunds(@PathVariable int id, @RequestBody Map<String, Double> body) {
        return service.addFunds(id, body.get("amount"));
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable int id)
    { service.delete(id); return "Deleted"; }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> error(RuntimeException e)
    { return ResponseEntity.badRequest().body(e.getMessage()); }
}