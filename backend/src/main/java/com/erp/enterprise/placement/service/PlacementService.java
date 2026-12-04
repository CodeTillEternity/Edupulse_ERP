package com.erp.enterprise.placement.service;

import com.erp.common.exception.BusinessException;
import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.placement.entity.*;
import com.erp.enterprise.placement.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class PlacementService {

    private final PlacementCompanyRepository companyRepository;
    private final PlacementJobRepository jobRepository;
    private final PlacementApplicationRepository applicationRepository;

    public PlacementService(PlacementCompanyRepository companyRepository,
                            PlacementJobRepository jobRepository,
                            PlacementApplicationRepository applicationRepository) {
        this.companyRepository = companyRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    public List<PlacementCompany> listCompanies() { return companyRepository.findAll(); }
    public PlacementCompany createCompany(PlacementCompany c) { return companyRepository.save(c); }

    public List<PlacementJob> listJobs() { return jobRepository.findAll(); }

    public PlacementJob createJob(PlacementJob job) {
        companyRepository.findById(job.getCompanyId())
                .orElseThrow(() -> new ResourceNotFoundException("Company not found: " + job.getCompanyId()));
        return jobRepository.save(job);
    }

    public List<PlacementApplication> listApplications(Long jobId) {
        return jobId != null ? applicationRepository.findByJobId(jobId) : applicationRepository.findAll();
    }

    @Transactional
    public PlacementApplication applyForJob(PlacementApplication app) {
        PlacementJob job = jobRepository.findById(app.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException("Placement job not found: " + app.getJobId()));
        if (!"OPEN".equalsIgnoreCase(job.getStatus())) {
            throw new BusinessException("Applications are closed for job: " + job.getRoleTitle());
        }
        if (job.getMinCgpa() != null && job.getMinCgpa().compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal cgpa = app.getStudentCgpa() != null ? app.getStudentCgpa() : BigDecimal.ZERO;
            if (cgpa.compareTo(job.getMinCgpa()) < 0) {
                throw new BusinessException("Minimum CGPA required is " + job.getMinCgpa());
            }
        }
        app.setStatus("APPLIED");
        return applicationRepository.save(app);
    }

    @Transactional
    public PlacementApplication updateApplicationStatus(Long id, String status, LocalDateTime interviewAt, BigDecimal offeredCtc) {
        PlacementApplication app = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found: " + id));
        if (status != null && !status.isBlank()) app.setStatus(status);
        if (interviewAt != null) app.setInterviewAt(interviewAt);
        if (offeredCtc != null) app.setOfferedCtcLpa(offeredCtc);
        return applicationRepository.save(app);
    }

    public Map<String, Object> getAnalytics() {
        List<PlacementApplication> apps = applicationRepository.findAll();
        long offers = apps.stream().filter(a -> "PLACED".equalsIgnoreCase(a.getStatus()) || "OFFERED".equalsIgnoreCase(a.getStatus())).count();
        double avgCtc = apps.stream()
                .filter(a -> a.getOfferedCtcLpa() != null && a.getOfferedCtcLpa().compareTo(BigDecimal.ZERO) > 0)
                .mapToDouble(a -> a.getOfferedCtcLpa().doubleValue())
                .average()
                .orElse(0.0);

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("totalCompanies", companyRepository.count());
        map.put("openJobs", jobRepository.findAll().stream().filter(j -> "OPEN".equalsIgnoreCase(j.getStatus())).count());
        map.put("totalApplications", apps.size());
        map.put("totalOffers", offers);
        map.put("averageCtcLpa", Math.round(avgCtc * 100.0) / 100.0);
        return map;
    }
}
