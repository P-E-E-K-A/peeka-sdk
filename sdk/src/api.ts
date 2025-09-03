export interface PeekaAPI {
  storage: StorageAPI
  events: EventsAPI
  ui: UIAPI
  data: DataAPI
  system: SystemAPI
}

// Storage API with namespacing
export interface StorageAPI {
  get<T = any>(key: string): Promise<T | null>
  set<T = any>(key: string, value: T): Promise<void>
  remove(key: string): Promise<void>
  clear(): Promise<void>
  keys(): Promise<string[]>
}

// Events API for inter-extension communication
export interface EventsAPI {
  emit(event: string, data?: any): void
  on(event: string, handler: EventHandler): () => void  // Returns unsubscribe
  once(event: string, handler: EventHandler): () => void
  off(event: string, handler?: EventHandler): void
}

export type EventHandler = (data: any) => void | Promise<void>

// UI API for user interface interactions
export interface UIAPI {
  notification: {
    show(options: NotificationOptions): void
    success(message: string, title?: string): void
    error(message: string, title?: string): void
    warning(message: string, title?: string): void
    info(message: string, title?: string): void
  }
  
  modal: {
    open(options: ModalOptions): Promise<any>
    close(modalId?: string): void
    confirm(message: string, title?: string): Promise<boolean>
  }
  
  sidebar: {
    open(content: any, options?: SidebarOptions): void
    close(): void
    toggle(): void
  }
  
  toast: {
    show(message: string, options?: ToastOptions): void
  }
}

export interface NotificationOptions {
  title?: string
  message: string
  type?: 'success' | 'error' | 'warning' | 'info'
  duration?: number  // ms
  onClick?: () => void
}

export interface ModalOptions {
  id?: string
  title: string
  content: any  // React component or HTML
  size?: 'small' | 'medium' | 'large' | 'fullscreen'
  closable?: boolean
  footer?: any
}

export interface SidebarOptions {
  position?: 'left' | 'right'
  width?: number | string
  overlay?: boolean
}

export interface ToastOptions {
  type?: 'success' | 'error' | 'warning' | 'info'
  duration?: number
  position?: 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

// Data API for fetching with auth
export interface DataAPI {
  fetch(url: string, options?: RequestInit): Promise<Response>
  get(url: string): Promise<any>
  post(url: string, data: any): Promise<any>
  put(url: string, data: any): Promise<any>
  delete(url: string): Promise<any>
}

// System API for system information
export interface SystemAPI {
  platform(): string
  version(): string
  locale(): string
  theme(): 'light' | 'dark'
  user(): UserInfo | null
}

export interface UserInfo {
  id: string
  name: string
  email?: string
  avatar?: string
  role?: string
}