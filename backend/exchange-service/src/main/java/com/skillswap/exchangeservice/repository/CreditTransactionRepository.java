package com.skillswap.exchangeservice.repository;

import com.skillswap.exchangeservice.model.CreditTransaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CreditTransactionRepository extends JpaRepository<CreditTransaction, Long> {

    List<CreditTransaction> findByUserIdOrderByIdDesc(Long userId);
}
