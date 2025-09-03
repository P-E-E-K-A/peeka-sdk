import { PeekaAPI, StorageAPI, EventsAPI, UIAPI, DataAPI, SystemAPI } from './api'

export class PeekaSDKImpl implements PeekaAPI {
  private extensionId: string
  
  storage: StorageAPI
  events: EventsAPI
  ui: UIAPI
  data: DataAPI
  system: SystemAPI

  constructor(extensionId: string) {
    this.extensionId = extensionId
    
    // Initialize all APIs
    this.storage = this.createStorageAPI()
    this.events = this.createEventsAPI()
    this.ui = this.createUIAPI()
    this.data = this.createDataAPI()
    this.system = this.createSystemAPI()
  }

  private createStorageAPI(): StorageAPI {
    const prefix = `ext_${this.extensionId}_`
    
    return {
      async get<T>(key: string): Promise<T | null> {
        const value = localStorage.getItem(prefix + key)
        return value ? JSON.parse(value) : null
      },
      
      async set<T>(key: string, value: T): Promise<void> {
        localStorage.setItem(prefix + key, JSON.stringify(value))
      },
      
      async remove(key: string): Promise<void> {
        localStorage.removeItem(prefix + key)
      },
      
      async clear(): Promise<void> {
        const keys = Object.keys(localStorage)
        keys.forEach(key => {
          if (key.startsWith(prefix)) {
            localStorage.removeItem(key)
          }
        })
      },
      
      async keys(): Promise<string[]> {
        const keys = Object.keys(localStorage)
        return keys
          .filter(key => key.startsWith(prefix))
          .map(key => key.substring(prefix.length))
      }
    }
  }

  private createEventsAPI(): EventsAPI {
    const eventBus = window.__peekaEventBus || (window.__peekaEventBus = new EventTarget())
    const extensionId = this.extensionId  // Store reference here
    
    return {
      emit(event: string, data?: any): void {
        eventBus.dispatchEvent(new CustomEvent(`${extensionId}:${event}`, { detail: data }))
      },
      
      on(event: string, handler: (data: any) => void): () => void {
        const wrappedHandler = (e: CustomEvent) => handler(e.detail)
        eventBus.addEventListener(event, wrappedHandler as any)
        return () => eventBus.removeEventListener(event, wrappedHandler as any)
      },
      
      once(event: string, handler: (data: any) => void): () => void {
        const wrappedHandler = (e: CustomEvent) => {
          handler(e.detail)
          eventBus.removeEventListener(event, wrappedHandler as any)
        }
        eventBus.addEventListener(event, wrappedHandler as any)
        return () => eventBus.removeEventListener(event, wrappedHandler as any)
      },
      
      off(event: string, handler?: (data: any) => void): void {
        if (handler) {
          eventBus.removeEventListener(event, handler as any)
        }
      }
    }
  }

  private createUIAPI(): UIAPI {
    return {
      notification: {
        show(options) {
          console.log('Notification:', options)
        },
        success(message, title) {
          this.show({ message, title, type: 'success' })
        },
        error(message, title) {
          this.show({ message, title, type: 'error' })
        },
        warning(message, title) {
          this.show({ message, title, type: 'warning' })
        },
        info(message, title) {
          this.show({ message, title, type: 'info' })
        }
      },
      
      modal: {
        async open(options) {
          console.log('Modal:', options)
          return Promise.resolve()
        },
        close(modalId) {
          console.log('Close modal:', modalId)
        },
        async confirm(message, title) {
          return window.confirm(`${title ? title + '\n\n' : ''}${message}`)
        }
      },
      
      sidebar: {
        open(content, options) {
          console.log('Sidebar:', content, options)
        },
        close() {
          console.log('Close sidebar')
        },
        toggle() {
          console.log('Toggle sidebar')
        }
      },
      
      toast: {
        show(message, options) {
          console.log('Toast:', message, options)
        }
      }
    }
  }

  private createDataAPI(): DataAPI {
    const baseHeaders = {
      'Content-Type': 'application/json',
      'X-Extension-ID': this.extensionId
    }
    
    return {
      async fetch(url, options) {
        return fetch(url, {
          ...options,
          headers: { ...baseHeaders, ...options?.headers }
        })
      },
      
      async get(url) {
        const response = await this.fetch(url)
        return response.json()
      },
      
      async post(url, data) {
        const response = await this.fetch(url, {
          method: 'POST',
          body: JSON.stringify(data)
        })
        return response.json()
      },
      
      async put(url, data) {
        const response = await this.fetch(url, {
          method: 'PUT',
          body: JSON.stringify(data)
        })
        return response.json()
      },
      
      async delete(url) {
        const response = await this.fetch(url, { method: 'DELETE' })
        return response.json()
      }
    }
  }

  private createSystemAPI(): SystemAPI {
    return {
      platform: () => navigator.platform,
      version: () => '1.0.0',
      locale: () => navigator.language,
      theme: () => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      user: () => {
        return {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com'
        }
      }
    }
  }
}

// Global type declaration
declare global {
  interface Window {
    __peekaEventBus: EventTarget
  }
}