//package com.ecommerce.store.repository;
//
//import com.ecommerce.store.model.Product;
//import org.springframework.data.jpa.repository.JpaRepository;
//
//import java.util.List;
//
//
//public interface ProductRepository extends JpaRepository<Product, Long> {
//    List<Product> findByName(String name);
//}
package com.ecommerce.store.repository;

import com.ecommerce.store.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    // ✅ FIX: Use ContainingIgnoreCase for partial search (e.g. "pho" finds "phone")
    // Original findByName was exact match only
    List<Product> findByNameContainingIgnoreCase(String name);

    // Keep exact match as well if needed
    List<Product> findByName(String name);
}