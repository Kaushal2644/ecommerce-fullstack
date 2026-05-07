//package com.ecommerce.store.controller;
//
//import com.ecommerce.store.model.Product;
//import com.ecommerce.store.repository.ProductRepository;
//import com.ecommerce.store.util.JwtUtil;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/products")
//@Transactional
//public class ProductController {
//
//    @Autowired
//    private ProductRepository repo;
//
//    @Autowired
//    private JwtUtil jwtUtil;
//
//    // ✅ ADD PRODUCT
//    @PostMapping
//    public Product addProduct(@RequestHeader("Authorization") String token, @RequestBody Product product) {
//        String jwt = token.substring(7);
//        String role = jwtUtil.extractRole(jwt);
//
//        if (!role.equals("ADMIN")) {
//            throw new RuntimeException("Access denied: Admin Only");
//        }
//
//        return repo.save(product);
//    }
//
//    // ✅ GET ALL PRODUCTS
//    @GetMapping
//    public List<Product> getAllProducts() {
//        return repo.findAll();
//    }
//
//    // ✅ SEARCH
//    @GetMapping("/search")
//    public List<Product> search(@RequestParam String name) {
//        return repo.findByName(name);
//    }
//
//    // ✅ GET BY ID
//    @GetMapping("/{id}")
//    public Product getProductById(@PathVariable Long id) {
//        return repo.findById(id)
//                .orElseThrow(() -> new RuntimeException("Product not found"));
//    }
//
//    // ✅ UPDATE PRODUCT (FIXED)
//    @PutMapping("/update/{id}")
//    public Product updateProduct(
//            @RequestHeader("Authorization") String token,
//            @PathVariable Long id,
//            @RequestBody Product updatedProduct
//    ) {
//        System.out.println("🔥 UPDATE API HIT");
//
//        Product product = repo.findById(id)
//                .orElseThrow(() -> new RuntimeException("Product not found"));
//
//        // update fields
//        product.setName(updatedProduct.getName());
//        product.setDescription(updatedProduct.getDescription());
//        product.setPrice(updatedProduct.getPrice());
//        product.setQuantity(updatedProduct.getQuantity());
//        product.setImageUrl(updatedProduct.getImageUrl());
//
//        Product saved = repo.save(product);   // ✅ FORCE SAVE
//        repo.flush();                        // ✅ FORCE COMMIT
//
//        System.out.println("✅ SAVED PRICE: " + saved.getPrice());
//
//        return saved;
//    }
//
//    // ✅ DELETE
//    @DeleteMapping("/{id}")
//    @Transactional
//    public String deleteProduct(
//            @RequestHeader(value = "Authorization", required = false) String token,
//            @PathVariable Long id
//    ) {
//        if (token == null || !token.startsWith("Bearer ")) {
//            throw new RuntimeException("Missing token");
//        }
//
//        String jwt = token.substring(7);
//        String role = jwtUtil.extractRole(jwt);
//
//        if (!role.equals("ADMIN")) {
//            throw new RuntimeException("Access denied");
//        }
//
//        Product product = repo.findById(id)
//                .orElseThrow(() -> new RuntimeException("Product not found"));
//
//        repo.delete(product);
//        repo.flush();
//
//        return "Deleted successfully";
//    }
//}
package com.ecommerce.store.controller;

import com.ecommerce.store.model.Product;
import com.ecommerce.store.repository.ProductRepository;
import com.ecommerce.store.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/products")
@Transactional
public class ProductController {

    @Autowired
    private ProductRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    private String getRoleFromToken(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Missing token");
        }
        return jwtUtil.extractRole(authHeader.substring(7));
    }

    // ✅ ADD PRODUCT (Admin only)
    @PostMapping
    public ResponseEntity<?> addProduct(
            @RequestHeader("Authorization") String token,
            @RequestBody Product product
    ) {
        try {
            if (!getRoleFromToken(token).equals("ADMIN")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(Map.of("error", "Admin access required"));
            }
            return ResponseEntity.ok(repo.save(product));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ GET ALL PRODUCTS (public)
    @GetMapping
    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    // ✅ SEARCH — FIX: use partial/case-insensitive search
    @GetMapping("/search")
    public List<Product> search(@RequestParam String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

    // ✅ GET BY ID (public)
    @GetMapping("/{id}")
    public ResponseEntity<?> getProductById(@PathVariable Long id) {
        return repo.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Product not found")));
    }

    // ✅ UPDATE PRODUCT (Admin only)
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateProduct(
            @RequestHeader("Authorization") String token,
            @PathVariable Long id,
            @RequestBody Product updatedProduct
    ) {
        try {
            if (!getRoleFromToken(token).equals("ADMIN")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(Map.of("error", "Admin access required"));
            }

            Product product = repo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            product.setName(updatedProduct.getName());
            product.setDescription(updatedProduct.getDescription());
            product.setPrice(updatedProduct.getPrice());
            product.setQuantity(updatedProduct.getQuantity());
            product.setImageUrl(updatedProduct.getImageUrl());

            Product saved = repo.save(product);
            repo.flush();
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ DELETE (Admin only)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(
            @RequestHeader("Authorization") String token,
            @PathVariable Long id
    ) {
        try {
            if (!getRoleFromToken(token).equals("ADMIN")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(Map.of("error", "Admin access required"));
            }

            Product product = repo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            repo.delete(product);
            repo.flush();
            return ResponseEntity.ok(Map.of("message", "Product deleted successfully"));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }
}