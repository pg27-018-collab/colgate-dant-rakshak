"""
Blender (bpy) headless asset generator for Colgate Dant Rakshak / Super Rakshak.
Run with:
  blender --background --python blender/generate_colgate_assets.py
Outputs:
  public/models/colgate-canister.glb
"""

import math
import os
import bpy


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def create_material(name, base_color, roughness=0.35, metallic=0.0, clearcoat=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if "Coat Weight" in bsdf.inputs:
            bsdf.inputs["Coat Weight"].default_value = clearcoat
    return mat


def build_canister():
    collection = bpy.context.collection

    red_plastic = create_material("ColgateRed", (0.85, 0.05, 0.08), roughness=0.25, clearcoat=0.45)
    body_white = create_material("CanisterLabel", (0.97, 0.97, 0.98), roughness=0.28, clearcoat=0.25)
    chrome_rim = create_material("ChromeRim", (0.82, 0.84, 0.86), roughness=0.18, metallic=0.92)

    # 1. Main Cylindrical Body
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.48, depth=0.92, location=(0, 0, 0.48))
    body = bpy.context.active_object
    body.name = "CanisterBody"
    body.data.materials.append(body_white)
    bpy.ops.object.shade_smooth()

    # 2. Bottom Metallic Rim
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.486, depth=0.04, location=(0, 0, 0.02))
    rim = bpy.context.active_object
    rim.name = "BottomRim"
    rim.data.materials.append(chrome_rim)
    bpy.ops.object.shade_smooth()

    # 3. Shoulder Ring & Dome
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.492, depth=0.03, location=(0, 0, 0.955))
    collar = bpy.context.active_object
    collar.name = "ShoulderCollar"
    collar.data.materials.append(red_plastic)
    bpy.ops.object.shade_smooth()

    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.48, depth=0.14, location=(0, 0, 1.04))
    shoulder = bpy.context.active_object
    shoulder.name = "RedShoulder"
    shoulder.data.materials.append(red_plastic)
    bpy.ops.object.shade_smooth()

    # 4. Flip-top Red Cap
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.175, depth=0.15, location=(0, 0, 1.18))
    cap = bpy.context.active_object
    cap.name = "FlipTopCap"
    cap.data.materials.append(red_plastic)
    bpy.ops.object.shade_smooth()

    # Cap lip
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.185, depth=0.025, location=(0, 0, 1.245))
    cap_lip = bpy.context.active_object
    cap_lip.name = "FlipTopCapLip"
    cap_lip.data.materials.append(red_plastic)
    bpy.ops.object.shade_smooth()

    return [body, rim, collar, shoulder, cap, cap_lip]


def main():
    clear_scene()
    build_canister()

    out_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "models"))
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "colgate-canister.glb")

    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_materials="EXPORT",
        export_draco_mesh_compression_enable=False,
    )
    print(f"Exported Blender GLB to {out_path}")


if __name__ == "__main__":
    main()
