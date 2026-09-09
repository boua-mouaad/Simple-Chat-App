# ChatApp

A simple real-time chat application built using **HTML, CSS, JavaScript, Spring Boot, and WebSockets**.

The application allows users to join a single chat room, send messages in real time, and disconnect from the chat.

## Features

* Add a user to the chat room
* Send messages in real time
* Disconnect from the chat room
* One shared chat room for all connected users
* Real-time communication using WebSockets

## Technologies Used

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Java
* Spring Boot
* WebSockets

## Project Structure

```text
ChatApp
│
├── backend
│   └── Spring Boot application
│       ├── controllers
│       ├── config
│       └── models
│
└── frontend
    ├── index.html
    ├── style.css
    ├── script.js
    └── server.js
```

## How It Works

1. A user enters their username and joins the chat room.
2. The application establishes a WebSocket connection.
3. Messages sent by a user are broadcast to all users connected to the room.
4. When a user disconnects, they leave the chat room.

## Main Functionalities

### Join Chat

Users can enter a username and join the shared chat room.

### Send Messages

Connected users can send messages that are displayed in real time to everyone in the room.

### Disconnect

Users can disconnect and leave the chat room.

## Future Improvements

* Multiple chat rooms
* Private messaging
* Online users list
* Message timestamps
* User authentication
* Message history
