package school.main.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import school.main.models.StockTransfer;
import java.util.List;

@Repository
public interface StockTransferRepo extends JpaRepository<StockTransfer, Long> {
  List<StockTransfer> findAllByOrderByCreatedAtDesc();
  List<StockTransfer> findByFromBranchOrToBranchOrderByCreatedAtDesc(String fromBranch, String toBranch);
}
