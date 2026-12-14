/* ==========================================================================
   Scanlate Studio — Minimalist Dual-Theme Stylesheet
   Default: Clean White | Toggle: AMOLED Dark
   ========================================================================== */

:root {
  --bg-app: #FFFFFF;
  --bg-surface: #F8FAFC;
  --bg-surface-hover: #F1F5F9;
  --bg-elevated: #FFFFFF;
  --bg-canvas: #E2E8F0;
  --text-primary: #0F172A;
  --text-secondary: #475569;
  --text-muted: #64748B;
  --border-subtle: #E2E8F0;
  --border-strong: #CBD5E1;
  --accent: #2563EB;
  --accent-hover: #1D4ED8;
  --accent-soft: rgba(37, 99, 235, 0.10);
  --danger: #DC2626;
  --danger-soft: rgba(220, 38, 38, 0.10);
  --success: #16A34A;
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 8px 24px rgba(15, 23, 42, 0.08);
  --shadow-lg: 0 20px 40px rgba(15, 23, 42, 0.14);
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --font-ui: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
}

html[data-theme="amoled"] {
  --bg-app: #000000;
  --bg-surface: #0A0A0A;
  --bg-surface-hover: #141414;
  --bg-elevated: #0D0D0D;
  --bg-canvas: #050505;
  --text-primary: #F8FAFC;
  --text-secondary: #A1A1AA;
  --text-muted: #71717A;
  --border-subtle: #1E1E1E;
  --border-strong: #2E2E2E;
  --accent: #3B82F6;
  --accent-hover: #60A5FA;
  --accent-soft: rgba(59, 130, 246, 0.16);
  --danger: #EF4444;
  --danger-soft: rgba(239, 68, 68, 0.16);
  --success: #22C55E;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.6);
  --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.75);
  --shadow-lg: 0 20px 40px rgba(0, 0, 0, 0.9);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
  max-width: 100%;
  overflow-x: hidden;
  background: var(--bg-app);
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 13px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
}

[hidden] {
  display: none !important;
}

/* App Shell */
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  width: 100%;
  max-width: 100vw;
  overflow: hidden;
}

/* Top Bar */
.topbar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  background: var(--bg-app);
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.topbar::-webkit-scrollbar {
  display: none;
}

.topbar-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.topbar-divider {
  width: 1px;
  height: 24px;
  background: var(--border-subtle);
  flex-shrink: 0;
}

.topbar-spacer {
  flex: 1 1 auto;
  min-width: 8px;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-md);
  background: var(--accent-soft);
  color: var(--accent);
  display: grid;
  place-items: center;
  border: 1px solid var(--border-subtle);
  overflow: hidden;
}

.brand-icon-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.brand-name {
  font-weight: 700;
  font-size: 14px;
  letter-spacing: -0.02em;
}

.brand-badge {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  color: var(--text-secondary);
}

.brand-subtitle {
  font-size: 11px;
  color: var(--text-muted);
  white-space: nowrap;
}

/* Buttons & Controls */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 11px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  font-family: var(--font-ui);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, opacity 0.14s ease;
}

.btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.btn-sm {
  height: 28px;
  padding: 0 9px;
  font-size: 12px;
}

.btn-xs {
  height: 24px;
  padding: 0 7px;
  font-size: 11px;
}

.btn-primary {
  background: var(--accent);
  color: #FFFFFF;
  border-color: var(--accent);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
}

.btn-secondary {
  background: var(--bg-surface);
  color: var(--text-primary);
  border-color: var(--border-subtle);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--bg-surface-hover);
  border-color: var(--border-strong);
}

.btn-accent-outline {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: rgba(37, 99, 235, 0.25);
}

.btn-accent-outline:hover:not(:disabled) {
  background: rgba(37, 99, 235, 0.18);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}

