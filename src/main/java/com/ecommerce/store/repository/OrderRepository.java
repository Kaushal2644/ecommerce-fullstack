//package com.ecommerce.store.repository;
//
//import com.ecommerce.store.model.Orders;
//import org.springframework.data.jpa.repository.JpaRepository;
//
//public interface OrderRepository extends JpaRepository<Orders, Long> {
//}
package com.ecommerce.store.repository;

import com.ecommerce.store.model.Orders;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Orders, Long> {
    // ✅ FIX: Find orders by user email (needed by /orders/my-orders endpoint)
    List<Orders> findByUserEmail(String userEmail);
}