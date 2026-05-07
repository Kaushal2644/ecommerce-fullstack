//package com.ecommerce.store.config;
//
//import com.ecommerce.store.util.JwtUtil;
//import jakarta.servlet.*;
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Component;
//
//import java.io.IOException;
//
//@Component
//public class JwtFilter implements Filter {
//
//    @Autowired
//    private JwtUtil jwtUtil;
//
//    @Override
//    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
//            throws IOException, ServletException {
//
//        HttpServletRequest req = (HttpServletRequest) request;
//        HttpServletResponse res = (HttpServletResponse) response;
//
//        String path = req.getRequestURI();
//
//        // Allow auth APIs
//        if (path.startsWith("/auth") || path.startsWith("/products")) {
//            chain.doFilter(request, response);
//            return;
//        }
//
//        String authHeader = req.getHeader("Authorization");
//
//        if (authHeader != null && authHeader.startsWith("Bearer ")) {
//            String token = authHeader.substring(7);
//
//            try {
//                jwtUtil.extractEmail(token); // validate token
//            } catch (Exception e) {
//                res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//                res.getWriter().write("Invalid Token");
//                return;
//            }
//        } else {
//            res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//            res.getWriter().write("Missing Token");
//            return;
//        }
//
//        chain.doFilter(request, response);
//    }
//}

package com.ecommerce.store.config;

import com.ecommerce.store.util.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getRequestURI();
        String method = request.getMethod();

        System.out.println("🔍 JwtFilter hit: " + method + " " + path);

        // ✅ Skip JWT check for public routes
        if (path.startsWith("/auth") || path.startsWith("/products")) {
            System.out.println("✅ Public route — skipping JWT check");
            filterChain.doFilter(request, response);
            return;
        }

        String authHeader = request.getHeader("Authorization");
        System.out.println("🔍 Authorization header: " + authHeader);

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            System.out.println("❌ Missing or bad Authorization header");
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Missing or invalid Authorization header\"}");
            return;
        }

        String token = authHeader.substring(7);
        System.out.println("🔍 Token (first 30 chars): " + token.substring(0, Math.min(30, token.length())));

        // ✅ Validate token
        boolean valid = jwtUtil.isTokenValid(token);
        System.out.println("🔍 Token valid: " + valid);

        if (!valid) {
            System.out.println("❌ Token rejected by JwtUtil.isTokenValid()");
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Invalid or expired token. Please login again.\"}");
            return;
        }

        String email = jwtUtil.extractEmail(token);
        String role = jwtUtil.extractRole(token);
        System.out.println("✅ Token valid — email: " + email + ", role: " + role);

        // ✅ Set Spring Security context so 403 doesn't occur
        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        email,
                        null,
                        List.of(new SimpleGrantedAuthority("ROLE_" + role))
                );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        System.out.println("✅ SecurityContext set — proceeding to controller");

        filterChain.doFilter(request, response);
    }
}