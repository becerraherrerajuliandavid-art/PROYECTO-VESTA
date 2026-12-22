package com.hotelvesta.backend.repository;

import com.hotelvesta.backend.entity.Huesped;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HuespedRepository extends JpaRepository<Huesped, Integer> {
}