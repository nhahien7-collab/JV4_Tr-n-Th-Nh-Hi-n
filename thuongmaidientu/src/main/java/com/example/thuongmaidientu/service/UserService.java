package com.example.thuongmaidientu.service;

import com.example.thuongmaidientu.dto.OtpData;
import com.example.thuongmaidientu.entity.User;
import com.example.thuongmaidientu.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    private Map<String, OtpData> otpStorage = new HashMap<>();

    public String register(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            return "Email đã tồn tại";
        }

        user.setRole("USER");
        user.setActive(true);
        user.setCreatedAt(LocalDateTime.now());

        // Mã hóa mật khẩu khi đăng ký
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        User savedUser = userRepository.save(user);

        emailService.sendWelcomeEmail(
                savedUser.getEmail(),
                savedUser.getFullName()
        );

        return "Đăng ký thành công";
    }

    public User login(User user) {
        User existingUser = userRepository.findByEmail(user.getEmail())
                .orElse(null);

        if (existingUser == null) {
            return null;
        }

        if (!passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            return null;
        }

        return existingUser;
    }

    public java.util.List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User updateUser(String id, User user) {
        User existingUser = userRepository.findById(id).orElse(null);

        if (existingUser == null) {
            return null;
        }

        existingUser.setFullName(user.getFullName());
        existingUser.setEmail(user.getEmail());

        if (user.getPassword() != null && !user.getPassword().isBlank()) {
            existingUser.setPassword(passwordEncoder.encode(user.getPassword()));
        }

        existingUser.setRole(user.getRole());
        existingUser.setActive(user.getActive());

        return userRepository.save(existingUser);
    }

    public String deleteUser(String id) {
        userRepository.deleteById(id);
        return "Xóa người dùng thành công";
    }

    public String forgotPassword(String email) {
        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return "Email không tồn tại";
        }

        String otp = String.valueOf((int) (Math.random() * 900000) + 100000);

        OtpData otpData = new OtpData();
        otpData.setOtp(otp);
        otpData.setExpiredTime(LocalDateTime.now().plusMinutes(5));

        otpStorage.put(email, otpData);

        emailService.sendOtpEmail(
                user.getEmail(),
                user.getFullName(),
                otp
        );

        return "Đã gửi mã OTP về email";
    }

    public String resetPassword(String email, String otp, String newPassword) {
        OtpData otpData = otpStorage.get(email);

        if (otpData == null) {
            return "OTP không tồn tại hoặc chưa được gửi";
        }

        if (LocalDateTime.now().isAfter(otpData.getExpiredTime())) {
            otpStorage.remove(email);
            return "OTP đã hết hạn";
        }

        if (!otpData.getOtp().equals(otp)) {
            return "OTP không đúng";
        }

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return "Email không tồn tại";
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        otpStorage.remove(email);

        return "Đổi mật khẩu thành công";
    }
}