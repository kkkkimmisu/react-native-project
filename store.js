import { Button } from 'react-native-web';
import { create } from 'zustand'
export const useStore = create((set) => ({
  count:0,
  increase: () => set((state)=> ({ count: state.count +1 })),
}))
