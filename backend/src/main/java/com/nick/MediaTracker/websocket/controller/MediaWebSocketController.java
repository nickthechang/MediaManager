package com.nick.MediaTracker.websocket.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class MediaWebSocketController {
    @MessageMapping("/media/updates")
    @SendTo("/topic/media")
    public String sendtaskUpdate(String message){
        return message;
    }
}
