import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SkillItem } from '../../types';
import { Sparkles, Clock, Target, AlertCircle, CheckCircle2, ChevronRight, X, ExternalLink } from 'lucide-react';

interface SkillGalaxy3DProps {
  skills: SkillItem[];
  onSelectSkill?: (skill: SkillItem) => void;
  targetRoleTitle: string;
}

export function SkillGalaxy3D({ skills = [], onSelectSkill, targetRoleTitle }: SkillGalaxy3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'strong' | 'partial' | 'missing'>('all');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const safeSkills = Array.isArray(skills) ? skills : [];

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 4.5, 9);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const galaxyGroup = new THREE.Group();
    scene.add(galaxyGroup);

    // Center Core Star (Target Role Sun)
    const sunGeo = new THREE.SphereGeometry(0.7, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    galaxyGroup.add(sunMesh);

    // Central Sun Glow halo
    const sunGlowGeo = new THREE.SphereGeometry(0.95, 24, 24);
    const sunGlowMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.25
    });
    const sunGlowMesh = new THREE.Mesh(sunGlowGeo, sunGlowMat);
    galaxyGroup.add(sunGlowMesh);

    // Orbital Rings
    const ringColors = [0x10b981, 0xf59e0b, 0xf43f5e]; // strong, partial, missing zones
    const ringRadii = [2.2, 3.6, 5.0];

    ringRadii.forEach((rad, idx) => {
      const ringGeo = new THREE.RingGeometry(rad - 0.02, rad + 0.02, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: ringColors[idx],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.2
      });
      const rMesh = new THREE.Mesh(ringGeo, ringMat);
      rMesh.rotation.x = Math.PI / 2;
      galaxyGroup.add(rMesh);
    });

    // Ambient Galaxy Background Dust
    const starCount = 300;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 24;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.04,
      transparent: true,
      opacity: 0.5
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // Nodes creation
    const interactiveMeshes: THREE.Mesh[] = [];

    // Filter skills if needed
    const displayedSkills = activeFilter === 'all' 
      ? safeSkills 
      : safeSkills.filter(s => s && s.status === activeFilter);

    displayedSkills.forEach((skill, idx) => {
      // Radius based on Gap distance:
      // Strong skills = close to sun (radius 2.0 - 2.5)
      // Partial skills = medium orbit (radius 3.3 - 3.8)
      // Missing skills = outer orbit (radius 4.8 - 5.4)
      let baseRadius = 2.2;
      let hexColor = 0x10b981; // green
      let glowHex = '#10b981';

      if (skill.status === 'partial') {
        baseRadius = 3.6;
        hexColor = 0xf59e0b; // amber yellow
        glowHex = '#f59e0b';
      } else if (skill.status === 'missing') {
        baseRadius = 5.0;
        hexColor = 0xf43f5e; // rose red
        glowHex = '#f43f5e';
      }

      // Size based on importance
      let nodeRadius = 0.22;
      if (skill.importance === 'critical') nodeRadius = 0.38;
      else if (skill.importance === 'high') nodeRadius = 0.30;
      else if (skill.importance === 'medium') nodeRadius = 0.24;
      else nodeRadius = 0.18;

      const angle = (idx / displayedSkills.length) * Math.PI * 2 + (idx * 0.4);
      const heightOffset = Math.sin(idx * 1.5) * 0.6;

      const x = Math.cos(angle) * baseRadius;
      const z = Math.sin(angle) * baseRadius;
      const y = heightOffset;

      const nodeGeo = new THREE.SphereGeometry(nodeRadius, 24, 24);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: hexColor,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x, y, z);
      nodeMesh.userData = { skillData: skill, originalScale: 1, baseRadius, angle, speed: 0.1 / baseRadius };
      galaxyGroup.add(nodeMesh);
      interactiveMeshes.push(nodeMesh);

      // Node halo
      const haloGeo = new THREE.SphereGeometry(nodeRadius * 1.5, 16, 16);
      const haloMat = new THREE.MeshBasicMaterial({
        color: hexColor,
        wireframe: true,
        transparent: true,
        opacity: 0.3
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.set(x, y, z);
      haloMesh.userData = { isHalo: true, parentNode: nodeMesh };
      galaxyGroup.add(haloMesh);

      // Connection beam from sun to node
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(x, y, z)
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: 0.18
      });
      const line = new THREE.Line(lineGeo, lineMat);
      galaxyGroup.add(line);

      // Canvas Text Billboard
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 70;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'rgba(10, 15, 28, 0.9)';
        ctx.roundRect ? ctx.roundRect(4, 4, 248, 62, 12) : ctx.fillRect(4, 4, 248, 62);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(skill.name, 128, 26);

        ctx.fillStyle = glowHex;
        ctx.font = '14px system-ui, sans-serif';
        ctx.fillText(`${skill.userLevel}% / Req ${skill.requiredLevel}%`, 128, 48);
      }
      const texture = new THREE.CanvasTexture(canvas);
      const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0.9 });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(1.2, 0.34, 1);
      sprite.position.set(x, y + nodeRadius + 0.35, z);
      galaxyGroup.add(sprite);
    });

    // Drag to rotate galaxy
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2(-10, -10);

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      mouseNDC.x = x;
      mouseNDC.y = y;

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        galaxyGroup.rotation.y += deltaX * 0.006;
        galaxyGroup.rotation.x += deltaY * 0.004;

        // Clamp x rotation to avoid flipping
        galaxyGroup.rotation.x = Math.max(-0.6, Math.min(0.6, galaxyGroup.rotation.x));

        previousMousePosition = { x: e.clientX, y: e.clientY };
      } else {
        raycaster.setFromCamera(mouseNDC, camera);
        const intersects = raycaster.intersectObjects(interactiveMeshes);
        if (intersects.length > 0) {
          const item = intersects[0].object.userData.skillData as SkillItem;
          setHoveredSkill(item);
          container.style.cursor = 'pointer';
        } else {
          setHoveredSkill(null);
          container.style.cursor = 'grab';
        }
      }
    };

    const onMouseUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseNDC, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);
      if (intersects.length > 0) {
        const item = intersects[0].object.userData.skillData as SkillItem;
        setSelectedSkill(item);
        if (onSelectSkill) onSelectSkill(item);
      }
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('click', onClick);

    // Resize Observer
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
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        galaxyGroup.rotation.y += 0.05 * delta;
      }

      // Rotate sun
      sunMesh.rotation.y += 0.3 * delta;
      sunMesh.rotation.x += 0.2 * delta;

      // Pulse sun glow
      const sunScale = 1 + Math.sin(elapsed * 2) * 0.08;
      sunGlowMesh.scale.set(sunScale, sunScale, sunScale);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('click', onClick);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [skills, activeFilter]);

  return (
    <div className="relative w-full h-[520px] rounded-3xl glass-panel-glow overflow-hidden flex flex-col">
      {/* Galaxy Top Control HUD */}
      <div className="absolute top-4 inset-x-4 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/85 border border-cyan-500/30 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-200">
            3D Skill Galaxy Orbit: <span className="text-cyan-400">{targetRoleTitle}</span>
          </span>
        </div>

        {/* Orbit Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/85 border border-slate-800 backdrop-blur-md text-xs">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              activeFilter === 'all' ? 'bg-cyan-500 text-slate-950 font-semibold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            All Skills ({skills.length})
          </button>
          <button
            onClick={() => setActiveFilter('strong')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all flex items-center gap-1 ${
              activeFilter === 'strong' ? 'bg-emerald-500 text-slate-950 font-semibold shadow' : 'text-emerald-400 hover:text-emerald-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Strong
          </button>
          <button
            onClick={() => setActiveFilter('partial')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all flex items-center gap-1 ${
              activeFilter === 'partial' ? 'bg-amber-500 text-slate-950 font-semibold shadow' : 'text-amber-400 hover:text-amber-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            Partial
          </button>
          <button
            onClick={() => setActiveFilter('missing')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all flex items-center gap-1 ${
              activeFilter === 'missing' ? 'bg-rose-500 text-slate-950 font-semibold shadow' : 'text-rose-400 hover:text-rose-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            Missing
          </button>
        </div>
      </div>

      {/* Orbit Legend Guide */}
      <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-4 px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span>Inner Orbit: Strong (Ready)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
          <span>Mid Orbit: Partial Gap</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
          <span>Outer Orbit: Critical Missing</span>
        </div>
      </div>

      {/* 3D Canvas */}
      <div 
        id="skill-galaxy-canvas-container"
        ref={containerRef} 
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Hover Info Tooltip */}
      {hoveredSkill && !selectedSkill && (
        <div className="absolute bottom-4 right-4 z-10 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-xs text-slate-200 backdrop-blur-md pointer-events-none">
          Click node <span className="text-cyan-300 font-bold">{hoveredSkill.name}</span> for full breakdown
        </div>
      )}

      {/* Detailed Skill Node Inspection Modal (Requirement #10) */}
      {selectedSkill && (
        <div 
          id="skill-galaxy-detail-modal"
          className="absolute inset-x-4 bottom-4 md:inset-x-auto md:right-6 md:bottom-6 md:w-96 p-5 rounded-2xl glass-panel-glow border-cyan-500/50 shadow-2xl shadow-cyan-950/80 animate-fadeIn z-20"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  selectedSkill.status === 'strong' 
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                    : selectedSkill.status === 'partial'
                    ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                    : 'bg-rose-950 text-rose-300 border border-rose-500/30'
                }`}>
                  {selectedSkill.status === 'strong' ? 'Strong Match' : selectedSkill.status === 'partial' ? 'Partial Knowledge' : 'Missing Requirement'}
                </span>
                <span className="text-[11px] text-slate-400">{selectedSkill.category}</span>
              </div>
              <h3 className="text-xl font-bold text-white mt-1">{selectedSkill.name}</h3>
            </div>
            <button
              id="close-galaxy-detail-modal"
              onClick={() => setSelectedSkill(null)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Prompt 10 Required Attributes List */}
          <div className="grid grid-cols-2 gap-2.5 my-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Current Level:</span>
              <span className="text-sm font-bold text-cyan-300">
                {selectedSkill.userLevel > 0 ? `${selectedSkill.userLevel}% (${selectedSkill.userLevel > 70 ? 'Advanced' : 'Intermediate'})` : '0% (Beginner)'}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block mb-0.5">Required Level:</span>
              <span className="text-sm font-bold text-white">{selectedSkill.requiredLevel}% (Advanced)</span>
            </div>

            <div>
              <span className="text-slate-400 block mb-0.5">Gap:</span>
              <span className={`text-sm font-bold capitalize ${
                selectedSkill.gap === 'high' ? 'text-rose-400' : selectedSkill.gap === 'medium' ? 'text-amber-400' : 'text-emerald-400'
              }`}>
                {selectedSkill.gap}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block mb-0.5">Importance:</span>
              <span className={`text-sm font-bold capitalize ${
                selectedSkill.importance === 'critical' ? 'text-rose-400' : selectedSkill.importance === 'high' ? 'text-amber-400' : 'text-cyan-400'
              }`}>
                {selectedSkill.importance}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/20 text-xs text-indigo-200 mb-3">
            <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Recommended Learning Time: <strong>{selectedSkill.learningTimeWeeks > 0 ? `${selectedSkill.learningTimeWeeks} weeks` : 'Skill Mastered'}</strong></span>
          </div>

          <p className="text-xs text-slate-300 mb-4 leading-relaxed">
            {selectedSkill.description}
          </p>

          <div className="flex gap-2">
            <a
              href={`https://www.google.com/search?q=learn+${encodeURIComponent(selectedSkill.name)}+tutorial+roadmap`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
            >
              <span>Explore Tutorials</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => setSelectedSkill(null)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
