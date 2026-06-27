package com.example.thuongmaidientu.service;

import com.example.thuongmaidientu.entity.Product;
import com.example.thuongmaidientu.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
public class ChatService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    @Autowired
    private ProductRepository productRepository;

    private final WebClient webClient = WebClient.builder().build();

    public String ask(String userMessage) {
        List<Product> products = productRepository.findAll();

        StringBuilder productInfo = new StringBuilder();

        for (Product product : products) {
            productInfo.append("- ")
                    .append(product.getName())
                    .append(" | Giá: ")
                    .append(product.getPrice())
                    .append(" VNĐ | Số lượng: ")
                    .append(product.getQuantity())
                    .append("\n");
        }

        String prompt =
                "Bạn là chatbot tư vấn mua hàng của website SHOPVN. " +
                        "Chỉ trả lời bằng tiếng Việt, ngắn gọn, thân thiện. " +
                        "Nếu khách hỏi sản phẩm, hãy dựa vào danh sách sản phẩm bên dưới. " +
                        "Nếu không biết, hãy hướng dẫn khách liên hệ shop.\n\n" +
                        "Danh sách sản phẩm:\n" +
                        productInfo +
                        "\nCâu hỏi của khách: " + userMessage;

        Map<String, Object> body = Map.of(
                "contents", List.of(
                        Map.of(
                                "parts", List.of(
                                        Map.of("text", prompt)
                                )
                        )
                )
        );

        Map response = webClient.post()
                .uri(apiUrl)
                .header("x-goog-api-key", apiKey)
                .bodyValue(body)
                .retrieve()
                .bodyToMono(Map.class)
                .block();

        try {
            List candidates = (List) response.get("candidates");
            Map firstCandidate = (Map) candidates.get(0);
            Map content = (Map) firstCandidate.get("content");
            List parts = (List) content.get("parts");
            Map firstPart = (Map) parts.get(0);

            return firstPart.get("text").toString();
        } catch (Exception e) {
            return "Xin lỗi, hiện tại chatbot chưa thể phản hồi. Bạn vui lòng thử lại sau nhé.";
        }
    }
}