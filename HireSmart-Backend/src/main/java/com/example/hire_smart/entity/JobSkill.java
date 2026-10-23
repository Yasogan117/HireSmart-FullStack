package com.example.hire_smart.entity;

import jakarta.persistence.*;

@Entity
@Table(
    name = "job_skills",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_job_skill",
        columnNames = {"job_id", "skill_id"}
    )
)
public class JobSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false)
    private Job job;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "skill_id", nullable = false)
    private Skill skill;

    @Column(nullable = false)
    private Boolean required = true;

    public JobSkill() {}

	public JobSkill(Long id, Job job, Skill skill, Boolean required) {
		super();
		this.id = id;
		this.job = job;
		this.skill = skill;
		this.required = required;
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

	public Skill getSkill() {
		return skill;
	}

	public void setSkill(Skill skill) {
		this.skill = skill;
	}

	public Boolean getRequired() {
		return required;
	}

	public void setRequired(Boolean required) {
		this.required = required;
	}
}
