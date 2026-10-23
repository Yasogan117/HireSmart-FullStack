package com.example.hire_smart.entity;

import jakarta.persistence.*;

@Entity
@Table(
    name = "candidate_skills",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_candidate_skill",
        columnNames = {"candidate_profile_id", "skill_id"}
    )
)
public class CandidateSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "candidate_profile_id", nullable = false)
    private CandidateProfile candidateProfile;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "skill_id", nullable = false)
    private Skill skill;

    private Integer proficiencyLevel;

    public CandidateSkill() {}

	public CandidateSkill(Long id, CandidateProfile candidateProfile, Skill skill, Integer proficiencyLevel) {
		super();
		this.id = id;
		this.candidateProfile = candidateProfile;
		this.skill = skill;
		this.proficiencyLevel = proficiencyLevel;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public CandidateProfile getCandidateProfile() {
		return candidateProfile;
	}

	public void setCandidateProfile(CandidateProfile candidateProfile) {
		this.candidateProfile = candidateProfile;
	}

	public Skill getSkill() {
		return skill;
	}

	public void setSkill(Skill skill) {
		this.skill = skill;
	}

	public Integer getProficiencyLevel() {
		return proficiencyLevel;
	}

	public void setProficiencyLevel(Integer proficiencyLevel) {
		this.proficiencyLevel = proficiencyLevel;
	} 
}
