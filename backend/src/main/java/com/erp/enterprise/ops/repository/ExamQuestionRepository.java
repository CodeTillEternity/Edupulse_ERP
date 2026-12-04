package com.erp.enterprise.ops.repository;

import com.erp.enterprise.ops.entity.ExamQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExamQuestionRepository extends JpaRepository<ExamQuestion, Long> {
    List<ExamQuestion> findByCourseCodeIgnoreCase(String courseCode);
}
