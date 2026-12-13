# MediaGestureMate — Windows 10 v0.3.0 Build and Test Report

**Report date:** 2026-12-12  
**Target:** Windows 10, 64-bit  
**Current development environment:** Linux x86_64 container, Node.js 22.16.0, npm 10.9.2  
**Build status:** Source updated; Windows executable and installer not yet produced.

## Executive result

The current v0.3.0 source includes native Windows desktop input commands and gesture-sequence execution. It is no longer the camera-only v0.1 foundation. Dependency-free gesture-engine tests and TypeScript/TSX syntax-transpile checks passed. A full dependency-backed frontend typecheck, Rust compilation, Windows GUI run, and NSIS installer build remain unverified because this environment has no installed project dependencies, Rust/Cargo toolchain, NSIS, or Windows host.

## Results

| Check | Result | Details |
|---|---|---|
| Gesture-engine unit checks | PASS | 21 landmarks; 210 pairwise-distance descriptor; descriptor averaging; identical-template scoring; gesture-definition validation. |
| TypeScript/TSX syntax transpilation | PASS | `src/App.tsx`, `src/main.tsx`, `src/gestureEngine.ts`, and `vite.config.ts` produced zero syntax diagnostics using the globally available TypeScript transpiler. |
| Full TypeScript project typecheck | BLOCKED | `tsc --noEmit -p tsconfig.json` cannot resolve React, Tauri API, Lucide, or MediaPipe modules because npm dependencies are absent. Result does not establish whether the fully installed project typechecks. |
| Online npm install | FAILED | Earlier unprivileged install failed with `EAI_AGAIN` resolving `registry.npmjs.org`; this is a DNS/network access failure. |
| Offline npm install | FAILED | Earlier unprivileged offline install failed with `ENOTCACHED`; the local npm cache did not contain the required packages. |
| Rust/Tauri compilation | BLOCKED | `rustc` and `cargo` are not installed in this environment. |
| NSIS installer build | BLOCKED | `makensis` is not installed, and the environment is Linux rather than Windows. |
| Windows runtime / camera / input test | NOT RUN | No Windows executable was available to launch. Physical camera and Windows input behavior remain unverified. |

## Current v0.3.0 capabilities present in source (not yet Windows-tested)

- MediaPipe one-hand tracking and 21-landmark visualization.
- Gesture calibration from 15 samples and locally saved gesture definitions.
- Pose matching with a configured match threshold, detector-confidence threshold, hold duration, and cooldown.
- Up to five configured actions per calibrated gesture; a recognized gesture automatically starts its sequence while desktop control is armed.
- Native Windows input bridge using `SendInput`: normalized pointer positioning, left/right/middle click, double-click, vertical scrolling, an allow-listed set of shortcuts, text entry (limited to 280 characters), window switching/view commands, and media/volume keys.
- Explicit desktop-control arm/disarm and emergency-stop commands.
- Physical mouse break: a low-level Windows mouse hook distinguishes injected input from physical mouse events. Physical mouse movement/clicking pauses gesture-generated control; it does not disable the user's physical mouse. Hand control stays paused until the user selects **Resume hand control**.
- Tracking-loss or pose-mismatch checks interrupt pending/running gesture sequences.

These are source-level capabilities only. They must not be treated as verified Windows behavior until a Windows build and hands-on test pass.

## Important scope and safety limitations

- The physical-mouse break is a manual takeover mechanism, not an automatic substitute command. If a calibrated gesture is missed, the system pauses gesture-driven actions so the user can operate the physical mouse; it cannot infer which intended action should have happened.
- Desktop control is explicitly armed. Calibration alone does not execute actions.
- No unrestricted Windows access is promised. Windows may block simulated input to elevated applications or secure screens.
- This version does not yet provide full Windows UI Automation, drag-and-drop, a system-tray/background assistant, or a global emergency hotkey.
- The hand-tracking WASM runtime and model are currently fetched from public CDNs on first use; internet access is therefore needed until those assets are vendored and bundled.
- The camera is requested with audio disabled; the camera frame processing path is local in this source. No camera recording or upload feature is implemented.

## Why no installer exists yet

This development workspace is a Linux container and lacks `rustc`, `cargo`, NSIS (`makensis`), and installed npm dependencies. The earlier online npm install could not resolve the registry; the offline cache was empty. Tauri's Windows NSIS installer must be built on a suitable Windows runner (or a correctly configured Windows cross-build environment). This container has not produced a `.exe`.

## How to rectify without using the user's PowerShell or terminal

The repository includes `.github/workflows/windows-installer.yml`, which is configured to build on a hosted `windows-2022` GitHub Actions runner and upload the NSIS `.exe` as a workflow artifact. The workflow has not yet been run because the source has not been placed in an accessible GitHub repository and no CI run has been triggered.

Once the project is in a GitHub repository, the build can be launched from the repository's **Actions** page using the **Build Windows installer** workflow. This requires no local PowerShell or command-terminal use. A GitHub account/repository connection is the remaining workflow dependency. After a successful run, download the `MediaGestureMate-Windows-Installer` artifact and extract the `.exe` installer.

## Next acceptance tests on Windows 10

1. Install and launch the produced `.exe`.
2. Confirm Windows camera privacy settings allow MediaGestureMate to access the webcam; verify camera on/off and privacy pause.
3. Confirm 21 hand landmarks appear and update as the hand moves.
4. Calibrate a gesture with a harmless action sequence while desktop control is disarmed; confirm calibration itself does not execute anything.
5. Arm desktop control, test the sequence in a harmless window, and confirm one execution per hold/cooldown.
6. Move/click the physical mouse while gesture control is active; confirm the mouse remains usable and gesture control pauses.
7. Confirm **Resume hand control** is required before gesture actions resume.
8. Remove the hand from camera view or deliberately break the calibrated pose during a sequence; confirm the sequence stops.
9. Test **Emergency Stop** and confirm all MediaGestureMate-generated desktop actions stop.
10. Record Windows build number, webcam model, and any errors.

**Bottom line:** v0.3.0 now contains the requested desktop-control and physical-mouse-break implementation in source. The gesture-engine logic and TypeScript syntax checks passed here. The Windows binary, installer, Windows API compilation, camera behavior, and actual desktop input behavior still require the hosted Windows build and user testing.
