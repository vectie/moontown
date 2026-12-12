///|
priv struct GoldenValleyCanvasAgent {
  x : Double
  y : Double
  sprite_path : String
  facing_left : Bool
  bob : Double
  work_color : String
  activity_glyph : String
  activity_label : String
  preview : Bool
  selected : Bool
}

///|
/// Renderer-only state paired with one immutable semantic snapshot. No world
/// generation, persistence ledger, or application Model crosses the Canvas
/// boundary.
priv struct TownCanvasViewState {
  tick : Int32
  weather : EnergyWeather
  hour : Double
  metro_visible : Bool
  selected_place_id : @energy_valley_contract.StableId?
  selected_actor_id : @energy_valley_contract.StableId?
  runtime_agent_interaction_enabled : Bool
  intersection_preview : Bool
  authoring_overlay : Bool
  follow_enabled : Bool
  player_sprite : Int32
  player_idle_position : (Double, Double)?
  player_motion : PlayerMotion?
}

///|
extern "js" fn schedule_golden_valley_canvas(callback : () -> Unit) -> Unit =
  #| callback => {
  #|   if (typeof globalThis.requestAnimationFrame !== "function") return;
  #|   let schedule = globalThis.__moontownGoldenValleyCanvasSchedule;
  #|   if (!schedule) {
  #|     schedule = { raf: 0, pending: null };
  #|     globalThis.__moontownGoldenValleyCanvasSchedule = schedule;
  #|   }
  #|   schedule.pending = callback;
  #|   if (schedule.raf) return;
  #|   schedule.raf = globalThis.requestAnimationFrame(() => {
  #|     if (globalThis.__moontownGoldenValleyCanvasSchedule !== schedule) return;
  #|     schedule.raf = 0;
  #|     const render = schedule.pending;
  #|     schedule.pending = null;
  #|     if (typeof render === "function") render();
  #|   });
  #| }

///|
extern "js" fn browser_stop_golden_valley_canvas() -> Unit =
  #| () => {
  #|   const staticCache = globalThis.__moontownIntersectionStaticCanvas;
  #|   if (staticCache?.canvas) {
  #|     staticCache.canvas.width = 0;
  #|     staticCache.canvas.height = 0;
  #|     staticCache.canvas = null;
  #|     staticCache.context = null;
  #|   }
  #|   delete globalThis.__moontownIntersectionStaticCanvas;
  #|   delete globalThis.__moontownIntersectionFrameBenchmark;
  #|   delete globalThis.__moontownIntersectionWalkerEdges;
  #|   const lifecycle = globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|   if (typeof lifecycle?.stop === "function") {
  #|     lifecycle.stop(true);
  #|     return;
  #|   }
  #|   const schedule = globalThis.__moontownGoldenValleyCanvasSchedule;
  #|   if (schedule?.raf) {
  #|     globalThis.cancelAnimationFrame?.(schedule.raf);
  #|   }
  #|   if (schedule) {
  #|     schedule.raf = 0;
  #|     schedule.pending = null;
  #|   }
  #|   const canvas = globalThis.document?.getElementById(
  #|     "energy-valley-canvas",
  #|   );
  #|   if (canvas) {
  #|     delete canvas.dataset.goldenInput;
  #|     canvas.width = 0;
  #|     canvas.height = 0;
  #|   }
  #|   delete globalThis.__moontownGoldenValleyCanvasSchedule;
  #|   delete globalThis.__moontownGoldenValleyRender;
  #|   delete globalThis.__moontownStopGoldenValleyCanvas;
  #| }

///|
fn stop_golden_valley_canvas() -> Unit {
  browser_stop_golden_valley_canvas()
  golden_release_spring_civic_building_assets()
  golden_valley_clear_canvas_frame()
}

