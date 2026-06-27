package com.example.thuongmaidientu.controller;

import com.example.thuongmaidientu.dto.ChatRequest;
import com.example.thuongmaidientu.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping
    public String chat(@RequestBody ChatRequest request) {
        return chatService.ask(request.getMessage());
    }
}