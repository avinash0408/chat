package com.avinash.chat.controller;

import com.avinash.chat.dto.CreateRoomRequest;
import com.avinash.chat.model.Message;
import com.avinash.chat.model.Room;
import com.avinash.chat.service.ChatService;
import com.avinash.chat.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/rooms")
public class RoomController {
    private final RoomService roomService;
    private final ChatService chatService;

    @PostMapping
    public ResponseEntity<Room> createRoom(@RequestBody CreateRoomRequest request){
        Room room = roomService.createRoom(request.getName(), request.getDescription(),
                SecurityContextHolder.getContext().getAuthentication().getName());
        return ResponseEntity.ok(room);
    }
    @GetMapping
    public ResponseEntity<List<Room>> getAllRooms(){
        return ResponseEntity.ok(roomService.getAllRooms());
    }
    @GetMapping("/{id}")
    public ResponseEntity<Room> getRoomById(@PathVariable String id){
        return ResponseEntity.ok(roomService.getRoomById(id));
    }
    @PostMapping("/{id}/join")
    public ResponseEntity<String> joinRoom(@PathVariable String id){
        roomService.joinRoom(id, SecurityContextHolder.getContext().getAuthentication().getName());
        return ResponseEntity.ok("Joined room successfully!!");
    }
    @PostMapping("/{id}/leave")
    public ResponseEntity<String> leaveRoom(@PathVariable String id){
        roomService.leaveRoom(id, SecurityContextHolder.getContext().getAuthentication().getName());
        return ResponseEntity.ok("Left room successfully!!");
    }
    @GetMapping("/{id}/messages")
    public ResponseEntity<List<Message>> getRoomMessages(@PathVariable String id) {
        return ResponseEntity.ok(chatService.getRoomMessages(id));
    }
}