.btn-ghost:hover:not(:disabled) {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.btn-danger-ghost {
  background: transparent;
  color: var(--danger);
}

.btn-danger-ghost:hover:not(:disabled) {
  background: var(--danger-soft);
}

.mono-btn {
  font-family: var(--font-mono);
  font-weight: 600;
  min-width: 28px;
}

/* Segmented Control */
.segmented-control {
  display: inline-flex;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 2px;
  gap: 2px;
}

.seg-btn {
  height: 26px;
  padding: 0 9px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-ui);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
}

.seg-btn:hover {
  color: var(--text-primary);
}

.seg-btn.active {
  background: var(--bg-elevated);
  color: var(--text-primary);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-subtle);
}

/* Language Pair */
.lang-pair {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 2px 6px;
  height: 32px;
}

.select-compact {
  border: none;
  background: transparent;
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
}

.select-compact option {
  background: var(--bg-elevated);
  color: var(--text-primary);
}

.lang-arrow {
  color: var(--text-muted);
  font-size: 12px;
}

.btn-swap-lang {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 14px;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
  line-height: 1;
  transition: color 0.15s, background-color 0.15s, opacity 0.15s;
}

.btn-swap-lang:hover:not(:disabled) {
  color: var(--text-primary);
  background: var(--bg-hover, rgba(128, 128, 128, 0.12));
}

.btn-swap-lang:disabled {
  opacity: 0.35;
  cursor: not-allowed;
  pointer-events: none;
}

/* Status Dot */
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.status-dot.online {
  background: var(--success);
  box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.2);
}

.status-dot.offline {
  background: var(--text-muted);
}

/* Dropdown */
.export-dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  min-width: 195px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  padding: 4px;
  z-index: 40;
}

.dropdown-item {
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  color: var(--text-primary);
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  font-family: var(--font-ui);
  font-size: 12.5px;
  cursor: pointer;
}

.dropdown-item:hover {
  background: var(--bg-surface-hover);
}

/* Workspace Layout */
.workspace {
  display: grid;
  grid-template-columns: 1fr 410px;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

/* Canvas Pane */
.canvas-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border-right: 1px solid var(--border-subtle);
  background: var(--bg-canvas);
}

.canvas-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 12px;
  background: var(--bg-app);
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}

.canvas-toolbar-left,
.canvas-toolbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mono-meta {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
}

.zoom-readout {
  font-family: var(--font-mono);
  font-size: 11.5px;
  min-width: 44px;
  text-align: center;
  color: var(--text-secondary);
}

.toggle-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  user-select: none;
}

.toggle-chip input {
  accent-color: var(--accent);
  margin: 0;
}

/* Viewport & Stage */
.canvas-viewport {
  position: relative;
  flex: 1 1 auto;
  overflow: hidden;
  outline: none;
  user-select: none;
  touch-action: none;
  background-image: radial-gradient(var(--border-strong) 1px, transparent 1px);
  background-size: 18px 18px;
}

.canvas-viewport.drag-over {
  outline: 2px dashed var(--accent);
  outline-offset: -8px;
}

.canvas-viewport.panning {
  cursor: grab;
}

.canvas-viewport.panning-active {
  cursor: grabbing;
}

.canvas-stage {
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: 0 0;
  box-shadow: var(--shadow-lg);
  background: #FFFFFF;
}

#pageCanvas {
  display: block;
}

.box-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.box-overlay.hidden-boxes {
  display: none;
}

.bbox {
  position: absolute;
  border: 2px solid var(--accent);
  background: rgba(37, 99, 235, 0.08);
  pointer-events: auto;
  cursor: move;
  transition: background 0.1s ease;
}

.bbox:hover {
  background: rgba(37, 99, 235, 0.15);
}

.bbox.selected {
  border-color: #F59E0B;
  background: rgba(245, 158, 11, 0.12);
  z-index: 5;
}

.bbox-badge {
  position: absolute;
  top: -20px;
  left: -2px;
  background: var(--accent);
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 3px 3px 0 0;
  line-height: 1.3;
  pointer-events: none;
}

