package com.college.erp.service;

import com.college.erp.dto.response.MessageResponse;
import com.college.erp.entity.User;
import java.util.List;

public interface UserService {
    List<User> getAllUsers();

    MessageResponse deleteUser(Long id);

    MessageResponse updateUserStatus(Long id, boolean enabled);
}
