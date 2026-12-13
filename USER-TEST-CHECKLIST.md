# MediaGestureMate v0.3.0 — Windows 10 Test Checklist

**Do not begin action testing until the app is built and installed on Windows.** Start with a harmless window and unsaved/test content. Keep the physical mouse connected and available.

## Install and launch
- [ ] Download the `MediaGestureMate-Windows-Installer` artifact from a successful GitHub Actions run.
- [ ] Extract the artifact and run the `.exe` installer.
- [ ] Launch MediaGestureMate; record any Windows SmartScreen or camera permission prompts.
- [ ] Record Windows 10 version/build and webcam model.

## Camera and recognition (desktop control disarmed)
- [ ] Start camera; confirm the camera-active indicator.
- [ ] Confirm a hand produces 21 visible landmarks.
- [ ] Move, rotate, and remove the hand; confirm tracking updates and clears.
- [ ] Calibrate a pose using the 15-sample calibration flow.
- [ ] Confirm calibration does not move the mouse, click, type, or execute the assigned sequence.
- [ ] Confirm the match name and score update when the calibrated pose is held.

## Desktop control — begin with harmless actions
- [ ] Arm desktop control deliberately.
- [ ] Test hand pointer movement in a harmless window.
- [ ] Test one left click and one right click on a harmless target.
- [ ] Test a small scroll.
- [ ] Test a benign shortcut, such as Task View.
- [ ] Test a short text entry into a blank editor/document.
- [ ] Calibrate a gesture with a short action sequence and confirm it executes automatically after the hold threshold, once per cooldown.

## Physical mouse takeover / break object
- [ ] With hand control active, physically move the mouse; confirm MediaGestureMate pointer/gesture input pauses.
- [ ] Physically click; confirm the physical mouse remains usable.
- [ ] Confirm the break status changes to **MANUAL OVERRIDE ACTIVE**.
- [ ] Confirm gesture actions do not resume by themselves.
- [ ] Select **Resume hand control** and confirm gesture control resumes.
- [ ] Disable the physical-mouse break setting and verify the UI reports that automatic takeover is off.

## Interruption and emergency stop
- [ ] Remove the hand from the camera during a configured sequence; confirm it stops.
- [ ] Change to a nonmatching pose during a sequence; confirm it stops.
- [ ] Trigger **Emergency Stop**; confirm the app disarms and stops generating desktop input.
- [ ] Confirm camera privacy pause stops the stream and releases the camera.

## Report any problems
Record the exact error text, test number, Windows build, whether the app was installed or blocked, webcam model, and whether the physical mouse remained usable. Do not test in a window containing unsaved important work.
