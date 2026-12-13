# MediaGestureMate — Windows 10

MediaGestureMate is a local-first hand-gesture accessibility desktop app reconstruction. The project targets Windows 10 64-bit and is built with Tauri 2, Rust, React, TypeScript, Vite, and MediaPipe Tasks Vision.

## Current version: 0.3.0

The source now includes:
- Local camera preview and one-hand tracking with 21 landmarks.
- Gesture calibration from 15 samples and a local gesture library.
- Configurable action sequences (up to five actions per gesture).
- Native Windows input source for pointer movement, mouse clicks, scrolling, selected keyboard shortcuts, text entry, and media/volume controls.
- Explicit arm/disarm and emergency stop.
- A physical-mouse takeover break: real mouse movement/clicks pause gesture-generated input; the physical mouse remains usable; the user explicitly resumes hand control.
- Tracking-loss and pose-mismatch interruption checks.

**Important:** These desktop-control capabilities are present in source but have not yet been compiled or tested on Windows. No `.exe` installer is included in this source archive.

## Build without using a local terminal

The project includes `.github/workflows/windows-installer.yml`. Once the source is in a GitHub repository, open its **Actions** tab and run **Build Windows installer**. The hosted `windows-2022` runner installs dependencies, builds the Tauri NSIS installer, and uploads an artifact named `MediaGestureMate-Windows-Installer`. This path does not require PowerShell or a local command terminal.

The workflow has not yet been run. A GitHub repository and a successful Actions run are required before a real `.exe` installer can be downloaded.

## Build locally (developer option only)

Requirements: Windows 10 64-bit, Node.js 20+, Rust stable MSVC toolchain, Microsoft C++ Build Tools, and WebView2 Runtime.

```powershell
npm install
npm run tauri dev
npm run tauri build
```

## First run and privacy

The current hand-tracking WASM runtime and model are fetched from public CDNs on first use. Camera frames are processed locally by MediaPipe in the app; camera audio is disabled. No camera recording/upload feature is implemented in this source. A fully offline build will require bundling the compatible WASM files and model after checking their redistribution terms.

## Safety and limitations

Calibration is observational and never arms desktop input. A defined gesture automatically runs its assigned sequence only while desktop control is armed and the matching/hold/cooldown conditions are met. The physical-mouse break pauses gesture-generated actions and requires explicit resumption. Emergency Stop disarms desktop control. Windows can block input injection into elevated applications or secure screens.

This version does not yet include complete Windows UI Automation, drag-and-drop, system-tray/background mode, or a global emergency hotkey.

## Test report

See [`TEST-REPORT.md`](TEST-REPORT.md) for the exact checks completed, build blockers, and Windows acceptance checklist. The source-level gesture tests and TypeScript syntax-transpile checks passed in the current Linux development environment; Windows compilation and runtime remain outstanding.
