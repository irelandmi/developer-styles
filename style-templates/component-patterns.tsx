/**
 * Component patterns extracted from the tauri-vite-react dashboard.
 * Copy and adapt these for new projects.
 */

// ─── Pattern 1: Panel with SVG chart ─────────────────────────

import { useLiveDataContext } from "../contexts/LiveDataContext";

export function SparkPanel() {
	const { sparkVal, sparkAreaPoints, sparkPoints } = useLiveDataContext();
	return (
		<div className="panel">
			<div className="panel-title drag-handle">
				<span>THROUGHPUT // PACKETS/SEC</span>
				<span>{sparkVal}</span>
			</div>
			<svg className="spark-svg" viewBox="0 0 200 50" preserveAspectRatio="none">
				<line className="spark-grid" x1="0" y1="12.5" x2="200" y2="12.5" />
				<line className="spark-grid" x1="0" y1="25" x2="200" y2="25" />
				<line className="spark-grid" x1="0" y1="37.5" x2="200" y2="37.5" />
				<polyline className="spark-area" points={sparkAreaPoints} />
				<polyline className="spark-line" points={sparkPoints} vectorEffect="non-scaling-stroke" />
			</svg>
		</div>
	);
}


// ─── Pattern 2: Panel with stat rows ─────────────────────────

export function MetricsPanel() {
	const stats = [
		{ label: "MEMORY", value: "2.4 GB / 8 GB" },
		{ label: "NETWORK", value: "12.3 MB/s" },
		{ label: "TASKS", value: "847" },
	];
	return (
		<div className="panel">
			<div className="panel-title drag-handle">SYSTEM METRICS</div>
			{stats.map((s) => (
				<div key={s.label} className="stat-row">
					<span className="stat-label">{s.label}</span>
					<span className="stat-val">{s.value}</span>
				</div>
			))}
		</div>
	);
}


// ─── Pattern 3: Panel with bar chart ─────────────────────────

export function CpuPanel({ bars }: { bars: number[] }) {
	return (
		<div className="panel">
			<div className="panel-title drag-handle">CPU LOAD</div>
			<div className="bars">
				{bars.map((h, i) => (
					<div key={i} className="bar" style={{ height: `${h}%` }} />
				))}
			</div>
		</div>
	);
}


// ─── Pattern 4: Panel with log feed ──────────────────────────

interface LogEntry {
	ts: string;
	level: "INFO" | "WARN" | "ERR";
	msg: string;
}

export function LogsPanel({ logs }: { logs: LogEntry[] }) {
	const levelClass = { INFO: "lvl-info", WARN: "lvl-warn", ERR: "lvl-err" };
	return (
		<div className="panel">
			<div className="panel-title drag-handle">EVENT STREAM</div>
			<div className="log-feed">
				{logs.map((l, i) => (
					<div key={i} className="log-line">
						<span className="ts-c">{l.ts}</span>{" "}
						<span className={levelClass[l.level]}>[{l.level}]</span>{" "}
						{l.msg}
					</div>
				))}
			</div>
		</div>
	);
}


// ─── Pattern 5: KPI grid ─────────────────────────────────────

interface Kpi {
	label: string;
	value: string;
	delta: number;
}

export function KpiPanel({ kpis }: { kpis: Kpi[] }) {
	return (
		<div className="panel">
			<div className="panel-title drag-handle">KEY METRICS</div>
			<div className="kpi-grid">
				{kpis.map((k) => (
					<div key={k.label} className="kpi-card">
						<div className="kpi-label">{k.label}</div>
						<div className="kpi-value">{k.value}</div>
						<div className={`kpi-delta ${k.delta >= 0 ? "text-positive" : "text-negative"}`}>
							{k.delta >= 0 ? "+" : ""}{k.delta}%
						</div>
					</div>
				))}
			</div>
		</div>
	);
}


// ─── Pattern 6: Panel registry (factory) ─────────────────────
// Maps panel IDs to components at runtime.

type PanelId = "spark" | "cpu" | "metrics" | "logs" | "kpi";

const PANELS: Record<PanelId, () => JSX.Element> = {
	spark:   () => <SparkPanel />,
	cpu:     () => <CpuPanel bars={[]} />,
	metrics: () => <MetricsPanel />,
	logs:    () => <LogsPanel logs={[]} />,
	kpi:     () => <KpiPanel kpis={[]} />,
};

export function renderPanel(id: PanelId) {
	const factory = PANELS[id];
	return factory ? <div key={id}>{factory()}</div> : null;
}


// ─── Pattern 7: SVG utility functions ────────────────────────

export function polylinePoints(data: number[], w: number, h: number): string {
	if (!data.length) return "";
	const step = w / (data.length - 1 || 1);
	const max = Math.max(...data, 1);
	return data.map((v, i) => `${i * step},${h - (v / max) * h}`).join(" ");
}

export function areaPoints(data: number[], w: number, h: number): string {
	const line = polylinePoints(data, w, h);
	if (!line) return "";
	return `0,${h} ${line} ${w},${h}`;
}

export function uptimeColor(pct: number): string {
	if (pct >= 99.9) return "#5dcaa5";
	if (pct >= 99)   return "#1d9e75";
	if (pct >= 95)   return "#EF9F27";
	return "#E24B4A";
}


// ─── Pattern 8: App shell with grid layout ───────────────────
// Shows the typical top-level composition:
//   Provider → Container → Header → Tabs → Grid of panels

/*
function App() {
	return (
		<LiveDataProvider>
			<DataProvider>
				<div className="term">
					<Header />
					<TabBar />
					<ResponsiveGridLayout
						className="grid-layout"
						layouts={activeTab.layouts}
						breakpoints={{ lg: 0 }}
						cols={{ lg: 12 }}
						rowHeight={40}
						margin={[10, 10]}
						containerPadding={[0, 0]}
						dragConfig={{ handle: ".drag-handle" }}
					>
						{activeTab.panels.map(renderPanel)}
					</ResponsiveGridLayout>
				</div>
			</DataProvider>
		</LiveDataProvider>
	);
}
*/