.bbox.selected .bbox-badge {
  background: #F59E0B;
  color: #0F172A;
}

.resize-handle {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #FFFFFF;
  border: 2px solid #F59E0B;
  border-radius: 2px;
  display: none;
}

.bbox.selected .resize-handle {
  display: block;
}

.resize-handle.nw { top: -5px; left: -5px; cursor: nwse-resize; }
.resize-handle.ne { top: -5px; right: -5px; cursor: nesw-resize; }
.resize-handle.sw { bottom: -5px; left: -5px; cursor: nesw-resize; }
.resize-handle.se { bottom: -5px; right: -5px; cursor: nwse-resize; }

@media (pointer: coarse) {
  .resize-handle {
    width: 18px;
    height: 18px;
    border-width: 2.5px;
    border-radius: 4px;
  }
  .resize-handle.nw { top: -9px; left: -9px; }
  .resize-handle.ne { top: -9px; right: -9px; }
  .resize-handle.sw { bottom: -9px; left: -9px; }
  .resize-handle.se { bottom: -9px; right: -9px; }
}

/* Empty State */
.empty-state {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
}

.empty-card {
  max-width: 440px;
  text-align: center;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  box-shadow: var(--shadow-md);
}

.empty-icon {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 14px;
  background: var(--accent-soft);
  color: var(--accent);
  display: grid;
  place-items: center;
}

.empty-card h2 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
}

.empty-card p {
  margin: 0 0 18px;
  color: var(--text-secondary);
  font-size: 13px;
}

.empty-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 18px;
}

.empty-shortcuts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid var(--border-subtle);
}

.kbd-hint {
  font-size: 11px;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

kbd {
  font-family: var(--font-mono);
  font-size: 10px;
  padding: 2px 5px;
  border-radius: 4px;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  color: var(--text-primary);
}

/* Loading Overlay */
.loading-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  z-index: 30;
}

.loading-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  padding: 24px 28px;
  text-align: center;
  max-width: 340px;
  box-shadow: var(--shadow-lg);
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--border-strong);
  border-top-color: var(--accent);
  border-radius: 50%;
  margin: 0 auto 14px;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-title {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
}

.loading-sub {
  font-size: 12px;
  color: var(--text-secondary);
}

/* Right Sidebar */
.sidebar {
  display: flex;
  flex-direction: column;
  background: var(--bg-app);
  min-height: 0;
  overflow: hidden;
}

.sidebar-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  flex-shrink: 0;
}

.tab-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-ui);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.tab-btn:hover {
  color: var(--text-primary);
}

.tab-btn.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
  background: var(--bg-app);
}

.count-pill {
  font-family: var(--font-mono);
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--bg-surface-hover);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
}

.tab-panel {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

/* Global Typography Panel */
.global-style-panel {
  padding: 10px 12px;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  flex-shrink: 0;
}

.panel-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.panel-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
}

.style-grid-compact {
  display: grid;
  grid-template-columns: 1.5fr 0.8fr 0.85fr 0.7fr 0.8fr 0.65fr;
  gap: 6px;
}

.field-compact {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.field-compact span {
  font-size: 10px;
  color: var(--text-muted);
}

.field-compact select,
.field-compact input[type="number"],
.field-compact input[type="color"] {
  width: 100%;
  height: 26px;
  padding: 0 5px;
  border-radius: 4px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 11.5px;
}

.field-compact input[type="color"] {
  padding: 1px 2px;
  cursor: pointer;
}

.field-compact .btn {
  width: 100%;
  height: 26px;
  padding: 0;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.field-compact .btn.is-active {
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}

/* Translation Cards List */
.cards-list {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cards-empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--text-muted);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
}

.bubble-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}

.bubble-card:hover {
  border-color: var(--border-strong);
}

.bubble-card.selected {
  border-color: #F59E0B;
  box-shadow: 0 0 0 1px #F59E0B;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.card-header-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.order-badge {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--accent);
  color: #FFFFFF;
  cursor: pointer;
}

