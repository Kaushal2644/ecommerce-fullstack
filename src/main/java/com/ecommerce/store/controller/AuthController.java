//package com.ecommerce.store.controller;
//
//
//import com.ecommerce.store.model.Role;
//import com.ecommerce.store.model.User;
//import com.ecommerce.store.repository.UserRepository;
//import com.ecommerce.store.util.JwtUtil;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestBody;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//
//@RestController
//@RequestMapping("/auth")
//public class AuthController {
//
//    @Autowired
//    private UserRepository userRepo;
//
//    @Autowired
//    private JwtUtil jwtUtil;
//
//    //Register
//    @PostMapping("/register")
//    public User register(@RequestBody User user) {
//        if (user.getRole() == null) {
//            user.setRole(Role.USER); // default
//        }
//
//        return userRepo.save(user);
//    }
//
//    //Login
//    @PostMapping("/login")
//    public String login(@RequestBody User user) {
//        User existing = userRepo.findByEmail(user.getEmail()).orElse(null);
//
//        if(existing != null && existing.getPassword().equals(user.getPassword())) {
//            return jwtUtil.generateToken(existing.getEmail(), existing.getRole().name());
//        }
//
//        return "Invalid Credential";
//    }
//}
package com.ecommerce.store.controller;

import com.ecommerce.store.model.Role;
import com.ecommerce.store.model.User;
import com.ecommerce.store.repository.UserRepository;
import com.ecommerce.store.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private JwtUtil jwtUtil;

    // ✅ REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        // Check if email already exists
        if (userRepo.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email already registered"));
        }

        if (user.getRole() == null) {
            user.setRole(Role.USER);
        }

        User saved = userRepo.save(user);
        // ✅ Don't return password in response
        saved.setPassword(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ✅ LOGIN — returns token or proper 401
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        User existing = userRepo.findByEmail(user.getEmail()).orElse(null);

        if (existing != null && existing.getPassword().equals(user.getPassword())) {
            String token = jwtUtil.generateToken(existing.getEmail(), existing.getRole().name());
            // ✅ Return token + role so frontend can decode without JWT parsing
            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "role", existing.getRole().name(),
                    "email", existing.getEmail(),
                    "name", existing.getName() != null ? existing.getName() : ""
            ));
        }

        // ✅ FIX: Return proper 401 instead of plain string
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "Invalid email or password"));
    }
}