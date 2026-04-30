package com.carlos.dashboard.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    public Map<String, Object> getDashboardData() {
        Map<String, Object> data = new HashMap<>();

        data.put("usuarios", 10);
        data.put("vendas", 5000);
        data.put("pedidos", 25);

        return data;
    }
}