///|
extern "js" fn install_golden_valley_canvas_input(
  render_callback : () -> Unit,
  release_frame_callback : () -> Unit,
  camera_only : Bool,
  tool_input : String,
) -> Unit =
  #| (renderCallback, releaseFrameCallback, cameraOnly, toolInput) => {
  #|   const canvas = globalThis.document?.getElementById("energy-valley-canvas");
  #|   const releaseDragCache = (owner, destroy = false) => {
  #|     const cache = owner?.dragCache;
  #|     const pool = owner?.dragTilePool;
  #|     if (cache?.tiles) {
  #|       for (const entry of cache.tiles) {
  #|         if (!entry?.tile) continue;
  #|         if (destroy) {
  #|           entry.tile.width = 0;
  #|           entry.tile.height = 0;
  #|         } else {
  #|           pool?.push(entry.tile);
  #|         }
  #|         entry.tile = null;
  #|       }
  #|       cache.tiles.length = 0;
  #|     }
  #|     if (destroy && pool) {
  #|       for (const tile of pool) {
  #|         tile.width = 0;
  #|         tile.height = 0;
  #|       }
  #|       pool.length = 0;
  #|     }
  #|     if (owner) owner.dragCache = null;
  #|   };
  #|   if (!canvas) {
  #|     const lifecycle = globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|     if (typeof lifecycle?.stop === "function") lifecycle.stop(true);
  #|     else {
  #|       const schedule = globalThis.__moontownGoldenValleyCanvasSchedule;
  #|       if (schedule?.raf) globalThis.cancelAnimationFrame?.(schedule.raf);
  #|       if (schedule) {
  #|         schedule.raf = 0;
  #|         schedule.pending = null;
  #|       }
  #|       delete globalThis.__moontownGoldenValleyCanvasSchedule;
  #|       delete globalThis.__moontownGoldenValleyRender;
  #|       releaseFrameCallback();
  #|     }
  #|     return;
  #|   }
  #|   let lifecycle = globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|   if (lifecycle && (!lifecycle.running || lifecycle.canvas !== canvas)) {
  #|     // Drawing has already accepted the replacement Canvas frame, so stop
  #|     // the detached owner without clearing that newly accepted authority.
  #|     lifecycle.stop(false);
  #|     lifecycle = null;
  #|   }
  #|   canvas.dataset.townTool = toolInput;
  #|   if (lifecycle) {
  #|     lifecycle.render = renderCallback;
  #|     lifecycle.releaseFrame = releaseFrameCallback;
  #|     lifecycle.cameraOnly = Boolean(cameraOnly);
  #|     // A semantic repaint (road/tree/building/model change) invalidates the
  #|     // short-lived presentation cache. The next drag frame captures the
  #|     // newly accepted world instead of replaying stale pixels.
  #|     releaseDragCache(lifecycle);
  #|     return;
  #|   }
  #|   lifecycle = {
  #|     canvas,
  #|     render: renderCallback,
  #|     releaseFrame: releaseFrameCallback,
  #|     cameraOnly: Boolean(cameraOnly),
  #|     running: true,
  #|     animationRaf: 0,
  #|     transientRafs: new Set(),
  #|     cleanups: [],
  #|     lastPaint: 0,
  #|     interactionRaf: 0,
  #|     pendingCoordinate: null,
  #|     needsFullPaint: false,
  #|     cameraDragging: false,
  #|     dragCache: null,
  #|     dragTilePool: [],
  #|     stop: null,
  #|     invoke: null,
  #|   };
  #|   globalThis.__moontownGoldenValleyCanvasLifecycle = lifecycle;
  #|   const invoke = (reason = "external") => {
  #|     if (globalThis.__moontownGoldenValleyCanvasLifecycle === lifecycle &&
  #|         lifecycle.running) {
  #|       // Texture or district completion may also request a paint while
  #|       // a full-screen viewer owns the surface. Its close repaints once.
  #|       if(globalThis.__moontownStudioOpen)return;
  #|       if(reason==="external" && lifecycle.wheelMotion)return;
  #|       const started = globalThis.performance?.now?.() ?? Date.now();
  #|       lifecycle.paintReason=reason;
  #|       lifecycle.zoomPreview=!!globalThis.__townDisplay?.compact && started < (globalThis.__moontownGoldenValleyCamera?.zoomUntil || 0);
  #|       const cam=globalThis.__moontownGoldenValleyCamera, saved=globalThis.__townWheel?.enter(lifecycle,cam,started,reason);
  #|       try { lifecycle.render?.(); } finally { if(saved)Object.assign(cam,saved); lifecycle.wheelFrame=false; lifecycle.paintReason=null; lifecycle.zoomPreview=false; }
  #|       const finished = globalThis.performance?.now?.() ?? Date.now();
  #|       // Frame cadence is measured start-to-start, not after work completes.
  #|       lifecycle.lastPaint = started;
  #|       const metrics = globalThis.__moontownGoldenValleyRenderBenchmark;
  #|       if (metrics) {
  #|         metrics.invokedFullPaints = (metrics.invokedFullPaints ?? 0) + 1;
  #|         metrics.invokedFullPaintTotalMs =
  #|           (metrics.invokedFullPaintTotalMs ?? 0) + finished - started;
  #|         metrics.invokedFullPaintLastMs = finished - started;
  #|         metrics.invokedFullPaintAverageMs =
  #|           metrics.invokedFullPaintTotalMs / metrics.invokedFullPaints;
  #|         const reasonCount = `${reason}FullPaints`;
  #|         const reasonTotal = `${reason}FullPaintTotalMs`;
  #|         const reasonAverage = `${reason}FullPaintAverageMs`;
  #|         metrics[reasonCount] = (metrics[reasonCount] ?? 0) + 1;
  #|         metrics[reasonTotal] =
  #|           (metrics[reasonTotal] ?? 0) + finished - started;
  #|         metrics[reasonAverage] = metrics[reasonTotal] / metrics[reasonCount];
  #|         if (lifecycle.canvas) {
  #|           lifecycle.canvas.dataset.renderBenchmark = JSON.stringify(metrics);
  #|         }
  #|       }
  #|     }
  #|   };
  #|   lifecycle.invoke = invoke;
  #|   globalThis.__moontownGoldenValleyRender = invoke;
  #|   const stopLifecycle = (
  #|     clearAcceptedFrame = true,
  #|     preservePendingPaint = false,
  #|   ) => {
  #|     if (!lifecycle.running) return;
  #|     lifecycle.running = false;
  #|     globalThis.__townWheel?.release(lifecycle);
  #|     globalThis.__townLandmarkPainter?.trafficLayers?.release?.(lifecycle);
  #|     const schedule = globalThis.__moontownGoldenValleyCanvasSchedule;
  #|     if (!preservePendingPaint) {
  #|       if (schedule?.raf) globalThis.cancelAnimationFrame?.(schedule.raf);
  #|       if (schedule) {
  #|         schedule.raf = 0;
  #|         schedule.pending = null;
  #|       }
  #|     }
  #|     if (lifecycle.animationRaf) {
  #|       globalThis.cancelAnimationFrame?.(lifecycle.animationRaf);
  #|       lifecycle.animationRaf = 0;
  #|     }
  #|     if (lifecycle.interactionRaf) {
  #|       globalThis.cancelAnimationFrame?.(lifecycle.interactionRaf);
  #|       lifecycle.interactionRaf = 0;
  #|     }
  #|     releaseDragCache(lifecycle, true);
  #|     for (const raf of lifecycle.transientRafs) {
  #|       globalThis.cancelAnimationFrame?.(raf);
  #|     }
  #|     lifecycle.transientRafs.clear();
  #|     for (const cleanup of lifecycle.cleanups.splice(0).reverse()) {
  #|       try { cleanup(); } catch (_) {}
  #|     }
  #|     const ownedCanvas = lifecycle.canvas;
  #|     if (ownedCanvas) {
  #|       delete ownedCanvas.dataset.goldenInput;
  #|       ownedCanvas.width = 0;
  #|       ownedCanvas.height = 0;
  #|     }
  #|     const releaseFrame = lifecycle.releaseFrame;
  #|     lifecycle.canvas = null;
  #|     lifecycle.render = null;
  #|     lifecycle.releaseFrame = null;
  #|     lifecycle.invoke = null;
  #|     if (globalThis.__moontownGoldenValleyCanvasLifecycle === lifecycle) {
  #|       delete globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|       if (!preservePendingPaint) {
  #|         delete globalThis.__moontownGoldenValleyCanvasSchedule;
  #|       }
  #|       if (globalThis.__moontownGoldenValleyRender === invoke) {
  #|         delete globalThis.__moontownGoldenValleyRender;
  #|       }
  #|       if (globalThis.__moontownStopGoldenValleyCanvas === stopLifecycle) {
  #|         delete globalThis.__moontownStopGoldenValleyCanvas;
  #|       }
  #|       delete globalThis.__moontownGoldenValleyKeys;
  #|       delete globalThis.__moontownGoldenValleyAnimation;
  #|     }
  #|     if (clearAcceptedFrame) releaseFrame?.();
  #|   };
  #|   lifecycle.stop = stopLifecycle;
  #|   globalThis.__moontownStopGoldenValleyCanvas = stopLifecycle;
  #|   canvas.dataset.goldenInput = "1";
  #|   const viewportWidth = canvas.clientWidth || globalThis.innerWidth || 1280;
  #|   const viewportHeight = canvas.clientHeight || globalThis.innerHeight || 720;
  #|   const civicZoom = viewportWidth < 640
  #|     ? 0.34
  #|     : viewportWidth < 1100 || viewportHeight < 800 ? 0.42 : 0.5;
  #|   globalThis.__moontownGoldenValleyCamera ||= {
  #|     x: 1792, y: 3200, z: civicZoom,
  #|   };
  #|   const camera = globalThis.__moontownGoldenValleyCamera;
  #|   const dragMegaTileMinPx = 256;
  #|   const dragMegaTileBudget = 64;
  #|   const dragSemanticRefreshPx = 96;
  #|   const animationFrameIntervalMs = globalThis.__townDisplay?.compact ? 15 : 33;
  #|   // Migrate only untouched historical overview presets. Deliberate pans
  #|   // and zooms stay intact while new sessions open on seven civic heroes.
  #|   const artVersion = globalThis.__moontownGoldenValleyCameraArtVersion ?? 0;
  #|   const legacyOverview = camera.z <= 0.101 ||
  #|     (artVersion === 2 && Math.abs(camera.z - 0.25) < 0.001);
  #|   if (!camera.livingRoom && artVersion < 3 && legacyOverview &&
  #|       Math.abs(camera.x - 1792) < 0.01 &&
  #|       Math.abs(camera.y - 3200) < 0.01) {
  #|     camera.z = civicZoom;
  #|   }
  #|   globalThis.__moontownGoldenValleyCameraArtVersion = 3;
  #|   let cameraDragging = false;
  #|   let painting = false;
  #|   let moved = false;
  #|   let activePointerId = null;
  #|   let lastX = 0;
  #|   let lastY = 0;
  #|   const benchmark = () =>
  #|     globalThis.__moontownGoldenValleyRenderBenchmark ||= {
  #|       fullPaints: 0,
  #|       fullPaintTotalMs: 0,
  #|       fullPaintMaxMs: 0,
  #|       dragCompositeFrames: 0,
  #|       dragCompositeTotalMs: 0,
  #|       dragCacheCaptures: 0,
  #|       dragCacheRefreshes: 0,
  #|       pointerMoves: 0,
  #|       coordinateUpdates: 0,
  #|     };
  #|   const publishBenchmark = () => {
  #|     const metrics = benchmark();
  #|     metrics.fullPaintAverageMs = metrics.fullPaints > 0
  #|       ? metrics.fullPaintTotalMs / metrics.fullPaints
  #|       : 0;
  #|     metrics.dragCompositeAverageMs = metrics.dragCompositeFrames > 0
  #|       ? metrics.dragCompositeTotalMs / metrics.dragCompositeFrames
  #|       : 0;
  #|     metrics.invokedFullPaintAverageMs = metrics.invokedFullPaints > 0
  #|       ? metrics.invokedFullPaintTotalMs / metrics.invokedFullPaints
  #|       : 0;
  #|     canvas.dataset.renderBenchmark = JSON.stringify(metrics);
  #|   };
  #|   const listen = (target, name, handler, options) => {
  #|     if (typeof target?.addEventListener !== "function") return;
  #|     target.addEventListener(name, handler, options);
  #|     lifecycle.cleanups.push(() => {
  #|       target.removeEventListener?.(name, handler, options);
  #|     });
  #|   };
  #|   const rememberAction = event => {
  #|     const rect = canvas.getBoundingClientRect();
  #|     const x = Math.floor(event.clientX - rect.left);
  #|     const y = Math.floor(canvas.townProjection?.localY(event.clientX-rect.left,event.clientY-rect.top) ?? (event.clientY - rect.top));
  #|     globalThis.__moontownGoldenValleyActionX = x;
  #|     globalThis.__moontownGoldenValleyActionY = y;
  #|   };
  #|   const updateCoordinateReadout = event => {
  #|     const rect = canvas.getBoundingClientRect();
  #|     const localX = event.clientX - rect.left;
  #|     const localY = canvas.townProjection?.localY(localX,event.clientY-rect.top) ?? (event.clientY - rect.top);
  #|     const projectedDifference =
  #|       (localX - rect.width / 2) / camera.z + camera.x;
  #|     const projectedSum =
  #|       (localY - (canvas.townProjection?.h ?? rect.height) / 2) / camera.z + camera.y;
  #|     const worldX = (projectedDifference / 32 + projectedSum / 16) / 2;
  #|     const worldY = (projectedSum / 16 - projectedDifference / 32) / 2;
  #|     const inside = worldX >= 0 && worldX <= 256 &&
  #|       worldY >= 0 && worldY <= 144;
  #|     const xText = inside ? worldX.toFixed(1) : "—";
  #|     const yText = inside ? worldY.toFixed(1) : "—";
  #|     canvas.dataset.worldX = xText;
  #|     canvas.dataset.worldY = yText;
  #|     const root = canvas.closest?.(".energy-valley-golden");
  #|     if (root) {
  #|       root.dataset.energyValleyCoordinateX = xText;
  #|       root.dataset.energyValleyCoordinateY = yText;
  #|     }
  #|     const readout = globalThis.document?.getElementById(
  #|       "energy-valley-coordinate-readout",
  #|     );
  #|     if (readout) readout.textContent = `X ${xText} · Y ${yText}`;
  #|     benchmark().coordinateUpdates += 1;
  #|   };
  #|   const captureDragCache = () => {
  #|     releaseDragCache(lifecycle);
  #|     if(globalThis.__townWheel?.startPan(lifecycle,camera))return;
  #|     const width = canvas.clientWidth || 1;
  #|     const height = canvas.clientHeight || 1;
  #|     const scaleX = canvas.width / width;
  #|     const scaleY = canvas.height / height;
  #|     // 256 CSS-pixel mega tiles keep cache composition bounded (normally
  #|     // 15 tiles at 1280 × 656) without changing semantic world cells.
  #|     const tileSize = Math.max(
  #|       dragMegaTileMinPx,
  #|       Math.ceil(
  #|         Math.sqrt(width * height / dragMegaTileBudget) / 64,
  #|       ) * 64,
  #|     );
  #|     const tiles = [];
  #|     for (let y = 0; y < height; y += tileSize) {
  #|       for (let x = 0; x < width; x += tileSize) {
  #|         const cssWidth = Math.min(tileSize, width - x);
  #|         const cssHeight = Math.min(tileSize, height - y);
  #|         const sourceX = Math.round(x * scaleX);
  #|         const sourceY = Math.round(y * scaleY);
  #|         const sourceWidth = Math.round(cssWidth * scaleX);
  #|         const sourceHeight = Math.round(cssHeight * scaleY);
  #|         const tile = lifecycle.dragTilePool.pop() ??
  #|           globalThis.document.createElement("canvas");
  #|         if (tile.width !== sourceWidth) tile.width = sourceWidth;
  #|         if (tile.height !== sourceHeight) tile.height = sourceHeight;
  #|         tile.getContext("2d")?.drawImage(
  #|           canvas,
  #|           sourceX,
  #|           sourceY,
  #|           sourceWidth,
  #|           sourceHeight,
  #|           0,
  #|           0,
  #|           sourceWidth,
  #|           sourceHeight,
  #|         );
  #|         tiles.push({ tile, x, y, cssWidth, cssHeight });
  #|       }
  #|     }
  #|     lifecycle.dragCache = {
  #|       tiles,
  #|       cameraX: camera.x,
  #|       cameraY: camera.y,
  #|       zoom: camera.z,
  #|       width,
  #|       height,
  #|     };
  #|     benchmark().dragCacheCaptures += 1;
  #|     publishBenchmark();
  #|   };
  #|   const compositeDragCache = () => {
  #|     if(globalThis.__townWheel?.pan(lifecycle,camera))return true;
  #|     const cache = lifecycle.dragCache;
  #|     if (!cache || cache.zoom !== camera.z ||
  #|         cache.width !== canvas.clientWidth ||
  #|         cache.height !== canvas.clientHeight) return false;
  #|     const shiftX = (cache.cameraX - camera.x) * camera.z;
  #|     const shiftY = (cache.cameraY - camera.y) * camera.z + (canvas.townProjection?.shear || 0)*shiftX;
  #|     if (camera.livingRoom) {
  #|       const signs = document.querySelector('.street-destinations');
  #|       if (signs && signs.querySelector('[data-anchored="true"]')) signs.style.transform = `translate(${shiftX}px,${shiftY}px)`;
  #|     }
  #|     // A periodic semantic refresh fills newly exposed edges while still
  #|     // replacing dozens of pointer-triggered full paints with composites.
  #|     if (Math.abs(shiftX) > dragSemanticRefreshPx ||
  #|         Math.abs(shiftY) > dragSemanticRefreshPx) return false;
  #|     const started = globalThis.performance?.now?.() ?? Date.now();
  #|     const context = canvas.getContext("2d");
  #|     if (!context) return false;
  #|     const dpr = canvas.width / Math.max(1, canvas.clientWidth);
  #|     context.setTransform(dpr, 0, 0, dpr, 0, 0);
  #|     context.clearRect(0, 0, cache.width, cache.height);
  #|     context.fillStyle = "#d8e6d5";
  #|     context.fillRect(0, 0, cache.width, cache.height);
  #|     for (const entry of cache.tiles) {
  #|       context.drawImage(
  #|         entry.tile,
  #|         0,
  #|         0,
  #|         entry.tile.width,
  #|         entry.tile.height,
  #|         entry.x + shiftX,
  #|         entry.y + shiftY,
  #|         entry.cssWidth,
  #|         entry.cssHeight,
  #|       );
  #|     }
  #|     const duration =
  #|       (globalThis.performance?.now?.() ?? Date.now()) - started;
  #|     const metrics = benchmark();
  #|     metrics.dragCompositeFrames += 1;
  #|     metrics.dragCompositeTotalMs += duration;
  #|     metrics.dragCompositeLastMs = duration;
  #|     publishBenchmark();
  #|     return true;
  #|   };
  #|   const flushInteractionFrame = () => {
  #|     lifecycle.interactionRaf = 0;
  #|     if (!lifecycle.running) return;
  #|     if (lifecycle.pendingCoordinate) {
  #|       updateCoordinateReadout(lifecycle.pendingCoordinate);
  #|       lifecycle.pendingCoordinate = null;
  #|     }
  #|     if (lifecycle.cameraDragging) {
  #|       if (!compositeDragCache()) {
  #|         invoke("interaction");
  #|         captureDragCache();
  #|         benchmark().dragCacheRefreshes += 1;
  #|         publishBenchmark();
  #|       }
  #|     } else if (lifecycle.needsFullPaint) {
  #|       lifecycle.needsFullPaint = false;
  #|       invoke("interaction");
  #|     }
  #|   };
  #|   const scheduleInteractionFrame = () => {
  #|     if (lifecycle.interactionRaf || !lifecycle.running) return;
  #|     lifecycle.interactionRaf = globalThis.requestAnimationFrame(
  #|       flushInteractionFrame,
  #|     );
  #|   };
  #|   const queueCoordinateReadout = event => {
  #|     lifecycle.pendingCoordinate = {
  #|       clientX: event.clientX,
  #|       clientY: event.clientY,
  #|     };
  #|     scheduleInteractionFrame();
  #|   };
  #|   const fingers = new Map();
  #|   let pinch = null, originX = 0, originY = 0;
  #|   const point = e => ({x:e.clientX, y:e.clientY});
  #|   const pair = () => {
  #|     const [a,b] = fingers.values();
  #|     return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  #|   };
  #|   const limitZoom = z => Math.min(camera.livingRoom ? 12 : 3.6, Math.max(camera.frontierMinZoom || .025, z));
  #|   const detach = () => {camera.streetFollow=false;delete camera.streetTransition;};
  #|   let zoomSettle;
  #|   lifecycle.cleanups.push(() => clearTimeout(zoomSettle));
  #|   const zoomAt = (from,to,z,wheel=false) => {
  #|     const r=canvas.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
  #|     const nextX=camera.x+(from.x-x)/camera.z-(to.x-x)/z;
  #|     const shear=canvas.townProjection?.shear || 0;
  #|     const nextY=camera.y+(from.y-y-shear*(from.x-x))/camera.z-(to.y-y-shear*(to.x-x))/z;
  #|     if(wheel)globalThis.__townWheel?.begin(lifecycle,camera,{x:nextX,y:nextY,z});
  #|     else globalThis.__townWheel?.cancel(lifecycle);
  #|     camera.x=nextX;camera.y=nextY;
  #|     camera.zoomUntil=(globalThis.performance?.now?.() || 0)+360;camera.z=z;
  #|     clearTimeout(zoomSettle);
  #|     zoomSettle=setTimeout(() => {if(lifecycle.running && globalThis.__townReducedMotion?.matches)invoke("motion");},390);
  #|     releaseDragCache(lifecycle);lifecycle.needsFullPaint=true;scheduleInteractionFrame();
  #|   };
  #|   const suppressPick = () => { moved=true;canvas.dataset.townGesture='drag'; };
  #|   const onPointerDown = event => {
  #|     if(lifecycle.wheelMotion){globalThis.__townWheel?.cancel(lifecycle);camera.zoomUntil=0;invoke("pick");}
  #|     if(event.pointerType==='touch'){
  #|       fingers.set(event.pointerId,point(event));canvas.setPointerCapture?.(event.pointerId);
  #|       if(fingers.size>=2){if(!pinch)pinch=pair();globalThis.__townWheel?.endPan(lifecycle);detach();suppressPick();
  #|         cameraDragging=lifecycle.cameraDragging=painting=false;releaseDragCache(lifecycle);return;}
  #|     }
  #|     moved=false;delete canvas.dataset.townGesture;
  #|     if (camera.livingRoom) canvas.focus({preventScroll:true});
  #|     updateCoordinateReadout(event);
  #|     if (event.button===0&&!lifecycle.cameraOnly) rememberAction(event);
  #|     if(event.button===1||event.button===2||(event.button===0&&
  #|        (lifecycle.cameraOnly||camera.livingRoom||canvas.dataset.townTool==='inspect'))){
  #|       cameraDragging=lifecycle.cameraDragging=true;activePointerId=event.pointerId;
  #|       originX=lastX=event.clientX;originY=lastY=event.clientY;canvas.setPointerCapture?.(event.pointerId);
  #|     } else if(event.button===0&&canvas.dataset.townTool==='paint'){
  #|       painting=true;activePointerId=event.pointerId;canvas.setPointerCapture?.(event.pointerId);
  #|     }
  #|   };
  #|   const onPointerMove = event => {
  #|     if(fingers.has(event.pointerId))fingers.set(event.pointerId,point(event));
  #|     if(pinch){if(fingers.size>=2){const next=pair();zoomAt(pinch,next,limitZoom(camera.z*next.d/pinch.d));pinch=next;}return;}
  #|     benchmark().pointerMoves+=1;queueCoordinateReadout(event);
  #|     if(event.pointerId!==activePointerId)return;
  #|     if(cameraDragging){
  #|       if(!moved){if(Math.hypot(event.clientX-originX,event.clientY-originY)<4)return;
  #|         detach();suppressPick();captureDragCache();}
  #|       camera.x-=(event.clientX-lastX)/camera.z;camera.y-=(event.clientY-lastY-(canvas.townProjection?.shear || 0)*(event.clientX-lastX))/camera.z;
  #|       lastX=event.clientX;lastY=event.clientY;scheduleInteractionFrame();
  #|     } else if(painting){
  #|       rememberAction(event);canvas.dispatchEvent(new MouseEvent("click",{bubbles:true,button:0,clientX:event.clientX,clientY:event.clientY}));
  #|     }
  #|   };
  #|   const stopPointer = event => {
  #|     fingers.delete(event.pointerId);
  #|     if(canvas.hasPointerCapture?.(event.pointerId))canvas.releasePointerCapture(event.pointerId);
  #|     if(pinch){
  #|       if(fingers.size>=2)pinch=pair();
  #|       else if(fingers.size===1){pinch=null;const [id,p]=fingers.entries().next().value;
  #|         activePointerId=id;lastX=p.x;lastY=p.y;cameraDragging=lifecycle.cameraDragging=true;captureDragCache();}
  #|       else {pinch=null;activePointerId=null;}
  #|       return;
  #|     }
  #|     if(event.pointerId!==activePointerId)return;
  #|     globalThis.__townWheel?.endPan(lifecycle);
  #|     const wasDragging=cameraDragging;
  #|     cameraDragging=lifecycle.cameraDragging=painting=false;activePointerId=null;releaseDragCache(lifecycle);
  #|     if(wasDragging&&moved){lifecycle.needsFullPaint=true;scheduleInteractionFrame();}
  #|   };
  #|   const onPointerUp = stopPointer;
  #|   const onClick = event => {if(lifecycle.cameraOnly||moved)event.stopImmediatePropagation();};
  #|   const onContextMenu = event => event.preventDefault();
  #|   const onWheel = event => {
  #|     event.preventDefault();detach();
  #|     const unit=event.deltaMode===1?16:event.deltaMode===2?canvas.clientHeight:1;
  #|     const from=point(event);
  #|     if(!event.ctrlKey&&(event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY))){
  #|       const dx=event.shiftKey&&!event.deltaX?event.deltaY:event.deltaX;
  #|       zoomAt(from,{x:from.x-dx*unit,y:from.y-(event.shiftKey?0:event.deltaY)*unit},camera.z);
  #|     }else{
  #|       const step=Math.max(-.38,Math.min(.38,event.deltaY*unit*(event.ctrlKey ? .009 : .0017)));
  #|       zoomAt(from,from,limitZoom(camera.z*Math.exp(-step)),true);
  #|     }
  #|     queueCoordinateReadout(event);
  #|   };
  #|   listen(canvas, "pointerdown", onPointerDown);
  #|   listen(canvas, "pointermove", onPointerMove);
  #|   listen(canvas, "pointerup", onPointerUp);
  #|   listen(canvas, "pointercancel", stopPointer);
  #|   listen(canvas, "click", onClick, true);
  #|   listen(canvas, "contextmenu", onContextMenu);
  #|   listen(canvas, "wheel", onWheel, { passive: false });
  #|   // Projected pins can move under a stationary mouse during a wheel gesture.
  #|   listen(globalThis.document, "wheel", event => {
  #|     if (!event.target?.closest?.(".street-world-entry, .street-art-preview, .town-landmark-pins button")) return;
  #|     const r=canvas.getBoundingClientRect();
  #|     if (event.clientX>=r.left && event.clientX<r.right && event.clientY>=r.top && event.clientY<r.bottom) onWheel(event);
  #|   }, { passive: false });
  #|   lifecycle.cleanups.push(() => {
  #|     cameraDragging = false;
  #|     lifecycle.cameraDragging = false;
  #|     painting = false;
  #|     if (activePointerId !== null) {
  #|       if(canvas.hasPointerCapture?.(activePointerId))canvas.releasePointerCapture(activePointerId);
  #|       activePointerId = null;
  #|     }
  #|   });
  #|   globalThis.__moontownGoldenValleyKeys = true;
  #|   const onKeyDown = event => {
  #|       const modal = globalThis.document?.querySelector(
  #|         '[role="dialog"][aria-modal="true"],[role="alertdialog"][aria-modal="true"]',
  #|       );
  #|       if (event.key === "Tab" && modal) {
  #|         const focusable = [...modal.querySelectorAll(
  #|           'button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])',
  #|         )].filter(element => !element.hidden &&
  #|           element.getAttribute("aria-hidden") !== "true");
  #|         if (focusable.length > 0) {
  #|           const first = focusable[0];
  #|           const last = focusable[focusable.length - 1];
  #|           const active = globalThis.document?.activeElement;
  #|           if (!modal.contains(active)) {
  #|             event.preventDefault();
  #|             (event.shiftKey ? last : first).focus();
  #|           } else if (event.shiftKey && active === first) {
  #|             event.preventDefault();
  #|             last.focus();
  #|           } else if (!event.shiftKey && active === last) {
  #|             event.preventDefault();
  #|             first.focus();
  #|           }
  #|         }
  #|         return;
  #|       }
  #|       // A modal owns the keyboard while it is open. Tab stays inside the
  #|       // dialog above and Escape may close it below; every other town-wide
  #|       // shortcut (tools 1–8, Space, and future map keys) is suspended.
  #|       if (modal && event.key !== "Escape") return;
  #|       if (event.key === "Escape") {
  #|         const restoreLabel = globalThis.document?.querySelector(
  #|           "#town-chronicle-panel",
  #|         ) ? "小镇今日" : globalThis.document?.querySelector(
  #|           "#resident-explorer-panel,#resident-profile-panel",
  #|         ) ? "居民名册" : null;
  #|         globalThis.document?.querySelector(
  #|           'button[aria-label^="视察"]',
  #|         )?.click();
  #|         for (const label of [
  #|           "关闭指南",
  #|           "关闭能源谷运行看板",
  #|           "关闭建筑详情",
  #|           "关闭真实工作请求",
  #|           "关闭居民列表",
  #|           "关闭居民资料",
  #|           "关闭小镇今日",
  #|         ]) {
  #|           globalThis.document?.querySelector(
  #|             `button[aria-label="${label}"]`,
  #|           )?.click();
  #|         }
  #|         if (restoreLabel &&
  #|             typeof globalThis.requestAnimationFrame === "function") {
  #|           let focusRaf = 0;
  #|           focusRaf = globalThis.requestAnimationFrame(() => {
  #|             lifecycle.transientRafs.delete(focusRaf);
  #|             if (!lifecycle.running) return;
  #|             globalThis.document?.querySelector(
  #|               `button[aria-label="${restoreLabel}"]`,
  #|             )?.focus();
  #|           });
  #|           lifecycle.transientRafs.add(focusRaf);
  #|         }
  #|         return;
  #|       }
  #|       // Street buttons keep native Space/Enter; its scoped walk handler
  #|       // owns movement, never the authoring/simulation shortcuts.
  #|       if (camera.livingRoom) return;
  #|       const target = event.target;
  #|       if (target?.matches?.("input, textarea, select") ||
  #|           target?.isContentEditable) return;
  #|       if (event.key >= "1" && event.key <= "8") {
  #|         globalThis.document?.querySelector(
  #|           `button[aria-label$="快捷键 ${event.key}"]`,
  #|         )?.click();
  #|       } else if (event.key === " ") {
  #|         event.preventDefault();
  #|         globalThis.document?.querySelector(
  #|           'button[aria-label="暂停模拟"],button[aria-label="继续模拟"]',
  #|         )?.click();
  #|       }
  #|   };
  #|   listen(globalThis, "keydown", onKeyDown);
  #|   globalThis.__moontownGoldenValleyAnimation = true;
  #|   const motion = globalThis.matchMedia?.(
  #|     "(prefers-reduced-motion: reduce)",
  #|   );
  #|   const onMotionChange = () => invoke("motion");
  #|   listen(motion, "change", onMotionChange);
  #|   const frame = timestamp => {
  #|     lifecycle.animationRaf = 0;
  #|     if (!lifecycle.running ||
  #|         globalThis.__moontownGoldenValleyCanvasLifecycle !== lifecycle) {
  #|       return;
  #|     }
  #|     const mounted = globalThis.document?.getElementById(
  #|       "energy-valley-canvas",
  #|     );
  #|     if (mounted !== lifecycle.canvas ||
  #|         lifecycle.canvas?.isConnected === false) {
  #|       const replacementMounted = Boolean(
  #|         mounted && mounted !== lifecycle.canvas &&
  #|         mounted.isConnected !== false,
  #|       );
  #|       lifecycle.stop(true, replacementMounted);
  #|       return;
  #|     }
  #|     // A zoom can reveal several resident sprite sheets in one frame. Fold
  #|     // their load events into this clock, including a single reduced-motion repaint.
  #|     const spritesReady=lifecycle.spritesDirty && !lifecycle.wheelMotion;
  #|     if ((spritesReady || !motion?.matches) && !globalThis.document?.hidden &&
  #|         !globalThis.__moontownStudioOpen &&
  #|         !lifecycle.cameraDragging && !lifecycle.interactionRaf &&
  #|         timestamp - lifecycle.lastPaint >= (lifecycle.wheelMotion ? 0 : animationFrameIntervalMs)) {
  #|       if(spritesReady)lifecycle.spritesDirty=false;
  #|       invoke(spritesReady ? "sprites-ready" : "animation");
  #|       // rAF timestamps precede callback execution. Anchor the animation
  #|       // clock to that timestamp so sub-ms callback delay cannot skip the
  #|       // next 30fps slot on a 60Hz display.
  #|       lifecycle.lastPaint = timestamp;
  #|     }
  #|     if (lifecycle.running) {
  #|       lifecycle.animationRaf = globalThis.requestAnimationFrame(frame);
  #|     }
  #|   };
  #|   lifecycle.animationRaf = globalThis.requestAnimationFrame(frame);
  #| }

