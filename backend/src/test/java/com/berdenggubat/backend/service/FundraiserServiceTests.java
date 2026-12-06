package com.berdenggubat.backend.service;

import com.berdenggubat.backend.entity.Fundraiser;
import com.berdenggubat.backend.entity.Organization;
import com.berdenggubat.backend.entity.Site;
import com.berdenggubat.backend.repository.FundraiserRepository;
import com.berdenggubat.backend.repository.OrganizationRepository;
import com.berdenggubat.backend.repository.SiteRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class FundraiserServiceTests {
    @Mock
    private FundraiserRepository repo;
    @Mock
    private OrganizationRepository orgRepo;
    @Mock
    private SiteRepository siteRepo;
    @InjectMocks
    private FundraiserService service;

    @Test
    void updateChangesTitleAndGoalButPreservesRaisedFundsAndOwnership() {
        Organization organization = new Organization();
        Site site = new Site();
        Fundraiser existing = new Fundraiser();
        existing.setTitle("Old title");
        existing.setTargetAmount(1000);
        existing.setCurrentAmount(250);
        existing.setStatus("ACTIVE");
        existing.setOrganization(organization);
        existing.setSite(site);

        Fundraiser changes = new Fundraiser();
        changes.setTitle("  New title  ");
        changes.setTargetAmount(1500);

        when(repo.findById(1)).thenReturn(Optional.of(existing));
        when(repo.save(existing)).thenReturn(existing);

        Fundraiser result = service.update(1, changes);

        assertEquals("New title", result.getTitle());
        assertEquals(1500.0, result.getTargetAmount(), 0.0);
        assertEquals(250.0, result.getCurrentAmount(), 0.0);
        assertEquals("ACTIVE", result.getStatus());
        assertSame(organization, result.getOrganization());
        assertSame(site, result.getSite());
    }

    @Test
    void updateRejectsGoalAtOrBelowAmountAlreadyRaised() {
        Fundraiser existing = new Fundraiser();
        existing.setCurrentAmount(500);
        Fundraiser changes = new Fundraiser();
        changes.setTitle("Updated title");
        changes.setTargetAmount(500);
        when(repo.findById(1)).thenReturn(Optional.of(existing));

        assertThrows(RuntimeException.class, () -> service.update(1, changes));
        verify(repo, never()).save(any(Fundraiser.class));
    }
}