.type-select {
  height: 24px;
  padding: 0 6px;
  border-radius: 4px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-size: 11px;
  font-weight: 600;
}

.type-select.type-dialogue { color: var(--accent); }
.type-select.type-thought { color: #8B5CF6; }
.type-select.type-narration { color: #059669; }
.type-select.type-sfx { color: #D97706; }

.card-header-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.card-field-label {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 2px;
  display: block;
}

.card-input,
.card-textarea {
  width: 100%;
  border-radius: 5px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-primary);
  padding: 6px 8px;
  font-family: var(--font-ui);
  font-size: 12.5px;
  resize: vertical;
}

.card-input {
  font-size: 12px;
  color: var(--text-secondary);
}

.card-textarea:focus,
.card-input:focus {
  outline: none;
  border-color: var(--accent);
}

.card-toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 10px;
  padding-top: 2px;
}

.check-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  color: var(--text-secondary);
  cursor: pointer;
  user-select: none;
}

.check-label input {
  accent-color: var(--accent);
  margin: 0;
}

.card-style-row {
  display: grid;
  grid-template-columns: 1.4fr 0.75fr 0.8fr 0.65fr 0.75fr;
  gap: 5px;
  padding-top: 6px;
  border-top: 1px solid var(--border-subtle);
}

/* Series Context Tab */
.context-scroll {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.context-actions-bar {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--text-secondary);
}

.form-input,
.form-textarea {
  width: 100%;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
  padding: 7px 9px;
  font-family: var(--font-ui);
  font-size: 12.5px;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--accent);
}

.mono-input,
.mono-textarea {
  font-family: var(--font-mono);
  font-size: 11.5px;
}

.glossary-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.glossary-row {
  display: grid;
  grid-template-columns: 1fr 1.4fr 26px;
  gap: 5px;
  align-items: center;
}

.glossary-row input {
  height: 28px;
  padding: 0 7px;
  border-radius: 4px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-size: 12px;
}

.memory-box {
  padding: 10px;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.inline-btn-group {
  display: flex;
  gap: 4px;
}

/* Legal Disclaimer Footer */
.legal-footer {
  padding: 9px 12px;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-muted);
  font-size: 10.5px;
  line-height: 1.4;
  flex-shrink: 0;
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(3px);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 60;
}

.modal-dialog {
  width: 100%;
  max-width: 500px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border-subtle);
}

.modal-header h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.modal-close {
  font-size: 18px;
  line-height: 1;
}

.modal-body {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-height: 75vh;
  overflow-y: auto;
}

.input-with-action {
  display: flex;
  gap: 6px;
}

.field-note {
  margin: 0;
  font-size: 11px;
  color: var(--text-muted);
}

.field-note.ok {
  color: var(--success);
}

.field-note.err {
  color: var(--danger);
}

.api-test-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.api-test-status {
  font-size: 12px;
  font-weight: 500;
}

.api-test-status.ok { color: var(--success); }
.api-test-status.err { color: var(--danger); }

.guide-collapse {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  padding: 10px 12px;
}

.guide-collapse summary {
  cursor: pointer;
  font-weight: 600;
  font-size: 12.5px;
  color: var(--accent);
}

.guide-content {
  margin-top: 10px;
  font-size: 12px;
  color: var(--text-secondary);
}

.guide-content ol {
  margin: 0 0 6px;
  padding-left: 18px;
}

.guide-link-wrap {
  margin: 4px 0 8px 18px;
}

.guide-link-wrap a {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 11.5px;
}

.guide-privacy {
  margin: 8px 0 0;
  padding-top: 8px;
  border-top: 1px solid var(--border-subtle);
  font-size: 11.5px;
  color: var(--text-muted);
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 18px;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
}

.modal-footer-right {
  display: flex;
  gap: 8px;
}

/* Toasts */
.toast-container {
  position: fixed;
  bottom: 16px;
  left: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 80;
  pointer-events: none;
}

