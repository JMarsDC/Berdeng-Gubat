package com.berdenggubat.backend.repository;

import com.berdenggubat.backend.entity.TreeTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TreeTrackerRepository extends JpaRepository<TreeTracker, Integer> {
    Optional<TreeTracker> findByUserUserId(int userId);
}