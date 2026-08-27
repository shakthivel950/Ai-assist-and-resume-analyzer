import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Target, 
  Clock, 
  ArrowUpRight, 
  Filter, 
  Eye, 
  EyeOff,
  Compass,
  Zap,
  Info,
  X
} from 'lucide-react';
import { SkillItem } from '../../types';

export interface OrbitSkillNode extends SkillItem {
  angle: number;
  userRadius: number;
  reqRadius: number;
  ux: number;
  uy: number;
  rx: number;
  ry: number;
  numericGap: number;
}

interface InteractiveSkillOrbitChartProps {
  skills: SkillItem[];
  targetRoleTitle: string;
  targetRoleScore?: number;
  onSelectSkill?: (skill: SkillItem) => void;
}

export function InteractiveSkillOrbitChart({
  skills = [],
  targetRoleTitle = 'Target Role',
  targetRoleScore = 78,
  onSelectSkill
}: InteractiveSkillOrbitChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const safeSkills = useMemo(() => Array.isArray(skills) ? skills : [], [skills]);

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [showBenchmarkGhosts, setShowBenchmarkGhosts] = useState<boolean>(true);
  const [showConnectingRays, setShowConnectingRays] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'strong' | 'partial' | 'missing'>('all');
  const [activeViewMode, setActiveViewMode] = useState<'orbit' | 'radar' | 'gap'>('orbit');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Extract distinct categories
  const categories = useMemo(() => {
    const set = new Set(safeSkills.map(s => s.category).filter(Boolean));
    return ['all', ...Array.from(set)];
  }, [safeSkills]);

  // Filter skills
  const filteredSkills = useMemo(() => {
    return safeSkills.filter(s => {
      if (!s) return false;
      const matchCat = selectedCategory === 'all' || s.category === selectedCategory;
      const matchStatus = selectedStatus === 'all' || s.status === selectedStatus;
      const matchSearch = !searchQuery.trim() || 
        (s.name && s.name.toLowerCase().includes(searchQuery.toLowerCase())) || 
        (s.category && s.category.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchStatus && matchSearch;
    });
  }, [safeSkills, selectedCategory, selectedStatus, searchQuery]);

  // Orbit parameters state stored in ref for uninterrupted continuous requestAnimationFrame loop
  const orbitalAnglesRef = useRef<Map<string, number>>(new Map());

  // Initialize angles
  useEffect(() => {
    safeSkills.forEach((s, idx) => {
      if (s && s.id && !orbitalAnglesRef.current.has(s.id)) {
        orbitalAnglesRef.current.set(s.id, (idx * (2 * Math.PI / Math.max(1, safeSkills.length))));
      }
    });
  }, [safeSkills]);

  // Category Color Palette
  const categoryColors: Record<string, string> = {
    'Frontend': '#38bdf8', // Cyan/Sky
    'Backend': '#818cf8',  // Indigo
    'Database': '#34d399', // Emerald
    'DevOps & Cloud': '#f472b6', // Pink
    'DevOps': '#f472b6',
    'Cloud': '#f472b6',
    'AI & Data': '#fbbf24', // Amber
    'Architecture': '#a78bfa', // Purple
    'Testing': '#4ade80',  // Green
    'Core': '#60a5fa'      // Blue
  };

  const getCategoryColor = (cat: string) => {
    for (const [key, col] of Object.entries(categoryColors)) {
      if (cat.toLowerCase().includes(key.toLowerCase())) return col;
    }
    return '#38bdf8';
  };

  const getStatusColor = (status: string) => {
    if (status === 'strong') return '#10b981'; // emerald
    if (status === 'partial') return '#f59e0b'; // amber
    return '#f43f5e'; // rose
  };

  // D3 Render and Animation Loop
  useEffect(() => {
    const container = containerRef.current;
    const svgEl = svgRef.current;
    if (!container || !svgEl) return;

    let width = container.clientWidth || 800;
    let height = Math.max(560, Math.min(680, window.innerHeight * 0.7));

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove(); // Clear previous render

    svg
      .attr('width', '100%')
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`);

    // Create defs for gradients and glow filters
    const defs = svg.append('defs');

    // Glow Filter
    const filter = defs.append('filter')
      .attr('id', 'orbit-glow')
      .attr('x', '-50%')
      .attr('y', '-50%')
      .attr('width', '200%')
      .attr('height', '200%');
    
    filter.append('feGaussianBlur')
      .attr('stdDeviation', '4')
      .attr('result', 'coloredBlur');
    
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Sun Core Radial Gradient
    const sunGrad = defs.append('radialGradient')
      .attr('id', 'sun-gradient')
      .attr('cx', '50%')
      .attr('cy', '50%')
      .attr('r', '50%');
    sunGrad.append('stop').attr('offset', '0%').attr('stop-color', '#60a5fa').attr('stop-opacity', '1');
    sunGrad.append('stop').attr('offset', '70%').attr('stop-color', '#2563eb').attr('stop-opacity', '0.85');
    sunGrad.append('stop').attr('offset', '100%').attr('stop-color', '#1e1b4b').attr('stop-opacity', '0.2');

    // Strong Ring Gradient
    const strongGrad = defs.append('radialGradient').attr('id', 'strong-ring-grad');
    strongGrad.append('stop').attr('offset', '90%').attr('stop-color', '#10b981').attr('stop-opacity', '0.15');
    strongGrad.append('stop').attr('offset', '100%').attr('stop-color', '#10b981').attr('stop-opacity', '0.4');

    // Root Group with D3 Zoom
    const rootG = svg.append('g').attr('class', 'orbit-root-group');

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3.5])
      .on('zoom', (event) => {
        rootG.attr('transform', event.transform);
      });

    svg.call(zoom);
    zoomBehaviorRef.current = zoom;

    // Center coordinates
    const centerX = width / 2;
    const centerY = height / 2;

    // Radii bounds
    const maxRadius = Math.min(width, height) * 0.44;
    const minRadius = 65;

    // Orbit Ring Scales
    // Competency tiers:
    // Inner Orbit: Mastered / Strong (userLevel 80 - 100) -> radius: 100 to 145
    // Middle Orbit: In Progress / Partial (userLevel 45 - 79) -> radius: 160 to 220
    // Outer Orbit: Gap / Missing (userLevel 0 - 44) -> radius: 235 to maxRadius
    const radiusScale = d3.scaleLinear()
      .domain([100, 0]) // 100% user level is closest to sun (core mastered), 0% is outer edge (gap)
      .range([minRadius + 40, maxRadius]);

    const reqRadiusScale = d3.scaleLinear()
      .domain([100, 0])
      .range([minRadius + 40, maxRadius]);

    // Draw background orbital coordinate grid
    const gridG = rootG.append('g').attr('class', 'orbit-grid-group');

    // Concentric Orbit Benchmark Rings
    const orbitTiers = [
      { label: 'Inner Core: Mastered (80-100%)', level: 90, color: '#10b981', dash: '3,3', opacity: 0.35 },
      { label: 'Mid Orbit: Developing (50-79%)', level: 65, color: '#f59e0b', dash: '4,4', opacity: 0.25 },
      { label: 'Outer Orbit: Skill Gap (0-49%)', level: 25, color: '#f43f5e', dash: '5,5', opacity: 0.2 },
    ];

    orbitTiers.forEach((tier) => {
      const r = radiusScale(tier.level);
      
      // Orbit Path Ring
      gridG.append('circle')
        .attr('cx', centerX)
        .attr('cy', centerY)
        .attr('r', r)
        .attr('fill', 'none')
        .attr('stroke', tier.color)
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', tier.dash)
        .attr('opacity', tier.opacity);

      // Orbit Tier Label
      gridG.append('text')
        .attr('x', centerX)
        .attr('y', centerY - r - 4)
        .attr('text-anchor', 'middle')
        .attr('fill', tier.color)
        .attr('font-size', '9.5px')
        .attr('font-weight', '600')
        .attr('opacity', 0.65)
        .text(tier.label);
    });

    // 8 Radial Spokes (Guides)
    const spokeCount = 12;
    for (let i = 0; i < spokeCount; i++) {
      const angle = (i * 2 * Math.PI) / spokeCount;
      const x2 = centerX + Math.cos(angle) * maxRadius;
      const y2 = centerY + Math.sin(angle) * maxRadius;

      gridG.append('line')
        .attr('x1', centerX)
        .attr('y1', centerY)
        .attr('x2', x2)
        .attr('y2', y2)
        .attr('stroke', '#334155')
        .attr('stroke-width', 0.6)
        .attr('stroke-dasharray', '2,4')
        .attr('opacity', 0.3);
    }

    // Dynamic Connections & Benchmark Rays Group
    const raysG = rootG.append('g').attr('class', 'orbit-rays-group');

    // Central Sun / Target Role Hub
    const sunG = rootG.append('g')
      .attr('class', 'center-sun-group')
      .attr('transform', `translate(${centerX}, ${centerY})`)
      .style('cursor', 'pointer');

    // Outer pulsating halo
    const sunPulse = sunG.append('circle')
      .attr('r', minRadius + 14)
      .attr('fill', '#38bdf8')
      .attr('opacity', 0.12);

    // Inner glowing core
    sunG.append('circle')
      .attr('r', minRadius)
      .attr('fill', 'url(#sun-gradient)')
      .attr('stroke', '#60a5fa')
      .attr('stroke-width', 2)
      .attr('filter', 'url(#orbit-glow)');

    // Central Sun Text
    sunG.append('text')
      .attr('text-anchor', 'middle')
      .attr('y', -12)
      .attr('fill', '#ffffff')
      .attr('font-size', '11px')
      .attr('font-weight', '800')
      .text('TARGET ROLE');

    sunG.append('text')
      .attr('text-anchor', 'middle')
      .attr('y', 4)
      .attr('fill', '#93c5fd')
      .attr('font-size', '10px')
      .attr('font-weight', '700')
      .text(targetRoleTitle.length > 18 ? targetRoleTitle.slice(0, 16) + '...' : targetRoleTitle);

    sunG.append('text')
      .attr('text-anchor', 'middle')
      .attr('y', 19)
      .attr('fill', '#34d399')
      .attr('font-size', '12px')
      .attr('font-weight', '900')
      .text(`${targetRoleScore}% READY`);

    // Skill Nodes Group
    const nodesG = rootG.append('g').attr('class', 'orbit-nodes-group');

    // Animate Nodes using D3 + requestAnimationFrame
    let lastTimestamp = performance.now();

    const renderPositions = () => {
      const currentTimestamp = performance.now();
      const delta = (currentTimestamp - lastTimestamp) / 1000;
      lastTimestamp = currentTimestamp;

      // Update angles if playing
      if (isPlaying && activeViewMode === 'orbit') {
        filteredSkills.forEach((skill) => {
          const currentAngle = orbitalAnglesRef.current.get(skill.id) || 0;
          // Outer planets rotate slower according to radius (Kepler-like aesthetic)
          const r = radiusScale(skill.userLevel);
          const orbitalSpeed = (0.35 / Math.sqrt(r / 70)) * speedMultiplier;
          orbitalAnglesRef.current.set(skill.id, currentAngle + orbitalSpeed * delta);
        });
      }

      // Calculate node coordinates
      const nodesData = filteredSkills.map((skill, idx) => {
        let angle = orbitalAnglesRef.current.get(skill.id) || (idx * (2 * Math.PI / filteredSkills.length));
        
        // In radar mode, distribute evenly around circle by index
        if (activeViewMode === 'radar') {
          angle = (idx * 2 * Math.PI) / (filteredSkills.length || 1);
        } else if (activeViewMode === 'gap') {
          // Sort radially by gap delta
          const gapDelta = skill.requiredLevel - skill.userLevel;
          angle = (idx * 2 * Math.PI) / (filteredSkills.length || 1);
        }

        const userRadius = radiusScale(skill.userLevel);
        const reqRadius = reqRadiusScale(skill.requiredLevel);

        const ux = centerX + Math.cos(angle) * userRadius;
        const uy = centerY + Math.sin(angle) * userRadius;

        const rx = centerX + Math.cos(angle) * reqRadius;
        const ry = centerY + Math.sin(angle) * reqRadius;

        const numericGap = skill.requiredLevel - skill.userLevel;

        return {
          ...skill,
          angle,
          userRadius,
          reqRadius,
          ux,
          uy,
          rx,
          ry,
          numericGap
        };
      });

      // Render Rays / Benchmark connectors
      raysG.selectAll('*').remove();

      if (showConnectingRays || showBenchmarkGhosts) {
        nodesData.forEach(d => {
          const isHovered = hoveredSkill?.id === d.id;
          const isSelected = selectedSkill?.id === d.id;

          // Benchmark Delta Ray between user node and required benchmark target
          if (showConnectingRays && Math.abs(d.numericGap) > 3) {
            raysG.append('line')
              .attr('x1', d.ux)
              .attr('y1', d.uy)
              .attr('x2', d.rx)
              .attr('y2', d.ry)
              .attr('stroke', d.numericGap > 0 ? '#f43f5e' : '#10b981')
              .attr('stroke-width', isHovered || isSelected ? 2 : 1)
              .attr('stroke-dasharray', '2,3')
              .attr('opacity', isHovered || isSelected ? 0.9 : 0.4);
          }

          // Benchmark Target Ghost Ring Node
          if (showBenchmarkGhosts) {
            raysG.append('circle')
              .attr('cx', d.rx)
              .attr('cy', d.ry)
              .attr('r', isHovered || isSelected ? 5.5 : 3.5)
              .attr('fill', 'none')
              .attr('stroke', getCategoryColor(d.category))
              .attr('stroke-width', 1.5)
              .attr('stroke-dasharray', '2,2')
              .attr('opacity', isHovered || isSelected ? 0.9 : 0.45);
          }
        });
      }

      // Render Skill Candidate Nodes
      const nodeSelection = nodesG.selectAll<SVGGElement, OrbitSkillNode>('g.skill-satellite')
        .data(nodesData as OrbitSkillNode[], (d) => (d as OrbitSkillNode).id);

      nodeSelection.exit().remove();

      const nodeEnter = nodeSelection.enter()
        .append('g')
        .attr('class', 'skill-satellite')
        .style('cursor', 'pointer')
        .on('mouseenter', (event: MouseEvent, d: OrbitSkillNode) => {
          setHoveredSkill(d);
          d3.select(event.currentTarget as SVGGElement).select('.node-halo').transition().duration(200).attr('r', 18).attr('opacity', 0.4);
        })
        .on('mouseleave', (event: MouseEvent) => {
          setHoveredSkill(null);
          d3.select(event.currentTarget as SVGGElement).select('.node-halo').transition().duration(200).attr('r', 12).attr('opacity', 0.15);
        })
        .on('click', (_event: MouseEvent, d: OrbitSkillNode) => {
          setSelectedSkill(d);
          if (onSelectSkill) onSelectSkill(d);
        });

      // Halo
      nodeEnter.append('circle')
        .attr('class', 'node-halo')
        .attr('r', 13)
        .attr('fill', (d: OrbitSkillNode) => getCategoryColor(d.category))
        .attr('opacity', 0.15);

      // Core Node Circle
      nodeEnter.append('circle')
        .attr('class', 'node-core')
        .attr('r', (d: OrbitSkillNode) => (d.importance === 'critical' ? 8.5 : 6.5))
        .attr('fill', (d: OrbitSkillNode) => getStatusColor(d.status))
        .attr('stroke', '#ffffff')
        .attr('stroke-width', 1.5)
        .attr('filter', 'url(#orbit-glow)');

      // Label Tag
      const labelG = nodeEnter.append('g').attr('class', 'node-label-group');

      labelG.append('rect')
        .attr('class', 'label-bg')
        .attr('x', 10)
        .attr('y', -9)
        .attr('height', 16)
        .attr('rx', 4)
        .attr('fill', '#090d16')
        .attr('stroke', '#334155')
        .attr('stroke-width', 0.7)
        .attr('opacity', 0.85);

      labelG.append('text')
        .attr('class', 'label-text')
        .attr('x', 14)
        .attr('y', 3)
        .attr('fill', '#e2e8f0')
        .attr('font-size', '9px')
        .attr('font-weight', '600')
        .text((d: OrbitSkillNode) => d.name);

      // Merge and Update Coordinates
      const nodeUpdate = nodeEnter.merge(nodeSelection);

      nodeUpdate.attr('transform', (d: OrbitSkillNode) => `translate(${d.ux}, ${d.uy})`);

      // Adjust label width dynamically based on text
      nodeUpdate.each(function(d: OrbitSkillNode) {
        const g = d3.select(this);
        const textNode = g.select<SVGTextElement>('.label-text').node();
        if (textNode) {
          const bbox = textNode.getComputedTextLength();
          g.select('.label-bg').attr('width', bbox + 8);
        }

        const isHovered = hoveredSkill?.id === d.id;
        const isSelected = selectedSkill?.id === d.id;

        g.select('.node-core')
          .attr('r', isHovered || isSelected ? 9.5 : (d.importance === 'critical' ? 7.5 : 6))
          .attr('stroke', isHovered || isSelected ? '#38bdf8' : '#ffffff')
          .attr('stroke-width', isHovered || isSelected ? 2.5 : 1.5);
      });

      animationFrameRef.current = requestAnimationFrame(renderPositions);
    };

    // Trigger animation loop
    animationFrameRef.current = requestAnimationFrame(renderPositions);

    // Initial gentle scale entrance
    rootG
      .attr('opacity', 0)
      .attr('transform', `scale(0.9) translate(${width * 0.05}, ${height * 0.05})`)
      .transition()
      .duration(800)
      .ease(d3.easeCubicOut)
      .attr('opacity', 1)
      .attr('transform', 'scale(1) translate(0, 0)');

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [
    filteredSkills, 
    isPlaying, 
    speedMultiplier, 
    showBenchmarkGhosts, 
    showConnectingRays, 
    activeViewMode, 
    targetRoleTitle, 
    targetRoleScore, 
    hoveredSkill, 
    selectedSkill
  ]);

  // Zoom Helpers
  const handleZoom = (delta: number) => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.transition().duration(350).call(zoomBehaviorRef.current.scaleBy, delta);
  };

  const handleResetZoom = () => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.transition().duration(500).call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full rounded-3xl bg-[#070913]/95 border border-cyan-500/30 p-4 sm:p-6 shadow-2xl overflow-hidden backdrop-blur-2xl"
    >
      {/* Top Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 relative z-20">
        {/* Left: View Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/5 border border-white/10">
          <button
            id="orbit-mode-orbit-btn"
            onClick={() => setActiveViewMode('orbit')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeViewMode === 'orbit'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Solar Orbit</span>
          </button>

          <button
            id="orbit-mode-radar-btn"
            onClick={() => setActiveViewMode('radar')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeViewMode === 'radar'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Polar Radar</span>
          </button>

          <button
            id="orbit-mode-gap-btn"
            onClick={() => setActiveViewMode('gap')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeViewMode === 'gap'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Gap Vector</span>
          </button>
        </div>

        {/* Center: Search / Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                selectedStatus === 'all' ? 'bg-white/20 text-white font-bold' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              All ({skills.length})
            </button>
            <button
              onClick={() => setSelectedStatus('strong')}
              className={`px-2 py-1 rounded-lg font-medium transition-all flex items-center gap-1 ${
                selectedStatus === 'strong' ? 'bg-emerald-500/30 text-emerald-300 font-bold' : 'text-emerald-400 hover:text-emerald-300'
              }`}
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>Ready</span>
            </button>
            <button
              onClick={() => setSelectedStatus('partial')}
              className={`px-2 py-1 rounded-lg font-medium transition-all flex items-center gap-1 ${
                selectedStatus === 'partial' ? 'bg-amber-500/30 text-amber-300 font-bold' : 'text-amber-400 hover:text-amber-300'
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Partial</span>
            </button>
            <button
              onClick={() => setSelectedStatus('missing')}
              className={`px-2 py-1 rounded-lg font-medium transition-all flex items-center gap-1 ${
                selectedStatus === 'missing' ? 'bg-rose-500/30 text-rose-300 font-bold' : 'text-rose-400 hover:text-rose-300'
              }`}
            >
              <XCircle className="w-3 h-3" />
              <span>Gap</span>
            </button>
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white/5 border border-white/10 text-gray-200 text-xs rounded-xl px-2.5 py-1.5 outline-none focus:border-cyan-400 cursor-pointer"
          >
            {categories.map(cat => (
              <option key={cat} value={cat} className="bg-slate-900 text-white">
                {cat === 'all' ? 'All Domains' : cat}
              </option>
            ))}
          </select>
        </div>

        {/* Right: Orbit Animation & Zoom Controls */}
        <div className="flex items-center gap-2">
          {/* Play / Pause Rotation */}
          <button
            id="toggle-orbit-play-btn"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-cyan-300 border border-white/10 transition-colors"
            title={isPlaying ? 'Pause orbital rotation' : 'Resume orbital rotation'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Speed Toggle */}
          <button
            onClick={() => setSpeedMultiplier(s => (s === 1 ? 2 : s === 2 ? 0.5 : 1))}
            className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-cyan-300 border border-white/10 transition-colors"
            title="Adjust rotation velocity"
          >
            {speedMultiplier}x
          </button>

          {/* Benchmark Guides Toggle */}
          <button
            onClick={() => setShowBenchmarkGhosts(!showBenchmarkGhosts)}
            className={`p-2 rounded-xl border transition-colors ${
              showBenchmarkGhosts ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-white/5 text-gray-400 border-white/10'
            }`}
            title="Toggle Target Benchmark Ghost Nodes"
          >
            <Target className="w-4 h-4" />
          </button>

          {/* Connecting Gap Rays Toggle */}
          <button
            onClick={() => setShowConnectingRays(!showConnectingRays)}
            className={`p-2 rounded-xl border transition-colors ${
              showConnectingRays ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' : 'bg-white/5 text-gray-400 border-white/10'
            }`}
            title="Toggle Gap Connecting Vectors"
          >
            <Zap className="w-4 h-4" />
          </button>

          {/* Zoom Buttons */}
          <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-xl border border-white/10">
            <button
              onClick={() => handleZoom(1.25)}
              className="p-1.5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleZoom(0.8)}
              className="p-1.5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-1.5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white"
              title="Reset Viewport"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main SVG Visualization Canvas */}
      <div className="relative w-full h-[580px] select-none">
        <svg 
          ref={svgRef} 
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Live Hover Tooltip Popover */}
        {hoveredSkill && (
          <div 
            className="absolute top-4 left-4 z-30 pointer-events-none p-3.5 rounded-2xl bg-slate-950/90 border border-cyan-500/50 shadow-2xl backdrop-blur-xl max-w-xs animate-fade-in text-xs space-y-2"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 px-1.5 py-0.5 rounded bg-white/10">
                  {hoveredSkill.category}
                </span>
                <h4 className="text-sm font-bold text-white mt-1">{hoveredSkill.name}</h4>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                hoveredSkill.status === 'strong' 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                  : hoveredSkill.status === 'partial'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              }`}>
                {hoveredSkill.status.toUpperCase()}
              </span>
            </div>

            <div className="space-y-1.5 pt-1 border-t border-white/10">
              <div className="flex justify-between text-gray-300">
                <span>Current Competency:</span>
                <strong className="text-cyan-300">{hoveredSkill.userLevel}%</strong>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Job Benchmark:</span>
                <strong className="text-white">{hoveredSkill.requiredLevel}%</strong>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Gap Delta:</span>
                <span className={`inline-flex items-center gap-1 font-bold ${hoveredSkill.requiredLevel - hoveredSkill.userLevel > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {hoveredSkill.requiredLevel - hoveredSkill.userLevel > 0 ? (
                    `-${hoveredSkill.requiredLevel - hoveredSkill.userLevel}% Deficit`
                  ) : (
                    <>
                      <span>Target Met</span>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    </>
                  )}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 italic line-clamp-2">
              {hoveredSkill.description}
            </p>
          </div>
        )}

        {/* Legend Overlay at Bottom Left */}
        <div className="absolute bottom-3 left-3 z-20 p-3 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md text-[11px] text-gray-300 space-y-1.5">
          <div className="font-bold text-white text-xs flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Orbit Competency Hierarchy</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span>Mastered (80%+)</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
              <span>Developing (50-79%)</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
              <span>Skill Gap (0-49%)</span>
            </span>
          </div>
          <div className="flex items-center gap-2 pt-1 border-t border-white/10 text-[10px] text-gray-400">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full border border-dashed border-cyan-400 inline-block" />
              <span>Target Benchmark Ring</span>
            </span>
            <span>•</span>
            <span>Rays: Gap Delta Distance</span>
          </div>
        </div>

        {/* Interactive Selected Skill Card Drawer at Bottom Right */}
        {selectedSkill && (
          <div className="absolute bottom-3 right-3 z-30 p-4 rounded-3xl bg-slate-950/95 border border-cyan-500/60 shadow-2xl backdrop-blur-2xl max-w-sm text-xs space-y-3 animate-fade-in">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-cyan-400 tracking-wider">
                  Inspected Competency
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">{selectedSkill.name}</h3>
                <span className="text-[11px] text-gray-400">{selectedSkill.category} Domain</span>
              </div>
              <button
                onClick={() => setSelectedSkill(null)}
                className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                title="Close drawer"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Benchmark Level Progress Comparison */}
            <div className="space-y-2 p-3 rounded-2xl bg-white/5 border border-white/10">
              <div>
                <div className="flex justify-between text-gray-300 text-[11px] mb-1">
                  <span>Your Verified Level</span>
                  <span className="font-bold text-cyan-300">{selectedSkill.userLevel}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${selectedSkill.userLevel}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-gray-400 text-[11px] mb-1">
                  <span>Required Industry Benchmark</span>
                  <span className="font-bold text-white">{selectedSkill.requiredLevel}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-300 rounded-full" style={{ width: `${selectedSkill.requiredLevel}%` }} />
                </div>
              </div>
            </div>

            <p className="text-gray-300 text-[11px] leading-relaxed">
              {selectedSkill.description}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px]">
              <span className="text-gray-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                {selectedSkill.learningTimeWeeks > 0 ? `${selectedSkill.learningTimeWeeks} wks to bridge` : 'Proficient'}
              </span>

              <span className={`font-bold capitalize ${
                selectedSkill.importance === 'critical' ? 'text-rose-400' : 'text-cyan-300'
              }`}>
                {selectedSkill.importance} Priority
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
