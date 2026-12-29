import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FLOORS_ORDER, RAW_ITEMS, CROSS_FLOOR_REFS, InspectionItem } from '../data/mrcccData';
import { Search, RotateCcw, Layers, ZoomIn, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';

const PRIORITY_CONFIG = {
  P1: { label: 'Prioritas 1 (Kritis)', hex: 0xef4444, css: '#ef4444', badge: 'bg-red-500/20 text-red-300 border-red-500/40', dot: 'bg-red-500 shadow-[0_0_8px_#ef4444]' },
  P2: { label: 'Prioritas 2 (Menengah)', hex: 0xf59e0b, css: '#f59e0b', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40', dot: 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' },
  P3: { label: 'Prioritas 3 (Standar)', hex: 0x10b981, css: '#10b981', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40', dot: 'bg-emerald-500 shadow-[0_0_8px_#10b981]' },
  NORMAL: { label: 'Normal / Tanpa Item', hex: 0x334155, css: '#334155', badge: 'bg-slate-700/50 text-slate-300 border-slate-600/50', dot: 'bg-slate-500' }
};

export default function Building3DView() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFloor, setSelectedFloor] = useState<string | null>(null);
  const [hoveredFloor, setHoveredFloor] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentFilter, setCurrentFilter] = useState<string>('all');
  const [explodeFactor, setExplodeFactor] = useState<number>(0);
  const [checkedState, setCheckedState] = useState<Record<number, boolean>>({});
  const [tooltipData, setTooltipData] = useState<{ floor: string; title: string; sub: string; x: number; y: number } | null>(null);

  const floorDataMap = useRef<Record<string, { floor: string; items: InspectionItem[]; highest: 'P1' | 'P2' | 'P3' | 'NORMAL' }>>({});

  useEffect(() => {
    FLOORS_ORDER.forEach(f => {
      const items = RAW_ITEMS.filter(i => i.floor === f);
      let highest: 'P1' | 'P2' | 'P3' | 'NORMAL' = 'NORMAL';
      if (items.some(i => i.priority === 'P1')) highest = 'P1';
      else if (items.some(i => i.priority === 'P2')) highest = 'P2';
      else if (items.some(i => i.priority === 'P3')) highest = 'P3';
      floorDataMap.current[f] = { floor: f, items, highest };
    });

    try {
      const saved = localStorage.getItem('mrccc_checklist_v2');
      if (saved) setCheckedState(JSON.parse(saved));
    } catch (e) {}
  }, []);

  const saveChecklist = (newState: Record<number, boolean>) => {
    setCheckedState(newState);
    try {
      localStorage.setItem('mrccc_checklist_v2', JSON.stringify(newState));
    } catch (e) {}
  };

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const floorObjectsRef = useRef<Array<{ floor: string; group: THREE.Group; mesh: THREE.Mesh; edge: THREE.LineSegments; core: THREE.Mesh | null; labelSprite: THREE.Sprite; baseY: number; index: number; highest: string }>>([]);
  const pickableMeshesRef = useRef<THREE.Mesh[]>([]);
  const camAnimRef = useRef<{ startPos: THREE.Vector3; endPos: THREE.Vector3; startTarget: THREE.Vector3; endTarget: THREE.Vector3; t: number } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070b14);
    scene.fog = new THREE.FogExp2(0x070b14, 0.0085);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 400);
    camera.position.set(42, 34, 52);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxDistance = 160;
    controls.minDistance = 12;
    controls.maxPolarAngle = Math.PI / 2 - 0.02;
    controls.target.set(0, 22, 0);
    controlsRef.current = controls;

    const ambientLight = new THREE.AmbientLight(0xcbd5e1, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.3);
    keyLight.position.set(45, 70, 40);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
    rimLight.position.set(-40, 35, -45);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(120, 40, 0x1e3a5f, 0x0f172a);
    grid.position.y = -0.2;
    scene.add(grid);

    const baseGeo = new THREE.CylinderGeometry(16, 17.5, 0.6, 32);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7, metalness: 0.3 });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -0.35;
    scene.add(baseMesh);

    const buildingGroup = new THREE.Group();
    scene.add(buildingGroup);

    const BASE_SPACING = 1.38;
    const SLAB_HEIGHT = 0.72;
    const floorObjects: typeof floorObjectsRef.current = [];
    const pickableMeshes: THREE.Mesh[] = [];

    function createLabelSprite(text: string, colorHex: string) {
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = colorHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        const x = 8, y = 8, w = 144, h = 48, r = 12;
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 28px Inter, sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`Lt ${text}`, 80, 33);
      }
      const texture = new THREE.CanvasTexture(canvas);
      const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(3.4, 1.35, 1);
      return sprite;
    }

    FLOORS_ORDER.forEach((floorName, idx) => {
      const fData = floorDataMap.current[floorName];
      const pCfg = PRIORITY_CONFIG[fData.highest];
      const isPodium = idx <= 3;
      const w = isPodium ? 16.5 : (idx >= 28 ? 11.2 : 12.6);
      const d = isPodium ? 11.5 : (idx >= 28 ? 8.2 : 9.2);

      const group = new THREE.Group();
      const baseY = idx * BASE_SPACING + 0.8;
      group.position.y = baseY;

      const slabGeo = new THREE.BoxGeometry(w, SLAB_HEIGHT, d);
      const slabMat = new THREE.MeshPhysicalMaterial({
        color: pCfg.hex,
        emissive: pCfg.hex,
        emissiveIntensity: fData.highest === 'NORMAL' ? 0.08 : 0.35,
        transparent: true,
        opacity: fData.highest === 'NORMAL' ? 0.28 : 0.58,
        roughness: 0.25,
        metalness: 0.2,
        clearcoat: 0.6
      });
      const mesh = new THREE.Mesh(slabGeo, slabMat);
      mesh.userData = { floor: floorName };
      group.add(mesh);
      pickableMeshes.push(mesh);

      const edgesGeo = new THREE.EdgesGeometry(slabGeo);
      const edgeMat = new THREE.LineBasicMaterial({ color: pCfg.hex, transparent: true, opacity: fData.highest === 'NORMAL' ? 0.45 : 0.9 });
      const edge = new THREE.LineSegments(edgesGeo, edgeMat);
      group.add(edge);

      let core: THREE.Mesh | null = null;
      if (fData.highest !== 'NORMAL') {
        const coreGeo = new THREE.BoxGeometry(w * 0.48, SLAB_HEIGHT * 0.48, d * 0.48);
        const coreMat = new THREE.MeshBasicMaterial({ color: pCfg.hex, transparent: true, opacity: 0.45 });
        core = new THREE.Mesh(coreGeo, coreMat);
        group.add(core);
      }

      const labelSprite = createLabelSprite(floorName, pCfg.css);
      labelSprite.position.set(w / 2 + 2.3, 0, d / 2 - 0.5);
      group.add(labelSprite);

      buildingGroup.add(group);
      floorObjects.push({ floor: floorName, group, mesh, edge, core, labelSprite, baseY, index: idx, highest: fData.highest });
    });

    floorObjectsRef.current = floorObjects;
    pickableMeshesRef.current = pickableMeshes;

    const shaftGeo = new THREE.BoxGeometry(3.2, FLOORS_ORDER.length * BASE_SPACING, 2.6);
    const shaftMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.06, wireframe: true });
    const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
    shaftMesh.name = 'shaftMesh';
    shaftMesh.position.y = (FLOORS_ORDER.length * BASE_SPACING) / 2;
    buildingGroup.add(shaftMesh);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      floorObjects.forEach((obj) => {
        const isSel = selectedFloor === obj.floor;
        const targetY = obj.baseY * (1 + explodeFactor * 0.9) + (isSel ? 0.35 : 0);
        obj.group.position.y += (targetY - obj.group.position.y) * 0.12;

        const targetScale = isSel ? 1.07 : (hoveredFloor === obj.floor ? 1.035 : 1.0);
        obj.group.scale.x += (targetScale - obj.group.scale.x) * 0.14;
        obj.group.scale.z += (targetScale - obj.group.scale.z) * 0.14;

        if (obj.core && obj.highest === 'P1') {
          (obj.core.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(elapsed * 3 + obj.index) * 0.18;
        }
      });

      if (shaftMesh) {
        shaftMesh.scale.y = 1 + explodeFactor * 0.9;
        shaftMesh.position.y = (FLOORS_ORDER.length * BASE_SPACING * (1 + explodeFactor * 0.9)) / 2;
      }

      if (camAnimRef.current) {
        camAnimRef.current.t += 0.045;
        const ease = 1 - Math.pow(1 - Math.min(camAnimRef.current.t, 1), 3);
        camera.position.lerpVectors(camAnimRef.current.startPos, camAnimRef.current.endPos, ease);
        controls.target.lerpVectors(camAnimRef.current.startTarget, camAnimRef.current.endTarget, ease);
        if (camAnimRef.current.t >= 1) camAnimRef.current = null;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (containerRef.current) containerRef.current.innerHTML = '';
    };
  }, []);

  const raycaster = useRef(new THREE.Raycaster());
  const mouse = useRef(new THREE.Vector2());
  const pointerDownPos = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!rendererRef.current || !cameraRef.current || !sceneRef.current) return;
    const rect = rendererRef.current.domElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouse.current.x = (x / rect.width) * 2 - 1;
    mouse.current.y = -(y / rect.height) * 2 + 1;

    raycaster.current.setFromCamera(mouse.current, cameraRef.current);
    const hits = raycaster.current.intersectObjects(pickableMeshesRef.current);

    if (hits.length > 0) {
      const floor = hits[0].object.userData.floor;
      setHoveredFloor(floor);
      const fData = floorDataMap.current[floor];
      const pCfg = PRIORITY_CONFIG[fData.highest];
      setTooltipData({
        floor,
        title: `Lantai ${floor}`,
        sub: `${pCfg.label} • ${fData.items.length} titik`,
        x: e.clientX + 16,
        y: e.clientY - 12
      });
    } else {
      setHoveredFloor(null);
      setTooltipData(null);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const dist = Math.hypot(e.clientX - pointerDownPos.current.x, e.clientY - pointerDownPos.current.y);
    if (dist > 6) return;

    if (!rendererRef.current || !cameraRef.current) return;
    const rect = rendererRef.current.domElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouse.current.x = (x / rect.width) * 2 - 1;
    mouse.current.y = -(y / rect.height) * 2 + 1;

    raycaster.current.setFromCamera(mouse.current, cameraRef.current);
    const hits = raycaster.current.intersectObjects(pickableMeshesRef.current);
    if (hits.length > 0) {
      selectFloor(hits[0].object.userData.floor);
    }
  };

  const selectFloor = (floorName: string) => {
    setSelectedFloor(floorName);
    const obj = floorObjectsRef.current.find(f => f.floor === floorName);
    if (obj && cameraRef.current && controlsRef.current) {
      const targetY = obj.baseY * (1 + explodeFactor * 0.9);
      const startPos = cameraRef.current.position.clone();
      const endPos = new THREE.Vector3(24, targetY + 8, 28);
      const startTarget = controlsRef.current.target.clone();
      const endTarget = new THREE.Vector3(0, targetY, 0);

      camAnimRef.current = { startPos, endPos, startTarget, endTarget, t: 0 };
    }
  };

  const animateCameraToPreset = (preset: 'iso' | 'side' | 'top') => {
    if (!cameraRef.current || !controlsRef.current) return;
    const midY = (FLOORS_ORDER.length * 1.38 * (1 + explodeFactor * 0.9)) / 2;
    const startPos = cameraRef.current.position.clone();
    const startTarget = controlsRef.current.target.clone();
    let endPos = new THREE.Vector3(42, midY + 14, 54);
    const endTarget = new THREE.Vector3(0, midY, 0);

    if (preset === 'side') endPos = new THREE.Vector3(0, midY, 68);
    else if (preset === 'top') endPos = new THREE.Vector3(0, midY * 2 + 45, 8);

    camAnimRef.current = { startPos, endPos, startTarget, endTarget, t: 0 };
  };

  const matchesFilter = (floorObj: { floor: string; data: any }) => {
    const items = floorObj.data.items;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q ||
      `lantai ${floorObj.floor}`.toLowerCase().includes(q) ||
      floorObj.floor.toLowerCase().includes(q) ||
      items.some((i: InspectionItem) =>
        i.area.toLowerCase().includes(q) ||
        i.room.toLowerCase().includes(q) ||
        i.check.toLowerCase().includes(q) ||
        i.action.toLowerCase().includes(q) ||
        i.note.toLowerCase().includes(q)
      );

    if (!matchSearch) return false;
    if (currentFilter === 'all') return true;
    if (['P1', 'P2', 'P3'].includes(currentFilter)) {
      return items.some((i: InspectionItem) => i.priority === currentFilter);
    }
    return items.some((i: InspectionItem) => i.note === currentFilter);
  };

  const filteredFloors = [...floorObjectsRef.current].reverse().map(obj => ({
    ...obj,
    data: floorDataMap.current[obj.floor]
  })).filter(matchesFilter);

  const selectedFloorData = selectedFloor ? floorDataMap.current[selectedFloor] : null;

  return (
    <div className="relative w-full h-[calc(100vh-80px)] mt-[72px] overflow-hidden flex bg-slate-950">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {tooltipData && (
        <div
          style={{ left: tooltipData.x, top: tooltipData.y }}
          className="pointer-events-none fixed z-40 rounded-xl bg-slate-900/90 backdrop-blur-md px-3 py-2 shadow-2xl border border-slate-700 text-xs"
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400"></span>
            <span className="font-bold text-white">{tooltipData.title}</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-0.5">{tooltipData.sub}</p>
        </div>
      )}

      <aside className="absolute top-4 bottom-4 left-4 z-20 w-[300px] sm:w-[320px] rounded-2xl bg-slate-900/85 backdrop-blur-xl border border-slate-700/70 shadow-2xl flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-800 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari area, alat, action..."
              className="w-full rounded-xl bg-slate-950/80 border border-slate-700 pl-9 pr-8 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs">✕</button>
            )}
          </div>

          <div className="flex flex-wrap gap-1">
            {[
              { id: 'all', label: 'Semua' },
              { id: 'P1', label: 'P1 Kritis' },
              { id: 'P2', label: 'P2 Menengah' },
              { id: 'P3', label: 'P3 Standar' },
              { id: 'Utilitas', label: 'Utilitas' },
              { id: 'Non Utilitas', label: 'Non-Utilitas' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setCurrentFilter(f.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                  currentFilter === f.id
                    ? 'bg-sky-500 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-300 border border-slate-700/80 hover:border-slate-500'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-2 flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 bg-slate-950/40">
          <span className="font-semibold uppercase tracking-wider">Navigator Lantai (37 → 1)</span>
          <span>{filteredFloors.length} lantai</span>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {filteredFloors.map(obj => {
            const isSel = selectedFloor === obj.floor;
            const pCfg = PRIORITY_CONFIG[obj.data.highest];
            const itemCount = obj.data.items.length;

            return (
              <button
                key={obj.floor}
                onClick={() => selectFloor(obj.floor)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${
                  isSel
                    ? 'bg-sky-500/20 border-sky-400 shadow-md shadow-sky-950/50'
                    : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${pCfg.dot}`}></span>
                  <div>
                    <div className="text-xs font-bold text-slate-100">Lantai {obj.floor}</div>
                    <div className="text-[10px] text-slate-400">{itemCount > 0 ? `${itemCount} titik pengecekan` : 'Normal'}</div>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${pCfg.badge}`}>
                  {obj.data.highest === 'NORMAL' ? 'Normal' : obj.data.highest}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-slate-900/85 backdrop-blur-xl px-4 py-2.5 border border-slate-700/70 shadow-2xl max-w-[94vw]">
        <div className="flex items-center gap-2.5 pr-3 sm:border-r border-slate-700/70">
          <Layers className="w-4 h-4 text-sky-400" />
          <span className="text-[11px] font-semibold text-slate-300 whitespace-nowrap">Mode Rentang</span>
          <input
            type="range"
            min="0"
            max="100"
            value={explodeFactor * 100}
            onChange={(e) => setExplodeFactor(parseFloat(e.target.value) / 100)}
            className="w-24 sm:w-32 accent-sky-400 cursor-pointer"
          />
          <span className="text-[11px] font-mono text-sky-400 w-8 text-right">{Math.round(explodeFactor * 100)}%</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button onClick={() => animateCameraToPreset('iso')} className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-slate-800 hover:bg-sky-600 text-slate-200 border border-slate-700 transition">Isometrik</button>
          <button onClick={() => animateCameraToPreset('side')} className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-slate-800 hover:bg-sky-600 text-slate-200 border border-slate-700 transition">Samping</button>
          <button onClick={() => animateCameraToPreset('top')} className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-slate-800 hover:bg-sky-600 text-slate-200 border border-slate-700 transition">Atas</button>
          <button
            onClick={() => {
              setSelectedFloor(null);
              setExplodeFactor(0);
              animateCameraToPreset('iso');
            }}
            className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-sky-500/20 hover:bg-sky-500/35 text-sky-300 border border-sky-500/40 transition flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {selectedFloor && selectedFloorData && (
        <aside className="absolute top-4 bottom-4 right-4 z-30 w-[340px] sm:w-[390px] max-w-[94vw] rounded-2xl bg-slate-900/90 backdrop-blur-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-800 bg-slate-950/60">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-extrabold text-white tracking-tight">Lantai {selectedFloor}</h2>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${PRIORITY_CONFIG[selectedFloorData.highest].badge}`}>
                    {PRIORITY_CONFIG[selectedFloorData.highest].label}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedFloorData.items.length > 0 ? `${selectedFloorData.items.length} titik pengecekan aktif` : 'Normal / Tanpa Item'}
                </p>
              </div>
              <button
                onClick={() => setSelectedFloor(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                ✕
              </button>
            </div>

            {selectedFloorData.items.length > 0 && (() => {
              const total = selectedFloorData.items.length;
              const done = selectedFloorData.items.filter(i => !!checkedState[i.no]).length;
              const pct = Math.round((done / total) * 100);
              return (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-slate-300 font-medium">Progres Pengecekan Shift</span>
                    <span className="font-mono font-semibold text-sky-400">{done} / {total} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {selectedFloorData.items.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center">
                <p className="text-xs text-slate-300 font-semibold">Status Lantai: Normal</p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {selectedFloor === '37'
                    ? 'Lantai 37 berfungsi sebagai referensi lokasi Chiller 37 untuk pengecekan dari Lantai 28 (IPD 28) dan Lantai 30 (ICIR).'
                    : 'Tidak terdapat daftar titik inspeksi prioritas yang wajib dicek pada lantai ini.'}
                </p>
              </div>
            ) : (
              selectedFloorData.items.map(item => {
                const isChecked = !!checkedState[item.no];
                const iCfg = PRIORITY_CONFIG[item.priority];
                const refs = CROSS_FLOOR_REFS.filter(r => item.action.includes(r.match) && r.target !== selectedFloor);

                return (
                  <div
                    key={item.no}
                    className={`rounded-xl border p-3 transition ${
                      isChecked ? 'bg-emerald-950/20 border-emerald-500/40' : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          const newState = { ...checkedState, [item.no]: e.target.checked };
                          saveChecklist(newState);
                        }}
                        className="mt-0.5 h-4 w-4 rounded accent-emerald-500 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono text-slate-500">#{item.no}</span>
                          <span className={`text-xs font-bold ${isChecked ? 'line-through text-slate-400' : 'text-white'}`}>{item.area}</span>
                          <span className="text-[11px] text-slate-400">• {item.room}</span>
                        </div>
                        <div className="mt-1.5 text-[11px] space-y-1">
                          <div><span className="text-slate-500">Pengecekan:</span> <span className="text-slate-200 font-medium">{item.check}</span></div>
                          <div className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1">
                            <span className="text-slate-400 text-[10px] uppercase font-semibold">Action:</span>
                            <span className="text-sky-300 font-semibold ml-1">{item.action}</span>
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${iCfg.badge}`}>{item.priority}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                            item.note === 'Utilitas' ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' : 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                          }`}>{item.note}</span>
                          {refs.map((r, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.preventDefault();
                                selectFloor(r.target);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-300 text-[10px] font-semibold transition"
                            >
                              <ExternalLink className="w-3 h-3" /> {r.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </label>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
