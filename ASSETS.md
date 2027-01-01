# Asset register

- `public/Prateek-Shukla.pdf` uses the local fullstack +AI (1).pdf with the missing HTTPS scheme added to the DeployForge showcase link. The extracted text is unchanged. It includes a phone number and email address. Review those before public release.
- `public/sky.webp` and `public/day.webp` are generated skyline panoramas made for this project with OpenAI image generation. They appear on distant geometry outside the windows. They do not depict a specific address.
- public/project0.webp, project1.webp and project2.webp are optimized captures from the owner’s project repositories. Originals are InferenceGrid/docs/screenshots/live.png, Deploy_forge/screenshots/infra-graph.png and MediCare/docs/screenshots/after/doctor.png. The doctor dashboard uses test data. public/studio-preview.jpg is a local Chrome capture for social sharing.
- Room meshes, screen art, procedural textures, architecture illustrations and mark are created in this project. No downloaded 3D model packs or audio recordings. Music uses the official [Spotify embed](https://open.spotify.com/embed/track/3KkXRkHbMCARz0aVfEt68P) and contacts Spotify only when opened.
- Space Grotesk and Manrope are self-hosted via Fontsource under SIL Open Font License 1.1. Lucide icons use the ISC license with MIT-licensed Feather derivatives. See each dependency's license distributed in node_modules. Three.js, React and Next.js are MIT licensed.

## Missing source assets

Use owner-approved photos of the athlete, sports events and hackathon, and actual certificates when available. No stock portrait, invented certificates or substitute awards were added.

For a photoreal asset pass replace the procedural seat, headphones, laptop, rack, trophies, sports equipment and books with UV-mapped PBR models. Keep the existing target volumes in src/scene/model.ts aligned with the replacements. The scene uses meters and Y-up coordinates. Bake contact shadows, compress meshes with Meshopt or Draco and test KTX2 maps on mobile when introducing those files. No GLB or external PBR maps are currently required by the build.