///|
extern "js" fn golden_valley_action_x() -> Int32 =
  #| () => globalThis.__moontownGoldenValleyActionX ?? 0

///|
extern "js" fn golden_valley_action_y() -> Int32 =
  #| () => globalThis.__moontownGoldenValleyActionY ?? 0

///|
extern "js" fn golden_valley_camera_x() -> Double =
  #| () => globalThis.__moontownGoldenValleyCamera?.x ?? 1792

///|
extern "js" fn golden_valley_camera_y() -> Double =
  #| () => globalThis.__moontownGoldenValleyCamera?.y ?? 3200

///|
extern "js" fn golden_valley_camera_zoom() -> Double =
  #| () => globalThis.__moontownGoldenValleyCamera?.z ?? (
  #|   globalThis.innerWidth < 640
  #|     ? 0.34
  #|     : globalThis.innerWidth < 1100 || globalThis.innerHeight < 800
  #|       ? 0.42
  #|       : 0.5
  #| )

///|
extern "js" fn golden_focus_building_camera(
  world_x : Double,
  world_y : Double,
) -> Unit =
  #| (worldX, worldY) => {
  #|   const civicZoom = globalThis.innerWidth < 640
  #|     ? 0.34
  #|     : globalThis.innerWidth < 1100 || globalThis.innerHeight < 800
  #|       ? 0.42
  #|       : 0.5;
  #|   globalThis.__moontownGoldenValleyCamera ||= {
  #|     x: 1792, y: 3200, z: civicZoom,
  #|   };
  #|   const camera = globalThis.__moontownGoldenValleyCamera;
  #|   camera.x = (worldX - worldY) * 32;
  #|   camera.y = (worldX + worldY) * 16;
  #|   if (camera.z < 0.55) camera.z = 0.55;
  #|   globalThis.__moontownGoldenValleyRender?.();
  #| }

///|
extern "js" fn prepare_golden_valley_canvas(id : String) -> Unit =
  #| (id) => {
  #|   const canvas = globalThis.document?.getElementById(id);
  #|   if (!canvas) return;
  #|   const width = canvas.clientWidth || globalThis.innerWidth || 1280;
  #|   const height = canvas.clientHeight || globalThis.innerHeight || 720;
  #|   const mapCanvas = id === 'map-lab-canvas'
  #|     ? globalThis.document?.getElementById('energy-valley-canvas')
  #|     : id === 'energy-valley-canvas' ? canvas : null;
  #|   const projection = mapCanvas && globalThis.__townDisplay?.forCanvas(mapCanvas);
  #|   const compact = globalThis.__townDisplay?.compact && projection;
  #|   const dpr = compact ? Math.min(1,globalThis.devicePixelRatio || 1,Math.sqrt(921600/(width*height))) : Math.min(2, globalThis.devicePixelRatio || 1);
  #|   if (canvas.width !== Math.round(width * dpr) ||
  #|       canvas.height !== Math.round(height * dpr)) {
  #|     canvas.width = Math.round(width * dpr);
  #|     canvas.height = Math.round(height * dpr);
  #|   }
  #|   const owner = globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|   if(owner?.canvas===canvas)owner.pixelRatio=dpr;
  #|   const context = canvas.getContext("2d");
  #|   context?.setTransform(dpr, (projection?.shear || 0)*dpr, 0, dpr, 0, (projection?.offset || 0)*dpr);
  #| }

///|
extern "js" fn golden_canvas_benchmark_now() -> Double =
  #| () => globalThis.performance?.now?.() ?? Date.now()

///|
extern "js" fn golden_canvas_record_full_paint(
  duration_ms : Double,
  chunk_count : Int32,
  visible_tile_visits : Int32,
  legacy_tile_visits : Int32,
) -> Unit =
  #| (durationMs, chunkCount, visibleTileVisits, legacyTileVisits) => {
  #|   const metrics = globalThis.__moontownGoldenValleyRenderBenchmark ||= {
  #|     fullPaints: 0,
  #|     fullPaintTotalMs: 0,
  #|     fullPaintMaxMs: 0,
  #|     dragCompositeFrames: 0,
  #|     dragCompositeTotalMs: 0,
  #|     dragCacheCaptures: 0,
  #|     dragCacheRefreshes: 0,
  #|     pointerMoves: 0,
  #|     coordinateUpdates: 0,
  #|   };
  #|   metrics.fullPaints += 1;
  #|   metrics.fullPaintTotalMs += durationMs;
  #|   metrics.fullPaintLastMs = durationMs;
  #|   metrics.fullPaintMaxMs = Math.max(metrics.fullPaintMaxMs, durationMs);
  #|   metrics.chunkCount = chunkCount;
  #|   metrics.visibleTileVisits = visibleTileVisits;
  #|   metrics.legacyTileVisits = legacyTileVisits;
  #|   metrics.tileVisitReduction = legacyTileVisits > 0
  #|     ? 1 - visibleTileVisits / legacyTileVisits
  #|     : 0;
  #|   const canvas = globalThis.document?.getElementById(
  #|     "energy-valley-canvas",
  #|   );
  #|   if (canvas) canvas.dataset.renderBenchmark = JSON.stringify(metrics);
  #| }

///|
extern "js" fn golden_valley_canvas_width(id : String) -> Int32 =
  #| (id) => globalThis.document?.getElementById(id)?.clientWidth || 1280

///|
extern "js" fn golden_valley_canvas_height(id : String) -> Int32 =
  #| (id) => {const c=globalThis.document?.getElementById(id);return c?.townProjection?.h || c?.clientHeight || 720}

