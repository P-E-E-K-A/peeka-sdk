export * from './api';
export * from './manifest';
export * from './extension';
export * from './implementation';
// Helper function to create extension
export function createExtension(manifest, setup) {
    return {
        manifest,
        setup
    };
}
