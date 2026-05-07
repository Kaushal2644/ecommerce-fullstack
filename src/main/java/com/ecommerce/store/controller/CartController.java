package com.ecommerce.store.controller;

import com.ecommerce.store.model.Cart;
import com.ecommerce.store.model.Product;
import com.ecommerce.store.repository.CartRepository;
import com.ecommerce.store.repository.ProductRepository;
import com.ecommerce.store.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/cart")
@CrossOrigin(origins = "http://localhost:5173") // ✅ FIX: Allow React dev server (use 3000 if CRA)
public class CartController {

    @Autowired
    private CartRepository cartRepo;

    @Autowired
    private ProductRepository productRepo; // ✅ Needed to fetch product name/price

    @Autowired
    private JwtUtil jwtUtil;

    // ✅ Helper: extract email from Bearer token
    private String getEmailFromToken(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Missing or invalid Authorization header");
        }
        String jwt = authHeader.substring(7);
        return jwtUtil.extractEmail(jwt);
    }

    // ✅ ADD TO CART
    @PostMapping
    public ResponseEntity<?> addToCart(
            @RequestHeader("Authorization") String token,
            @RequestBody Cart cart
    ) {
        try {
            String email = getEmailFromToken(token);

            Cart existing = cartRepo.findByUserEmailAndProductId(email, cart.getProductId());

            if (existing != null) {
                existing.setQuantity(existing.getQuantity() + cart.getQuantity());
                return ResponseEntity.ok(cartRepo.save(existing));
            }

            cart.setUserEmail(email);
            return ResponseEntity.ok(cartRepo.save(cart));

        } catch (Exception e) {
            // ✅ Return proper error so frontend can show the real message
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ GET USER CART — enriched with product name and price
    @GetMapping
    public ResponseEntity<?> getCart(@RequestHeader("Authorization") String token) {
        try {
            String email = getEmailFromToken(token);
            List<Cart> cartItems = cartRepo.findByUserEmail(email);

            // ✅ FIX: Enrich each cart item with product name and price
            List<Map<String, Object>> enriched = cartItems.stream().map(item -> {
                Product product = productRepo.findById(item.getProductId()).orElse(null);
                return Map.<String, Object>of(
                        "id", item.getId(),
                        "productId", item.getProductId(),
                        "quantity", item.getQuantity(),
                        "name", product != null ? product.getName() : "Unknown",
                        "price", product != null ? product.getPrice() : 0
                );
            }).collect(Collectors.toList());

            return ResponseEntity.ok(enriched);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ REMOVE ITEM
    @DeleteMapping("/{id}")
    public ResponseEntity<String> remove(@PathVariable Long id) {
        cartRepo.deleteById(id);
        return ResponseEntity.ok("Removed");
    }

    // ✅ UPDATE QUANTITY
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateQty(@PathVariable Long id, @RequestParam int quantity) {
        try {
            Cart item = cartRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Cart item not found"));
            item.setQuantity(quantity);
            return ResponseEntity.ok(cartRepo.save(item));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }
}