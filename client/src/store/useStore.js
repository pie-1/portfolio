import { create } from 'zustand'

export const useStore = create((set) => ({
  currentRoom: 'corridor',
  setRoom: (room) => set({ currentRoom: room }),
  isTransitioning: false,
  setTransitioning: (bool) => set({ isTransitioning: bool }),
}))