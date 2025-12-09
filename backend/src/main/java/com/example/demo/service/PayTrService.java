package com.example.demo.service;

import com.example.demo.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PayTrService {

    @Value("${paytr.merchant-id}")
    private String merchantId;

    @Value("${paytr.merchant-key}")
    private String merchantKey;

    @Value("${paytr.merchant-salt}")
    private String merchantSalt;

    private static final String PAYTR_INIT_URL = "https://www.paytr.com/odeme/api/get-token";

    public String initPayment(User user, BigDecimal price, Long contentId, String userIp) throws Exception {
        String merchantOid = UUID.randomUUID().toString();
        int paymentAmount = price.multiply(new BigDecimal("100")).intValueExact();
        Map<String, String> params = new HashMap<>();
        params.put("merchant_id", merchantId);
        params.put("user_ip", userIp);
        params.put("merchant_oid", merchantOid);
        params.put("email", user.getEmail());
        params.put("payment_amount", String.valueOf(paymentAmount));
        params.put("currency", "TL");
        params.put("test_mode", "1");
        params.put("debug_on", "1");
        params.put("timeout_limit", "30");
        params.put("no_installment", "1");

        String hashStr = merchantId + userIp + merchantOid + user.getEmail() + paymentAmount +
                "TL" + "1" + merchantSalt;
        String secureHash = generateSecureHash(hashStr);
        params.put("paytr_token", secureHash);

        return "SIMULATED_PAYTR_TOKEN_" + merchantOid;
    }

    private String generateSecureHash(String data) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        byte[] hash = md.digest(data.getBytes("UTF-8"));
        StringBuilder hexString = new StringBuilder();
        for (byte b : hash) {
            String hex = Integer.toHexString(0xff & b);
            if (hex.length() == 1) hexString.append('0');
            hexString.append(hex);
        }
        return hexString.toString();
    }
}