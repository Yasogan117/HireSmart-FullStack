
package com.example.hire_smart.services;

import com.example.hire_smart.entity.CandidateSkill;
import com.example.hire_smart.repository.CandidateSkillRepository;
import com.example.hire_smart.repository.CandidateProfileRepository;
import com.example.hire_smart.repository.SkillRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CandidateSkillServices {

    private final CandidateSkillRepository repository;
    private final CandidateProfileRepository candidateRepository;
    private final SkillRepository skillRepository;

    public CandidateSkillServices(
            CandidateSkillRepository repository,
            CandidateProfileRepository candidateRepository,
            SkillRepository skillRepository) {
        this.repository = repository;
        this.candidateRepository = candidateRepository;
        this.skillRepository = skillRepository;
    }

    public CandidateSkill addSkill(CandidateSkill candidateSkill) {
        if (candidateSkill.getCandidateProfile() == null
                || candidateSkill.getCandidateProfile().getId() == null
                || candidateSkill.getSkill() == null
                || candidateSkill.getSkill().getId() == null) {
            throw new RuntimeException(
                    "Candidate profile and skill are required");
        }

        Long candidateId = candidateSkill.getCandidateProfile().getId();
        Long skillId = candidateSkill.getSkill().getId();

        candidateSkill.setCandidateProfile(
                candidateRepository.findById(candidateId)
                        .orElseThrow(() -> new RuntimeException(
                                "Candidate profile not found")));

        candidateSkill.setSkill(
                skillRepository.findById(skillId)
                        .orElseThrow(() -> new RuntimeException(
                                "Skill not found")));

        if (repository.existsByCandidateProfileIdAndSkillId(
                candidateId, skillId)) {
            throw new RuntimeException(
                    "Candidate already has this skill");
        }

        Integer level = candidateSkill.getProficiencyLevel();

        if (level != null && (level < 1 || level > 5)) {
            throw new RuntimeException(
                    "Proficiency level must be between 1 and 5");
        }

        return repository.save(candidateSkill);
    }

    public List<CandidateSkill> getAllCandidateSkills() {
        return repository.findAll();
    }

    public CandidateSkill getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Candidate skill not found"));
    }

    public List<CandidateSkill> getSkillsByCandidate(Long candidateId) {
        return repository.findByCandidateProfileId(candidateId);
    }

    public CandidateSkill updateProficiency(Long id, Integer level) {
        if (level == null || level < 1 || level > 5) {
            throw new RuntimeException(
                    "Proficiency level must be between 1 and 5");
        }

        CandidateSkill candidateSkill = getById(id);
        candidateSkill.setProficiencyLevel(level);

        return repository.save(candidateSkill);
    }

    public void deleteCandidateSkill(Long id) {
        repository.delete(getById(id));
    }
}