.toast {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  font-size: 12.5px;
  box-shadow: var(--shadow-md);
  max-width: 380px;
  pointer-events: auto;
}

.toast.error { border-left-color: var(--danger); }
.toast.success { border-left-color: var(--success); }
.toast.warning { border-left-color: #F59E0B; }

/* Responsive */
@media (max-width: 980px) {
  .app-shell {
    height: auto;
    min-height: 100vh;
    min-height: 100dvh;
    overflow-x: hidden;
    overflow-y: visible;
  }

  .topbar {
    flex-wrap: wrap;
    overflow-x: visible;
    gap: 6px;
    padding: 8px 10px;
  }

  .topbar-divider,
  .topbar-spacer {
    display: none;
  }

  .brand-subtitle {
    display: none;
  }

  .topbar-brand {
    order: 1;
    min-width: 0;
  }

  .topbar-system {
    order: 2;
    margin-left: auto;
    flex-wrap: wrap;
    gap: 5px;
  }

  .topbar-actions {
    order: 3;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr 1.15fr;
    gap: 6px;
  }

  .topbar-actions .btn {
    width: 100%;
    padding: 0 8px;
    justify-content: center;
  }

  .topbar-pipeline {
    order: 4;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .topbar-pipeline .lang-pair {
    flex: 1 1 auto;
    min-width: 0;
    justify-content: space-between;
  }

  .topbar-pipeline .select-compact {
    flex: 1 1 auto;
    min-width: 0;
    text-overflow: ellipsis;
  }

  .workspace {
    display: flex;
    flex-direction: column;
    overflow: visible;
  }

  .canvas-pane {
    height: 54dvh;
    min-height: 310px;
    max-height: 520px;
    flex-shrink: 0;
    border-right: none;
    border-bottom: 1px solid var(--border-subtle);
  }

  .sidebar {
    overflow: visible;
    flex: 1 1 auto;
  }

  .tab-panel {
    overflow: visible;
  }

  .cards-list,
  .context-scroll {
    overflow-y: visible;
    max-height: none;
  }

  .dropdown-menu {
    max-width: calc(100vw - 20px);
  }
}

@media (max-width: 768px) {
  .canvas-toolbar {
    flex-wrap: wrap;
    gap: 6px;
    padding: 6px 8px;
  }

  .canvas-toolbar-left {
    flex: 1 1 100%;
    flex-wrap: wrap;
    gap: 5px;
  }

  .canvas-toolbar-left .btn,
  .canvas-toolbar-left .toggle-chip {
    height: 26px;
    padding: 0 7px;
    font-size: 11.5px;
  }

  .canvas-toolbar-center {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .canvas-toolbar-right {
    margin-left: auto;
    gap: 4px;
  }
}

@media (max-width: 600px) {
  #themeLabel {
    display: none;
  }

  .topbar-system .btn {
    height: 28px;
    padding: 0 7px;
    font-size: 11.5px;
  }

  .topbar-system .seg-btn {
    height: 24px;
    padding: 0 7px;
    font-size: 11px;
  }

  .topbar-actions .btn {
    height: 30px;
    padding: 0 6px;
    font-size: 11.5px;
    gap: 4px;
  }

  .empty-state {
    padding: 12px;
  }

  .empty-card {
    padding: 16px 14px;
  }

  .empty-icon {
    width: 40px;
    height: 40px;
    margin-bottom: 8px;
  }

  .empty-card h2 {
    font-size: 14.5px;
    margin-bottom: 6px;
  }

  .empty-card p {
    font-size: 12px;
    margin-bottom: 12px;
  }

  .empty-actions {
    margin-bottom: 10px;
    gap: 8px;
  }

  .empty-shortcuts {
    padding-top: 10px;
    gap: 6px;
  }

  .style-grid-compact,
  .card-style-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
  }

  .toast-container {
    left: 10px;
    right: 10px;
    bottom: 10px;
  }

  .toast {
    max-width: 100%;
  }
}