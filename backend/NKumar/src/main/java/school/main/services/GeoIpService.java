package school.main.services;

import org.springframework.stereotype.Service;
import jakarta.servlet.http.HttpServletRequest;

@Service
public class GeoIpService {

    private static final String[] IP_HEADER_CANDIDATES = {
        "X-Forwarded-For",
        "Proxy-Client-IP",
        "WL-Proxy-Client-IP",
        "HTTP_X_FORWARDED_FOR",
        "HTTP_X_FORWARDED",
        "HTTP_X_CLUSTER_CLIENT_IP",
        "HTTP_CLIENT_IP",
        "HTTP_FORWARDED_FOR",
        "HTTP_FORWARDED",
        "HTTP_VIA",
        "REMOTE_ADDR",
        "X-Real-IP",
        "CF-Connecting-IP"
    };

    /**
     * Extracts the real client IP address from HttpServletRequest, taking proxies and load balancers into account.
     */
    public String getClientIp(HttpServletRequest request) {
        if (request == null) {
            return "0.0.0.0";
        }

        for (String header : IP_HEADER_CANDIDATES) {
            String ipList = request.getHeader(header);
            if (ipList != null && !ipList.isEmpty() && !"unknown".equalsIgnoreCase(ipList)) {
                // X-Forwarded-For may contain multiple comma-separated IPs (client, proxy1, proxy2)
                String clientIp = ipList.split(",")[0].trim();
                if (isLocalhost(clientIp)) {
                    return "127.0.0.1";
                }
                return clientIp;
            }
        }

        String remoteAddr = request.getRemoteAddr();
        if (remoteAddr != null && isLocalhost(remoteAddr)) {
            return "127.0.0.1";
        }
        return remoteAddr != null ? remoteAddr : "0.0.0.0";
    }

    /**
     * Extracts Country code / name from headers (e.g. Cloudflare CF-IPCountry or GeoIP proxy headers).
     */
    public String getCountryFromRequest(HttpServletRequest request) {
        if (request == null) {
            return null;
        }

        String cfCountry = request.getHeader("CF-IPCountry");
        if (cfCountry != null && !cfCountry.trim().isEmpty()) {
            return cfCountry.trim();
        }

        String xCountry = request.getHeader("X-Country-Code");
        if (xCountry != null && !xCountry.trim().isEmpty()) {
            return xCountry.trim();
        }

        String geoipCountry = request.getHeader("GeoIP-Country-Code");
        if (geoipCountry != null && !geoipCountry.trim().isEmpty()) {
            return geoipCountry.trim();
        }

        String ip = getClientIp(request);
        if (isLocalhost(ip) || ip.startsWith("192.168.") || ip.startsWith("10.")) {
            return "Localhost";
        }

        return "Unknown";
    }

    /**
     * Extracts Latitude from request headers or returns default value.
     */
    public Double getLatitudeFromRequest(HttpServletRequest request, Double defaultValue) {
        if (request == null) {
            return defaultValue;
        }

        String[] latHeaders = { "X-Latitude", "CF-Latitude", "GeoIP-Latitude" };
        for (String header : latHeaders) {
            String val = request.getHeader(header);
            if (val != null && !val.trim().isEmpty()) {
                try {
                    return Double.parseDouble(val.trim());
                } catch (NumberFormatException ignored) {
                }
            }
        }
        return defaultValue;
    }

    /**
     * Extracts Longitude from request headers or returns default value.
     */
    public Double getLongitudeFromRequest(HttpServletRequest request, Double defaultValue) {
        if (request == null) {
            return defaultValue;
        }

        String[] lonHeaders = { "X-Longitude", "CF-Longitude", "GeoIP-Longitude" };
        for (String header : lonHeaders) {
            String val = request.getHeader(header);
            if (val != null && !val.trim().isEmpty()) {
                try {
                    return Double.parseDouble(val.trim());
                } catch (NumberFormatException ignored) {
                }
            }
        }
        return defaultValue;
    }

    private boolean isLocalhost(String ip) {
        return "0:0:0:0:0:0:0:1".equals(ip) || "::1".equals(ip) || "127.0.0.1".equals(ip) || "localhost".equalsIgnoreCase(ip);
    }
}
