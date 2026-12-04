package com.erp.enterprise.research.service;

import com.erp.common.exception.BusinessException;
import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.research.entity.ResearchOutput;
import com.erp.enterprise.research.entity.ResearchProject;
import com.erp.enterprise.research.repository.ResearchOutputRepository;
import com.erp.enterprise.research.repository.ResearchProjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class ResearchService {

    private final ResearchProjectRepository projectRepository;
    private final ResearchOutputRepository outputRepository;

    public ResearchService(ResearchProjectRepository projectRepository, ResearchOutputRepository outputRepository) {
        this.projectRepository = projectRepository;
        this.outputRepository = outputRepository;
    }

    public List<ResearchProject> listProjects() { return projectRepository.findAll(); }
    public ResearchProject createProject(ResearchProject project) { return projectRepository.save(project); }

    @Transactional
    public ResearchProject updateGrantStatus(Long id, String status, BigDecimal additionalSpend) {
        ResearchProject p = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Research project not found: " + id));
        if (status != null && !status.isBlank()) p.setStatus(status);
        if (additionalSpend != null && additionalSpend.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal nextUtilized = p.getUtilizedAmount().add(additionalSpend);
            if (p.getGrantAmount() != null && p.getGrantAmount().compareTo(BigDecimal.ZERO) > 0
                    && nextUtilized.compareTo(p.getGrantAmount()) > 0) {
                throw new BusinessException("Expense exceeds sanctioned grant budget");
            }
            p.setUtilizedAmount(nextUtilized);
        }
        return projectRepository.save(p);
    }

    public List<ResearchOutput> listOutputs() { return outputRepository.findAll(); }
    public ResearchOutput recordOutput(ResearchOutput output) { return outputRepository.save(output); }

    public Map<String, Object> getAnalytics() {
        List<ResearchProject> projects = projectRepository.findAll();
        List<ResearchOutput> outputs = outputRepository.findAll();
        BigDecimal totalGrant = projects.stream().map(ResearchProject::getGrantAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalUtilized = projects.stream().map(ResearchProject::getUtilizedAmount).reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("totalProjects", projects.size());
        map.put("activeProjects", projects.stream().filter(p -> "ACTIVE".equalsIgnoreCase(p.getStatus()) || "APPROVED".equalsIgnoreCase(p.getStatus())).count());
        map.put("publicationsCount", outputs.stream().filter(o -> "PUBLICATION".equalsIgnoreCase(o.getOutputType())).count());
        map.put("patentsCount", outputs.stream().filter(o -> "PATENT".equalsIgnoreCase(o.getOutputType())).count());
        map.put("totalGrantAmount", totalGrant);
        map.put("totalUtilizedAmount", totalUtilized);
        return map;
    }
}
