package com.example.hire_smart.repository;

import com.example.hire_smart.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository
        extends JpaRepository<Application, Long> {

    List<Application> findByCandidateProfileId(Long candidateProfileId);

    List<Application> findByJobId(Long jobId);

    boolean existsByJobIdAndCandidateProfileId(
            Long jobId, Long candidateProfileId);
}