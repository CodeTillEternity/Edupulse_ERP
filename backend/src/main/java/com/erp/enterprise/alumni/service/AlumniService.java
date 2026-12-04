package com.erp.enterprise.alumni.service;

import com.erp.enterprise.alumni.entity.*;
import com.erp.enterprise.alumni.repository.*;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class AlumniService {

    private final AlumniProfileRepository profileRepository;
    private final AlumniEventRepository eventRepository;
    private final AlumniDonationRepository donationRepository;

    public AlumniService(AlumniProfileRepository profileRepository,
                         AlumniEventRepository eventRepository,
                         AlumniDonationRepository donationRepository) {
        this.profileRepository = profileRepository;
        this.eventRepository = eventRepository;
        this.donationRepository = donationRepository;
    }

    public List<AlumniProfile> listProfiles() { return profileRepository.findAll(); }
    public AlumniProfile registerAlumni(AlumniProfile profile) { return profileRepository.save(profile); }

    public List<AlumniEvent> listEvents() { return eventRepository.findAll(); }
    public AlumniEvent createEvent(AlumniEvent event) { return eventRepository.save(event); }

    public List<AlumniDonation> listDonations() { return donationRepository.findAll(); }
    public AlumniDonation recordDonation(AlumniDonation donation) { return donationRepository.save(donation); }

    public Map<String, Object> getAnalytics() {
        List<AlumniDonation> donations = donationRepository.findAll();
        BigDecimal totalRaised = donations.stream().map(AlumniDonation::getAmount).reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("totalAlumni", profileRepository.count());
        map.put("totalEvents", eventRepository.count());
        map.put("totalDonations", donations.size());
        map.put("totalFundsRaised", totalRaised);
        return map;
    }
}
