export class PeekaSDKImpl {
    constructor(extensionId) {
        this.extensionId = extensionId;
        // Initialize all APIs
        this.storage = this.createStorageAPI();
        this.events = this.createEventsAPI();
        this.ui = this.createUIAPI();
        this.data = this.createDataAPI();
        this.system = this.createSystemAPI();
    }
    createStorageAPI() {
        const prefix = `ext_${this.extensionId}_`;
        return {
            async get(key) {
                const value = localStorage.getItem(prefix + key);
                return value ? JSON.parse(value) : null;
            },
            async set(key, value) {
                localStorage.setItem(prefix + key, JSON.stringify(value));
            },
            async remove(key) {
                localStorage.removeItem(prefix + key);
            },
            async clear() {
                const keys = Object.keys(localStorage);
                keys.forEach(key => {
                    if (key.startsWith(prefix)) {
                        localStorage.removeItem(key);
                    }
                });
            },
            async keys() {
                const keys = Object.keys(localStorage);
                return keys
                    .filter(key => key.startsWith(prefix))
                    .map(key => key.substring(prefix.length));
            }
        };
    }
    createEventsAPI() {
        const eventBus = window.__peekaEventBus || (window.__peekaEventBus = new EventTarget());
        const extensionId = this.extensionId; // Store reference here
        return {
            emit(event, data) {
                eventBus.dispatchEvent(new CustomEvent(`${extensionId}:${event}`, { detail: data }));
            },
            on(event, handler) {
                const wrappedHandler = (e) => handler(e.detail);
                eventBus.addEventListener(event, wrappedHandler);
                return () => eventBus.removeEventListener(event, wrappedHandler);
            },
            once(event, handler) {
                const wrappedHandler = (e) => {
                    handler(e.detail);
                    eventBus.removeEventListener(event, wrappedHandler);
                };
                eventBus.addEventListener(event, wrappedHandler);
                return () => eventBus.removeEventListener(event, wrappedHandler);
            },
            off(event, handler) {
                if (handler) {
                    eventBus.removeEventListener(event, handler);
                }
            }
        };
    }
    createUIAPI() {
        return {
            notification: {
                show(options) {
                    console.log('Notification:', options);
                },
                success(message, title) {
                    this.show({ message, title, type: 'success' });
                },
                error(message, title) {
                    this.show({ message, title, type: 'error' });
                },
                warning(message, title) {
                    this.show({ message, title, type: 'warning' });
                },
                info(message, title) {
                    this.show({ message, title, type: 'info' });
                }
            },
            modal: {
                async open(options) {
                    console.log('Modal:', options);
                    return Promise.resolve();
                },
                close(modalId) {
                    console.log('Close modal:', modalId);
                },
                async confirm(message, title) {
                    return window.confirm(`${title ? title + '\n\n' : ''}${message}`);
                }
            },
            sidebar: {
                open(content, options) {
                    console.log('Sidebar:', content, options);
                },
                close() {
                    console.log('Close sidebar');
                },
                toggle() {
                    console.log('Toggle sidebar');
                }
            },
            toast: {
                show(message, options) {
                    console.log('Toast:', message, options);
                }
            }
        };
    }
    createDataAPI() {
        const baseHeaders = {
            'Content-Type': 'application/json',
            'X-Extension-ID': this.extensionId
        };
        return {
            async fetch(url, options) {
                return fetch(url, {
                    ...options,
                    headers: { ...baseHeaders, ...options?.headers }
                });
            },
            async get(url) {
                const response = await this.fetch(url);
                return response.json();
            },
            async post(url, data) {
                const response = await this.fetch(url, {
                    method: 'POST',
                    body: JSON.stringify(data)
                });
                return response.json();
            },
            async put(url, data) {
                const response = await this.fetch(url, {
                    method: 'PUT',
                    body: JSON.stringify(data)
                });
                return response.json();
            },
            async delete(url) {
                const response = await this.fetch(url, { method: 'DELETE' });
                return response.json();
            }
        };
    }
    createSystemAPI() {
        return {
            platform: () => navigator.platform,
            version: () => '1.0.0',
            locale: () => navigator.language,
            theme: () => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
            user: () => {
                return {
                    id: '1',
                    name: 'John Doe',
                    email: 'john@example.com'
                };
            }
        };
    }
}
