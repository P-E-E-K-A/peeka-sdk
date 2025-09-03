export class PeekaExtension {
    constructor(api, manifest) {
        this._isActive = false;
        this.api = api;
        this.manifest = manifest;
    }
    // Lifecycle hooks
    async onInstall() {
        // Override in extension
    }
    async onActivate() {
        this._isActive = true;
        // Override in extension
    }
    async onDeactivate() {
        this._isActive = false;
        // Override in extension
    }
    async onUninstall() {
        // Cleanup
        await this.api.storage.clear();
        // Override in extension
    }
    // Helper methods
    get id() {
        return this.manifest.id;
    }
    get name() {
        return this.manifest.name;
    }
    get version() {
        return this.manifest.version;
    }
    get isActive() {
        return this._isActive;
    }
    // Widget registration
    registerWidget(widget) {
        // Implementation handled by host
    }
    // Command registration
    registerCommand(command) {
        // Implementation handled by host
    }
}
