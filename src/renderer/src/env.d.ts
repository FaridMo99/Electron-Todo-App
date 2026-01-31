/// <reference types="vite/client" />
import { ElectronAPI } from '@electron-toolkit/renderer'

declare global {
  interface Window {
    electron: ElectronAPI
    electronAPI: {
      setStore: (key: string, val: any) => void
      getStore: (key: string) => Promise<any>
    }
  }
}