package school.main.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import school.main.models.*;
import school.main.repositories.*;
import school.main.utils.FailureResponse;
import school.main.utils.SuccessResponse;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/pos")
@CrossOrigin(origins = "*")
public class PosController {

  @Autowired
  private BranchRepo branchRepo;

  @Autowired
  private BranchStockRepo branchStockRepo;

  @Autowired
  private StockTransferRepo stockTransferRepo;

  @Autowired
  private PosOrderRepo posOrderRepo;

  // ── 1. GET ALL ACTIVE BRANCHES ──
  @GetMapping("/branches")
  public ResponseEntity<?> getAllBranches() {
    List<Branch> branches = branchRepo.findByIsActiveTrue();
    return SuccessResponse.create(200, "Branches fetched successfully.", branches);
  }

  // ── 2. GET STOCK FOR A SPECIFIC BRANCH OR ALL ──
  @GetMapping("/stocks")
  public ResponseEntity<?> getStocks(@RequestParam(value = "branchCode", required = false) String branchCode) {
    List<BranchStock> stocks;
    if (branchCode != null && !branchCode.trim().isEmpty() && !branchCode.equalsIgnoreCase("ALL")) {
      stocks = branchStockRepo.findByBranchCode(branchCode.trim().toUpperCase());
    } else {
      stocks = branchStockRepo.findAll();
    }
    return SuccessResponse.create(200, "Stocks retrieved successfully.", stocks);
  }

  // ── 3. LOOKUP PRODUCT BY BARCODE OR SKU ──
  @GetMapping("/lookup")
  public ResponseEntity<?> lookupProduct(@RequestParam("query") String query) {
    if (query == null || query.trim().isEmpty()) {
      return FailureResponse.createBadRequest("Search query is required.");
    }
    String clean = query.trim();

    // Try barcode first
    Optional<BranchStock> byBarcode = branchStockRepo.findByBarcode(clean);
    if (byBarcode.isPresent()) {
      return SuccessResponse.create(200, "Product found by barcode.", byBarcode.get());
    }

    // Try SKU
    List<BranchStock> bySku = branchStockRepo.findBySku(clean);
    if (!bySku.isEmpty()) {
      return SuccessResponse.create(200, "Product found by SKU.", bySku.get(0));
    }

    return FailureResponse.createNotFound("No bag found matching barcode/SKU: " + clean);
  }

  // ── 4. INTER-BRANCH STOCK TRANSFER ──
  @PostMapping("/transfer")
  public ResponseEntity<?> transferStock(@RequestBody Map<String, Object> body) {
    String fromBranch = (String) body.get("fromBranch");
    String toBranch = (String) body.get("toBranch");
    String sku = (String) body.get("sku");
    Number qtyNum = (Number) body.get("quantity");
    String reason = (String) body.get("reason");
    String transferredBy = (String) body.get("transferredBy");

    if (fromBranch == null || toBranch == null || sku == null || qtyNum == null) {
      return FailureResponse.createBadRequest("fromBranch, toBranch, sku, and quantity are required.");
    }

    int quantity = qtyNum.intValue();
    if (quantity <= 0) {
      return FailureResponse.createBadRequest("Quantity must be greater than 0.");
    }

    if (fromBranch.equalsIgnoreCase(toBranch)) {
      return FailureResponse.createBadRequest("Source and destination branch cannot be the same.");
    }

    // Deduct from source branch stock
    Optional<BranchStock> sourceOpt = branchStockRepo.findByBranchCodeAndSku(fromBranch.toUpperCase(), sku);
    if (sourceOpt.isPresent()) {
      BranchStock sourceStock = sourceOpt.get();
      if (sourceStock.getQuantity() < quantity) {
        return FailureResponse.createBadRequest("Insufficient stock at source branch (" + sourceStock.getQuantity() + " available).");
      }
      sourceStock.setQuantity(sourceStock.getQuantity() - quantity);
      sourceStock.setUpdatedAt(LocalDateTime.now());
      branchStockRepo.save(sourceStock);
    }

    // Add to destination branch stock
    Optional<BranchStock> destOpt = branchStockRepo.findByBranchCodeAndSku(toBranch.toUpperCase(), sku);
    if (destOpt.isPresent()) {
      BranchStock destStock = destOpt.get();
      destStock.setQuantity(destStock.getQuantity() + quantity);
      destStock.setUpdatedAt(LocalDateTime.now());
      branchStockRepo.save(destStock);
    }

    // Create Audit Log
    StockTransfer transfer = new StockTransfer();
    transfer.setTransferNo("TR-" + System.currentTimeMillis());
    transfer.setFromBranch(fromBranch.toUpperCase());
    transfer.setToBranch(toBranch.toUpperCase());
    transfer.setSku(sku);
    transfer.setQuantity(quantity);
    transfer.setReason(reason != null ? reason : "Branch stock rebalancing");
    transfer.setTransferredBy(transferredBy != null ? transferredBy : "Admin");
    transfer.setCreatedAt(LocalDateTime.now());
    stockTransferRepo.save(transfer);

    return SuccessResponse.create(200, "Stock transfer completed successfully.", transfer);
  }

  // ── 5. RECORD POS SALES BILL / INVOICE ──
  @PostMapping("/orders")
  public ResponseEntity<?> createPosOrder(@RequestBody PosOrder order) {
    if (order.getBranchCode() == null || order.getBranchCode().trim().isEmpty()) {
      order.setBranchCode("B1");
    }

    if (order.getInvoiceNumber() == null || order.getInvoiceNumber().trim().isEmpty()) {
      order.setInvoiceNumber("INV-" + order.getBranchCode() + "-" + System.currentTimeMillis() % 1000000);
    }

    order.setCreatedAt(LocalDateTime.now());
    order.setStatus("Completed");

    // Link child items
    if (order.getItems() != null) {
      for (PosOrderItem item : order.getItems()) {
        item.setPosOrder(order);

        // Deduct inventory
        Optional<BranchStock> stockOpt = branchStockRepo.findByBranchCodeAndSku(order.getBranchCode(), item.getSku());
        if (stockOpt.isPresent()) {
          BranchStock stock = stockOpt.get();
          stock.setQuantity(Math.max(0, stock.getQuantity() - item.getQuantity()));
          stock.setUpdatedAt(LocalDateTime.now());
          branchStockRepo.save(stock);
        }
      }
    }

    PosOrder saved = posOrderRepo.save(order);
    return SuccessResponse.create(200, "POS Order & Invoice created successfully.", saved);
  }

  // ── 6. GET ALL POS ORDERS ──
  @GetMapping("/orders")
  public ResponseEntity<?> getPosOrders(@RequestParam(value = "branchCode", required = false) String branchCode) {
    List<PosOrder> orders;
    if (branchCode != null && !branchCode.trim().isEmpty() && !branchCode.equalsIgnoreCase("ALL")) {
      orders = posOrderRepo.findByBranchCodeOrderByCreatedAtDesc(branchCode.trim().toUpperCase());
    } else {
      orders = posOrderRepo.findAllByOrderByCreatedAtDesc();
    }
    return SuccessResponse.create(200, "POS Orders retrieved successfully.", orders);
  }
}
