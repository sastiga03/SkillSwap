package com.skillswap.exchangeservice.repository;

import com.skillswap.exchangeservice.model.LearningSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface LearningSessionRepository extends JpaRepository<LearningSession, Long> {

    @Query("SELECT ls FROM LearningSession ls WHERE ls.createdByUserId = :userId OR ls.partnerId = :userId ORDER BY ls.date ASC, ls.time ASC")
    List<LearningSession> findAllByUserId(@Param("userId") Long userId);
}
