# Peeka SDK

[![npm version](https://badge.fury.io/js/%40peeka%2Fsdk.svg)](https://badge.fury.io/js/%40peeka%2Fsdk)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](http://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Official SDK for building extensions for the Peeka dashboard. Build powerful, interactive extensions with a simple, type-safe API.

## 🚀 Quick Start

```bash
npm install @peeka/sdk @peeka/types
```

```typescript
import { createExtension } from '@peeka/sdk'

export default createExtension({
  id: 'hello-world',
  name: 'Hello World',
  version: '1.0.0',
  author: 'Your Name',
  permissions: ['notifications']
}, (api) => {
  return {
    async onActivate() {
      api.ui.notification.success('Hello, World!')
    }
  }
})
```

## 📦 Packages

This repository contains multiple packages:

- **[@peeka/sdk](sdk/)** - Main SDK for building extensions
- **[@peeka/types](types/)** - TypeScript type definitions

## ✨ Features

- **Type-Safe**: Full TypeScript support with comprehensive type definitions
- **Sandboxed**: Secure extension environment with permission-based access
- **Rich APIs**: Storage, Events, UI, Data, and System APIs
- **React Support**: Built-in support for React components in modals
- **Developer Friendly**: Excellent debugging and development experience

## 🏗️ Core APIs

### Storage API
Namespaced, persistent storage for your extension:

```typescript
// Save data
await api.storage.set('todos', [{ id: 1, text: 'Build extension', done: false }])

// Retrieve data
const todos = await api.storage.get<Todo[]>('todos')
```

### Events API
Inter-extension communication and dashboard events:

```typescript
// Listen for events
api.events.on('theme:changed', (data) => {
  console.log('Theme changed to:', data.theme)
})

// Emit events
api.events.emit('todo:completed', { id: 123 })
```

### UI API
Rich user interface interactions:

```typescript
// Show notifications
api.ui.notification.success('Task completed!')

// Open modals
const result = await api.ui.modal.open({
  title: 'Settings',
  content: SettingsComponent
})

// Show toast messages
api.ui.toast.show('Saved!', { type: 'success' })
```

### Data API
Authenticated HTTP requests:

```typescript
// GET request
const users = await api.data.get('/api/users')

// POST request
const newUser = await api.data.post('/api/users', {
  name: 'John Doe',
  email: 'john@example.com'
})
```

### System API
Access to system information:

```typescript
const platform = api.system.platform()
const theme = api.system.theme()
const user = api.system.user()
```

## 🔐 Permissions

Extensions must declare required permissions:

```typescript
createExtension({
  // ... other config
  permissions: [
    'storage',      // Persistent storage
    'notifications', // Show notifications
    'network',      // Make HTTP requests
    'clipboard',    // Access clipboard
    'theme',        // Modify theme
    'userData'      // Access user data
  ]
}, (api) => {
  // Extension code
})
```

## 📖 Documentation

- **[API Reference](docs/api-reference.md)** - Complete API documentation
- **[Getting Started Guide](docs/getting-started.md)** - Step-by-step tutorial
- **[Examples](examples/)** - Sample extensions to learn from

## 🛠️ Development

```bash
# Clone the repository
git clone https://github.com/P-E-E-K-A/peeka-sdk.git
cd peeka-sdk

# Install dependencies
npm install

# Build all packages
npm run build

# Watch for changes during development
npm run dev
```

## 📦 Publishing

```bash
# Build all packages
npm run build

# Publish all packages
npm run publish:all
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [Peeka Dashboard](https://peeka.com)
- [Documentation](https://docs.peeka.com/sdk)
- [Issue Tracker](https://github.com/P-E-E-K-A/peeka-sdk/issues)

---

Built with ❤️ by Team Peeka