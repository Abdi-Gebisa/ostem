# Changelog

## OEB School Competition Edition — 28 December 2026

- Reworked the service worker to cache the complete essential local app shell as one installation step.
- Made offline preparation explicit: a device must load OSTEM online once before its browser can open the cached site offline.
- Kept repeat visits cache-first for fast access to saved local assets.
- Added a clear offline fallback message when the app has not yet been cached on a device.
- Updated project documentation to describe actual offline limits, graph scope, scientific assumptions and device-testing needs.
- Kept the existing project design, Physics modules and navigation rather than replacing the application with a new template.

## Testing notes

- JavaScript syntax checks and ZIP integrity checks should be run before publishing.
- Real-device checks are still required for offline installation, Android Chrome, iOS Safari, tablet/desktop layouts and low-memory devices.
