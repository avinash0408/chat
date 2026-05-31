package com.avinash.chat.repository;

import com.avinash.chat.model.Message;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;


public interface MessageRepository extends MongoRepository<Message, String> {
    List<Message> findByRoomIdOrderByTimeStampAsc(String roomId);
}