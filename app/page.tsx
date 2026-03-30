'use client';

import { useState } from 'react';

export default function TransitPlanningPage() {
  const [city, setCity] = useState('');
  const [citySize, setCitySize] = useState('Medium City (100K-500K)');
  const [focus, setFocus] = useState('Public Transit Expansion');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [{
            role: 'user',
            content: `You are an expert in urban transportation planning and public transit systems. Generate a comprehensive urban transportation and public transit planning report.

**City / Municipality:** ${city}
**City Size:** ${citySize}
**Planning Focus:** ${focus}

Generate a detailed planning report including:
1. Current transit system assessment and gaps analysis
2. Ridership data, mode share, and travel pattern analysis
3. Proposed transit network redesign (bus rapid transit, light rail, subway, microtransit)
4. First/last mile connectivity solutions
5. Active transportation integration (bike lanes, pedestrian infrastructure)
6. Transit-oriented development (TOD) recommendations
7. Ridership projections and financial modeling
8. Capital investment priorities and phasing plan
9. Fare structure and equitable access recommendations
10. Climate and sustainability alignment (GHG reduction targets)
11. Technology integration (real-time info, contactless payment, MaaS apps)
12. Equity analysis: underserved communities and accessibility
13. Implementation timeline: short-term (1-3 years), medium (3-7 years), long-term (7-20 years)
14. KPI dashboard for transit performance monitoring

Format in clean markdown with tables, maps (described), and structured sections.`
          }],
          max_tokens: 2500,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || 'No output generated.');
    } catch {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-emerald-400 mb-2">
            🚇 AI Urban Transit Planning Report
          </h1>
          <p className="text-gray-400 text-sm">
            Generate comprehensive urban transportation and public transit planning reports.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-200">City Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">City / Municipality</label>
              <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                placeholder="e.g., Tucson, Arizona"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">City Size</label>
                <select
                  value={citySize}
                  onChange={e => setCitySize(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option>Small City (under 100K)</option>
                  <option>Medium City (100K-500K)</option>
                  <option>Large City (500K-1M)</option>
                  <option>Metro Area (1M-5M)</option>
                  <option>Major Metro (5M+)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Planning Focus</label>
                <select
                  value={focus}
                  onChange={e => setFocus(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-emerald-500"
                >
                  <option>Public Transit Expansion</option>
                  <option>Bus Rapid Transit (BRT)</option>
                  <option>Light Rail / Streetcar</option>
                  <option>Active Transportation</option>
                  <option>Traffic Congestion Relief</option>
                  <option>Equity & Accessibility</option>
                  <option>Climate / Emissions Reduction</option>
                  <option>Multi-modal Integration</option>
                </select>
              </div>
            </div>

            <button
              onClick={generate}
              disabled={loading || !city.trim()}
              className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
                loading || !city.trim()
                  ? 'bg-emerald-800/40 text-emerald-300 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {loading ? '⏳ Generating Report...' : '🚇 Generate Transit Report'}
            </button>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-200">Transit Planning Report</h2>
              {output && (
                <button
                  onClick={() => navigator.clipboard.writeText(output)}
                  className="text-xs text-emerald-400 hover:text-emerald-300"
                >
                  📋 Copy
                </button>
              )}
            </div>
            <div className="bg-gray-900 rounded-lg p-4 min-h-80 max-h-[600px] overflow-y-auto">
              {output ? (
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                  {output}
                </pre>
              ) : (
                <div className="text-gray-500 text-sm flex items-center justify-center h-40">
                  Your transit report will appear here...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
