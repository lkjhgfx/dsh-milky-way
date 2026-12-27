# Third-party notices

`app/milky-way.htm` is a self-contained WebGL application. Its third-party
components and data sources are attributed below.

## Runtime libraries

- **three.js** (MIT License) — WebGL renderer, OrbitControls and post-processing helpers. Bundled code retains its upstream license headers.
- **astronomy-engine** (MIT License) — solar-system ephemeris used by the Solar Atlas module.
- **satellite.js** (MIT License) — SGP4/SDP4 propagation used by the near-Earth spacecraft module.

## Geographic and imagery data

- **NASA / JPL-Caltech / Spitzer Space Telescope**, PIA10748 "Our Milky Way Gets a Makeover" — scientific reference for the four-arm Milky Way layout, bar and solar position. Galaxy visuals are procedural reconstructions, not official NASA imagery.
- **Natural Earth** — public-domain country/state boundaries, populated places and population estimates (1:10m / 1:50m Admin 0, Admin 1).
- **DataV.GeoAtlas** (Alibaba Cloud) — public China province / prefecture / county administrative boundary data.
- **Solar System Scope** textures (CC BY 4.0) — planetary base maps used for Earth, Moon and gas giants.
- **NASA Scientific Visualization Studio / Black Marble** — public night-lights reference used for the Earth night-side lighting distribution.
- **CelesTrak** — two-line element sets (TLE) for tracked spacecraft, propagated with satellite.js. Position and velocity are real-time SGP4 results; 3D craft models are procedural artistic reconstructions and are not official CAD.

## Reference inspiration

- **SpaceMapper** (spacemapper.cn / spacemapper.us) — inspiration for spacecraft orbit presentation and reference site structure. This project is independent and unaffiliated.
- **NASA APOD / Hubble / ESA** imagery references used for the educational region photos where noted in-app.

All trademarks and mission names belong to their respective owners. This is
an unofficial educational visualization project.
