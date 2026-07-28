import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";

const NODE_COUNT = 90;
const CONNECT_DIST = 2.6;
const PACKET_COUNT = 26;
const REPEL_RADIUS = 1.7;
const REPEL_STRENGTH = 0.028;
const REPEL_DECAY = 0.9;
const CLICK_RADIUS = 3.4;
const CLICK_STRENGTH = 1.35;
const FAR_AWAY = 9999;

function generateNodes(count) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    nodes.push(
      new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 6
      )
    );
  }
  return nodes;
}

function buildEdges(nodes) {
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].distanceTo(nodes[j]) < CONNECT_DIST) {
        edges.push([i, j]);
      }
    }
  }
  return edges;
}

function Network() {
  const { theme } = useTheme();
  const groupRef = useRef();
  const posAttrRef = useRef();
  const lineAttrRef = useRef();
  const packetsRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { nodes, edges } = useMemo(() => {
    const nodes = generateNodes(NODE_COUNT);
    const edges = buildEdges(nodes);
    return { nodes, edges };
  }, []);

  const basePositions = useMemo(() => {
    const arr = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => {
      arr[i * 3] = n.x;
      arr[i * 3 + 1] = n.y;
      arr[i * 3 + 2] = n.z;
    });
    return arr;
  }, [nodes]);

  const positions = useRef(new Float32Array(basePositions)).current;
  const repelOffsets = useRef(new Float32Array(nodes.length * 3)).current;
  const floatSeeds = useMemo(
    () =>
      nodes.map(() => ({
        px: Math.random() * Math.PI * 2,
        py: Math.random() * Math.PI * 2,
        pz: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.35,
        amp: 0.08 + Math.random() * 0.1,
      })),
    [nodes]
  );

  const linePositions = useMemo(
    () => new Float32Array(edges.length * 6),
    [edges]
  );

  const packets = useMemo(
    () =>
      Array.from({ length: Math.min(PACKET_COUNT, edges.length) }, () => ({
        edge: edges[Math.floor(Math.random() * edges.length)],
        t: Math.random(),
        speed: 0.18 + Math.random() * 0.3,
      })),
    [edges]
  );

  const mouseWorld = useRef(new THREE.Vector3(FAR_AWAY, FAR_AWAY, 0));
  const localMouse = useRef(new THREE.Vector3());
  const shockwave = useRef(null);

  const handlePointerMove = (e) => {
    mouseWorld.current.copy(e.point);
  };

  const handlePointerDown = (e) => {
    shockwave.current = e.point.clone();
  };

  const nodeColor = theme === "dark" ? "#00f0ff" : "#2f6fed";
  const lineColor = theme === "dark" ? "#7c5cff" : "#7c5cff";
  const packetColor = theme === "dark" ? "#ffffff" : "#ff5cf1";

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    group.rotation.y += delta * 0.045;
    group.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.15;

    localMouse.current.copy(mouseWorld.current);
    group.worldToLocal(localMouse.current);

    let shockLocal = null;
    if (shockwave.current) {
      shockLocal = shockwave.current.clone();
      group.worldToLocal(shockLocal);
    }

    const t = state.clock.elapsedTime;

    for (let i = 0; i < nodes.length; i++) {
      const seed = floatSeeds[i];
      const base = nodes[i];
      const fx = Math.sin(t * seed.speed + seed.px) * seed.amp;
      const fy = Math.cos(t * seed.speed + seed.py) * seed.amp;
      const fz = Math.sin(t * seed.speed * 0.8 + seed.pz) * seed.amp;

      let ox = repelOffsets[i * 3] * REPEL_DECAY;
      let oy = repelOffsets[i * 3 + 1] * REPEL_DECAY;
      let oz = repelOffsets[i * 3 + 2] * REPEL_DECAY;

      const cx = base.x + fx + ox;
      const cy = base.y + fy + oy;
      const cz = base.z + fz + oz;

      const dx = cx - localMouse.current.x;
      const dy = cy - localMouse.current.y;
      const dz = cz - localMouse.current.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < REPEL_RADIUS && dist > 0.0001) {
        const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH * (delta * 60);
        ox += (dx / dist) * force;
        oy += (dy / dist) * force;
        oz += (dz / dist) * force;
      }

      if (shockLocal) {
        const sdx = cx - shockLocal.x;
        const sdy = cy - shockLocal.y;
        const sdz = cz - shockLocal.z;
        const sdist = Math.sqrt(sdx * sdx + sdy * sdy + sdz * sdz);
        if (sdist < CLICK_RADIUS && sdist > 0.0001) {
          const force = (1 - sdist / CLICK_RADIUS) * CLICK_STRENGTH;
          ox += (sdx / sdist) * force;
          oy += (sdy / sdist) * force;
          oz += (sdz / sdist) * force;
        }
      }

      repelOffsets[i * 3] = ox;
      repelOffsets[i * 3 + 1] = oy;
      repelOffsets[i * 3 + 2] = oz;

      positions[i * 3] = base.x + fx + ox;
      positions[i * 3 + 1] = base.y + fy + oy;
      positions[i * 3 + 2] = base.z + fz + oz;
    }

    shockwave.current = null;

    if (posAttrRef.current) posAttrRef.current.needsUpdate = true;

    for (let e = 0; e < edges.length; e++) {
      const [a, b] = edges[e];
      linePositions[e * 6] = positions[a * 3];
      linePositions[e * 6 + 1] = positions[a * 3 + 1];
      linePositions[e * 6 + 2] = positions[a * 3 + 2];
      linePositions[e * 6 + 3] = positions[b * 3];
      linePositions[e * 6 + 4] = positions[b * 3 + 1];
      linePositions[e * 6 + 5] = positions[b * 3 + 2];
    }
    if (lineAttrRef.current) lineAttrRef.current.needsUpdate = true;

    if (packetsRef.current) {
      packets.forEach((p, i) => {
        p.t += p.speed * delta;
        if (p.t >= 1) {
          p.t = 0;
          p.edge = edges[Math.floor(Math.random() * edges.length)];
        }
        const [a, b] = p.edge;
        const ax = positions[a * 3];
        const ay = positions[a * 3 + 1];
        const az = positions[a * 3 + 2];
        const bx = positions[b * 3];
        const by = positions[b * 3 + 1];
        const bz = positions[b * 3 + 2];
        dummy.position.set(
          ax + (bx - ax) * p.t,
          ay + (by - ay) * p.t,
          az + (bz - az) * p.t
        );
        const scale = Math.sin(p.t * Math.PI) * 0.6 + 0.5;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        packetsRef.current.setMatrixAt(i, dummy.matrix);
      });
      packetsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              ref={posAttrRef}
              attach="attributes-position"
              count={nodes.length}
              array={positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color={nodeColor}
            size={0.08}
            sizeAttenuation
            transparent
            opacity={0.95}
          />
        </points>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              ref={lineAttrRef}
              attach="attributes-position"
              count={linePositions.length / 3}
              array={linePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={lineColor}
            transparent
            opacity={theme === "dark" ? 0.25 : 0.3}
          />
        </lineSegments>

        <instancedMesh ref={packetsRef} args={[undefined, undefined, packets.length]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color={packetColor} toneMapped={false} />
        </instancedMesh>
      </group>

      <mesh
        position={[0, 0, 0]}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerLeave={() => {
          mouseWorld.current.set(FAR_AWAY, FAR_AWAY, 0);
        }}
      >
        <planeGeometry args={[60, 40]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </>
  );
}

export default function NetworkScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <Network />
      <EffectComposer>
        <Bloom
          intensity={0.65}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.4}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
