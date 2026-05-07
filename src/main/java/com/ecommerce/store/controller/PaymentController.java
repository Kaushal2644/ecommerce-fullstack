package com.ecommerce.store.controller;


import com.ecommerce.store.model.Orders;
import com.ecommerce.store.model.Payment;
import com.ecommerce.store.repository.OrderRepository;
import com.ecommerce.store.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.ecommerce.store.model.OrderStatus;

import java.util.Random;

@RestController
@RequestMapping("/payment")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepo;

    @Autowired
    private OrderRepository orderRepo;

    @PostMapping
    public Payment processPayment(@RequestBody Payment payment) {
        boolean success = new Random().nextBoolean();

        if(success) {
            payment.setStatus(OrderStatus.PAID);

            //update order status
            Orders order = orderRepo.findById(payment.getOrderId()).orElse(null);

            if(order != null) {
                order.setStatus(OrderStatus.PAID);
                orderRepo.save(order);
            }
        } else {
            payment.setStatus(OrderStatus.FAILED);
        }

        return  paymentRepo.save(payment);
    }
}
