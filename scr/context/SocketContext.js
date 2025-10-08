import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';
import { API_BASE } from '../config/api';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { token, user } = useAuth();
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!token) {
      // disconnect existing
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setConnected(false);
      }
      return;
    }

    // connect with token in auth payload
    const socket = io(API_BASE.replace('/api', ''), { auth: { token } });
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token]);

  const sendPrivateMessage = (toUserId, content) => {
    if (!socketRef.current) return;
    socketRef.current.emit('private_message', { toUserId, content });
  };

  const onPrivateMessage = (cb) => {
    if (!socketRef.current) return () => {};
    const handler = (data) => cb(data);
    socketRef.current.on('private_message', handler);
    return () => socketRef.current.off('private_message', handler);
  };

  return (
    <SocketContext.Provider value={{ connected, sendPrivateMessage, onPrivateMessage }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);

export default SocketContext;
