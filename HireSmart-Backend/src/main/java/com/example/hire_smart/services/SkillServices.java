
package com.example.hire_smart.services;

import com.example.hire_smart.entity.Skill;
import com.example.hire_smart.repository.SkillRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SkillServices {

    private final SkillRepository skillRepository;

    public SkillServices(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public Skill createSkill(Skill skill) {
        if (skill.getName() == null || skill.getName().isBlank()) {
            throw new RuntimeException("Skill name is required");
        }

        String name = skill.getName().trim();

        if (skillRepository.existsByNameIgnoreCase(name)) {
            throw new RuntimeException("Skill already exists");
        }

        skill.setName(name);
        return skillRepository.save(skill);
    }

    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }

    public Skill getSkillById(Long id) {
        return skillRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill not found"));
    }

    public Skill updateSkill(Long id, Skill updatedSkill) {
        Skill skill = getSkillById(id);

        if (updatedSkill.getName() == null
                || updatedSkill.getName().isBlank()) {
            throw new RuntimeException("Skill name is required");
        }

        String newName = updatedSkill.getName().trim();

        boolean usedByAnotherSkill =
                skillRepository.findByNameIgnoreCase(newName)
                        .filter(found -> !found.getId().equals(id))
                        .isPresent();

        if (usedByAnotherSkill) {
            throw new RuntimeException("Skill name already exists");
        }

        skill.setName(newName);
        skill.setDescription(updatedSkill.getDescription());

        return skillRepository.save(skill);
    }

    public void deleteSkill(Long id) {
        skillRepository.delete(getSkillById(id));
    }
}
