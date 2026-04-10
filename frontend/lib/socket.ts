"use client";

import { io } from "socket.io-client";

export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";

export const createSocketConnection = (token: string) =>
  io(SOCKET_URL, {
    auth: {
      token
    },
    transports: ["websocket"]
  });
