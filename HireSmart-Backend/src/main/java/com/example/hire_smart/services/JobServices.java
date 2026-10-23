package com.example.hire_smart.services;

import java.util.List;

import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.hire_smart.entity.Job;
import com.example.hire_smart.repository.JobRepository;

@Service
public class JobServices {
	
	private final JobRepository jobRepository;
	
	public JobServices(JobRepository jobRepository) {
		this.jobRepository = jobRepository;
	}
	
	public List<Job> getAllJobs(){
		return jobRepository.findAll();
	}
	
	public Job getJobById(Long id) {
		return jobRepository.findById(id)
				.orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND,"Job not found"));
	}
	
	public Job createJob(Job job) {
		validateSalary(job);
		job.setId(null);
		return jobRepository.save(job);
	}

	 public Job updateJob(Long id, Job updatedJob) {
	        Job existingJob = getJobById(id);
	        validateSalary(updatedJob);

	        existingJob.setTitle(updatedJob.getTitle());
	        existingJob.setDescription(updatedJob.getDescription());
	        existingJob.setCompany(updatedJob.getCompany());
	        existingJob.setLocation(updatedJob.getLocation());
	        existingJob.setJobType(updatedJob.getJobType());
	        existingJob.setMinSalary(updatedJob.getMinSalary());
	        existingJob.setMaxSalary(updatedJob.getMaxSalary());
	        existingJob.setExperience(updatedJob.getExperience());

	        return jobRepository.save(existingJob);
	    }
	 
	 public void deleteJob(Long id) {
		 Job job = getJobById(id);
		 jobRepository.delete(job);
	 }

	 private void validateSalary(Job job) {
		 if (job.getMinSalary() != null
	                && job.getMaxSalary() != null
	                && job.getMinSalary() > job.getMaxSalary()) {
	            throw new ResponseStatusException(
	                    HttpStatus.BAD_REQUEST,
	                    "Minimum salary cannot exceed maximum salary");
			}
	 }


}
