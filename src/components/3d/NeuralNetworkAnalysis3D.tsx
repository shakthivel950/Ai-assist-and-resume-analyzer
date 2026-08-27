import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Cpu, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';

interface NeuralNetworkAnalysis3DProps {
  currentStageIndex: number; // 0 to 5
  stages: { title: string; desc: string }[];
  onComplete?: () => void;
}

export function NeuralNetworkAnalysis3D({ currentStageIndex, stages }: NeuralNetworkAnalysis3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 6.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    // Build multi-layered neural network mesh
    // Layers: Input (4 nodes), Hidden 1 (6 nodes), Hidden 2 (6 nodes), Output (3 nodes)
    const layerSizes = [4, 6, 6, 3];
    const layerXSpacing = 1.6;
    const nodeMeshes: THREE.Mesh[] = [];
    const layerNodePositions: THREE.Vector3[][] = [];

    const nodeColors = [0x38bdf8, 0x818cf8, 0xa855f7, 0x10b981];

    layerSizes.forEach((count, lIdx) => {
      const x = (lIdx - (layerSizes.length - 1) / 2) * layerXSpacing;
      const positions: THREE.Vector3[] = [];

      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * 0.75;
        const z = (Math.random() - 0.5) * 0.4;
        const pos = new THREE.Vector3(x, y, z);
        positions.push(pos);

        // Node sphere
        const geo = new THREE.SphereGeometry(0.12, 16, 16);
        const mat = new THREE.MeshBasicMaterial({ color: nodeColors[lIdx % nodeColors.length] });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.copy(pos);
        networkGroup.add(mesh);
        nodeMeshes.push(mesh);

        // Halo
        const haloGeo = new THREE.SphereGeometry(0.2, 12, 12);
        const haloMat = new THREE.MeshBasicMaterial({
          color: nodeColors[lIdx % nodeColors.length],
          wireframe: true,
          transparent: true,
          opacity: 0.35
        });
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        haloMesh.position.copy(pos);
        networkGroup.add(haloMesh);
      }
      layerNodePositions.push(positions);
    });

    // Synaptic connections between adjacent layers
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25
    });

    for (let l = 0; l < layerNodePositions.length - 1; l++) {
      const currentLayer = layerNodePositions[l];
      const nextLayer = layerNodePositions[l + 1];

      currentLayer.forEach(posA => {
        nextLayer.forEach(posB => {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([posA, posB]);
          const line = new THREE.Line(lineGeo, lineMat);
          networkGroup.add(line);
        });
      });
    }

    // Flowing synaptic pulse particles
    const pulseCount = 35;
    const pulseGeo = new THREE.BufferGeometry();
    const pulsePositions = new Float32Array(pulseCount * 3);
    for (let i = 0; i < pulseCount * 3; i++) {
      pulsePositions[i] = (Math.random() - 0.5) * 4;
    }
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
    const pulseMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.08,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    const pulseSystem = new THREE.Points(pulseGeo, pulseMat);
    networkGroup.add(pulseSystem);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      networkGroup.rotation.y = Math.sin(elapsed * 0.4) * 0.35;
      networkGroup.rotation.x = Math.cos(elapsed * 0.3) * 0.15;

      // Pulse nodes
      nodeMeshes.forEach((mesh, idx) => {
        const s = 1 + Math.sin(elapsed * 4 + idx) * 0.18;
        mesh.scale.set(s, s, s);
      });

      pulseSystem.rotation.y = elapsed * 0.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8 rounded-3xl glass-panel-glow border-cyan-500/40 relative overflow-hidden">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          <span>SkillSphere AI Core Processing</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Deconstructing Resume & Calibrating Career Match
        </h3>
        <p className="text-slate-400 text-sm mt-1 max-w-lg mx-auto">
          Deep neural extraction analyzing syntax, job competencies, experience timelines, and skill readiness.
        </p>
      </div>

      {/* 3D Neural Network Visual */}
      <div className="relative w-full h-[220px] md:h-[260px] my-2">
        <div 
          id="neural-network-canvas" 
          ref={containerRef} 
          className="w-full h-full"
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/40 via-transparent to-slate-950/40" />
      </div>

      {/* 6 Stage Progress Indicators (Requirement #6) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
        {stages.map((stage, idx) => {
          const isDone = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          return (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl transition-all border ${
                isDone
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                  : isCurrent
                  ? 'bg-cyan-950/50 border-cyan-500/60 shadow-lg shadow-cyan-950/50 text-white animate-pulse'
                  : 'bg-slate-900/40 border-slate-800 text-slate-500'
              }`}
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  isDone
                    ? 'bg-emerald-500 text-slate-950'
                    : isCurrent
                    ? 'bg-cyan-500 text-slate-950 animate-spin'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : isCurrent ? <Loader2 className="w-3.5 h-3.5" /> : idx + 1}
                </div>
                <span className="text-xs font-bold">{stage.title}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-snug pl-8">
                {stage.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Linear Progress Bar */}
      <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-slate-400">
          Stage {currentStageIndex + 1} of {stages.length}: <strong className="text-cyan-300">{stages[currentStageIndex]?.title}</strong>
        </span>
        <div className="w-48 h-2 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-500"
            style={{ width: `${((currentStageIndex + 1) / stages.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
