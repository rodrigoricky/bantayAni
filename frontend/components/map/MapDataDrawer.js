'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Download, Search, SlidersHorizontal } from 'lucide-react';

const STATUS_COLORS = {
  HEALTHY: '#24B487',
  FAIR: '#96CD50',
  WATCH: '#FFAE2B',
  CRITICAL: '#F37056',
  UNKNOWN: '#9CA3AF',
};

function downloadCsv(rows) {
  const headers = ['Parcel ID', 'Farmer', 'Crop', 'Area (ha)', 'NDVI', 'Status'];
  const body = rows.map((farm) => [farm.id, farm.farmer_name, farm.crop_type, farm.area_hectares, farm.latest_ndvi ?? '', farm.status || 'UNKNOWN']);
  const csv = [headers, ...body].map((row) => row.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `bantayani-map-records-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function MapDataDrawer({ farms = [], selectedFarm, onSelect }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('severity');

  const visibleFarms = useMemo(() => {
    const severity = { CRITICAL: 0, WATCH: 1, FAIR: 2, HEALTHY: 3, UNKNOWN: 4 };
    return farms
      .filter((farm) => {
        const needle = query.trim().toLowerCase();
        const matchesQuery = !needle || [farm.id, farm.farmer_name, farm.rsbsa_number, farm.crop_type].some((value) => String(value || '').toLowerCase().includes(needle));
        const matchesStatus = status === 'all' || String(farm.status || 'UNKNOWN').toLowerCase() === status;
        return matchesQuery && matchesStatus;
      })
      .sort((a, b) => {
        if (sort === 'ndvi') return (Number(a.latest_ndvi) || -1) - (Number(b.latest_ndvi) || -1);
        if (sort === 'area') return (Number(b.area_hectares) || 0) - (Number(a.area_hectares) || 0);
        return (severity[a.status] ?? 4) - (severity[b.status] ?? 4);
      });
  }, [farms, query, sort, status]);

  return (
    <div className={`absolute inset-x-0 bottom-0 z-[1000] overflow-hidden border-t border-slate-200/90 bg-white/95 shadow-[0_-12px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition-all ${expanded ? 'h-[270px]' : 'h-[52px]'}`}>
      <div className="flex h-[52px] items-center gap-3 border-b border-slate-100 px-4">
        <button type="button" onClick={() => setExpanded((value) => !value)} className="flex items-center gap-2 text-left">
          {expanded ? <ChevronDown className="h-4 w-4 text-slate-500" /> : <ChevronUp className="h-4 w-4 text-slate-500" />}
          <span className="text-sm font-semibold text-slate-900">Farm parcels</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{visibleFarms.length} visible</span>
          <span className="hidden rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 sm:inline-flex">Simulated demonstration geometry</span>
        </button>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden text-[11px] text-slate-400 sm:inline">Select a row to highlight its geometry</span>
          <button type="button" onClick={() => downloadCsv(visibleFarms)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Export visible farm records"><Download className="h-4 w-4" /></button>
        </div>
      </div>

      {expanded && (
        <div className="h-[218px] overflow-auto">
          <div className="sticky top-0 z-10 flex flex-wrap items-center gap-2 border-b border-slate-100 bg-white/95 px-4 py-2 backdrop-blur-sm">
            <div className="relative min-w-[180px] flex-1 sm:max-w-[260px]">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search parcels or farmers" className="h-8 w-full rounded-md border border-slate-200 bg-slate-50 pl-8 pr-2 text-xs text-slate-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
            </div>
            <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
              <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-8 border-0 bg-transparent pr-5 text-xs text-slate-600 outline-none">
                <option value="all">All status</option>
                <option value="healthy">Healthy</option>
                <option value="fair">Fair</option>
                <option value="watch">Watch</option>
                <option value="critical">Critical</option>
                <option value="unknown">Unavailable</option>
              </select>
            </div>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs text-slate-600 outline-none">
              <option value="severity">Sort: severity</option>
              <option value="ndvi">Sort: NDVI</option>
              <option value="area">Sort: area</option>
            </select>
          </div>

          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead className="sticky top-[49px] z-[5] bg-slate-50/95 text-[10px] uppercase tracking-[0.08em] text-slate-400">
              <tr><th className="px-4 py-2 font-semibold">Parcel</th><th className="px-4 py-2 font-semibold">Farmer</th><th className="px-4 py-2 font-semibold">Crop</th><th className="px-4 py-2 font-semibold">Area</th><th className="px-4 py-2 font-semibold">NDVI</th><th className="px-4 py-2 font-semibold">Condition</th></tr>
            </thead>
            <tbody>
              {visibleFarms.map((farm) => {
                const farmStatus = farm.status || 'UNKNOWN';
                return (
                  <tr key={farm.id} onClick={() => onSelect?.(farm)} className={`cursor-pointer border-t border-slate-100 text-xs transition-colors ${selectedFarm?.id === farm.id ? 'bg-teal-50/80' : 'hover:bg-slate-50'}`}>
                    <td className="px-4 py-2 font-mono font-semibold text-teal-700">{farm.id}</td>
                    <td className="px-4 py-2 font-medium text-slate-800">{farm.farmer_name}</td>
                    <td className="px-4 py-2 text-slate-500">{farm.crop_type}</td>
                    <td className="px-4 py-2 text-slate-500">{farm.area_hectares} ha</td>
                    <td className="px-4 py-2 font-mono text-slate-700">{farm.latest_ndvi != null ? Number(farm.latest_ndvi).toFixed(3) : '—'}</td>
                    <td className="px-4 py-2"><span className="inline-flex items-center gap-1.5 font-medium text-slate-600"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[farmStatus] || STATUS_COLORS.UNKNOWN }} />{farmStatus === 'UNKNOWN' ? 'Evidence unavailable' : farmStatus}</span></td>
                  </tr>
                );
              })}
              {!visibleFarms.length && <tr><td colSpan="6" className="px-4 py-8 text-center text-xs text-slate-400">No parcels match the current filters.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
