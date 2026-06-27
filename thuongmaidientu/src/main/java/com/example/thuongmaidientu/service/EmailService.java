package com.example.thuongmaidientu.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import com.example.thuongmaidientu.entity.Order;
@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendWelcomeEmail(String toEmail, String fullName) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);
        message.setSubject("Chào mừng đến với SHOPVN");

        message.setText(
                "Xin chào " + fullName + ",\n\n" +
                        "Chào mừng bạn đến với SHOPVN.\n" +
                        "Tài khoản của bạn đã được tạo thành công.\n\n" +
                        "Chúc bạn mua sắm vui vẻ!\n\n" +
                        "Trân trọng,\n" +
                        "SHOPVN"
        );

        mailSender.send(message);
    }
    public void sendOrderEmail(String toEmail, String fullName, Order order) {
        SimpleMailMessage message = new SimpleMailMessage();

        String name = fullName != null ? fullName : "bạn";

        message.setTo(toEmail);
        message.setSubject("SHOPVN - Xác nhận đơn hàng");

        message.setText(
                "Xin chào " + name + ",\n\n" +
                        "SHOPVN đã nhận được đơn hàng của bạn.\n\n" +
                        "Mã đơn hàng: " + order.getId() + "\n" +
                        "Trạng thái: " + order.getStatus() + "\n" +
                        "Số sản phẩm: " + order.getItems().size() + "\n\n" +
                        "Cảm ơn bạn đã mua sắm tại SHOPVN!\n\n" +
                        "Trân trọng,\nSHOPVN"
        );

        mailSender.send(message);
    }
    public void sendOtpEmail(String toEmail, String fullName, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();

        String name = fullName != null ? fullName : "bạn";

        message.setTo(toEmail);
        message.setSubject("SHOPVN - Mã OTP đặt lại mật khẩu");

        message.setText(
                "Xin chào " + name + ",\n\n" +
                        "Bạn đang yêu cầu đặt lại mật khẩu cho tài khoản SHOPVN.\n\n" +
                        "Mã OTP của bạn là: " + otp + "\n\n" +
                        "Mã OTP có hiệu lực trong 5 phút.\n" +
                        "Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email.\n\n" +
                        "Trân trọng,\n" +
                        "SHOPVN"
        );

        mailSender.send(message);
    }
}