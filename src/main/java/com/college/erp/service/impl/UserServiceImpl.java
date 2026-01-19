package com.college.erp.service.impl;

import com.college.erp.dto.response.MessageResponse;
import com.college.erp.entity.User;
import com.college.erp.repository.UserRepository;
import com.college.erp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    UserRepository userRepository;

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public MessageResponse deleteUser(Long id) {
        if (userRepository.existsById(id)) {
            User user = userRepository.findById(id).orElse(null);
            if (user != null) {
                // Prevent deletion of Critical Roles
                if (user.getRoles().stream().anyMatch(r -> r.getName().equals("ADMIN") ||
                        r.getName().equals("PRINCIPAL") ||
                        r.getName().equals("ACCOUNTANT") ||
                        r.getName().equals("HOD"))) {
                    return new MessageResponse("Error: Cannot delete critical system user!");
                }
                userRepository.deleteById(id);
                return new MessageResponse("User deleted successfully!");
            }
        }
        return new MessageResponse("Error: User not found!");
    }

    @Override
    public MessageResponse updateUserStatus(Long id, boolean enabled) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            return new MessageResponse("Error: User not found!");
        }

        // Prevent disabling ADMIN itself (optional safety, but good to have)
        if (user.getRoles().stream().anyMatch(r -> r.getName().equals("ADMIN"))) {
            return new MessageResponse("Error: Cannot disable Administrator account!");
        }

        user.setEnabled(enabled);
        userRepository.save(user);
        return new MessageResponse("User status updated successfully!");
    }
}
