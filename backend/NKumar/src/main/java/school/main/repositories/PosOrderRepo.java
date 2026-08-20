package school.main.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import school.main.models.PosOrder;
import java.util.List;
import java.util.Optional;

@Repository
public interface PosOrderRepo extends JpaRepository<PosOrder, Long> {
  List<PosOrder> findAllByOrderByCreatedAtDesc();
  List<PosOrder> findByBranchCodeOrderByCreatedAtDesc(String branchCode);
  Optional<PosOrder> findByInvoiceNumber(String invoiceNumber);
}
