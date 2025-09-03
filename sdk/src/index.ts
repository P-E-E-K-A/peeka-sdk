export * from './api'
export * from './manifest'
export * from './extension'
export * from './implementation'

// Import the types we need for the helper function
import { ExtensionManifest } from './manifest'
import { PeekaAPI } from './api'

// Helper function to create extension
export function createExtension(manifest: ExtensionManifest, setup: (api: PeekaAPI) => any) {
  return {
    manifest,
    setup
  }
}