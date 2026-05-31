package com.avinash.chat.service;

import com.avinash.chat.model.Room;
import com.avinash.chat.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {
    private final RoomRepository roomRepository;

    public Room createRoom(String name, String description, String createdBy){
        if(roomRepository.existsByName(name))
            throw new IllegalArgumentException("Room already exists");
        Room room = Room.builder().name(name).description(description)
                .createdBy(createdBy)
                .createdAt(LocalDateTime.now()).build();
        room.getMembers().add(createdBy);
        return roomRepository.save(room);
    }
    public List<Room> getAllRooms(){
        return roomRepository.findAll();
    }
    public Room getRoomById(String id){
        return roomRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Room not found"));
    }
    public void joinRoom(String roomId, String username){
        Room room = getRoomById(roomId);
        if (room.getMembers().contains(username)) {
            throw new IllegalArgumentException("User is already a member of this room");
        }
        room.getMembers().add(username);
        roomRepository.save(room);
    }
    public void leaveRoom(String roomId, String username){
        Room room = getRoomById(roomId);
        if (!room.getMembers().contains(username)) {
            throw new IllegalArgumentException("User is not a member of this room");
        }
        if (room.getCreatedBy().equals(username)) {
            throw new IllegalArgumentException("Room creator cannot leave the room");
        }
        room.getMembers().remove(username);
        roomRepository.save(room);
    }
}
