import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { JssCourseRow, livelihoodContent } from '../data/content';

type SortKey = 'courseName' | 'batches' | 'trainees' | 'durationDays' | 'sessionsPerBatch';

export const JssCourseTable: React.FC = () => {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('courseName');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'courseName');
    }
  };

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = livelihoodContent.jssDhalai.courses.filter((row) =>
      row.courseName.toLowerCase().includes(q)
    );

    return [...rows].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      const numA = typeof aVal === 'number' ? aVal : 0;
      const numB = typeof bVal === 'number' ? bVal : 0;
      return sortAsc ? numA - numB : numB - numA;
    });
  }, [query, sortKey, sortAsc]);

  const totalRow: JssCourseRow = livelihoodContent.jssDhalai.totalRow;

  return (
    <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm">
      <div className="p-6 sm:p-7 border-b border-[#DCE8E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="font-display text-xl font-extrabold text-[#072D26]">
            {livelihoodContent.jssDhalai.courseTableTitle}
          </h4>
          <p className="mt-1 text-xs text-[#4A5D58]">
            {livelihoodContent.jssDhalai.courseTableNote}
          </p>
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <Search
            className="w-4 h-4 text-[#4A5D58] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="jss-course-search" className="sr-only">
            Filter courses by name
          </label>
          <input
            id="jss-course-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter 18 job roles..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A] placeholder:text-[#4A5D58]/70"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="bg-[#072D26] border-b border-[#072D26] text-xs font-bold text-white">
              <th scope="col" className="py-3.5 px-5">
                <button
                  type="button"
                  onClick={() => handleSort('courseName')}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFC107] cursor-pointer"
                >
                  <span>Course Name</span>
                  <ArrowUpDown className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                </button>
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('batches')}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFC107] cursor-pointer"
                >
                  <span>Batches</span>
                  <ArrowUpDown className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                </button>
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('trainees')}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFC107] cursor-pointer"
                >
                  <span>Trainees</span>
                  <ArrowUpDown className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                </button>
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('durationDays')}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFC107] cursor-pointer"
                >
                  <span>Duration (days)</span>
                  <ArrowUpDown className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                </button>
              </th>
              <th scope="col" className="py-3.5 px-5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('sessionsPerBatch')}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFC107] cursor-pointer"
                >
                  <span>Sessions/batch</span>
                  <ArrowUpDown className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE8E3] text-sm text-[#122F2A]">
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 px-5 text-center text-[#4A5D58]">
                  No vocational courses match “{query}”.
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((row) => (
                <tr key={row.courseName} className="hover:bg-[#EEF6F3] transition-colors">
                  <td className="py-3 px-5 font-semibold">{row.courseName}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-[#4A5D58]">
                    {row.batches}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-[#00715D]">
                    {row.trainees}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-[#4A5D58]">
                    {row.durationDays ?? '—'}
                  </td>
                  <td className="py-3 px-5 text-right font-mono tabular-nums text-[#4A5D58]">
                    {row.sessionsPerBatch ?? '—'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr className="bg-[#EEF6F3] border-t-2 border-[#00715D]/30 text-sm font-extrabold text-[#072D26]">
              <td className="py-3.5 px-5">
                {totalRow.courseName} (18 Vocational Job Roles · 2025–26)
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums">{totalRow.batches}</td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                {totalRow.trainees.toLocaleString()}
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#4A5D58]">—</td>
              <td className="py-3.5 px-5 text-right font-mono tabular-nums text-[#4A5D58]">—</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
