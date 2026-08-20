package school.main.services;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Service;

@Service
public class OtpService {

    private static class OtpEntry {
        final String otp;
        final LocalDateTime expiry;

        OtpEntry(String otp, int validityMinutes) {
            this.otp = otp;
            this.expiry = LocalDateTime.now().plusMinutes(validityMinutes);
        }

        boolean isExpired() {
            return LocalDateTime.now().isAfter(expiry);
        }
    }

    private final Map<String, OtpEntry> otpStorage = new ConcurrentHashMap<>();
    private final Random random = new Random();

    /**
     * Generates a 6-digit OTP for the given mobile number valid for 5 minutes.
     */
    public String generateOtp(String mobile) {
        String cleanMobile = normalizeMobile(mobile);
        // Generate random 6-digit code (100000 to 999999)
        int code = 100000 + random.nextInt(900000);
        String otp = String.valueOf(code);

        otpStorage.put(cleanMobile, new OtpEntry(otp, 5));
        return otp;
    }

    /**
     * Verifies if the provided OTP matches and has not expired.
     */
    public boolean verifyOtp(String mobile, String otp) {
        if (mobile == null || otp == null) {
            return false;
        }

        String cleanMobile = normalizeMobile(mobile);
        OtpEntry entry = otpStorage.get(cleanMobile);

        if (entry == null) {
            return false;
        }

        if (entry.isExpired()) {
            otpStorage.remove(cleanMobile);
            return false;
        }

        return entry.otp.equals(otp.trim());
    }

    /**
     * Clears OTP entry after successful password reset.
     */
    public void clearOtp(String mobile) {
        if (mobile != null) {
            otpStorage.remove(normalizeMobile(mobile));
        }
    }

    private String normalizeMobile(String mobile) {
        return mobile.replaceAll("[^0-9]", "");
    }
}
