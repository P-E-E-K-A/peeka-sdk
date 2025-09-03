import { PeekaAPI } from './api';
import { ExtensionManifest } from './manifest';
export declare abstract class PeekaExtension {
    protected api: PeekaAPI;
    protected manifest: ExtensionManifest;
    private _isActive;
    constructor(api: PeekaAPI, manifest: ExtensionManifest);
    onInstall(): Promise<void>;
    onActivate(): Promise<void>;
    onDeactivate(): Promise<void>;
    onUninstall(): Promise<void>;
    get id(): string;
    get name(): string;
    get version(): string;
    get isActive(): boolean;
    registerWidget(widget: any): void;
    registerCommand(command: any): void;
}
