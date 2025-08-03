// src/socket.js
import { io } from "socket.io-client";

// Connect to backend server (adjust port if different)
const socket = io("http://localhost:5000");

export default socket;
