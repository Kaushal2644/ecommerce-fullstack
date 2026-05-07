package com.ecommerce.store.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long orderId;
    private double amount;
    private String method; // UPI / CARD / COD
    @Enumerated(EnumType.STRING)
    private OrderStatus status;
    private LocalDateTime paymentTime = LocalDateTime.now();
}
