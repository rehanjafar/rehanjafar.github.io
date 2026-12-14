# Flower City models

Open Brampton.glb, SantaMonica.glb or Home.glb with any glTF 2 viewer. These are stills of the authored geometry. The ocean shader, gameplay, moving character, contact shadow decals and live animation belong to the browser engine. The layout is compressed for exploration. Buildings and household objects are interpretations.

To create editable Blender scenes, run from this folder with Blender 4.x installed. This starts an empty background session and writes a sibling .blend file. Use a new folder to avoid replacing a prior conversion.

    blender --background --factory-startup --python studio.py -- Brampton.glb
    blender --background --factory-startup --python studio.py -- SantaMonica.glb
    blender --background --factory-startup --python studio.py -- Home.glb

The script sets up an orthographic camera, sky, sun and 3840 × 2880 output. Review the import before rendering.

In the repository build, open play/index.html?studio, select a scene from Map and press Option+B or Alt+B to re-export its GLB. The optional glTF exporter is adapted from Three.js r160 for local, uncompressed textures. See ../THREE-LICENSE.txt.
