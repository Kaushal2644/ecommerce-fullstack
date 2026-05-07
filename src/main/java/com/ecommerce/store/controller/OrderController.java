//package com.ecommerce.store.controller;
//
//
//import com.ecommerce.store.model.Cart;
//import com.ecommerce.store.model.OrderStatus;
//import com.ecommerce.store.model.Orders;
//import com.ecommerce.store.model.Product;
//import com.ecommerce.store.repository.CartRepository;
//import com.ecommerce.store.repository.OrderRepository;
//import com.ecommerce.store.repository.ProductRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/orders")
//public class OrderController {
//
//    @Autowired
//    private OrderRepository orderRepo;
//
//    @Autowired
//    private CartRepository cartRepo;
//
//    @Autowired
//    private ProductRepository productRepo;
//
//    //Place order
//    @PostMapping
//    public Orders placeOrder() {
//        List<Cart> cartItems = cartRepo.findAll();
//
//        double total = 0;
//
//        for (Cart item : cartItems) {
//            Product product = productRepo.findById(item.getProductId()).orElse(null);
//
//            if(product != null) {
//                total += product.getPrice() * item.getQuantity();
//            }
//        }
//
//        Orders order = new Orders();
//        order.setUserId(1L);
//        order.setTotalAmount(total);
//        order.setStatus(OrderStatus.CREATED);
//
//        Orders saveOrder = orderRepo.save(order);
//
//        cartRepo.deleteAll();
//        return saveOrder;
//    }
//
//    @GetMapping
//    public List<Orders> getOrders() {
//        return orderRepo.findAll();
//    }
//}
package com.ecommerce.store.controller;

import com.ecommerce.store.model.Cart;
import com.ecommerce.store.model.OrderStatus;
import com.ecommerce.store.model.Orders;
import com.ecommerce.store.model.Product;
import com.ecommerce.store.repository.CartRepository;
import com.ecommerce.store.repository.OrderRepository;
import com.ecommerce.store.repository.ProductRepository;
import com.ecommerce.store.repository.UserRepository;
import com.ecommerce.store.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepo;

    @Autowired
    private CartRepository cartRepo;

    @Autowired
    private ProductRepository productRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private JwtUtil jwtUtil;

    // ✅ Helper
    private String getEmailFromToken(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Missing Authorization header");
        }
        return jwtUtil.extractEmail(authHeader.substring(7));
    }

    // ✅ FIX: Place order using JWT to identify user, only their cart items
    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestHeader("Authorization") String token) {
        try {
            String email = getEmailFromToken(token);

            // ✅ FIX: Get only THIS user's cart (not all carts)
            List<Cart> cartItems = cartRepo.findByUserEmail(email);

            if (cartItems.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Cart is empty"));
            }

            double total = 0;
            for (Cart item : cartItems) {
                Product product = productRepo.findById(item.getProductId()).orElse(null);
                if (product != null) {
                    total += product.getPrice() * item.getQuantity();
                }
            }

            // ✅ FIX: Get real userId from DB using email
            var userOpt = userRepo.findByEmail(email);
            Long userId = userOpt.map(u -> u.getId()).orElse(null);

            Orders order = new Orders();
            order.setUserId(userId);
            order.setUserEmail(email);
            order.setTotalAmount(total);
            order.setStatus(OrderStatus.CREATED);

            Orders savedOrder = orderRepo.save(order);

            // ✅ Clear only this user's cart after order
            cartRepo.deleteAll(cartItems);

            return ResponseEntity.ok(Map.of(
                    "orderId", savedOrder.getId(),
                    "totalAmount", savedOrder.getTotalAmount(),
                    "status", savedOrder.getStatus().name()
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ FIX: Get single order by ID (needed by OrderConfirmation.jsx)
    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(
            @RequestHeader("Authorization") String token,
            @PathVariable Long id
    ) {
        try {
            Orders order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ FIX: Get current user's orders (needed by Profile.jsx)
    @GetMapping("/my-orders")
    public ResponseEntity<?> getMyOrders(@RequestHeader("Authorization") String token) {
        try {
            String email = getEmailFromToken(token);
            List<Orders> orders = orderRepo.findByUserEmail(email);
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ Admin: Get all orders
    @GetMapping
    public ResponseEntity<List<Orders>> getAllOrders() {
        return ResponseEntity.ok(orderRepo.findAll());
    }
}