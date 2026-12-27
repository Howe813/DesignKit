import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";
import * as THREE from "three";
import { getInstances, commitChanges } from "animejs/adapters/three";
const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  duration,
  dispose,
}) => {
  const canvas = root.querySelector("canvas")!,
    ctx = canvas.getContext("2d")!;
  const geometry = new THREE.BoxGeometry(),
    material = new THREE.MeshStandardMaterial({ color: "#62d5c5" });
  const mesh = new THREE.InstancedMesh(geometry, material, 28),
    matrix = new THREE.Matrix4();
  for (let i = 0; i < 28; i++)
    mesh.setMatrixAt(
      i,
      matrix.makeTranslation(
        ((i % 7) - 3) * 1.45,
        (Math.floor(i / 7) - 1.5) * 1.45,
        0,
      ),
    );
  const instances = getInstances(mesh).filter((v) => v !== null);
  const camera = new THREE.OrthographicCamera(-7, 7, 3.6, -3.6, 0.1, 60);
  camera.position.set(0, 0, 15);
  camera.updateMatrixWorld();
  const cube = new THREE.Vector3(),
    view = new THREE.Matrix4(),
    color = new THREE.Color();
  function render() {
    commitChanges(mesh);
    mesh.updateMatrixWorld();
    ctx.clearRect(0, 0, 540, 220);
    for (let i = 0; i < 28; i++) {
      mesh.getMatrixAt(i, matrix);
      view.multiplyMatrices(mesh.matrixWorld, matrix);
      for (let f = 0; f < 6; f++) {
        const pts = [];
        for (const v of [0, 1, 3, 2]) {
          cube
            .fromBufferAttribute(geometry.attributes.position, f * 4 + v)
            .applyMatrix4(view)
            .project(camera);
          pts.push([270 + 270 * cube.x, 110 - 110 * cube.y]);
        }
        const [a, b, c] = pts;
        if ((b[0] - a[0]) * (c[1] - a[1]) > (b[1] - a[1]) * (c[0] - a[0]))
          continue;
        ctx.beginPath();
        for (const [x, y] of pts) ctx.lineTo(x, y);
        ctx.closePath();
        ctx.fillStyle = color
          .copy(material.color)
          .multiplyScalar(0.35 + 0.12 * f)
          .getStyle();
        ctx.fill();
      }
    }
  }
  const light = new THREE.PointLight(0xffffff, 1);
  animate(light, {
    intensity: 2.4,
    duration,
    onUpdate: () => {
      material.color.setHSL(0.5, 0.72, light.intensity * 0.3);
      render();
    },
  });
  animate(mesh.position, { x: 1, y: 0.6, duration, onUpdate: render });
  render();
  dispose(() => {
    mesh.dispose();
    material.dispose();
    geometry.dispose();
  });
};
export function AnimeAdaptersThreejsAdapterThreejsObjectPropertyAdapter(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <canvas width="540" height="220" aria-label="三维方阵" />
    </Stage>
  );
}
