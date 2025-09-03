export interface ExtensionManifest {
    id: string;
    name: string;
    version: string;
    author: string | {
        name: string;
        email?: string;
    };
    main: string;
    description?: string;
    icon?: string;
    homepage?: string;
    repository?: string;
    license?: string;
    minPeekaVersion?: string;
    maxPeekaVersion?: string;
    permissions?: ExtensionPermission[];
    widgets?: WidgetDefinition[];
    commands?: CommandDefinition[];
    settings?: SettingsSchema;
    hooks?: {
        onInstall?: string;
        onActivate?: string;
        onDeactivate?: string;
        onUninstall?: string;
    };
}
export type ExtensionPermission = 'storage' | 'notifications' | 'network' | 'clipboard' | 'theme' | 'extensions' | 'userData' | 'system';
export interface WidgetDefinition {
    id: string;
    name: string;
    description?: string;
    component: string;
    defaultSize?: {
        w: number;
        h: number;
    };
    minSize?: {
        w: number;
        h: number;
    };
    maxSize?: {
        w: number;
        h: number;
    };
    resizable?: boolean;
    configurable?: boolean;
}
export interface CommandDefinition {
    id: string;
    name: string;
    description?: string;
    handler: string;
    keybinding?: string;
}
export interface SettingsSchema {
    [key: string]: {
        type: 'string' | 'number' | 'boolean' | 'select' | 'color';
        label: string;
        description?: string;
        default?: any;
        options?: {
            value: any;
            label: string;
        }[];
    };
}
