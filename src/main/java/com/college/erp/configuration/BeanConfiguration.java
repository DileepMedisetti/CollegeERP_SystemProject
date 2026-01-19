package com.college.erp.configuration;

import com.college.erp.service.AuthService;
import com.college.erp.service.impl.AuthServiceImpl;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

@Configuration
public class BeanConfiguration {

    @Bean
    @Primary
    public AuthService authService() {
        return new AuthServiceImpl();
    }
}
