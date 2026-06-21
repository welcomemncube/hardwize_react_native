# 🏗️ Hardwize

**Compare Hardware Prices Across South Africa**

A React Native mobile app that helps you find the best deals on hardware, building materials, and home improvement products from South Africa's top retailers.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 **Smart Search** | Search any hardware item and compare prices instantly |
| 🎙️ **Voice Search** | Speak to search — hands-free while on-site |
| 🤖 **AI Shopping List** | Enter your budget, AI generates the best shopping list |
| 📋 **Organized Lists** | Group items by store, track totals, check off purchases |
| 🔔 **Price Alerts** | Get notified when prices drop on watched items |
| ➕ **Add Any Store** | Can't find a store? Add it yourself |

---

## 🏪 Supported Stores

- 🏗️ **Builders Warehouse**
- 🔨 **Build It**
- 🏪 **Cashbuild**
- 🌿 **Leroy Merlin**
- 🛒 **Makro**
- 🎯 **Game**
- ✅ **Checkers**
- ➕ **Add Your Own**

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI
- iOS Simulator / Android Emulator

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/hardwize.git
cd hardwize

# Install dependencies
npm install

# Start the app
npx expo start
```

### Run on Device

```bash
# iOS
npx expo start --ios

# Android
npx expo start --android
```

---

## 📁 Project Structure

```
hardwize/
├── App.js                          # Main entry point
├── package.json                    # Dependencies
├── src/
│   ├── navigation/
│   │   └── BottomTabNavigator.js   # Tab navigation setup
│   ├── screens/
│   │   ├── HomeScreen.js            # Store browsing
│   │   ├── SearchScreen.js          # Search, voice, AI
│   │   ├── ListScreen.js            # Shopping list
│   │   └── SettingsScreen.js        # App settings
│   ├── components/                  # Reusable components
│   ├── data/
│   │   └── stores.js                # Store & product data
│   └── assets/
│       ├── builders.png             # Store logos
│       ├── buildit.jpeg
│       ├── cashbuild.jpeg
│       └── leroymerlin.png
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#ff6b35` | Buttons, accents, active states |
| Background | `#f2f3f7` | App background |
| Card | `#ffffff` | Card backgrounds |
| Text | `#1a1a2e` | Primary text |
| Text Light | `#8e8e93` | Secondary text |

---

## 📱 Screenshots

### Home Screen
Browse all South African hardware stores with real logos.

### Search Screen
- Text search with instant results
- Voice search with mic button
- AI budget planner

### My List
- Items grouped by store
- Running totals per store
- Grand total across all stores
- Check off items as you shop

### Settings
- Light/Dark theme toggle
- Add custom stores
- Price alerts
- Account management

---

## 🔧 Tech Stack

- **React Native** — Cross-platform mobile framework
- **Expo** — Development toolchain
- **React Navigation** — Screen navigation
- **React Native Vector Icons** — Icon library

---

## 📝 Roadmap

- [ ] Backend API integration for live prices
- [ ] Push notifications for price drops
- [ ] User authentication & cloud sync
- [ ] Barcode scanning
- [ ] Offline mode
- [ ] Price history charts

---

## 📄 License

MIT License — feel free to use, modify, and distribute.

---

## 🇿🇦 Made in South Africa

Built with ❤️ for DIYers, builders, contractors, and anyone who loves a good deal.

**Hardwize** — *Never overpay for hardware again.*
# HardwareWize

## Local open-source stack

Install Docker Desktop, then start the API, SearXNG search, and Ollama together:

```powershell
docker compose up --build
```

The first run downloads the Ollama model and can take several minutes. The API is exposed at `http://localhost:3001`. For Expo Go on the same Wi-Fi, set `EXPO_PUBLIC_API_URL` in `.env` to your computer's LAN address, for example `http://192.168.0.247:3001`, then restart Expo.

Before exposing SearXNG publicly, replace `searxng/settings.yml`'s `secret_key` with a long random value and set a restrictive `APP_ORIGIN` in your environment.
