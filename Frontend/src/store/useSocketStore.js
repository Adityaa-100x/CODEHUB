import { create } from 'zustand';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export const useSocketStore = create((set, get) => ({
  socket: null,
  onlineUsers: [],
  isConnected: false,

  initSocket: (userId) => {
    let socket = get().socket;

    if (!socket) {
      socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        autoConnect: true,
      });

      socket.on('connect', () => {
        set({ isConnected: true });
        if (userId) {
          socket.emit('register_user', userId);
        }
      });

      socket.on('disconnect', () => {
        set({ isConnected: false });
      });

      socket.on('online_users', (users) => {
        set({ onlineUsers: users });
      });

      set({ socket });
    } else if (userId) {
      socket.emit('register_user', userId);
    }
  },

  disconnectSocket: () => {
    const socket = get().socket;
    if (socket) {
      socket.disconnect();
      set({ socket: null, isConnected: false, onlineUsers: [] });
    }
  },

  joinRoom: (roomId) => {
    const socket = get().socket;
    if (socket && roomId) {
      socket.emit('join_room', roomId);
    }
  },

  sendMessage: (messageData) => {
    const socket = get().socket;
    if (socket && messageData) {
      socket.emit('send_message', messageData);
    }
  },
}));
