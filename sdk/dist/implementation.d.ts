import { PeekaAPI, StorageAPI, EventsAPI, UIAPI, DataAPI, SystemAPI } from './api';
export declare class PeekaSDKImpl implements PeekaAPI {
    private extensionId;
    storage: StorageAPI;
    events: EventsAPI;
    ui: UIAPI;
    data: DataAPI;
    system: SystemAPI;
    constructor(extensionId: string);
    private createStorageAPI;
    private createEventsAPI;
    private createUIAPI;
    private createDataAPI;
    private createSystemAPI;
}
declare global {
    interface Window {
        __peekaEventBus: EventTarget;
    }
}
