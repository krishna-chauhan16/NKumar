package school.main.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "stock_transfers")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StockTransfer {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "transfer_no", unique = true, nullable = false, length = 30)
  private String transferNo;

  @Column(name = "from_branch", nullable = false, length = 20)
  private String fromBranch; // B1, B2, ONLINE

  @Column(name = "to_branch", nullable = false, length = 20)
  private String toBranch; // B1, B2, ONLINE

  @Column(name = "sku", nullable = false, length = 50)
  private String sku;

  @Column(name = "product_name", length = 200)
  private String productName;

  @Column(name = "quantity", nullable = false)
  private Integer quantity;

  @Column(name = "reason", length = 255)
  private String reason;

  @Column(name = "transferred_by", length = 100)
  private String transferredBy;

  @Column(name = "status", length = 30)
  private String status = "Completed";

  @Column(name = "created_at")
  private LocalDateTime createdAt = LocalDateTime.now();
}
