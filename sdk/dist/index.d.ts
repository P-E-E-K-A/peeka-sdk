export * from './api';
export * from './manifest';
export * from './extension';
export * from './implementation';
import { ExtensionManifest } from './manifest';
import { PeekaAPI } from './api';
export declare function createExtension(manifest: ExtensionManifest, setup: (api: PeekaAPI) => any): {
    manifest: ExtensionManifest;
    setup: (api: PeekaAPI) => any;
};
