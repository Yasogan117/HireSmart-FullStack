package com.example.hire_smart.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "applications",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_job_candidate",
        columnNames = {"job_id", "candidate_profile_id"}
    )
)
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false)
    private Job job;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "candidate_profile_id", nullable = false)
    private CandidateProfile candidateProfile;

    @Column(nullable = false, length = 30)
    private String status = "PENDING";

    @Column(length = 2000)
    private String coverLetter;

    @Column(nullable = false)
    private LocalDateTime appliedAt;

    public Application() {}

    @PrePersist
    public void onCreate() {
        appliedAt = LocalDateTime.now();

        if (status == null) {
            status = "PENDING";
        }
    }

	public Application(Long id, Job job, CandidateProfile candidateProfile, String status, String coverLetter,
			LocalDateTime appliedAt) {
		super();
		this.id = id;
		this.job = job;
		this.candidateProfile = candidateProfile;
		this.status = status;
		this.coverLetter = coverLetter;
		this.appliedAt = appliedAt;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Job getJob() {
		return job;
	}

	public void setJob(Job job) {
		this.job = job;
	}

	public CandidateProfile getCandidateProfile() {
		return candidateProfile;
	}

	public void setCandidateProfile(CandidateProfile candidateProfile) {
		this.candidateProfile = candidateProfile;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getCoverLetter() {
		return coverLetter;
	}

	public void setCoverLetter(String coverLetter) {
		this.coverLetter = coverLetter;
	}

	public LocalDateTime getAppliedAt() {
		return appliedAt;
	}

	public void setAppliedAt(LocalDateTime appliedAt) {
		this.appliedAt = appliedAt;
	}
    
}
