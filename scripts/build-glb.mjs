import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";

// Minimal FileReader polyfill for Three.js GLTFExporter in Node.js
if (typeof globalThis.FileReader === "undefined") {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        if (this.onloadend) this.onloadend({ target: this });
        if (this.onload) this.onload({ target: this });
      });
    }
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buf) => {
        const base64 = Buffer.from(buf).toString("base64");
        this.result = `data:${blob.type || "application/octet-stream"};base64,${base64}`;
        if (this.onloadend) this.onloadend({ target: this });
        if (this.onload) this.onload({ target: this });
      });
    }
  };
}

const { GLTFExporter } = await import("three/examples/jsm/exporters/GLTFExporter.js");

function buildCanisterGroup() {
  const group = new THREE.Group();
  group.name = "ColgateCanister";

  const redMat = new THREE.MeshStandardMaterial({
    name: "ColgateRedPlastic",
    color: new THREE.Color("#d9141b"),
    roughness: 0.24,
    metalness: 0.05,
  });

  const bodyMat = new THREE.MeshStandardMaterial({
    name: "CanisterLabelBody",
    color: new THREE.Color("#ffffff"),
    roughness: 0.28,
    metalness: 0.02,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    name: "BaseChromeRim",
    color: new THREE.Color("#d4d8dd"),
    roughness: 0.2,
    metalness: 0.88,
  });

  // 1. Main cylindrical label body (centered around y=0.48)
  const bodyGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.92, 64, 1, false);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.name = "CanisterBody";
  body.position.y = 0.48;
  group.add(body);

  // 2. Bottom metallic rim
  const rimGeo = new THREE.CylinderGeometry(0.486, 0.482, 0.04, 64);
  const rim = new THREE.Mesh(rimGeo, chromeMat);
  rim.name = "BottomRim";
  rim.position.y = 0.02;
  group.add(rim);

  // 3. Red collar ridge
  const collarGeo = new THREE.CylinderGeometry(0.494, 0.494, 0.028, 64);
  const collar = new THREE.Mesh(collarGeo, redMat);
  collar.name = "ShoulderCollar";
  collar.position.y = 0.954;
  group.add(collar);

  // 4. Red rounded shoulder
  const shoulderProfile = [
    new THREE.Vector2(0.0, 0.14),
    new THREE.Vector2(0.18, 0.14),
    new THREE.Vector2(0.38, 0.115),
    new THREE.Vector2(0.46, 0.08),
    new THREE.Vector2(0.48, 0.0),
  ];
  const shoulderGeo = new THREE.LatheGeometry(shoulderProfile, 64);
  const shoulder = new THREE.Mesh(shoulderGeo, redMat);
  shoulder.name = "RedShoulder";
  shoulder.position.y = 0.968;
  group.add(shoulder);

  // 5. Flip-top red cap
  const capGeo = new THREE.CylinderGeometry(0.175, 0.172, 0.14, 48);
  const cap = new THREE.Mesh(capGeo, redMat);
  cap.name = "FlipTopCap";
  cap.position.y = 1.175;
  group.add(cap);

  // 6. Cap top lip
  const lipGeo = new THREE.CylinderGeometry(0.186, 0.18, 0.024, 48);
  const lip = new THREE.Mesh(lipGeo, redMat);
  lip.name = "FlipTopCapLip";
  lip.position.y = 1.24;
  group.add(lip);

  // 7. Thumb notch on front of cap
  const notchGeo = new THREE.BoxGeometry(0.05, 0.018, 0.025);
  const notchMat = new THREE.MeshStandardMaterial({
    name: "CapNotchAccent",
    color: new THREE.Color("#f59e0b"),
    roughness: 0.35,
  });
  const notch = new THREE.Mesh(notchGeo, notchMat);
  notch.name = "CapNotch";
  notch.position.set(0, 1.225, 0.18);
  group.add(notch);

  return group;
}

const outDir = path.resolve(process.cwd(), "public/models");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "colgate-canister.glb");

const exporter = new GLTFExporter();
const canister = buildCanisterGroup();

exporter.parse(
  canister,
  (result) => {
    const buffer = Buffer.from(result);
    fs.writeFileSync(outFile, buffer);
    console.log(`Generated ${outFile} (${(buffer.byteLength / 1024).toFixed(1)} KB)`);
  },
  (err) => {
    console.error("GLB export failed:", err);
    process.exit(1);
  },
  { binary: true }
);
