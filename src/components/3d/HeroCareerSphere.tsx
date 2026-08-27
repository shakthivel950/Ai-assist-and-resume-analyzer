import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, Info, X, Zap, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface SkillNodeData {
  name: string;
  category: string;
  proficiency: number;
  requiredForRole: boolean;
  color: string;
  position: THREE.Vector3;
}

const SKILL_NODES_CONFIG: Omit<SkillNodeData, 'position'>[] = [
  { name: 'Python', category: 'Programming', proficiency: 85, requiredForRole: true, color: '#38bdf8' },
  { name: 'React', category: 'Web Development', proficiency: 80, requiredForRole: true, color: '#60a5fa' },
  { name: 'Java', category: 'Programming', proficiency: 75, requiredForRole: false, color: '#fb923c' },
  { name: 'SQL', category: 'Databases', proficiency: 70, requiredForRole: true, color: '#34d399' },
  { name: 'AI', category: 'AI/ML', proficiency: 72, requiredForRole: true, color: '#a855f7' },
  { name: 'Cloud', category: 'Infrastructure', proficiency: 65, requiredForRole: true, color: '#38bdf8' },
  { name: 'Communication', category: 'Soft Skills', proficiency: 80, requiredForRole: true, color: '#f472b6' },
  { name: 'Leadership', category: 'Soft Skills', proficiency: 75, requiredForRole: false, color: '#fbbf24' },
  { name: 'Data Structures', category: 'Core CS', proficiency: 85, requiredForRole: true, color: '#818cf8' },
  { name: 'Machine Learning', category: 'AI/ML', proficiency: 60, requiredForRole: true, color: '#c084fc' }
];

