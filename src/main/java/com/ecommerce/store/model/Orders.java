//package com.ecommerce.store.model;
//
//
//import jakarta.persistence.*;
//import lombok.Data;
//
//import java.time.LocalDateTime;
//
//@Entity
//@Data
//public class Orders {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private Long userId;
//    private double totalAmount;
//    @Enumerated(EnumType.STRING)
//    private OrderStatus status;
//    private LocalDateTime paymentTime = LocalDateTime.now();
//}
package com.ecommerce.store.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Orders {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    // ✅ FIX: Added userEmail to query orders by user
    private String userEmail;

    private double totalAmount;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    // ✅ FIX: Renamed to createdAt so frontend date parsing works
    private LocalDateTime createdAt = LocalDateTime.now();
}