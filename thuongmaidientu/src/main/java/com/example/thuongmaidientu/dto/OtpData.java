package com.example.thuongmaidientu.dto;

import java.time.LocalDateTime;

public class OtpData {
    private String otp;
    private LocalDateTime expiredTime;

    public String getOtp() {
        return otp;
    }

    public void setOtp(String otp) {
        this.otp = otp;
    }

    public LocalDateTime getExpiredTime() {
        return expiredTime;
    }

    public void setExpiredTime(LocalDateTime expiredTime) {
        this.expiredTime = expiredTime;
    }
}