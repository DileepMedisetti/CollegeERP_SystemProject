package com.college.erp.security.services;

import com.college.erp.entity.User;
import com.college.erp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {
    @Autowired
    UserRepository userRepository;

    @Autowired
    com.college.erp.repository.FacultyRepository facultyRepository;

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User Not Found with email: " + email));

        // Faculty Status Check
        if (user.getRoles().stream().anyMatch(role -> role.getName().equals("FACULTY"))) {
            com.college.erp.entity.Faculty faculty = facultyRepository.findByUser(user)
                    .orElseThrow(() -> new UsernameNotFoundException("Faculty profile not found for user: " + email));

            if (!"APPROVED".equalsIgnoreCase(faculty.getStatus())) {
                // Treating non-approved faculty as disabled for login purposes
                // Or we could throw DisabledException directly
                throw new org.springframework.security.authentication.DisabledException(
                        "Faculty account is " + faculty.getStatus());
            }
        }

        return UserDetailsImpl.build(user);
    }
}
