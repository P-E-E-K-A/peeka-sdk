import { PeekaAPI } from './api'
import { ExtensionManifest } from './manifest'

export abstract class PeekaExtension {
  protected api: PeekaAPI
  protected manifest: ExtensionManifest
  private _isActive: boolean = false

  constructor(api: PeekaAPI, manifest: ExtensionManifest) {
    this.api = api
    this.manifest = manifest
  }

  // Lifecycle hooks
  async onInstall(): Promise<void> {
    // Override in extension
  }

  async onActivate(): Promise<void> {
    this._isActive = true
    // Override in extension
  }

  async onDeactivate(): Promise<void> {
    this._isActive = false
    // Override in extension
  }

  async onUninstall(): Promise<void> {
    // Cleanup
    await this.api.storage.clear()
    // Override in extension
  }

  // Helper methods
  get id(): string {
    return this.manifest.id
  }

  get name(): string {
    return this.manifest.name
  }

  get version(): string {
    return this.manifest.version
  }

  get isActive(): boolean {
    return this._isActive
  }

  // Widget registration
  registerWidget(widget: any): void {
    // Implementation handled by host
  }

  // Command registration
  registerCommand(command: any): void {
    // Implementation handled by host
  }
}