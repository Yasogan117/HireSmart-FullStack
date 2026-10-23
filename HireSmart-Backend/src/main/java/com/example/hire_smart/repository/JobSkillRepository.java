
package com.example.hire_smart.repository;

import com.example.hire_smart.entity.JobSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobSkillRepository extends JpaRepository<JobSkill, Long> {

    List<JobSkill> findByJobId(Long jobId);

    boolean existsByJobIdAndSkillId(Long jobId, Long skillId);
}
