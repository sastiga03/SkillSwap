package com.skillswap.exchangeservice.repository;

import com.skillswap.exchangeservice.model.SkillSwap;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface SkillSwapRepository extends JpaRepository<SkillSwap, Long> {

    @Query("SELECT s FROM SkillSwap s WHERE s.fromUserId = :userId OR s.toUserId = :userId ORDER BY s.createdAt DESC")
    List<SkillSwap> findAllByUserId(@Param("userId") Long userId);
}
