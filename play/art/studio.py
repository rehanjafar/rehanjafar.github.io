"""blender --background --factory-startup --python studio.py -- /path/to/Brampton.glb"""
import sys
from pathlib import Path
import bpy
from mathutils import Vector

path = Path(sys.argv[sys.argv.index('--') + 1]).resolve(strict=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(path))
scene = bpy.context.scene
scene.world = bpy.data.worlds.new('Apricot sky')
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes.get('Background')
bg.inputs[0].default_value = (1.0, .88, .74, 1)
bg.inputs[1].default_value = .64
bpy.ops.object.light_add(type='SUN', location=(-24,-16,37))
sun = bpy.context.object
sun.rotation_euler = (-sun.location).to_track_quat('-Z','Y').to_euler()
sun.data.energy = 2.1
sun.data.angle = .1
sun.data.color = (1, .84, .65)
bpy.ops.object.camera_add(location=(48,-48,51))
cam = bpy.context.object
cam.rotation_euler = Vector((-48,48,-50)).to_track_quat('-Z','Y').to_euler()
cam.data.type = 'ORTHO'
cam.data.ortho_scale = {'Home':22, 'Brampton':79}.get(path.stem, 100)
scene.camera = cam
scene.render.resolution_x = 3840
scene.render.resolution_y = 2880
scene.render.resolution_percentage = 100
scene.render.engine = 'CYCLES'
scene.cycles.samples = 32
scene.cycles.use_denoising = True
bpy.ops.wm.save_as_mainfile(filepath=str(path.with_suffix('.blend')))