///|
extern "js" fn golden_ctx_fill_style(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit =
  #| (context, value) => { context.fillStyle = value }

///|
extern "js" fn golden_ctx_stroke_style(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit =
  #| (context, value) => { context.strokeStyle = value }

///|
extern "js" fn golden_ctx_line_width(
  context : @dom.CanvasRenderingContext2D,
  value : Double,
) -> Unit =
  #| (context, value) => { context.lineWidth = value }

///|
extern "js" fn golden_ctx_global_alpha(
  context : @dom.CanvasRenderingContext2D,
  value : Double,
) -> Unit =
  #| (context, value) => { context.globalAlpha = value }

///|
extern "js" fn golden_ctx_font(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit =
  #| (context, value) => { context.font = value }

///|
extern "js" fn golden_ctx_text_align(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit =
  #| (context, value) => { context.textAlign = value }

///|
extern "js" fn golden_ctx_text_baseline(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit =
  #| (context, value) => { context.textBaseline = value }

///|
extern "js" fn golden_ctx_measure_text(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Double =
  #| (context, value) => context.measureText(value).width

///|
extern "js" fn golden_draw_water_detail(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  phase : Double,
  time : Double,
) -> Unit =
  #| (context, sx, sy, zoom, phase, time) => {
  #|   // A continuous matte water value; highlights are sparse, not per-tile.
  #|   context.fillStyle = globalThis.__moontownGoldenValleyCamera?.livingRoom ? "#319fc8" : "#72b9bd";
  #|   context.fill();
  #|   if (globalThis.__moontownGoldenValleyCamera?.livingRoom || zoom < 0.55 || Math.sin(phase * 17) < 0.70) return;
  #|   context.save();
  #|   context.clip();
  #|   const progress = (time * 0.16 + phase * 0.11) % 1;
  #|   const offset = (progress - 0.5) * 42 * zoom;
  #|   context.strokeStyle = "rgba(235,252,244,0.22)";
  #|   context.lineWidth = Math.max(0.8, 1.25 * zoom);
  #|   context.beginPath();
  #|   context.moveTo(sx - 17 * zoom + offset * 0.2, sy + offset * 0.32);
  #|   context.quadraticCurveTo(
  #|     sx, sy + offset * 0.32 + 1.5 * zoom,
  #|     sx + 17 * zoom + offset * 0.2, sy + offset * 0.32,
  #|   );
  #|   context.stroke();
  #|   context.restore();
  #| }

///|
extern "js" fn golden_draw_road_detail(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  mask : Int32,
  major : Bool,
) -> Unit =
  #| (context, sx, sy, zoom, mask, major) => {
  #|   const north = [sx + 16 * zoom, sy - 8 * zoom];
  #|   const east = [sx + 16 * zoom, sy + 8 * zoom];
  #|   const south = [sx - 16 * zoom, sy + 8 * zoom];
  #|   const west = [sx - 16 * zoom, sy - 8 * zoom];
  #|   const northFar = [sx + 32 * zoom, sy - 16 * zoom];
  #|   const eastFar = [sx + 32 * zoom, sy + 16 * zoom];
  #|   const southFar = [sx - 32 * zoom, sy + 16 * zoom];
  #|   const westFar = [sx - 32 * zoom, sy - 16 * zoom];
  #|   const connections = [
  #|     [1, north, northFar],
  #|     [2, east, eastFar],
  #|     [4, south, southFar],
  #|     [8, west, westFar],
  #|   ];
  #|   const active = connections.filter(([bit]) => mask & bit);
  #|   const traceRoad = () => {
  #|     context.beginPath();
  #|     if (active.length === 2) {
  #|       const turning = mask !== 5 && mask !== 10;
  #|       const from = active[0][turning ? 2 : 1];
  #|       const to = active[1][turning ? 2 : 1];
  #|       context.moveTo(from[0], from[1]);
  #|       context.quadraticCurveTo(sx, sy, to[0], to[1]);
  #|       return;
  #|     }
  #|     for (const [, point] of active) {
  #|       context.moveTo(sx, sy);
  #|       context.lineTo(point[0], point[1]);
  #|     }
  #|   };
  #|   context.save();
  #|   context.lineCap = "round";
  #|   context.lineJoin = "round";
  #|   // Warm-white kerbs and blue-grey asphalt form a quiet hierarchy.
  #|   // Markings appear progressively so the overview remains a composition,
  #|   // not a mesh of tiny lines.
  #|   context.strokeStyle = major ? "#f5f2e9" : "#e7e5dd";
  #|   context.lineWidth = Math.max(
  #|     major ? 4.8 : 2.8,
  #|     (major ? 21 : 11.5) * zoom,
  #|   );
  #|   context.setLineDash([]);
  #|   traceRoad();
  #|   context.stroke();
  #|   context.strokeStyle = major ? "#62717d" : "#7a858d";
  #|   context.lineWidth = Math.max(
  #|     major ? 3.6 : 2.0,
  #|     (major ? 16.5 : 8.2) * zoom,
  #|   );
  #|   traceRoad();
  #|   context.stroke();
  #|   if (zoom >= 0.65) {
  #|     context.strokeStyle = "rgba(245,242,233,0.9)";
  #|     context.lineWidth = Math.max(0.7, (major ? 1.35 : 0.9) * zoom);
  #|     context.setLineDash([
  #|       Math.max(3, 6 * zoom),
  #|       Math.max(2.5, 5 * zoom),
  #|     ]);
  #|     traceRoad();
  #|     context.stroke();
  #|   }
  #|   context.restore();
  #| }

///|
extern "js" fn golden_draw_bridge_detail(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  mask : Int32,
) -> Unit =
  #| (context, sx, sy, zoom, mask) => {
  #|   const northSouth = Number(Boolean(mask & 1)) + Number(Boolean(mask & 4));
  #|   const eastWest = Number(Boolean(mask & 2)) + Number(Boolean(mask & 8));
  #|   const alongNorthSouth = northSouth >= eastWest;
  #|   const dx = 32 * zoom;
  #|   const dy = (alongNorthSouth ? -16 : 16) * zoom;
  #|   const from = [sx - dx, sy - dy - 3 * zoom];
  #|   const to = [sx + dx, sy + dy - 3 * zoom];
  #|   const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  #|   const nx = -(to[1] - from[1]) / length;
  #|   const ny = (to[0] - from[0]) / length;
  #|   const trace = offset => {
  #|     context.beginPath();
  #|     context.moveTo(from[0] + nx * offset, from[1] + ny * offset);
  #|     context.lineTo(to[0] + nx * offset, to[1] + ny * offset);
  #|   };
  #|   context.save();
  #|   context.lineCap = "butt";
  #|   context.strokeStyle = "#405866";
  #|   context.lineWidth = Math.max(4.8, 22 * zoom);
  #|   trace(0);
  #|   context.stroke();
  #|   context.strokeStyle = "#d4d3cc";
  #|   context.lineWidth = Math.max(3.8, 18 * zoom);
  #|   trace(0);
  #|   context.stroke();
  #|   if (zoom >= 0.65) {
  #|     context.strokeStyle = "rgba(245,242,233,0.8)";
  #|     context.lineWidth = Math.max(0.7, zoom);
  #|     context.setLineDash([Math.max(3, 6 * zoom), Math.max(2.5, 5 * zoom)]);
  #|     trace(0);
  #|     context.stroke();
  #|   }
  #|   context.setLineDash([]);
  #|   context.strokeStyle = "#20a9d0";
  #|   context.lineWidth = Math.max(0.9, 1.65 * zoom);
  #|   trace(Math.max(3.2, 9 * zoom));
  #|   context.stroke();
  #|   trace(-Math.max(3.2, 9 * zoom));
  #|   context.stroke();
  #|   context.restore();
  #| }

///|
extern "js" fn golden_draw_ground_detail(
  context : @dom.CanvasRenderingContext2D,
  terrain : String,
  sx : Double,
  sy : Double,
  zoom : Double,
  variation : Double,
  phase : Int32,
  civic_urban : Bool,
) -> Unit =
  #| (context, terrain, sx, sy, zoom, variation, phase, civicUrban) => {
  #|   const shade = (hex, factor) => {
  #|     const n = Number.parseInt(hex.slice(1), 16);
  #|     const r = Math.min(255, Math.round(((n >> 16) & 255) * factor));
  #|     const g = Math.min(255, Math.round(((n >> 8) & 255) * factor));
  #|     const b = Math.min(255, Math.round((n & 255) * factor));
  #|     return `rgb(${r},${g},${b})`;
  #|   };
  #|   const diamond = () => {
  #|     context.beginPath();
  #|     context.moveTo(sx, sy - 16 * zoom);
  #|     context.lineTo(sx + 32 * zoom, sy);
  #|     context.lineTo(sx, sy + 16 * zoom);
  #|     context.lineTo(sx - 32 * zoom, sy);
  #|     context.closePath();
  #|   };
  #|   if (terrain === "grass") {
  #|     // Broad matte color fields make the green spine read at a glance.
  #|     context.fillStyle = shade("#acc68e", 0.98 + variation * 0.025);
  #|     context.fill();
  #|     return;
  #|   }
  #|   if (terrain === "meadow") {
  #|     context.fillStyle = shade("#b2ca95", 0.98 + variation * 0.025);
  #|     context.fill();
  #|     if (zoom >= 0.55 && phase % 7 === 0) {
  #|       context.fillStyle = variation > 0.55 ? "#e5b840" : "#efb6bf";
  #|       for (let index = 0; index < 3; index += 1) {
  #|         const px = sx + (index - 1) * 3.2 * zoom;
  #|         const py = sy + ((index % 2) * 2 - 1) * 1.5 * zoom;
  #|       context.beginPath();
  #|         context.arc(px, py, Math.max(0.65, 1.0 * zoom), 0, Math.PI * 2);
  #|       context.fill();
  #|       }
  #|     }
  #|     return;
  #|   }
  #|   if (terrain === "field") {
  #|     context.fillStyle = shade("#b5ca68", 0.95 + variation * 0.05);
  #|     context.fill();
  #|     if (zoom >= 0.45) {
  #|       context.save();
  #|       diamond();
  #|       context.clip();
  #|       context.strokeStyle = "rgba(71,118,75,0.34)";
  #|       context.lineWidth = Math.max(0.8, 1.1 * zoom);
  #|       for (let row = -1; row <= 1; row += 1) {
  #|         context.beginPath();
  #|         context.moveTo(sx - 32 * zoom, sy + row * 6 * zoom);
  #|         context.lineTo(sx + 32 * zoom, sy + row * 6 * zoom);
  #|         context.stroke();
  #|       }
  #|       context.restore();
  #|     }
  #|     return;
  #|   }
  #|   if (terrain === "wetland") {
  #|     context.fillStyle = shade("#79b768", 0.95 + variation * 0.05);
  #|     context.fill();
  #|     context.save();
  #|     diamond();
  #|     context.clip();
  #|     context.fillStyle = "rgba(39,152,194,0.48)";
  #|     context.beginPath();
  #|     context.ellipse(
  #|       sx + (variation - 0.5) * 16 * zoom,
  #|       sy + (variation - 0.5) * 5 * zoom,
  #|       12 * zoom, 3.2 * zoom, 0, 0, Math.PI * 2,
  #|     );
  #|     context.fill();
  #|     if (zoom >= 0.55) {
  #|       context.strokeStyle = "rgba(71,118,75,0.72)";
  #|       context.lineWidth = Math.max(0.8, zoom);
  #|       for (let reed = -1; reed <= 1; reed += 1) {
  #|         const rx = sx + (reed * 6 + variation * 3) * zoom;
  #|         context.beginPath();
  #|         context.moveTo(rx, sy + 3 * zoom);
  #|         context.lineTo(rx + 1.2 * zoom, sy - 2.5 * zoom);
  #|         context.stroke();
  #|       }
  #|     }
  #|     context.restore();
  #|     return;
  #|   }
  #|   if (terrain === "forest") {
  #|     // Woodland is grass beneath canopies, not a dark square under each tree.
  #|     context.fillStyle = shade("#a4bf86", 0.98 + variation * 0.025);
  #|     context.fill();
  #|     return;
  #|   }
  #|   if (terrain === "urban") {
  #|     context.fillStyle = civicUrban ? "#e1ded4" : "#d4d3cc";
  #|     context.fill();
  #|     return;
  #|   }
  #|   if (terrain === "plaza") {
  #|     context.fillStyle = "#ede5d4";
  #|     context.fill();
  #|     if (zoom >= 0.62) {
  #|       // Fine paving joins adjacent campus tiles without replacing their
  #|       // authored footprint. It appears only at neighborhood zoom.
  #|       context.save();
  #|       diamond();
  #|       context.clip();
  #|       context.strokeStyle = "rgba(91,111,120,0.16)";
  #|       context.lineWidth = Math.max(0.6, zoom);
  #|       for (let offset = -16; offset <= 16; offset += 16) {
  #|         context.beginPath();
  #|         context.moveTo(sx - 34 * zoom, sy + offset * zoom);
  #|         context.lineTo(sx + 34 * zoom, sy + offset * zoom);
  #|         context.stroke();
  #|       }
  #|       context.restore();
  #|     }
  #|   }
  #| }

///|
extern "js" fn golden_draw_background(
  context : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
  hour : Double,
) -> Unit =
  #| (context, width, height, hour) => {
  #|   const progress = (hour - 6) / 13;
  #|   const daylight = progress <= 0 || progress >= 1
  #|     ? 0
  #|     : Math.sin(progress * Math.PI);
  #|   const gradient = context.createLinearGradient(0, 0, 0, height);
  #|   if (daylight > 0.5) {
  #|     // Clear late-morning spring light; the map colors carry the scene.
  #|     gradient.addColorStop(0, "#8fd4eb");
  #|     gradient.addColorStop(1, "#d9eef0");
  #|   } else if (daylight > 0.15) {
  #|     gradient.addColorStop(0, "#91b9d2");
  #|     gradient.addColorStop(1, "#d9d9cf");
  #|   } else {
  #|     gradient.addColorStop(0, "#0b1026");
  #|     gradient.addColorStop(1, "#182238");
  #|   }
  #|   context.fillStyle = gradient;
  #|   context.fillRect(0, 0, width, height);
  #| }

///|
extern "js" fn golden_draw_day_night(
  context : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
  hour : Double,
) -> Unit =
  #| (context, width, height, hour) => {
  #|   const progress = (hour - 6) / 13;
  #|   const daylight = progress <= 0 || progress >= 1
  #|     ? 0
  #|     : Math.sin(progress * Math.PI);
  #|   if (daylight > 0 && daylight < 0.45) {
  #|     context.fillStyle = `rgba(229,184,64,${0.08 * (
  #|       1 - daylight / 0.45
  #|     )})`;
  #|     context.fillRect(0, 0, width, height);
  #|   }
  #|   if (daylight < 0.5) {
  #|     context.fillStyle = `rgba(13,31,46,${0.3 * (
  #|       1 - daylight / 0.5
  #|     )})`;
  #|     context.fillRect(0, 0, width, height);
  #|   }
  #|   const radius = Math.min(width, height) * 0.42;
  #|   const edge = Math.max(width, height) * 0.75;
  #|   const vignette = context.createRadialGradient(
  #|     width / 2, height / 2, radius,
  #|     width / 2, height / 2, edge,
  #|   );
  #|   vignette.addColorStop(0, "rgba(0,0,0,0)");
  #|   vignette.addColorStop(1, "rgba(24,48,59,0.12)");
  #|   context.fillStyle = vignette;
  #|   context.fillRect(0, 0, width, height);
  #| }

///|
extern "js" fn golden_draw_iso_windows(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  height : Double,
  zoom : Double,
  columns : Int32,
  rows : Int32,
  lit_fraction : Double,
) -> Unit =
  #| (
  #|   context, sx, sy, width, depth, height, zoom,
  #|   columns, rows, litFraction,
  #| ) => {
  #|   const scaledHeight = height * zoom / 0.95;
  #|   if (zoom < 0.34) return;
  #|   const halfWidth = 16 * zoom;
  #|   const halfHeight = 8 * zoom;
  #|   const topY = sy - scaledHeight;
  #|   const eastTop = {
  #|     x: sx + (width + depth) * halfWidth,
  #|     y: topY + (width - depth) * halfHeight,
  #|   };
  #|   const southTop = {
  #|     x: sx + (width - depth) * halfWidth,
  #|     y: topY + (width + depth) * halfHeight,
  #|   };
  #|   const westTop = {
  #|     x: sx - (width + depth) * halfWidth,
  #|     y: topY + (depth - width) * halfHeight,
  #|   };
  #|   const east = { x: eastTop.x, y: eastTop.y + scaledHeight };
  #|   const south = { x: southTop.x, y: southTop.y + scaledHeight };
  #|   const west = { x: westTop.x, y: westTop.y + scaledHeight };
  #|   const lerp = (a, b, value) => ({
  #|     x: a.x + (b.x - a.x) * value,
  #|     y: a.y + (b.y - a.y) * value,
  #|   });
  #|   const hash = value => {
  #|     let result = 2166136261;
  #|     for (let index = 0; index < value.length; index += 1) {
  #|       result ^= value.charCodeAt(index);
  #|       result = Math.imul(result, 16777619);
  #|     }
  #|     return (result >>> 0) / 4294967296;
  #|   };
  #|   const drawFace = (topLeft, topRight, bottomRight, bottomLeft, salt) => {
  #|     for (let row = 0; row < rows; row += 1) {
  #|       for (let column = 0; column < columns; column += 1) {
  #|         const f0 = column / columns + 0.12 / columns;
  #|         const f1 = (column + 0.62) / columns;
  #|         const g0 = row / rows + 0.18 / rows;
  #|         const g1 = (row + 0.62) / rows;
  #|         const at = (f, g) => lerp(
  #|           lerp(topLeft, topRight, f),
  #|           lerp(bottomLeft, bottomRight, f),
  #|           g,
  #|         );
  #|         const points = [
  #|           at(f0, g0), at(f1, g0), at(f1, g1), at(f0, g1),
  #|         ];
  #|         const value = hash(`${salt}-${row}-${column}`);
  #|         const lit = value < litFraction;
  #|         // A small, repeated glass rhythm replaces dense facade grids.
  #|         context.fillStyle = lit
  #|           ? value < litFraction * 0.7
  #|             ? "#e5b840"
  #|             : "#f2d88a"
  #|           : value > 0.84
  #|             ? "#6aa6ba"
  #|             : "#83bed0";
  #|         context.beginPath();
  #|         context.moveTo(points[0].x, points[0].y);
  #|         for (let index = 1; index < points.length; index += 1) {
  #|           context.lineTo(points[index].x, points[index].y);
  #|         }
  #|         context.closePath();
  #|         context.fill();
  #|         context.strokeStyle = "rgba(50,78,91,0.46)";
  #|         context.lineWidth = Math.max(0.55, 0.7 * zoom);
  #|         context.stroke();
  #|         if (!lit) {
  #|           context.strokeStyle = "rgba(230,248,250,0.58)";
  #|           context.lineWidth = Math.max(0.45, 0.55 * zoom);
  #|           context.beginPath();
  #|           context.moveTo(points[0].x, points[0].y);
  #|           context.lineTo(points[1].x, points[1].y);
  #|           context.stroke();
  #|         }
  #|       }
  #|     }
  #|   };
  #|   drawFace(westTop, southTop, south, west, 1);
  #|   drawFace(eastTop, southTop, south, east, 7);
  #| }

///|
extern "js" fn golden_math_sin(value : Double) -> Double =
  #| (value) => Math.sin(value)

///|
extern "js" fn golden_animation_seconds() -> Double =
  #| () => (globalThis.__townReducedMotion ??= globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"))?.matches
  #|   ? 0
  #|   : globalThis.performance.now() / 1000

///|
extern "js" fn golden_prefers_reduced_motion() -> Bool =
  #| () => Boolean(
  #|   (globalThis.__townReducedMotion ??= globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"))?.matches,
  #| )

///|
extern "js" fn golden_draw_reference_building_shadow(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  zoom : Double,
) -> Unit =
  #| (context, sx, sy, width, depth, zoom) => {
  #|   // Late-morning light comes from the upper-left. Keep one restrained
  #|   // directional cast plus a crisp contact shadow.
  #|   const rx = width * 32 * zoom * 0.82;
  #|   const ry = depth * 16 * zoom * 0.82;
  #|   context.save();
  #|   // Directional soft shadow, offset away from the light.
  #|   context.fillStyle = "rgba(45,70,78,0.14)";
  #|   context.filter = `blur(${Math.max(1.5, 3.5 * zoom)}px)`;
  #|   context.beginPath();
  #|   context.ellipse(
  #|     sx + 10 * zoom, sy + 7 * zoom,
  #|     rx, ry,
  #|     0, 0, Math.PI * 2,
  #|   );
  #|   context.fill();
  #|   context.restore();
  #|   // Tight contact shadow right under the footprint.
  #|   context.fillStyle = "rgba(39,61,70,0.18)";
  #|   context.beginPath();
  #|   context.ellipse(
  #|     sx + 3 * zoom, sy + 2 * zoom,
  #|     rx * 0.92, ry * 0.92,
  #|     0, 0, Math.PI * 2,
  #|   );
  #|   context.fill();
  #| }

///|
extern "js" fn golden_draw_reference_building_details(
  context : @dom.CanvasRenderingContext2D,
  style : String,
  name : String,
  world_x : Double,
  world_y : Double,
  width : Double,
  depth : Double,
  height : Double,
  viewport_width : Int32,
  viewport_height : Int32,
  time : Double,
  selected : Bool,
) -> Unit =
  #| (
  #|   context, style, name, tx, ty, width, depth, height0,
  #|   vw, vh, time, selected,
  #| ) => {
  #|   const civicZoom = globalThis.innerWidth < 640
  #|     ? 0.34
  #|     : globalThis.innerWidth < 1100 || globalThis.innerHeight < 800
  #|       ? 0.42
  #|       : 0.5;
  #|   const camera = globalThis.__moontownGoldenValleyCamera ??
  #|     { x: 1792, y: 3200, z: civicZoom };
  #|   const z = camera.z;
  #|   const height = height0 * z / 0.95;
  #|   const toScreen = (x, y) => ({
  #|     x: ((x - y) * 32 - camera.x) * z + vw / 2,
  #|     y: ((x + y) * 16 - camera.y) * z + vh / 2,
  #|   });
  #|   const lerp = (a, b, f) => ({
  #|     x: a.x + (b.x - a.x) * f,
  #|     y: a.y + (b.y - a.y) * f,
  #|   });
  #|   const top = (x, y, w, d, h) => {
  #|     const lift = h * z / 0.95;
  #|     const up = point => ({ x: point.x, y: point.y - lift });
  #|     const N = up(toScreen(x, y));
  #|     const E = up(toScreen(x + w, y));
  #|     const S = up(toScreen(x + w, y + d));
  #|     const W = up(toScreen(x, y + d));
  #|     return {
  #|       N, E, S, W,
  #|       center: {
  #|         x: (N.x + E.x + S.x + W.x) / 4,
  #|         y: (N.y + E.y + S.y + W.y) / 4,
  #|       },
  #|     };
  #|   };
  #|   const polygon = (points, fill) => {
  #|     context.fillStyle = fill;
  #|     context.beginPath();
  #|     context.moveTo(points[0].x, points[0].y);
  #|     for (let i = 1; i < points.length; i += 1) {
  #|       context.lineTo(points[i].x, points[i].y);
  #|     }
  #|     context.closePath();
  #|     context.fill();
  #|   };
  #|   const outline = (points, color = "#405866") => {
  #|     context.strokeStyle = color;
  #|     context.lineWidth = Math.max(0.7, 1.15 * z);
  #|     context.lineJoin = "round";
  #|     context.beginPath();
  #|     context.moveTo(points[0].x, points[0].y);
  #|     for (let i = 1; i < points.length; i += 1) {
  #|       context.lineTo(points[i].x, points[i].y);
  #|     }
  #|     context.closePath();
  #|     context.stroke();
  #|   };
  #|   const center = toScreen(tx + width / 2, ty + depth / 2);
  #|   if (style === "market") {
  #|     const colors = ["#f5f2e9", "#91c467", "#ede5d4", "#b8895b"];
  #|     let index = 0;
  #|     for (let column = 0; column < 2; column += 1) {
  #|       for (let row = 0; row < 2; row += 1) {
  #|         const stallWidth = width / 2 - 0.15;
  #|         const stallDepth = depth / 2 - 0.15;
  #|         const roof = top(
  #|           tx + column * width / 2 + 0.08,
  #|           ty + row * depth / 2 + 0.08,
  #|           stallWidth, stallDepth, 6.65,
  #|         );
  #|         polygon([roof.N, roof.E, roof.S, roof.W], colors[index]);
  #|         outline([roof.N, roof.E, roof.S, roof.W]);
  #|         const start = lerp(roof.N, roof.W, 0.5);
  #|         const end = lerp(roof.E, roof.S, 0.5);
  #|         context.strokeStyle = "rgba(64,88,102,0.46)";
  #|         context.lineWidth = Math.max(0.6, z);
  #|         context.beginPath();
  #|         context.moveTo(start.x, start.y);
  #|         context.lineTo(end.x, end.y);
  #|         context.stroke();
  #|         index += 1;
  #|       }
  #|     }
  #|   }
  #|   if (style === "hall" || style === "custom-hall") {
  #|     const landmark = name.includes("市政") || name.includes("知识") ||
  #|       name.toLowerCase().includes("moonbook");
  #|     const roof = top(tx, ty, width, depth, height0 + (landmark ? 3.2 : 1));
  #|     if (landmark) {
  #|       // Two lifted page planes and one recessed spine make the civic
  #|       // landmark read as an open MoonBook from the isometric camera.
  #|       const spineN = { x: roof.N.x, y: roof.N.y + 2.2 * z };
  #|       const spineS = { x: roof.S.x, y: roof.S.y + 2.2 * z };
  #|       const outerW = { x: roof.W.x, y: roof.W.y - 4.2 * z };
  #|       const outerE = { x: roof.E.x, y: roof.E.y - 4.2 * z };
  #|       const leftPage = [spineN, outerW, spineS];
  #|       const rightPage = [spineN, outerE, spineS];
  #|       polygon(leftPage, "#f5f2e9");
  #|       polygon(rightPage, "#ede5d4");
  #|       outline(leftPage);
  #|       outline(rightPage);
  #|       context.strokeStyle = "#20a9d0";
  #|       context.lineWidth = Math.max(0.8, 1.7 * z);
  #|       context.beginPath();
  #|       context.moveTo(spineN.x, spineN.y);
  #|       context.lineTo(spineS.x, spineS.y);
  #|       context.stroke();
  #|     } else {
  #|       const inset = [roof.N, roof.E, roof.S, roof.W].map(point =>
  #|         lerp(point, roof.center, 0.28));
  #|       const maker = name.includes("众创") || name.includes("工坊") ||
  #|         name.toLowerCase().includes("maker");
  #|       const accent = maker
  #|         ? "#b8895b"
  #|         : name.includes("政策") ? "#b96f52" : "#83bed0";
  #|       polygon(inset, accent);
  #|       outline(inset);
  #|     }
  #|   } else if (style === "home" || style === "custom-home") {
  #|     const first = top(tx, ty, width / 2, depth, height0 * 0.85);
  #|     const second = top(
  #|       tx + width / 2, ty + 0.3, width / 2, depth - 0.3, height0,
  #|     );
  #|     for (const roof of [first, second]) {
  #|       const terrace = [roof.N, roof.E, roof.S, roof.W].map(point =>
  #|         lerp(point, roof.center, 0.3));
  #|       polygon(terrace, "#6fa653");
  #|       outline(terrace, "#47764b");
  #|       context.strokeStyle = "#b8895b";
  #|       context.lineWidth = Math.max(0.8, 1.5 * z);
  #|       context.beginPath();
  #|       context.moveTo(roof.W.x, roof.W.y);
  #|       context.lineTo(roof.S.x, roof.S.y);
  #|       context.stroke();
  #|     }
  #|   } else if (style === "garden") {
  #|     const canopy = top(tx + 0.35, ty + 0.35, width - 0.7, depth - 0.7, 13);
  #|     const canopyPoints = [canopy.N, canopy.E, canopy.S, canopy.W];
  #|     context.globalAlpha = 0.82;
  #|     polygon(canopyPoints, "#b9e2e5");
  #|     context.globalAlpha = 1;
  #|     outline(canopyPoints);
  #|     const planter = canopyPoints.map(point =>
  #|       lerp(point, canopy.center, 0.38));
  #|     polygon(planter, "#6fa653");
  #|     outline(planter, "#47764b");
  #|     if (z >= 0.5) {
  #|       context.strokeStyle = "rgba(64,88,102,0.58)";
  #|       context.lineWidth = Math.max(0.55, 0.8 * z);
  #|       for (const fraction of [0.33, 0.66]) {
  #|         const a = lerp(canopy.N, canopy.W, fraction);
  #|         const b = lerp(canopy.E, canopy.S, fraction);
  #|         context.beginPath();
  #|         context.moveTo(a.x, a.y);
  #|         context.lineTo(b.x, b.y);
  #|         context.stroke();
  #|       }
  #|     }
  #|   } else if (style === "plaza") {
  #|     const fx = center.x;
  #|     const fy = center.y - 4 * z;
  #|     context.fillStyle = "#d4d3cc";
  #|     context.beginPath();
  #|     context.ellipse(fx, fy, 11 * z, 5.5 * z, 0, 0, Math.PI * 2);
  #|     context.fill();
  #|     context.strokeStyle = "#405866";
  #|     context.lineWidth = Math.max(0.7, z);
  #|     context.stroke();
  #|     context.fillStyle = "#2798c2";
  #|     context.beginPath();
  #|     context.ellipse(fx, fy - z, 8.5 * z, 4 * z, 0, 0, Math.PI * 2);
  #|     context.fill();
  #|     if (z >= 0.42) {
  #|       const jet = 5 * z + Math.sin(time * 2) * z;
  #|       context.strokeStyle = "rgba(226,248,252,0.9)";
  #|       context.lineWidth = Math.max(0.7, 1.2 * z);
  #|       context.beginPath();
  #|       context.moveTo(fx, fy - z);
  #|       context.quadraticCurveTo(
  #|         fx + 3 * z, fy - jet,
  #|         fx + 5 * z, fy - z,
  #|       );
  #|       context.stroke();
  #|     }
  #|   } else if (style === "radar") {
  #|     const roof = top(tx, ty, width, depth, height0 * 0.6);
  #|     const canopy = [roof.N, roof.E, roof.S, roof.W].map(point =>
  #|       lerp(point, roof.center, 0.22));
  #|     polygon(canopy, "#83bed0");
  #|     outline(canopy);
  #|     context.fillStyle = "#20a9d0";
  #|     context.beginPath();
  #|     context.arc(roof.center.x, roof.center.y, 4.2 * z, 0, Math.PI * 2);
  #|     context.fill();
  #|     context.strokeStyle = "#f5f2e9";
  #|     context.lineWidth = Math.max(0.7, z);
  #|     context.stroke();
  #|   } else if (style === "tower" || style === "custom-tower") {
  #|     const roof = top(
  #|       tx + 0.3, ty, width - 0.3, 0.6, height0 + 7.6,
  #|     );
  #|     const roofPoints = [roof.N, roof.E, roof.S, roof.W];
  #|     polygon(roofPoints, "#6fa653");
  #|     outline(roofPoints, "#47764b");
  #|     context.strokeStyle = "#20a9d0";
  #|     context.lineWidth = Math.max(0.8, 1.6 * z);
  #|     context.beginPath();
  #|     context.moveTo(roof.W.x, roof.W.y);
  #|     context.lineTo(roof.N.x, roof.N.y);
  #|     context.lineTo(roof.E.x, roof.E.y);
  #|     context.stroke();
  #|   }
  #|   if (selected) {
  #|     const pulse = (Math.sin(time * 4) + 1) / 2;
  #|     const N = toScreen(tx, ty);
  #|     const E = toScreen(tx + width, ty);
  #|     const S = toScreen(tx + width, ty + depth);
  #|     const W = toScreen(tx, ty + depth);
  #|     context.strokeStyle = `rgba(229,184,64,${0.72 + pulse * 0.2})`;
  #|     context.lineWidth = 2.5 * z;
  #|     context.beginPath();
  #|     context.moveTo(N.x, N.y);
  #|     context.lineTo(E.x, E.y);
  #|     context.lineTo(S.x, S.y);
  #|     context.lineTo(W.x, W.y);
  #|     context.closePath();
  #|     context.stroke();
  #|     context.fillStyle = "#20a9d0";
  #|     context.beginPath();
  #|     context.arc(center.x, center.y - 9 * z, 3.2 * z, 0, Math.PI * 2);
  #|     context.fill();
  #|   }
  #| }

///|
extern "js" fn golden_reference_hash(value : String) -> Double =
  #| (value) => {
  #|   let hash = 2166136261;
  #|   for (let index = 0; index < value.length; index += 1) {
  #|     hash ^= value.charCodeAt(index);
  #|     hash = Math.imul(hash, 16777619);
  #|   }
  #|   return (hash >>> 0) / 4294967296;
  #| }

///|
extern "js" fn golden_draw_reference_tree(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  seed : Double,
  time : Double,
) -> Unit =
  #| (context, sx, sy, zoom, seed, time) => {
  #|   const shade = (hex, factor) => {
  #|     const n = Number.parseInt(hex.slice(1), 16);
  #|     const r = Math.min(255, Math.max(0, ((n >> 16) & 255) * factor));
  #|     const g = Math.min(255, Math.max(0, ((n >> 8) & 255) * factor));
  #|     const b = Math.min(255, Math.max(0, (n & 255) * factor));
  #|     return `rgb(${r | 0},${g | 0},${b | 0})`;
  #|   };
  #|   const sway = Math.sin(time * 0.7 + seed * 20) * 0.35 * zoom;
  #|   // Match the building kit's relative scale: crowns read above a person,
  #|   // below a two-storey roof. All trunks stay vertical in screen space.
  #|   zoom *= 2.5;
  #|   const height = (18 + seed * 7) * zoom;
  #|   context.fillStyle = "rgba(45,70,78,0.14)";
  #|   context.beginPath();
  #|   context.ellipse(
  #|     sx + 3 * zoom, sy + zoom, 8 * zoom, 3.5 * zoom,
  #|     0, 0, Math.PI * 2,
  #|   );
  #|   context.fill();
  #|   context.strokeStyle = "#8a6848";
  #|   context.lineWidth = Math.max(0.9, 2.2 * zoom);
  #|   context.beginPath();
  #|   context.moveTo(sx, sy);
  #|   context.lineTo(sx + sway * 0.3, sy - height * 0.45);
  #|   context.stroke();
  #|   const lobes = [
  #|     { x: -5.5, y: -0.6, rx: 7.2, ry: 5.8, color: "#47764b" },
  #|     { x: 5.2, y: -1.4, rx: 7.5, ry: 6, color: "#6fa653" },
  #|     { x: 0, y: -6.8, rx: 8.2, ry: 6.4, color: "#91c467" },
  #|   ];
  #|   for (const lobe of lobes) {
  #|     context.fillStyle = shade(lobe.color, 0.96 + seed * 0.07);
  #|     context.beginPath();
  #|     context.ellipse(
  #|       sx + sway + lobe.x * zoom,
  #|       sy - height * 0.58 + lobe.y * zoom,
  #|       lobe.rx * zoom, lobe.ry * zoom, 0, 0, Math.PI * 2,
  #|     );
  #|     context.fill();
  #|     context.strokeStyle = "rgba(47,83,53,0.7)";
  #|     context.lineWidth = Math.max(0.55, 0.8 * zoom);
  #|     context.stroke();
  #|   }
  #| }

///|
fn golden_valley_agent_sprite_path(role : String, index : Int32) -> String {
  match role.to_lower() {
    "mayor" => "/tilemap/actors/mayor_walk_strip.png"
    "keeper" => "/tilemap/actors/keeper_walk_strip.png"
    "worker" => "/tilemap/actors/worker_walk_strip.png"
    "researcher" => "/tilemap/actors/researcher_walk_strip.png"
    _ => "/tilemap/actors/roster/resident_\{index.abs() % 64}_walk_strip.png"
  }
}

///|
extern "js" fn golden_draw_sprite_agent(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  sprite_path : String,
  facing_left : Bool,
  bob : Double,
  work_color : String,
  activity_glyph : String,
  activity_label : String,
  preview : Bool,
  selected : Bool,
) -> Unit =
  #| (
  #|   context, sx, sy, zoom, spritePath, facingLeft, bob, workColor,
  #|   activityGlyph, activityLabel, preview, selected,
  #| ) => {
  #|   globalThis.__moontownGoldenAgentSprites ||= new Map();
  #|   const cache = globalThis.__moontownGoldenAgentSprites;
  #|   let sprite = cache.get(spritePath);
  #|   if (!sprite) {
  #|     const image = new Image();
  #|     sprite = { image, ready: false, failed: false };
  #|     cache.set(spritePath, sprite);
  #|     image.decoding = "async";
  #|     image.onload = () => {
  #|       sprite.ready = true;
  #|       const owner=globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|       if (owner?.running && globalThis.__moontownGoldenAgentSprites===cache)
  #|         owner.spritesDirty=true;
  #|     };
  #|     image.onerror = () => {
  #|       sprite.failed = true;
  #|     };
  #|     image.src = spritePath;
  #|   }
  #|   const height = Math.min(82, Math.max(20, 64 * zoom));
  #|   const shadowWidth = height * 0.27;
  #|   context.save();
  #|   context.fillStyle = "rgba(15,23,42,0.24)";
  #|   context.beginPath();
  #|   context.ellipse(
  #|     sx, sy + Math.max(1, zoom * 2),
  #|     shadowWidth, Math.max(2, height * 0.08),
  #|     0, 0, Math.PI * 2,
  #|   );
  #|   context.fill();
  #|   if (selected) {
  #|     context.fillStyle = globalThis.__moontownGoldenValleyCamera?.livingRoom ? "rgba(255,249,226,.12)" : "rgba(251,191,36,0.14)";
  #|     context.strokeStyle = globalThis.__moontownGoldenValleyCamera?.livingRoom ? "rgba(255,249,226,.9)" : "rgba(253,230,138,0.96)";
  #|     context.lineWidth = Math.max(2, zoom * 2.2);
  #|     context.beginPath();
  #|     context.ellipse(
  #|       sx, sy + Math.max(1, zoom * 2),
  #|       Math.max(18, height * 0.38), Math.max(7, height * 0.13),
  #|       0, 0, Math.PI * 2,
  #|     );
  #|     context.fill();
  #|     context.stroke();
  #|   }
  #|   // PREVIEW is a shape as well as a color. Keep this dashed diamond
  #|   // visible at whole-map zoom, while the activity bubble below remains a
  #|   // progressive-detail affordance for closer zoom levels.
  #|   if (preview) {
  #|     const markerRadius = Math.max(7, height * 0.22);
  #|     const markerY = sy - height - Math.max(4, height * 0.08);
  #|     context.strokeStyle = "rgba(221,214,254,0.96)";
  #|     context.lineWidth = Math.max(1.25, zoom * 1.35);
  #|     context.setLineDash([3, 2]);
  #|     context.beginPath();
  #|     context.moveTo(sx, markerY - markerRadius);
  #|     context.lineTo(sx + markerRadius, markerY);
  #|     context.lineTo(sx, markerY + markerRadius);
  #|     context.lineTo(sx - markerRadius, markerY);
  #|     context.closePath();
  #|     context.stroke();
  #|     context.setLineDash([]);
  #|   }
  #|   if (activityGlyph && zoom >= 0.38) {
  #|     const text = zoom >= 0.9 && activityLabel
  #|       ? activityLabel
  #|       : activityGlyph;
  #|     const fontSize = zoom >= 0.9 ? 10 : 12;
  #|     context.font =
  #|       "700 " + fontSize +
  #|       "px \"PingFang SC\", \"Microsoft YaHei\", sans-serif";
  #|     context.textAlign = "center";
  #|     context.textBaseline = "middle";
  #|     const width = Math.max(
  #|       18,
  #|       Math.min(92, context.measureText(text).width + 12),
  #|     );
  #|     const bubbleY = sy - height - Math.max(9, zoom * 12);
  #|     context.fillStyle = preview
  #|       ? "rgba(30,41,59,0.88)"
  #|       : "rgba(2,6,23,0.92)";
  #|     context.strokeStyle = workColor || (
  #|       preview ? "rgba(196,181,253,0.9)" : "rgba(125,211,252,0.9)"
  #|     );
  #|     context.lineWidth = Math.max(1, zoom);
  #|     context.setLineDash(preview ? [3, 2] : []);
  #|     context.beginPath();
  #|     context.roundRect(
  #|       sx - width / 2, bubbleY - 9, width, 18, 8,
  #|     );
  #|     context.fill();
  #|     context.stroke();
  #|     context.setLineDash([]);
  #|     context.fillStyle = preview ? "#ddd6fe" : "#e0f2fe";
  #|     context.fillText(text, sx, bubbleY + 0.5);
  #|   }
  #|   if (sprite.ready && sprite.image.naturalWidth > 0) {
  #|     const image = sprite.image;
  #|     const frameCount = 4;
  #|     const frameWidth = image.naturalWidth / frameCount;
  #|     const frame = ((Math.floor(bob * 0.72) % frameCount) + frameCount) %
  #|       frameCount;
  #|     const width = height * frameWidth / image.naturalHeight;
  #|     const bobY = Math.abs(Math.sin(bob * 0.5)) * Math.max(0.5, zoom);
  #|     context.translate(sx, sy - bobY);
  #|     if (facingLeft) context.scale(-1, 1);
  #|     context.imageSmoothingEnabled = false;
  #|     context.drawImage(
  #|       image,
  #|       frame * frameWidth, 0, frameWidth, image.naturalHeight,
  #|       -width / 2, -height, width, height,
  #|     );
  #|     if (workColor) {
  #|       context.fillStyle = workColor;
  #|       context.beginPath();
  #|       context.arc(width * 0.42, -height * 0.9, Math.max(2, height * 0.08),
  #|         0, Math.PI * 2);
  #|       context.fill();
  #|       context.strokeStyle = "rgba(2,6,23,0.82)";
  #|       context.lineWidth = Math.max(1, zoom * 1.4);
  #|       context.stroke();
  #|     }
  #|   }
  #|   context.restore();
  #| }

///|
fn golden_screen_x(
  world_x : Double,
  world_y : Double,
  viewport_width : Int32,
) -> Double {
  ((world_x - world_y) * 32.0 - golden_valley_camera_x()) *
  golden_valley_camera_zoom() +
  viewport_width.to_double() / 2.0
}

///|
fn golden_screen_y(
  world_x : Double,
  world_y : Double,
  viewport_height : Int32,
) -> Double {
  ((world_x + world_y) * 16.0 - golden_valley_camera_y()) *
  golden_valley_camera_zoom() +
  viewport_height.to_double() / 2.0
}

///|
fn golden_diamond(
  context : @dom.CanvasRenderingContext2D,
  x : Double,
  y : Double,
) -> Unit {
  let half_width = 32.0 * golden_valley_camera_zoom()
  let half_height = 16.0 * golden_valley_camera_zoom()
  context.begin_path()
  context.move_to(x, y - half_height)
  context.line_to(x + half_width, y)
  context.line_to(x, y + half_height)
  context.line_to(x - half_width, y)
  context.close_path()
}

///|
/// The rank grid is presentation-only: an unavailable or invalid grid falls
/// back to the complete semantic graph, while UserDelta roads always remain
/// visible at every zoom. The complete native mesh stays semantic-only when a
/// curated grid is valid; revealing it at close zoom recreates the serpentine
/// extraction artifacts that the schematic is meant to replace.
fn golden_native_road_rank_visible(
  rank_code : String,
  custom : Bool,
  presentation_ready : Bool,
  zoom : Double,
) -> Bool {
  if custom || !presentation_ready {
    return true
  }
  match rank_code {
    "P" => true
    "S" => zoom >= 0.34
    "A" => zoom >= 0.58
    _ => false
  }
}

///|
fn golden_native_road_visible(
  road : TownCanvasRoadCell,
  presentation_ready : Bool,
  zoom : Double,
) -> Bool {
  golden_native_road_rank_visible(
    reference_road_presentation_code_at(road.x, road.y),
    road.custom,
    presentation_ready,
    zoom,
  )
}

///|
/// Filter the semantic connection mask through the same LOD predicate as the
/// neighboring cells. This prevents visible corridors from sprouting stubs
/// toward local streets that are intentionally hidden at overview zoom.
fn golden_native_road_visible_mask(
  roads : Map[String, TownCanvasRoadCell],
  road : TownCanvasRoadCell,
  presentation_ready : Bool,
  zoom : Double,
) -> Int32 {
  let directions = [(0, -1), (1, 0), (0, 1), (-1, 0)]
  let mut visible_mask = 0
  for index in 0..<directions.length() {
    let bit = 1 << index
    if (road.mask & bit) == 0 {
      continue
    }
    let (delta_x, delta_y) = directions[index]
    match roads.get(town_canvas_road_key(road.x + delta_x, road.y + delta_y)) {
      Some(neighbor) if golden_native_road_visible(
          neighbor, presentation_ready, zoom,
        ) => visible_mask = visible_mask | bit
      _ => ()
    }
  }
  visible_mask
}

///|
fn golden_native_road_major(
  road : TownCanvasRoadCell,
  presentation_ready : Bool,
) -> Bool {
  if !presentation_ready || road.custom {
    return road.road_class is @energy_valley_contract.Arterial
  }
  reference_road_presentation_code_at(road.x, road.y) == "P"
}

///|
/// The old-map base chooses terrain before any road detail, bridge deck,
/// building, label, or semantic hit area is overlaid. Preview mode shares this
/// exact decision so hiding those overlays cannot rewrite grass or parcels.
fn golden_canonical_old_map_road_visible(
  road : TownCanvasRoadCell?,
  authoritative_transport : Bool,
  presentation_ready : Bool,
) -> Bool {
  match road {
    Some(value) =>
      if authoritative_transport {
        value.custom
      } else {
        golden_native_road_visible(
          value,
          presentation_ready,
          golden_valley_camera_zoom(),
        )
      }
    None => true
  }
}

///|
fn golden_canonical_old_map_terrain(
  snapshot : @energy_valley_contract.TownSnapshot,
  roads : Map[String, TownCanvasRoadCell],
  road : TownCanvasRoadCell?,
  road_visible : Bool,
  authoritative_transport : Bool,
  x : Int32,
  y : Int32,
) -> String {
  if authoritative_transport || !road_visible {
    town_snapshot_canvas_transport_terrain(snapshot, roads, road, x, y)
  } else {
    town_snapshot_canvas_terrain(snapshot, road, x, y)
  }
}

///|
/// Paint only the canonical old-map terrain/pattern. Road detail and bridge
/// decks remain separate passes, allowing the authoring preview to omit them.
fn golden_draw_canonical_old_map_terrain(
  context : @dom.CanvasRenderingContext2D,
  terrain : String,
  sx : Double,
  sy : Double,
  variation : Double,
  x : Int32,
  y : Int32,
) -> Unit {
  golden_diamond(context, sx, sy)
  if town_paint_daylight_ground(
      context,
      terrain,
      sx,
      sy,
      golden_valley_camera_zoom(),
      x,
      y,
    ) {
    return
  }
  if terrain == "water" || terrain == "bridge" {
    golden_draw_water_detail(
      context,
      sx,
      sy,
      golden_valley_camera_zoom(),
      x.to_double() * 0.31 + y.to_double() * 0.57,
      golden_animation_seconds(),
    )
  } else if terrain == "road" {
    golden_draw_ground_detail(
      context,
      "urban",
      sx,
      sy,
      golden_valley_camera_zoom(),
      variation,
      x + y,
      false,
    )
  } else {
    golden_draw_ground_detail(
      context,
      terrain,
      sx,
      sy,
      golden_valley_camera_zoom(),
      variation,
      x + y,
      false,
    )
  }
}

///|
fn golden_draw_tile(
  context : @dom.CanvasRenderingContext2D,
  snapshot : @energy_valley_contract.TownSnapshot,
  roads : Map[String, TownCanvasRoadCell],
  authoritative_transport : Bool,
  presentation_ready : Bool,
  bridge_graphics_visible : Bool,
  terrain_override : String?,
  x : Int32,
  y : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  let sx = golden_screen_x(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_width,
  )
  let sy = golden_screen_y(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_height,
  )
  if sx < -80.0 ||
    sx > viewport_width.to_double() + 80.0 ||
    sy < -80.0 ||
    sy > viewport_height.to_double() + 80.0 {
    return
  }
  let road = roads.get(town_canvas_road_key(x, y))
  let road_visible = golden_canonical_old_map_road_visible(
    road, authoritative_transport, presentation_ready,
  )
  // Hidden native roads retain their semantic identity for pathfinding and
  // placement, but recover neutral underlying terrain at this presentation LOD.
  let terrain = terrain_override.unwrap_or(
    golden_canonical_old_map_terrain(
      snapshot, roads, road, road_visible, authoritative_transport, x, y,
    ),
  )
  let variation = town_scene_ground_variation(x, y)
  golden_draw_canonical_old_map_terrain(
    context, terrain, sx, sy, variation, x, y,
  )
  match road {
    Some(value) if bridge_graphics_visible &&
      terrain == "bridge" &&
      road_visible =>
      golden_draw_bridge_detail(
        context,
        sx,
        sy,
        golden_valley_camera_zoom(),
        golden_native_road_visible_mask(
          roads,
          value,
          presentation_ready,
          golden_valley_camera_zoom(),
        ),
      )
    _ => ()
  }
}

///|
fn golden_draw_road_overlay_tile(
  context : @dom.CanvasRenderingContext2D,
  roads : Map[String, TownCanvasRoadCell],
  road : TownCanvasRoadCell?,
  presentation_ready : Bool,
  x : Int32,
  y : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  let semantic_road = match road {
    Some(value) if !value.bridge &&
      golden_native_road_visible(
        value,
        presentation_ready,
        golden_valley_camera_zoom(),
      ) => value
    _ => return
  }
  let sx = golden_screen_x(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_width,
  )
  let sy = golden_screen_y(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_height,
  )
  if sx < -120.0 ||
    sx > viewport_width.to_double() + 120.0 ||
    sy < -120.0 ||
    sy > viewport_height.to_double() + 120.0 {
    return
  }
  golden_draw_road_detail(
    context,
    sx,
    sy,
    golden_valley_camera_zoom(),
    golden_native_road_visible_mask(
      roads,
      semantic_road,
      presentation_ready,
      golden_valley_camera_zoom(),
    ),
    golden_native_road_major(semantic_road, presentation_ready),
  )
}

///|
extern "js" fn golden_draw_iso_box(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  height : Double,
  roof : String,
  left : String,
  right : String,
) -> Unit =
  #| (context, sx, sy, width, depth, height, roof, left, right) => {
  #|   const civicZoom = globalThis.innerWidth < 640
  #|     ? 0.34
  #|     : globalThis.innerWidth < 1100 || globalThis.innerHeight < 800
  #|       ? 0.42
  #|       : 0.5;
  #|   const camera = globalThis.__moontownGoldenValleyCamera || { z: civicZoom };
  #|   const zoom = camera.z;
  #|   const scaledHeight = height * zoom / 0.95;
  #|   const halfWidth = 16 * zoom;
  #|   const halfHeight = 8 * zoom;
  #|   const topY = sy - scaledHeight;
  #|   const north = [
  #|     sx + (depth - width) * halfWidth,
  #|     topY - (width + depth) * halfHeight,
  #|   ];
  #|   const east = [
  #|     sx + (width + depth) * halfWidth,
  #|     topY + (width - depth) * halfHeight,
  #|   ];
  #|   const south = [
  #|     sx + (width - depth) * halfWidth,
  #|     topY + (width + depth) * halfHeight,
  #|   ];
  #|   const west = [
  #|     sx - (width + depth) * halfWidth,
  #|     topY + (depth - width) * halfHeight,
  #|   ];
  #|   const parse = hex => {
  #|     const value = hex.replace("#", "");
  #|     const full = value.length === 3
  #|       ? value.split("").map(ch => ch + ch).join("")
  #|       : value;
  #|     return [
  #|       parseInt(full.slice(0, 2), 16),
  #|       parseInt(full.slice(2, 4), 16),
  #|       parseInt(full.slice(4, 6), 16),
  #|     ];
  #|   };
  #|   const clamp = value => Math.max(0, Math.min(255, Math.round(value)));
  #|   const shade = (hex, amount) => {
  #|     const [r, g, b] = parse(hex);
  #|     const lift = amount >= 0
  #|       ? channel => channel + (255 - channel) * amount
  #|       : channel => channel * (1 + amount);
  #|     return `rgb(${clamp(lift(r))},${clamp(lift(g))},${clamp(lift(b))})`;
  #|   };
  #|   const fillPoly = points => {
  #|     context.beginPath();
  #|     context.moveTo(points[0][0], points[0][1]);
  #|     for (let index = 1; index < points.length; index += 1) {
  #|       context.lineTo(points[index][0], points[index][1]);
  #|     }
  #|     context.closePath();
  #|   };
  #|   // Matte two-value faces with one precise outline. Distinct planes,
  #|   // rather than material gradients, carry the 2.5D massing.
  #|   const leftFace = [
  #|     west,
  #|     south,
  #|     [south[0], south[1] + scaledHeight],
  #|     [west[0], west[1] + scaledHeight],
  #|   ];
  #|   fillPoly(leftFace);
  #|   context.fillStyle = left;
  #|   context.fill();
  #|   const rightFace = [
  #|     south,
  #|     east,
  #|     [east[0], east[1] + scaledHeight],
  #|     [south[0], south[1] + scaledHeight],
  #|   ];
  #|   fillPoly(rightFace);
  #|   context.fillStyle = right;
  #|   context.fill();
  #|   const roofFace = [north, east, south, west];
  #|   fillPoly(roofFace);
  #|   context.fillStyle = roof;
  #|   context.fill();
  #|   context.lineJoin = "round";
  #|   context.lineWidth = Math.max(0.75, zoom * 1.25);
  #|   context.strokeStyle = "rgba(53,76,88,0.72)";
  #|   for (const face of [leftFace, rightFace, roofFace]) {
  #|     fillPoly(face);
  #|     context.stroke();
  #|   }
  #|   // A single warm-white sun edge establishes the light direction.
  #|   context.beginPath();
  #|   context.moveTo(west[0], west[1]);
  #|   context.lineTo(north[0], north[1]);
  #|   context.lineTo(east[0], east[1]);
  #|   context.strokeStyle = shade(roof, 0.24);
  #|   context.lineWidth = Math.max(0.65, zoom);
  #|   context.stroke();
  #| }

///|
fn golden_building_colors(style : String) -> (String, String, String) {
  match style {
    "tower" => ("#f5f2e9", "#83bed0", "#5f98ad")
    "custom-tower" => ("#e9f0ef", "#87b5bd", "#668f9b")
    "lab" => ("#f5f2e9", "#d4d3cc", "#83bed0")
    "custom-lab" => ("#ede5d4", "#c7b79f", "#75aabb")
    "hall" | "custom-hall" => ("#f5f2e9", "#d4d3cc", "#b9c7c7")
    "garden" => ("#91c467", "#6fa653", "#47764b")
    "home" => ("#f5f2e9", "#d7c9b4", "#b8895b")
    "custom-home" => ("#f1f0ea", "#bdced0", "#8caab0")
    "radar" => ("#f5f2e9", "#d4d3cc", "#83bed0")
    "market" => ("#ede5d4", "#b8895b", "#956a47")
    "plaza" => ("#f5f2e9", "#d4d3cc", "#b8b9b3")
    _ => ("#f5f2e9", "#d4d3cc", "#b7b8b2")
  }
}

///|
fn town_snapshot_place_work_status(
  snapshot : @energy_valley_contract.TownSnapshot,
  place_id : @energy_valley_contract.StableId,
) -> String {
  let mut rank = 0
  let mut status = ""
  for presence in snapshot.presences_at(place_id) {
    match snapshot.find_actor_profile(presence.actor_id) {
      Some(profile) if profile.source_kind
        is @energy_valley_contract.RuntimeEvidence => {
        let (candidate_rank, candidate_status) = match profile.state {
          @energy_valley_contract.ActorStateFailed => (7, "failed")
          @energy_valley_contract.ActorStateBlocked => (6, "blocked")
          @energy_valley_contract.ActorStateWaitingReview =>
            (5, "waiting_review")
          @energy_valley_contract.ActorStateActive => (4, "running")
          @energy_valley_contract.ActorStateAssigned => (3, "assigned")
          @energy_valley_contract.ActorStateCompleted => (2, "completed")
          @energy_valley_contract.ActorStateIdle => (1, "idle")
        }
        if candidate_rank > rank {
          rank = candidate_rank
          status = candidate_status
        }
      }
      _ => ()
    }
  }
  status
}

///|
fn golden_civic_hero_label(module_key : String?) -> Bool {
  match module_key {
    Some(value) =>
      match value {
        "town-shell"
        | "contest-express"
        | "resident-twins"
        | "ai-garden"
        | "social-square"
        | "research-ai-agents"
        | "physical-bridge" => true
        other if other.contains("transit") || other.contains("mobility") => true
        _ => false
      }
    None => false
  }
}

///|
fn golden_draw_building(
  context : @dom.CanvasRenderingContext2D,
  building : TownCanvasBuilding,
  selected : Bool,
  work_status : String,
  viewport_width : Int32,
  viewport_height : Int32,
  hour : Double,
) -> Unit {
  let center_x = building.x.to_double() + building.width.to_double() / 2.0
  let center_y = building.y.to_double() + building.depth.to_double() / 2.0
  let sx = golden_screen_x(center_x, center_y, viewport_width)
  let sy = golden_screen_y(center_x, center_y, viewport_height)
  let height = building.floors.to_double() * 24.7
  let (roof, left, right) = golden_building_colors(building.style)
  let zoom = golden_valley_camera_zoom()
  golden_draw_reference_building_shadow(
    context,
    sx,
    sy,
    building.width.to_double(),
    building.depth.to_double(),
    golden_valley_camera_zoom(),
  )
  // Landmark ownership wins even while its image is loading or unavailable;
  // an ambient skin must never flash underneath a canonical module. Only a
  // building with no landmark candidate may enter the bounded ambient pack.
  let authored_asset_path = if golden_spring_building_asset_visible(
      sx,
      sy,
      building.width.to_double(),
      building.depth.to_double(),
      zoom,
      viewport_width,
      viewport_height,
    ) {
    golden_spring_building_asset_path(building, zoom)
  } else {
    None
  }
  let authored_skin_drawn = match authored_asset_path {
    Some(asset_path) =>
      golden_draw_spring_civic_building_asset(
        context,
        asset_path,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        zoom,
        selected,
      )
    None => false
  }
  if !authored_skin_drawn {
    if building.style == "market" {
      for column in 0..<2 {
        for row in 0..<2 {
          let stall_x = building.x.to_double() +
            column.to_double() * building.width.to_double() / 2.0 +
            0.08
          let stall_y = building.y.to_double() +
            row.to_double() * building.depth.to_double() / 2.0 +
            0.08
          let stall_width = building.width.to_double() / 2.0 - 0.15
          let stall_depth = building.depth.to_double() / 2.0 - 0.15
          let stall_center_x = stall_x + stall_width / 2.0
          let stall_center_y = stall_y + stall_depth / 2.0
          golden_draw_iso_box(
            context,
            golden_screen_x(stall_center_x, stall_center_y, viewport_width),
            golden_screen_y(stall_center_x, stall_center_y, viewport_height),
            stall_width,
            stall_depth,
            6.65,
            "#f0ead8",
            "#c8bfa8",
            "#aaa28c",
          )
        }
      }
    } else if building.style == "home" || building.style == "custom-home" {
      let half_width = building.width.to_double() / 2.0
      let first_center_x = building.x.to_double() + half_width / 2.0
      let first_center_y = building.y.to_double() +
        building.depth.to_double() / 2.0
      golden_draw_iso_box(
        context,
        golden_screen_x(first_center_x, first_center_y, viewport_width),
        golden_screen_y(first_center_x, first_center_y, viewport_height),
        half_width,
        building.depth.to_double(),
        height * 0.85,
        roof,
        left,
        right,
      )
      let second_depth = building.depth.to_double() - 0.3
      let second_center_x = building.x.to_double() +
        half_width +
        half_width / 2.0
      let second_center_y = building.y.to_double() + 0.3 + second_depth / 2.0
      golden_draw_iso_box(
        context,
        golden_screen_x(second_center_x, second_center_y, viewport_width),
        golden_screen_y(second_center_x, second_center_y, viewport_height),
        half_width,
        second_depth,
        height,
        if building.style == "custom-home" {
          roof
        } else {
          "#f5f2e9"
        },
        if building.style == "custom-home" {
          left
        } else {
          "#d7c9b4"
        },
        if building.style == "custom-home" {
          right
        } else {
          "#b8895b"
        },
      )
    } else if building.style == "tower" || building.style == "custom-tower" {
      let rear_depth = building.depth.to_double() - 0.6
      let rear_center_x = building.x.to_double() +
        building.width.to_double() / 2.0
      let rear_center_y = building.y.to_double() + 0.6 + rear_depth / 2.0
      golden_draw_iso_box(
        context,
        golden_screen_x(rear_center_x, rear_center_y, viewport_width),
        golden_screen_y(rear_center_x, rear_center_y, viewport_height),
        building.width.to_double(),
        rear_depth,
        height,
        roof,
        left,
        right,
      )
      let front_width = building.width.to_double() - 0.3
      let front_center_x = building.x.to_double() + 0.3 + front_width / 2.0
      let front_center_y = building.y.to_double() + 0.3
      golden_draw_iso_box(
        context,
        golden_screen_x(front_center_x, front_center_y, viewport_width),
        golden_screen_y(front_center_x, front_center_y, viewport_height),
        front_width,
        0.6,
        height + 7.6,
        roof,
        left,
        right,
      )
    } else {
      let body_height = if building.style == "garden" {
        4.75
      } else if building.style == "plaza" {
        3.8
      } else if building.style == "radar" {
        height * 0.6
      } else {
        height
      }
      golden_draw_iso_box(
        context,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        body_height,
        roof,
        left,
        right,
      )
    }
    if building.style != "garden" &&
      building.style != "plaza" &&
      building.style != "market" {
      let columns = if building.width <= 3 {
        2
      } else if building.width <= 6 {
        3
      } else {
        4
      }
      let rows = if building.floors > 3 { 3 } else { building.floors }
      let lit_fraction = if hour < 6.0 || hour >= 19.0 { 0.62 } else { 0.0 }
      golden_draw_iso_windows(
        context,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        if building.style == "radar" {
          height * 0.6
        } else {
          height
        },
        golden_valley_camera_zoom(),
        columns,
        rows,
        lit_fraction,
      )
    }
    if building.style == "lab" || building.style == "custom-lab" {
      let first_center_x = building.x.to_double() +
        building.width.to_double() / 2.0
      let first_center_y = building.y.to_double() + 0.6
      golden_draw_iso_box(
        context,
        golden_screen_x(first_center_x, first_center_y, viewport_width),
        golden_screen_y(first_center_x, first_center_y, viewport_height),
        1.4,
        0.55,
        height + 2.2,
        "#83bed0",
        "#6897a6",
        "#507887",
      )
    }
    golden_draw_reference_building_details(
      context,
      building.style,
      building.name,
      building.x.to_double(),
      building.y.to_double(),
      building.width.to_double(),
      building.depth.to_double(),
      height,
      viewport_width,
      viewport_height,
      golden_animation_seconds(),
      selected,
    )
    if building.style == "garden" {
      let tree_x = building.x.to_double() + 0.5
      let tree_y = building.y.to_double() + building.depth.to_double() - 0.5
      golden_draw_reference_tree(
        context,
        golden_screen_x(tree_x, tree_y, viewport_width),
        golden_screen_y(tree_x, tree_y, viewport_height),
        golden_valley_camera_zoom() * 0.8,
        golden_reference_hash("civic-ai-garden-\{building.x}-\{building.y}"),
        golden_animation_seconds(),
      )
    }
  }
  let label_x = if authored_skin_drawn {
    sx
  } else if building.style == "tower" || building.style == "custom-tower" {
    let front_width = building.width.to_double() - 0.3
    golden_screen_x(
      building.x.to_double() + 0.3 + front_width / 2.0,
      building.y.to_double() + 0.3,
      viewport_width,
    )
  } else if building.style == "home" || building.style == "custom-home" {
    let half_width = building.width.to_double() / 2.0
    let second_depth = building.depth.to_double() - 0.3
    golden_screen_x(
      building.x.to_double() + half_width + half_width / 2.0,
      building.y.to_double() + 0.3 + second_depth / 2.0,
      viewport_width,
    )
  } else {
    sx
  }
  let top_center_y = if authored_skin_drawn {
    golden_spring_civic_building_top_y(
      sy,
      building.width.to_double(),
      building.depth.to_double(),
      zoom,
    )
  } else if building.style == "garden" {
    sy - 18.0 * zoom
  } else if building.style == "plaza" {
    sy - 14.0 * zoom
  } else if building.style == "market" {
    sy
  } else if building.style == "radar" {
    sy - height * 0.6 * zoom / 0.95
  } else if building.style == "tower" || building.style == "custom-tower" {
    sy - (height + 7.6) * zoom / 0.95
  } else {
    sy - height * zoom / 0.95
  }
  let font_size = if 11.0 * zoom < 10.0 { 10.0 } else { 11.0 * zoom }
  golden_ctx_font(
    context,
    "\{font_size}px \"PingFang SC\", \"Microsoft YaHei\", sans-serif",
  )
  golden_ctx_text_align(context, "center")
  golden_ctx_text_baseline(context, "middle")
  let label_y = top_center_y - 14.0 * zoom
  let show_label = selected ||
    !work_status.is_empty() ||
    zoom >= 0.72 ||
    (zoom >= 0.42 && golden_civic_hero_label(building.module_key))
  if show_label {
    let label_width = golden_ctx_measure_text(context, building.name)
    golden_ctx_fill_style(context, "rgba(245,242,233,.94)")
    context.begin_path()
    context.round_rect(
      label_x - label_width / 2.0 - 6.0,
      label_y - 9.0,
      label_width + 12.0,
      16.0,
      8.0,
    )
    context.fill()
    golden_ctx_stroke_style(context, "rgba(64,88,102,.42)")
    golden_ctx_line_width(context, 0.8)
    context.stroke()
    golden_ctx_fill_style(context, "#334b57")
    context.fill_text(building.name, label_x, label_y)
  }
  if golden_policy_hall_publication_highlight(building.module_key) {
    golden_draw_policy_hall_publication_highlight(
      context,
      sx,
      sy,
      top_center_y,
      building.width.to_double(),
      building.depth.to_double(),
      zoom,
      golden_policy_hall_publication_badge(),
      selected,
      golden_prefers_reduced_motion(),
      golden_animation_seconds(),
    )
  }
  if !work_status.is_empty() {
    let color = golden_valley_work_status_color(work_status)
    let pulse = (golden_math_sin(golden_animation_seconds() * 4.5) + 1.0) / 2.0
    let beacon_y = top_center_y - 25.0 * zoom
    golden_ctx_fill_style(context, color)
    context.begin_path()
    context.arc(label_x, beacon_y, 3.2 * zoom, 0.0, 6.29)
    context.fill()
    if work_status == "running" ||
      work_status == "waiting_review" ||
      work_status == "blocked" {
      golden_ctx_stroke_style(context, color)
      golden_ctx_global_alpha(context, 0.25 + pulse * 0.4)
      golden_ctx_line_width(context, 1.3 * zoom)
      context.begin_path()
      context.arc(label_x, beacon_y, (6.0 + pulse * 5.0) * zoom, 0.0, 6.29)
      context.stroke()
      golden_ctx_global_alpha(context, 1.0)
    }
  }
}

///|
fn golden_draw_agents_at_depth(
  context : @dom.CanvasRenderingContext2D,
  agents : Array[GoldenValleyCanvasAgent],
  depth : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  for agent in agents {
    if (agent.x + agent.y + 0.45).floor().to_int() != depth {
      continue
    }
    let sx = golden_screen_x(agent.x, agent.y, viewport_width)
    let sy = golden_screen_y(agent.x, agent.y, viewport_height)
    if sx < -30.0 ||
      sx > viewport_width.to_double() + 30.0 ||
      sy < -30.0 ||
      sy > viewport_height.to_double() + 30.0 {
      continue
    }
    golden_draw_sprite_agent(
      context,
      sx,
      sy,
      if golden_valley_camera_zoom() < 0.32 {
        0.32
      } else {
        golden_valley_camera_zoom()
      },
      agent.sprite_path,
      agent.facing_left,
      agent.bob,
      agent.work_color,
      agent.activity_glyph,
      agent.activity_label,
      agent.preview,
      agent.selected,
    )
  }
}

///|
fn golden_draw_weather(
  context : @dom.CanvasRenderingContext2D,
  weather : EnergyWeather,
  tick : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  match weather {
    Sunny => ()
    Cloudy => {
      golden_ctx_fill_style(context, "rgba(91,107,125,.08)")
      context.fill_rect(
        0.0,
        0.0,
        viewport_width.to_double(),
        viewport_height.to_double(),
      )
    }
    Rain => {
      golden_ctx_stroke_style(context, "rgba(196,229,240,.38)")
      golden_ctx_line_width(context, 0.9)
      for index in 0..<80 {
        let x = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick,
          281,
          viewport_width,
        )
        let y = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick,
          283,
          viewport_height,
        )
        context.begin_path()
        context.move_to(x.to_double(), y.to_double())
        context.line_to(x.to_double() - 4.0, y.to_double() + 11.0)
        context.stroke()
      }
    }
    Snow => {
      golden_ctx_fill_style(context, "rgba(240,248,255,.58)")
      for index in 0..<58 {
        let x = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick / 2,
          293,
          viewport_width,
        )
        let y = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick,
          307,
          viewport_height,
        )
        let size = 0.8 +
          energy_valley_variation(
            active_energy_valley_seed(),
            index,
            1,
            311,
            18,
          ).to_double() /
          10.0
        context.begin_path()
        context.arc(x.to_double(), y.to_double(), size, 0.0, 6.29)
        context.fill()
      }
    }
  }
}

///|
fn town_canvas_follow_position(view : TownCanvasViewState) -> (Double, Double)? {
  if !view.follow_enabled {
    return None
  }
  match view.player_motion {
    Some(motion) => {
      let elapsed = golden_animation_seconds() - motion.started_seconds
      if elapsed < 0.0 {
        return Some((motion.from_x, motion.from_y))
      }
      let walked = elapsed * player_walk_speed
      let total = player_path_length(motion.path)
      if walked >= total {
        Some(player_point_along(motion.path, total))
      } else {
        Some(player_point_along(motion.path, walked))
      }
    }
    None => view.player_idle_position
  }
}

///|
fn draw_golden_valley_canvas(
  snapshot : @energy_valley_contract.TownSnapshot,
  view : TownCanvasViewState,
  street~ : Bool = false,
) -> Bool {
  let canvas_id = "energy-valley-canvas"
  match town_canvas_follow_position(view) {
    Some((x, y)) => golden_follow_camera(x, y)
    None => ()
  }
  prepare_golden_valley_canvas(canvas_id)
  let width = golden_valley_canvas_width(canvas_id)
  let height = golden_valley_canvas_height(canvas_id)
  match @canvas.get_context2d(canvas_id) {
    None => false
    Some(context) => {
      if wenyu_scene_default_requested() ||
        wenyu_gentle_ground_trial_requested() {
        draw_wenyu_gentle_ground_trial(
          context,
          snapshot,
          view,
          width,
          height,
          street~,
        )
        if street {
          street_project_entries(width, height)
        }
        return true
      }
      if view.intersection_preview &&
        reference_intersection_preview_graph_ready() {
        return draw_intersection_road_preview_frame(
          context, snapshot, view, width, height,
        )
      }
      let benchmark_started = golden_canvas_benchmark_now()
      context.clear_rect(0.0, 0.0, width.to_double(), height.to_double())
      let hour = view.hour
      golden_draw_background(context, width, height, hour)
      // Every spatial fact below is projected from the immutable snapshot
      // prepared by page orchestration. Canvas never runs world compilation.
      let ecosystem_town_snapshot = snapshot
      let canvas_roads = town_snapshot_canvas_roads(ecosystem_town_snapshot)
      let canvas_road_lookup = town_snapshot_canvas_road_lookup(canvas_roads)
      let canvas_cols = town_snapshot_canvas_cols(ecosystem_town_snapshot)
      let canvas_rows = town_snapshot_canvas_rows(ecosystem_town_snapshot)
      let canvas_installations = town_snapshot_installations_by_depth(
        ecosystem_town_snapshot,
      )
      let canvas_buildings = town_snapshot_canvas_buildings(
        ecosystem_town_snapshot,
      )
      let authoritative_transport = authoritative_energy_valley_transport_ready()
      let presentation_ready = !authoritative_transport &&
        reference_road_presentation_snapshot_ready()
      // Chunk traversal is presentation-only: each nested iteration still
      // resolves and draws one semantic tile. Culling whole off-screen chunks
      // avoids paying for the invisible majority of the 256 × 144 world.
      let visible_chunks = golden_canvas_visible_tile_chunks(
        canvas_cols,
        canvas_rows,
        width,
        height,
        golden_valley_camera_x(),
        golden_valley_camera_y(),
        golden_valley_camera_zoom(),
      )
      for chunk in visible_chunks {
        for y in chunk.min_y..<chunk.max_y {
          for x in chunk.min_x..<chunk.max_x {
            golden_draw_tile(
              context,
              ecosystem_town_snapshot,
              canvas_road_lookup,
              authoritative_transport,
              presentation_ready,
              true,
              None,
              x,
              y,
              width,
              height,
            )
          }
        }
      }
      if authoritative_transport {
        golden_draw_authoritative_energy_valley_transport_overlay(
          context, canvas_buildings, width, height,
        )
        // The OSM layer replaces only the immutable base presentation. Local
        // RoadTool deltas remain visible on top of it and keep their semantic
        // masks, paving, and pathfinding identity.
        for chunk in visible_chunks {
          for y in chunk.min_y..<chunk.max_y {
            for x in chunk.min_x..<chunk.max_x {
              let road = canvas_road_lookup.get(town_canvas_road_key(x, y))
              match road {
                Some(value) if town_canvas_road_overlay_visible_with_transport(
                    value, true,
                  ) =>
                  golden_draw_road_overlay_tile(
                    context, canvas_road_lookup, road, presentation_ready, x, y,
                    width, height,
                  )
                _ => ()
              }
            }
          }
        }
      } else {
        for chunk in visible_chunks {
          for y in chunk.min_y..<chunk.max_y {
            for x in chunk.min_x..<chunk.max_x {
              golden_draw_road_overlay_tile(
                context,
                canvas_road_lookup,
                canvas_road_lookup.get(town_canvas_road_key(x, y)),
                presentation_ready,
                x,
                y,
                width,
                height,
              )
            }
          }
        }
      }
      golden_draw_town_snapshot_metro_underlay(
        context,
        ecosystem_town_snapshot,
        view.metro_visible,
        width,
        height,
      )
      // Runtime and public-life overlays consume the same semantic frame.
      golden_draw_ecosystem_pedestrian_spurs(
        context, ecosystem_town_snapshot, width, height,
      )
      let canvas_building_work_statuses : Array[String] = []
      let canvas_building_status_tie_breaks : Array[String] = []
      for semantic_building in canvas_buildings {
        canvas_building_work_statuses.push(
          town_snapshot_place_work_status(
            ecosystem_town_snapshot,
            semantic_building.place_id,
          ),
        )
        canvas_building_status_tie_breaks.push(
          golden_status_pin_tie_break(
            semantic_building.module_key,
            semantic_building.place_id,
          ),
        )
      }
      let canvas_status_pin_indices = golden_status_pin_indices(
        canvas_building_work_statuses, canvas_building_status_tie_breaks,
      )
      golden_draw_selected_town_snapshot_relations(
        context,
        ecosystem_town_snapshot,
        view.selected_place_id,
        width,
        height,
      )
      golden_draw_active_ecosystem_exchanges(
        context, ecosystem_town_snapshot, width, height,
      )
      let agents = town_snapshot_canvas_agents(
        ecosystem_town_snapshot,
        golden_animation_seconds(),
        golden_prefers_reduced_motion(),
        view.selected_actor_id,
      )
      golden_begin_spring_civic_building_asset_frame()
      for depth in 0..<(canvas_cols + canvas_rows + 32) {
        match canvas_installations.get(depth) {
          Some(installations) =>
            golden_draw_town_snapshot_installations(
              context, installations, authoritative_transport, width, height, hour,
            )
          None => ()
        }
        golden_draw_agents_at_depth(context, agents, depth, width, height)
        for building_index, semantic_building in canvas_buildings {
          if semantic_building.x +
            semantic_building.y +
            semantic_building.width +
            semantic_building.depth ==
            depth {
            let selected = view.selected_place_id ==
              Some(semantic_building.place_id)
            let work_status = if canvas_status_pin_indices.contains(
                building_index,
              ) {
              canvas_building_work_statuses[building_index]
            } else {
              ""
            }
            golden_draw_building(
              context, semantic_building, selected, work_status, width, height, hour,
            )
            golden_draw_ecosystem_place_layer(
              context, ecosystem_town_snapshot, semantic_building, selected, width,
              height,
            )
          }
        }
      }
      golden_end_spring_civic_building_asset_frame()
      golden_draw_town_snapshot_metro_landmarks(
        context,
        ecosystem_town_snapshot,
        view.metro_visible,
        width,
        height,
      )
      golden_draw_weather(context, view.weather, view.tick, width, height)
      golden_draw_day_night(context, width, height, hour)
      golden_ctx_global_alpha(context, 1.0)
      // Intersection calibration is an authoring overlay on the accepted
      // MoonTown frame. It never replaces or mutates the map beneath it.
      if view.authoring_overlay &&
        energy_valley_intersection_reference_requested() {
        intersection_reference_draw_points(context, width, height)
      }
      let visible_tile_visits = golden_canvas_chunk_tile_count(visible_chunks) *
        2
      golden_canvas_record_full_paint(
        golden_canvas_benchmark_now() - benchmark_started,
        visible_chunks.length(),
        visible_tile_visits,
        canvas_cols * canvas_rows * 2,
      )
      // Publish pointer truth only after this exact semantic frame completed a
      // real draw. A queued-but-not-painted Model must never replace the frame
      // that remains visible to the user.
      golden_valley_accept_canvas_frame_with_runtime_eligibility(
        snapshot,
        view.runtime_agent_interaction_enabled,
      )
      true
    }
  }
}

///|
extern "js" fn defer_unchanged_street_canvas(
  world : @energy_valley_contract.CompiledTownWorld,
  night : Bool,
) -> Bool =
  #| (world,night) => globalThis.__townWheel?.defer(world,night)===true

///|
fn render_golden_valley_canvas(
  dispatch : Dispatch[Msg],
  snapshot : @energy_valley_contract.TownSnapshot,
  view : TownCanvasViewState,
  tool~ : EnergyTool = InspectTool,
  living_room~ : Bool = false,
  street_overview~ : Bool = false,
) -> @rabbita.Html {
  schedule_golden_valley_canvas(() => {
    prepare_street_living_room_camera(living_room, overview=street_overview)
    // Drawing first preserves the accepted-frame contract: input and the
    // continuous animator only adopt this snapshot after a successful paint.
    if (
        living_room &&
        defer_unchanged_street_canvas(
          snapshot.world,
          golden_public_realm_is_night(view.hour),
        )
      ) ||
      draw_golden_valley_canvas(snapshot, view, street=living_room) {
      install_golden_valley_canvas_input(
        () => {
          prepare_street_living_room_camera(
            living_room,
            overview=street_overview,
          )
          if !draw_golden_valley_canvas(snapshot, view, street=living_room) {
            stop_golden_valley_canvas()
          }
        },
        () => {
          golden_release_spring_civic_building_assets()
          golden_valley_clear_canvas_frame()
        },
        !living_room && wenyu_gentle_ground_trial_requested(),
        match tool {
          InspectTool => "inspect"
          RoadTool | ParkTool => "paint"
          _ => "place"
        },
      )
      if !view.intersection_preview {
        install_player_walk_keys()
      } else if living_room {
        install_player_walk_keys()
      }
    } else {
      stop_golden_valley_canvas()
    }
  })
  let canvas_attrs = @html.Attrs::build()
    .aria_label(
      if view.intersection_preview {
        if living_room {
          "街区漫游，点击道路行走，拖动环顾"
        } else {
          "能源谷可交互路网地图"
        }
      } else if living_room {
        "街区漫游，点击道路行走，拖动环顾"
      } else {
        "能源谷可交互等距地图"
      },
    )
    .tabindex(0)
    .on_click(_ => {
      dispatch(
        EnergyCanvasClick(golden_valley_action_x(), golden_valley_action_y()),
      )
    })
  canvas(
    id="energy-valley-canvas",
    class="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing",
    attrs=canvas_attrs,
    no_children(),
  )
}
