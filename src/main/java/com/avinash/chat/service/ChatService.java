package com.avinash.chat.service;

import com.avinash.chat.dto.ChatMessage;
import com.avinash.chat.model.Message;
import com.avinash.chat.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatService {
    private final MessageRepository messageRepository;

    public Message saveMessage(ChatMessage chatMessage){
        return messageRepository.save(Message.builder()
                .content(chatMessage.getContent())
                .roomId(chatMessage.getRoomId())
                .sender(chatMessage.getSender())
                .timeStamp(chatMessage.getTimeStamp())
                .type(chatMessage.getType())
                .build());
    }
    public List<Message> getRoomMessages(String roomId){
        return messageRepository.findByRoomIdOrderByTimeStampAsc(roomId);
    }
}
