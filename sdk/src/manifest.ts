export interface ExtensionManifest {
  // Required fields
  id: string
  name: string
  version: string
  author: string | { name: string; email?: string }
  main: string  // Entry point

  // Optional metadata
  description?: string
  icon?: string
  homepage?: string
  repository?: string
  license?: string

  // Technical requirements
  minPeekaVersion?: string
  maxPeekaVersion?: string
  
  // Permissions
  permissions?: ExtensionPermission[]
  
  // Extension capabilities
  widgets?: WidgetDefinition[]
  commands?: CommandDefinition[]
  settings?: SettingsSchema
  
  // Lifecycle hooks
  hooks?: {
    onInstall?: string
    onActivate?: string
    onDeactivate?: string
    onUninstall?: string
  }
}

export type ExtensionPermission = 
  | 'storage'           // Access to storage API
  | 'notifications'     // Show notifications
  | 'network'          // Make network requests
  | 'clipboard'        // Access clipboard
  | 'theme'           // Modify theme
  | 'extensions'      // Interact with other extensions
  | 'userData'        // Access user data
  | 'system'          // System information

export interface WidgetDefinition {
  id: string
  name: string
  description?: string
  component: string  // Path to component
  defaultSize?: { w: number; h: number }
  minSize?: { w: number; h: number }
  maxSize?: { w: number; h: number }
  resizable?: boolean
  configurable?: boolean
}

export interface CommandDefinition {
  id: string
  name: string
  description?: string
  handler: string  // Function name to call
  keybinding?: string
}

export interface SettingsSchema {
  [key: string]: {
    type: 'string' | 'number' | 'boolean' | 'select' | 'color'
    label: string
    description?: string
    default?: any
    options?: { value: any; label: string }[]  // For select type
  }
}