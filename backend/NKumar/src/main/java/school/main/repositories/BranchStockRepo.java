package school.main.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import school.main.models.BranchStock;
import java.util.List;
import java.util.Optional;

@Repository
public interface BranchStockRepo extends JpaRepository<BranchStock, Long> {
  List<BranchStock> findByBranchCode(String branchCode);
  Optional<BranchStock> findByBranchCodeAndSku(String branchCode, String sku);
  Optional<BranchStock> findByBarcode(String barcode);
  List<BranchStock> findBySku(String sku);
}
