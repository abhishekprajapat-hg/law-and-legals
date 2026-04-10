"use client";

import { useEffect, useState } from "react";
import type { Socket } from "socket.io-client";
import { createSocketConnection } from "@/lib/socket";

export const useSocket = (token: string | null) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!token) {
      return;
    }

    const socketInstance = createSocketConnection(token);
    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
      setSocket(null);
    };
  }, [token]);

  return socket;
};
