# OSTEM — Virtual Physics Laboratory

**Don't just study Physics. Experiment with it.**

OSTEM is a student-built virtual Physics laboratory intended to help secondary-school learners explore selected Physics ideas through interactive models. Students can change variables, make a prediction, run a simulation, inspect measurements and use a graph to discuss what happened.

## What is included

- **Mechanics:** motion, forces, projectile motion, momentum, circular motion, oscillations and related models.
- **Optics and waves:** reflection, refraction, lenses, wave properties and sound-related models.
- **Electricity and magnetism:** Ohm's law, circuits, capacitors and electromagnetic induction.
- **Learning support:** original EUEE-style practice questions, an offline topic-based Physics tutor, formula tools and a simple lab-report builder.
- **Experiment controls:** sliders and number fields for supported variables, run/pause/step/reset controls, measurements and data export where provided.

The available experiments and controls vary by topic. Read each experiment's assumptions before interpreting its results.

## Open and use OSTEM

OSTEM is a static web application. It can be published using GitHub Pages or another static HTTPS host. The published site does not require a server-side database for its core simulations.

### Important: what offline means

A web link cannot deliver a website to a device that has **never loaded or saved the website before** when that device has no internet connection. The browser must first download the app files.

To prepare a device for offline use:

1. Connect the device to the internet.
2. Open the published OSTEM link in a supported browser.
3. Keep the page open while the service worker installs and saves the essential app files.
4. Reopen OSTEM once, then test it with the internet disconnected.
5. On supported browsers, use the browser's **Install app** or **Add to Home screen** option if available.

After this preparation, the cached app shell and included local simulations should open offline on that device. A new device must also be prepared online, or receive an offline distribution package such as a properly built Android app. Simply typing the URL into Chrome on a never-prepared, offline device cannot work.

## Speed and device support

The interface uses HTML, CSS, Canvas and modular vanilla JavaScript, without a large UI framework. Layout rules adapt to phone, tablet and desktop screen sizes. The service worker uses a cache-first response for saved local files so repeat visits can open quickly.

The project is designed for modern browsers, including mobile browsers. This is not a guarantee that every old phone, browser version or screen will behave identically. Test on representative low-memory Android phones, current Android and iOS browsers, tablets and desktop browsers before public use. If a device is slow, reduce other open tabs and close/reopen the experiment before judging its performance.

## Graphs and scientific interpretation

The live graph records the experiment's selected measured quantity against simulation time. It helps students see how a quantity changes during a run. It is not automatically a graph of every pair of independent variables; variable-against-variable graphs should be added only where they support the relevant Physics investigation.

## Technology

- HTML5
- CSS3
- JavaScript modules (vanilla JavaScript)
- Canvas for simulation and graph drawing
- Web App Manifest
- Service Worker and Cache API for prepared offline use
- Capacitor web assets in `www/` for the Android project

## Project structure

- `index.html` — app shell and navigation
- `css/style.css` — responsive interface
- `js/app.js` — navigation, controls, simulation lifecycle, graph and exports
- `js/labs/` — Physics models and interactions
- `js/euee-practice.js` — practice questions
- `sw.js` — offline cache logic
- `manifest.webmanifest` — install metadata
- `www/` — synchronized web assets for Capacitor

## Scientific limitations

OSTEM uses simplified educational models, not calibrated laboratory equipment. Depending on the experiment, assumptions may include ideal motion, negligible air resistance, simplified circuit components or other approximations. Real measurements can differ because of friction, air resistance, component tolerances and measurement uncertainty. Students should use the stated model assumptions and show their reasoning.

## About the project

OSTEM is an independent educational project developed by **Abdi Gebisa Nagasa**. It is being prepared for a school project-selection competition and possible presentation at the OEB Education Festival. Its purpose is to make selected Physics experiments easier to explore on devices students already use.

The project is still being tested and improved. Device compatibility, offline behaviour and each simulation should be checked before classroom deployment. No claim is made that it replaces a physical laboratory or works offline on a device before the app has been downloaded to that device.
