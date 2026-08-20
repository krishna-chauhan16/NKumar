package school.main.models;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "pos_order_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PosOrderItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @JsonIgnore
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "pos_order_id")
  private PosOrder posOrder;

  @Column(name = "sku", nullable = false, length = 50)
  private String sku;

  @Column(name = "barcode", length = 50)
  private String barcode;

  @Column(name = "product_name", nullable = false, length = 200)
  private String productName;

  @Column(name = "hsn_code", length = 30)
  private String hsnCode;

  @Column(name = "quantity", nullable = false)
  private Integer quantity = 1;

  @Column(name = "unit_price", nullable = false)
  private Double unitPrice;

  @Column(name = "discount_amount")
  private Double discountAmount = 0.0;

  @Column(name = "tax_amount")
  private Double taxAmount = 0.0;

  @Column(name = "line_total", nullable = false)
  private Double lineTotal;
}
