
package com.example.hire_smart.repository;

import com.example.hire_smart.entity.CandidateSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CandidateSkillRepository
        extends JpaRepository<CandidateSkill, Long> {

    List<CandidateSkill> findByCandidateProfileId(Long candidateProfileId);

    boolean existsByCandidateProfileIdAndSkillId(
            Long candidateProfileId, Long skillId);
}
