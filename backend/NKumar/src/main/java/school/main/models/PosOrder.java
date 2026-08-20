package school.main.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "pos_orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PosOrder {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "invoice_number", unique = true, nullable = false, length = 40)
  private String invoiceNumber; // e.g. INV-B1-01001

  @Column(name = "branch_code", nullable = false, length = 20)
  private String branchCode; // B1, B2

  @Column(name = "customer_name", length = 150)
  private String customerName;

  @Column(name = "customer_phone", length = 30)
  private String customerPhone;

  @Column(name = "customer_gstin", length = 30)
  private String customerGstin;

  @Column(name = "subtotal")
  private Double subtotal = 0.0;

  @Column(name = "total_discount")
  private Double totalDiscount = 0.0;

  @Column(name = "taxable_amount")
  private Double taxableAmount = 0.0;

  @Column(name = "cgst")
  private Double cgst = 0.0;

  @Column(name = "sgst")
  private Double sgst = 0.0;

  @Column(name = "grand_total", nullable = false)
  private Double grandTotal = 0.0;

  @Column(name = "payment_mode", length = 30)
  private String paymentMode; // Cash, UPI, Card, Split

  @Column(name = "cashier_name", length = 100)
  private String cashierName;

  @Column(name = "status", length = 30)
  private String status = "Completed";

  @Column(name = "created_at")
  private LocalDateTime createdAt = LocalDateTime.now();

  @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY, mappedBy = "posOrder")
  private List<PosOrderItem> items = new ArrayList<>();
}
