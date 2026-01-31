export const storage = {
  get: async <T>(key: string): Promise<T | null> => {
    return await window.electronAPI.getStore(key)
  },
  
  set: (key: string, value: any): void => {
    window.electronAPI.setStore(key, value)
  },

  toggle: async (key: string): Promise<boolean> => {
    const current = await window.electronAPI.getStore(key)
    const next = !current
    window.electronAPI.setStore(key, next)
    return next
  }
}