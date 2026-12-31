# Megumi Joy

Studio portfolio: hardware, embedded software, games and web.
Studio site: [megumilab.com](https://megumilab.com)

## What is here

- **Studio site.** Services for businesses: boards on microcontrollers (ESP32, STM32 and cheaper chips), phone and web control of machines over MQTT, websites and games.
- **Simulations of real projects.** A kacher (Tesla coil) on a MOSFET with a gate driver: an ngspice model and an interactive 3D page, in `public/sims/kacher/`.
- **Games.** Godot web builds that run in the browser, in `public/games/`.

The site also reads without JavaScript: the built page carries a plain HTML version of the profile.

## Stack

React, Vite, Tailwind CSS, three.js, Godot 4, ngspice.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` makes the production build and the no-JavaScript page.
More notes for development and game deployment: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Contact

[GitHub](https://github.com/megumi-joy)
