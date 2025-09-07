"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { io, Socket } from 'socket.io-client'

interface SocketContextType {
  socket: Socket | null
  isConnected: boolean
  onlineUsers: string[]
}

const SocketContext = createContext<SocketContextType | undefined>(undefined)

export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [onlineUsers, setOnlineUsers] = useState<string[]>([])

  useEffect(() => {
    // Initialize socket connection
    const socketConnection = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001', {
      transports: ['websocket', 'polling'],
    })

    socketConnection.on('connect', () => {
      console.log('Connected to socket server')
      setIsConnected(true)
    })

    socketConnection.on('disconnect', () => {
      console.log('Disconnected from socket server')
      setIsConnected(false)
    })

    socketConnection.on('online-users', (users: string[]) => {
      setOnlineUsers(users)
    })

    socketConnection.on('notification', (data: any) => {
      console.log('Received notification:', data)
      // Handle incoming notifications
      // You can dispatch events or update state here
    })

    socketConnection.on('task-update', (data: any) => {
      console.log('Task update received:', data)
      // Handle task updates
    })

    socketConnection.on('leave-request-update', (data: any) => {
      console.log('Leave request update received:', data)
      // Handle leave request updates
    })

    socketConnection.on('attendance-update', (data: any) => {
      console.log('Attendance update received:', data)
      // Handle attendance updates
    })

    setSocket(socketConnection)

    // Cleanup on component unmount
    return () => {
      socketConnection.disconnect()
    }
  }, [])

  return (
    <SocketContext.Provider value={{
      socket,
      isConnected,
      onlineUsers,
    }}>
      {children}
    </SocketContext.Provider>
  )
}

export function useSocket() {
  const context = useContext(SocketContext)
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider')
  }
  return context
}