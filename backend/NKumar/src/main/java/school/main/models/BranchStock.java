package school.main.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "branch_stocks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BranchStock {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "branch_code", nullable = false, length = 20)
  private String branchCode; // B1, B2, ONLINE

  @Column(name = "sku", nullable = false, length = 50)
  private String sku;

  @Column(name = "barcode", length = 50)
  private String barcode;

  @Column(name = "product_name", nullable = false, length = 200)
  private String productName;

  @Column(name = "category", length = 100)
  private String category;

  @Column(name = "price")
  private Double price;

  @Column(name = "mrp")
  private Double mrp;

  @Column(name = "quantity", nullable = false)
  private Integer quantity = 0;

  @Column(name = "min_threshold")
  private Integer minThreshold = 5;

  @Column(name = "rack_location", length = 80)
  private String rackLocation;

  @Column(name = "updated_at")
  private LocalDateTime updatedAt = LocalDateTime.now();
}
