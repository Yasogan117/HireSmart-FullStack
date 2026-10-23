
package com.example.hire_smart.services;

import com.example.hire_smart.entity.JobSkill;
import com.example.hire_smart.repository.JobSkillRepository;
import com.example.hire_smart.repository.JobRepository;
import com.example.hire_smart.repository.SkillRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class JobSkillServices {

    private final JobSkillRepository repository;
    private final JobRepository jobRepository;
    private final SkillRepository skillRepository;

    public JobSkillServices(
            JobSkillRepository repository,
            JobRepository jobRepository,
            SkillRepository skillRepository) {
        this.repository = repository;
        this.jobRepository = jobRepository;
        this.skillRepository = skillRepository;
    }

    public JobSkill addJobSkill(JobSkill jobSkill) {
        if (jobSkill.getJob() == null
                || jobSkill.getJob().getId() == null
                || jobSkill.getSkill() == null
                || jobSkill.getSkill().getId() == null) {
            throw new RuntimeException("Job and skill are required");
        }

        Long jobId = jobSkill.getJob().getId();
        Long skillId = jobSkill.getSkill().getId();

        jobSkill.setJob(jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found")));

        jobSkill.setSkill(skillRepository.findById(skillId)
                .orElseThrow(() -> new RuntimeException("Skill not found")));

        if (repository.existsByJobIdAndSkillId(jobId, skillId)) {
            throw new RuntimeException("Skill already added to this job");
        }

        if (jobSkill.getRequired() == null) {
            jobSkill.setRequired(true);
        }

        return repository.save(jobSkill);
    }

    public List<JobSkill> getAllJobSkills() {
        return repository.findAll();
    }

    public JobSkill getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Job skill not found"));
    }

    public List<JobSkill> getSkillsByJob(Long jobId) {
        return repository.findByJobId(jobId);
    }

    public JobSkill updateRequired(Long id, Boolean required) {
        if (required == null) {
            throw new RuntimeException("Required value is needed");
        }

        JobSkill jobSkill = getById(id);
        jobSkill.setRequired(required);

        return repository.save(jobSkill);
    }

    public void deleteJobSkill(Long id) {
        repository.delete(getById(id));
    }
}
