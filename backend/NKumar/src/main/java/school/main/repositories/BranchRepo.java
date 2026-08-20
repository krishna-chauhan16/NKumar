package school.main.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import school.main.models.Branch;
import java.util.Optional;
import java.util.List;

@Repository
public interface BranchRepo extends JpaRepository<Branch, Long> {
  Optional<Branch> findByBranchCode(String branchCode);
  List<Branch> findByIsActiveTrue();
}
