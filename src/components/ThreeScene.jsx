import React, { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Points, PointMaterial, useGLTF } from "@react-three/drei";
import * as THREE from "three";

// 🪶 Floating glowing particles (subtle background particles)
function FloatingParticles() {
  const ref = useRef();
  const count = 200;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 12;
  }

  useFrame((_, delta) => (ref.current.rotation.y += delta * 0.02));

  return (
    <group>
      <Points ref={ref} positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#8fd6ff"
          size={0.04}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

// 🎭 Avatar model with subtle animation and soft lighting
function AvatarModel() {
  const { scene, animations } = useGLTF("https://models.readyplayer.me/68fb4bace853774a88bd3a8d.glb");
  const mixer = useRef();

  useEffect(() => {
    if (animations && animations.length > 0) {
      mixer.current = new THREE.AnimationMixer(scene);
      const action = mixer.current.clipAction(animations[0]);
      action.play();
    }
  }, [animations, scene]);

  useFrame((_, delta) => mixer.current?.update(delta));

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    scene.position.y = Math.sin(t * 1.5) * 0.05 - 1.5;
  });

  return <primitive object={scene} scale={1.5} position={[0, -1.5, 0]} />;
}

// 🖱️ Camera follows mouse subtly
function CameraRig() {
  const { camera } = useThree();
  useFrame(({ mouse }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 1.2, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 1.2, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function ThreeScene() {
  return (
    <div style={{ width: "100%", height: "400px" }}>
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        {/* Cinematic atmosphere */}
        <color attach="background" args={["#070b14"]} />
        <fog attach="fog" args={["#070b14", 5, 12]} />
        <ambientLight intensity={0.8} />
        <pointLight position={[0, 2, 3]} intensity={2} color="#66ccff" />
        <pointLight position={[0, -2, -2]} intensity={1} color="#4ea8de" />
        <Suspense fallback={null}>
          <FloatingParticles />
          <AvatarModel />
          <Environment preset="city" />
        </Suspense>
        <CameraRig />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
