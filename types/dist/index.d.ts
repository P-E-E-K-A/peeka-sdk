export interface Extension {
    id: string;
    name: string;
    url: string;
    version: string;
}
export interface Widget {
    id: string;
    extensionId: string;
    position: {
        x: number;
        y: number;
    };
    size: {
        w: number;
        h: number;
    };
}
//# sourceMappingURL=index.d.ts.map