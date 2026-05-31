package com.avinash.chat.controller;

import com.avinash.chat.dto.ChatMessage;
import com.avinash.chat.model.MessageType;
import com.avinash.chat.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.time.LocalDateTime;

@Controller
@RequiredArgsConstructor
public class ChatController {
    private final ChatService chatService;
    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/chat.send")
    public void handleChatMessage(ChatMessage message, Principal principal){
        message.setSender(principal.getName());
        message.setTimeStamp(LocalDateTime.now());
        message.setType(MessageType.CHAT);
        chatService.saveMessage(message);
        messagingTemplate.convertAndSend("/topic/room."+message.getRoomId(), message);
    }
    @MessageMapping("/chat.join")
    public void handleJoinRoom(ChatMessage message, Principal principal){
        message.setSender(principal.getName());
        message.setTimeStamp(LocalDateTime.now());
        message.setType(MessageType.JOIN);
        chatService.saveMessage(message);
        messagingTemplate.convertAndSend("/topic/room." + message.getRoomId(), message);
    }
    @MessageMapping("/chat.leave")
    public void handleLeaveRoom(ChatMessage message, Principal principal){
        message.setSender(principal.getName());
        message.setTimeStamp(LocalDateTime.now());
        message.setType(MessageType.LEAVE);
        chatService.saveMessage(message);
        messagingTemplate.convertAndSend("/topic/room." + message.getRoomId(), message);
    }
}