export function HeroCareerSphere({ onExploreSkill }: { onExploreSkill?: (skillName: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillNodeData | null>(null);
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Central Sphere Wireframe & Core
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Inner glowing core
    const coreGeo = new THREE.SphereGeometry(1.4, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sphereGroup.add(coreMesh);

    // Outer lattice sphere
    const outerGeo = new THREE.IcosahedronGeometry(2.4, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    sphereGroup.add(outerMesh);

    // Rings
    const ringGeo = new THREE.RingGeometry(2.8, 2.85, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4
    });
    const ringMesh1 = new THREE.Mesh(ringGeo, ringMat);
    ringMesh1.rotation.x = Math.PI / 3;
    sphereGroup.add(ringMesh1);

    const ringMesh2 = new THREE.Mesh(ringGeo, ringMat.clone());
    ringMesh2.rotation.y = Math.PI / 2.5;
    ringMesh2.rotation.x = -Math.PI / 6;
    sphereGroup.add(ringMesh2);

    // Orbiting Particles
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
      particleSpeeds[i] = 0.2 + Math.random() * 0.5;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.06,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    sphereGroup.add(particleSystem);

    // Create Skill Nodes & 2D canvas text sprites
    const skillDataList: SkillNodeData[] = [];
    const interactiveMeshes: THREE.Mesh[] = [];

    SKILL_NODES_CONFIG.forEach((cfg, idx) => {
      // Golden spiral distribution on sphere surface
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / SKILL_NODES_CONFIG.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const radius = 2.4;

      const pos = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );

      const nodeData: SkillNodeData = {
        ...cfg,
        position: pos
      };
      skillDataList.push(nodeData);

      // Node mesh
      const nodeGeo = new THREE.SphereGeometry(0.16, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(cfg.color),
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.copy(pos);
      nodeMesh.userData = { skillData: nodeData };
      sphereGroup.add(nodeMesh);
      interactiveMeshes.push(nodeMesh);

      // Outer glow halo
      const haloGeo = new THREE.SphereGeometry(0.24, 16, 16);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(cfg.color),
        wireframe: true,
        transparent: true,
        opacity: 0.4
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.copy(pos);
      sphereGroup.add(haloMesh);

      // Text Sprite Label
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'rgba(10, 15, 30, 0.85)';
        ctx.roundRect ? ctx.roundRect(8, 8, 240, 48, 12) : ctx.fillRect(8, 8, 240, 48);
        ctx.fill();
        ctx.strokeStyle = cfg.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cfg.name, 128, 32);
      }
      const texture = new THREE.CanvasTexture(canvas);
      const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0.95 });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(1.1, 0.28, 1);
      sprite.position.copy(pos).multiplyScalar(1.22);
      sphereGroup.add(sprite);
    });

    // Connecting lines between close nodes
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2
    });

    for (let i = 0; i < skillDataList.length; i++) {
      for (let j = i + 1; j < skillDataList.length; j++) {
        if (skillDataList[i].position.distanceTo(skillDataList[j].position) < 3.2) {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            skillDataList[i].position,
            skillDataList[j].position
          ]);
          const line = new THREE.Line(lineGeo, lineMat);
          sphereGroup.add(line);
        }
      }
    }

    // Mouse Interaction
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2(-10, -10);

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      mouse.targetX = x * 0.8;
      mouse.targetY = y * 0.8;
      mouseNDC.x = x;
      mouseNDC.y = y;

      raycaster.setFromCamera(mouseNDC, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);
      if (intersects.length > 0) {
        const skill = intersects[0].object.userData.skillData as SkillNodeData;
        setHoveredSkillName(skill.name);
        container.style.cursor = 'pointer';
      } else {
        setHoveredSkillName(null);
        container.style.cursor = 'default';
      }
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseNDC, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);
      if (intersects.length > 0) {
        const skill = intersects[0].object.userData.skillData as SkillNodeData;
        setSelectedSkill(skill);
      }
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('click', onClick);

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Base rotation + mouse tilt
      sphereGroup.rotation.y = elapsedTime * 0.15 + mouse.x * 0.6;
      sphereGroup.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1 - mouse.y * 0.5;

      // Pulse inner core
      const pulseScale = 1 + Math.sin(elapsedTime * 2) * 0.04;
      coreMesh.scale.set(pulseScale, pulseScale, pulseScale);

      // Orbit particles
      particleSystem.rotation.y = -elapsedTime * 0.08;
      particleSystem.rotation.x = elapsedTime * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('click', onClick);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] md:h-[500px] flex items-center justify-center">
      {/* 3D WebGL Canvas Container */}
      <div 
        id="hero-3d-career-sphere" 
        ref={containerRef} 
        className="w-full h-full relative"
      />

      {/* Floating HUD Indicator */}
      <div className="absolute top-4 left-4 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs text-cyan-300 backdrop-blur-md">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
        <span>Interactive 3D Skill Sphere</span>
      </div>

      {hoveredSkillName && !selectedSkill && (
        <div className="absolute bottom-6 px-4 py-2 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-cyan-200 text-sm font-medium backdrop-blur-md shadow-lg shadow-cyan-950/50 pointer-events-none animate-fadeIn">
          Click node to inspect <span className="text-white font-bold">{hoveredSkillName}</span>
        </div>
      )}

      {/* Interactive Skill Node Detail Modal / Overlay */}
      {selectedSkill && (
        <div 
          id="skill-sphere-node-modal"
          className="absolute inset-x-4 bottom-4 md:inset-x-auto md:right-6 md:bottom-6 md:w-80 p-4 rounded-2xl glass-panel-glow border-cyan-500/40 animate-fadeIn z-20"
        >
          <div className="flex items-start justify-between mb-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/20">
                {selectedSkill.category}
              </span>
              <h4 className="text-lg font-bold text-white mt-1">{selectedSkill.name}</h4>
            </div>
            <button 
              id="close-skill-sphere-modal"
              onClick={() => setSelectedSkill(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5 my-3 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Verified Proficiency</span>
                <span className="font-semibold text-cyan-300">{selectedSkill.proficiency}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"
                  style={{ width: `${selectedSkill.proficiency}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between py-1 border-t border-slate-800">
              <span className="text-slate-400">Target Role Status</span>
              {selectedSkill.requiredForRole ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Required Core
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Info className="w-3.5 h-3.5" /> Elective / Bonus
                </span>
              )}
            </div>
          </div>

          <button 
            id={`explore-skill-${selectedSkill.name.toLowerCase()}`}
            onClick={() => {
              if (onExploreSkill) onExploreSkill(selectedSkill.name);
              setSelectedSkill(null);
            }}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-cyan-900/40"
          >
            <span>Analyze Gap for {selectedSkill.name}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
