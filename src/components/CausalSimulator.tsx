import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Zap,
  BarChart3,
  Users
} from 'lucide-react';

export const CausalSimulator: React.FC = () => {
  // Simulator State
  const [sampleSize, setSampleSize] = useState<number>(2000000); // 2 Million
  const [baselineRate, setBaselineRate] = useState<number>(4.2); // 4.2%
  const [relativeLift, setRelativeLift] = useState<number>(8.5); // +8.5%
  const [dailyPeeking, setDailyPeeking] = useState<boolean>(false);
  const [simulateSrm, setSimulateSrm] = useState<boolean>(false);

  const trackCausal = (action: string) => {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        app: 'portfolio',
        eventType: 'causal_lab',
        path: '/#causal-lab',
        meta: { action }
      })
    }).catch(() => {});
  };

  // Calculated metrics
  const nControl = simulateSrm ? Math.round(sampleSize * 0.51) : sampleSize / 2;
  const nTreatment = simulateSrm ? sampleSize - nControl : sampleSize / 2;
  const treatmentRate = baselineRate * (1 + relativeLift / 100);

  const p1 = baselineRate / 100;
  const p2 = treatmentRate / 100;

  // Chi-square SRM check against 50/50 split (1 degree of freedom)
  const expectedHalf = sampleSize / 2;
  const srmChi2 =
    Math.pow(nControl - expectedHalf, 2) / expectedHalf +
    Math.pow(nTreatment - expectedHalf, 2) / expectedHalf;
  const srmTriggered = simulateSrm && srmChi2 > 10.83;

  // 80% Power Minimal Detectable Relative Lift (two-sided alpha=0.05)
  const mdeAbs = 2.802 * Math.sqrt((2 * p1 * (1 - p1)) / (sampleSize / 2));
  const mdeRelPct = p1 > 0 ? (mdeAbs / p1) * 100 : 0;

  // Standard Error of difference between two proportions
  const se = Math.sqrt((p1 * (1 - p1)) / nControl + (p2 * (1 - p2)) / nTreatment);
  const zScore = se > 0 ? (p2 - p1) / se : 0;

  // Approximate p-value from Z-score (standard normal two-tailed)
  const calculatePValue = (z: number) => {
    const absZ = Math.abs(z);
    if (absZ > 8) return 0.000001;
    // Abramowitz and Stegun approximation for normal CDF
    const t = 1.0 / (1.0 + 0.2316419 * absZ);
    const poly = t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    const cdf = 1.0 - (1.0 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * absZ * absZ) * poly;
    const pValue = 2 * (1 - cdf);
    return Math.max(0.000001, Math.min(1, pValue));
  };

  const pValue = calculatePValue(zScore);
  const alphaThreshold = dailyPeeking ? 0.004 : 0.05;
  const isSignificant = !srmTriggered && pValue < alphaThreshold;

  // Trigger confetti when it's a massive win
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0071e3', '#7c3aed', '#f43f5e', '#f59e0b', '#10b981']
    });
  };

  // Get witty verdict based on p-value, SRM, and peeking
  const getVerdict = () => {
    if (srmTriggered) {
      return {
        badge: `SRM Blocked (χ² = ${srmChi2.toFixed(1)}, p < 0.001)`,
        badgeColor: 'bg-rose-50 text-rose-700 border-rose-300',
        title: '🚨 INVALID EXPERIMENT: Sample Ratio Mismatch',
        description: `With a 51%/49% bucket imbalance across ${sampleSize.toLocaleString()} users, χ² = ${srmChi2.toFixed(1)} triggers an immediate SRM failure. Traffic logging, bot filtering, or redirect latency is biased — the observed lift cannot be trusted.`,
        action: 'Do NOT ship. Fix randomization pipeline & rerun from scratch.'
      };
    }
    if (relativeLift <= 0) {
      return {
        badge: 'Negative Impact',
        badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
        title: '💥 Treatment is Degrading Performance',
        description: 'You are losing users or revenue. Stop the rollout immediately, examine the funnel drop-off, and check if checkout broke on Android.',
        action: 'Revert to Control variant immediately.'
      };
    }
    if (dailyPeeking && pValue >= alphaThreshold && pValue < 0.05) {
      return {
        badge: `Peeking Trap (p = ${pValue.toFixed(4)} > 0.004)`,
        badgeColor: 'bg-amber-50 text-amber-800 border-amber-300',
        title: '👀 False Positive Alert: Sequential Peeking Inflation',
        description: `Unadjusted p = ${pValue.toFixed(4)} looks tempting, but checking results daily for 14 days inflates false positives from 5% to ~23%. Under a sequential α = 0.004 boundary, this lift is NOT yet confirmed.`,
        action: 'Hold rollout until sequential boundary is crossed or pre-registered horizon ends.'
      };
    }
    if (pValue < 0.001) {
      return {
        badge: 'Decisive Breakthrough',
        badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        title: '🚀 Statistically Indisputable Incremental Lift',
        description: `P < 0.001 (Z = ${zScore.toFixed(2)}). Even the most cynical causal econometrician cannot deny this result. The null hypothesis has been thoroughly disproved.`,
        action: 'Deploy to 100% of production. Share the readout.'
      };
    }
    if (pValue < alphaThreshold) {
      return {
        badge: `Statistically Significant (p < ${alphaThreshold})`,
        badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
        title: '✅ Solid Incremental Win',
        description: `P = ${pValue.toFixed(4)} clears the ${dailyPeeking ? 'sequentially adjusted α = 0.004' : '95% confidence'} bar. Confirm no novelty decay or seasonality bias before locking in ROI.`,
        action: 'Greenlight standard phased rollout.'
      };
    }
    if (pValue < 0.10) {
      return {
        badge: 'Directional / Inconclusive',
        badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
        title: '⚠️ The "Directionally Positive" Illusion',
        description: `P = ${pValue.toFixed(3)}. Stakeholders will argue this is "trending in the right direction." Kash will explain that it's indistinguishable from noise with high risk of false positive.`,
        action: 'Extend runtime by 14 days or boost sample size.'
      };
    }
    return {
      badge: 'Statistical Noise (Null)',
      badgeColor: 'bg-[#f5f5f7] text-[#424245] border-black/[0.08]',
      title: '❌ Undifferentiated from Random Coin Tosses',
      description: `P = ${pValue.toFixed(3)}. You cannot reject the null hypothesis. Do not let anyone present this as an incremental lift win without a stern reminder about standard errors.`,
      action: 'Archive test. Formulate a bolder hypothesis.'
    };
  };

  const verdict = getVerdict();

  return (
    <section id="causal-lab" className="py-24 bg-[#f5f5f7] relative border-y border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-2 flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5" />
              Interactive Causal Lab
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1d1d1f] tracking-tight">
              Test your statistical intuition.
            </h2>
            <p className="mt-3 text-[#6e6e73] text-base sm:text-lg max-w-2xl leading-relaxed">
              Ever seen someone celebrate a 1% lift across 400 users? Tweak the controls below to watch sample size and effect size separate real causal lift from noise.
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <button
              onClick={triggerConfetti}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white text-[#1d1d1f] border border-black/[0.08] hover:bg-[#fbfbfd] transition-all shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Celebrate Lift</span>
            </button>
          </div>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Controls Panel */}
          <div className="lg:col-span-6 card-fun p-7 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <span className="text-sm font-bold text-[#1d1d1f] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#0071e3]" />
                Experiment Parameters
              </span>
              <span className="text-xs font-mono text-[#6e6e73]">50/50 Split</span>
            </div>

            {/* Quick Presets */}
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6e73] uppercase tracking-wider mb-2.5">
                Quick Scenarios
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  onClick={() => { setSampleSize(9000000); setBaselineRate(5.0); setRelativeLift(11.2); trackCausal('preset_enterprise'); }}
                  className="px-3 py-2 rounded-xl text-xs font-medium bg-[#f5f5f7] hover:bg-blue-50 text-[#1d1d1f] transition-colors text-left border border-black/[0.04]"
                >
                  <p className="font-bold text-[#0071e3]">Enterprise Scale</p>
                  <p className="text-[10px] text-[#6e6e73] mt-0.5">9M users · +11%</p>
                </button>
                <button
                  onClick={() => { setSampleSize(250000); setBaselineRate(3.5); setRelativeLift(6.0); trackCausal('preset_growth'); }}
                  className="px-3 py-2 rounded-xl text-xs font-medium bg-[#f5f5f7] hover:bg-emerald-50 text-[#1d1d1f] transition-colors text-left border border-black/[0.04]"
                >
                  <p className="font-bold text-[#1d1d1f]">Growth Pilot</p>
                  <p className="text-[10px] text-[#6e6e73] mt-0.5">250k users · +6%</p>
                </button>
                <button
                  onClick={() => { setSampleSize(8000); setBaselineRate(2.0); setRelativeLift(3.0); trackCausal('preset_noisy'); }}
                  className="px-3 py-2 rounded-xl text-xs font-medium bg-[#f5f5f7] hover:bg-rose-50 text-[#1d1d1f] transition-colors text-left border border-black/[0.04]"
                >
                  <p className="font-bold text-rose-600">Noisy Pilot</p>
                  <p className="text-[10px] text-[#6e6e73] mt-0.5">8k users · +3%</p>
                </button>
              </div>
            </div>

            {/* Senior DS Gotcha Checks */}
            <div className="pt-2 border-t border-black/[0.06] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-[11px] font-semibold text-[#6e6e73] uppercase tracking-wider">
                  Experiment Gotcha Stress-Tests
                </label>
                <span className="text-[11px] font-mono text-[#0071e3] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                  80% Power MDE: ±{mdeRelPct.toFixed(2)}%
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => { setDailyPeeking((v) => !v); trackCausal('toggle_peeking'); }}
                  className={`px-3 py-2 rounded-xl text-left border text-xs transition ${
                    dailyPeeking
                      ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold'
                      : 'bg-[#f5f5f7] border-black/[0.05] text-[#424245] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Daily Peeking (14×)</span>
                    <span className="font-mono text-[10px]">{dailyPeeking ? 'ON (α=0.004)' : 'OFF'}</span>
                  </div>
                  <p className="text-[10px] opacity-80 mt-0.5">Penalizes p-hacking checks</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setSimulateSrm((v) => !v); trackCausal('toggle_srm'); }}
                  className={`px-3 py-2 rounded-xl text-left border text-xs transition ${
                    simulateSrm
                      ? 'bg-rose-50 border-rose-300 text-rose-900 font-semibold'
                      : 'bg-[#f5f5f7] border-black/[0.05] text-[#424245] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Simulate SRM (51/49)</span>
                    <span className="font-mono text-[10px]">{simulateSrm ? `χ²=${srmChi2.toFixed(1)}` : 'OFF'}</span>
                  </div>
                  <p className="text-[10px] opacity-80 mt-0.5">Sample Ratio Mismatch test</p>
                </button>
              </div>
            </div>

            {/* Slider 1: Sample Size */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-[#1d1d1f]">
                  Total Audience Size
                </label>
                <span className="text-xs font-mono font-bold text-[#0071e3] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                  {sampleSize.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="5000"
                max="10000000"
                step="50000"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full h-1.5 bg-[#e5e5ea] rounded-lg appearance-none cursor-pointer accent-[#0071e3]"
              />
              <div className="flex justify-between text-[11px] text-[#86868b] font-mono mt-1.5">
                <span>5K</span>
                <span>2M</span>
                <span>10M (Enterprise)</span>
              </div>
            </div>

            {/* Slider 2: Baseline Conversion Rate */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-[#1d1d1f]">
                  Baseline Conversion Rate
                </label>
                <span className="text-xs font-mono font-bold text-[#1d1d1f] bg-[#f5f5f7] px-2.5 py-1 rounded-full">
                  {baselineRate.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="20"
                step="0.1"
                value={baselineRate}
                onChange={(e) => setBaselineRate(Number(e.target.value))}
                className="w-full h-1.5 bg-[#e5e5ea] rounded-lg appearance-none cursor-pointer accent-[#1d1d1f]"
              />
              <div className="flex justify-between text-[11px] text-[#86868b] font-mono mt-1.5">
                <span>0.5%</span>
                <span>5.0%</span>
                <span>20.0%</span>
              </div>
            </div>

            {/* Slider 3: Observed Relative Lift */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-[#1d1d1f]">
                  Observed Treatment Lift
                </label>
                <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${
                  relativeLift >= 0
                    ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                    : 'text-rose-700 bg-rose-50 border-rose-200'
                }`}>
                  {relativeLift > 0 ? `+${relativeLift.toFixed(1)}%` : `${relativeLift.toFixed(1)}%`}
                </span>
              </div>
              <input
                type="range"
                min="-10"
                max="30"
                step="0.5"
                value={relativeLift}
                onChange={(e) => setRelativeLift(Number(e.target.value))}
                className="w-full h-1.5 bg-[#e5e5ea] rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[11px] text-[#86868b] font-mono mt-1.5">
                <span>-10%</span>
                <span>0%</span>
                <span>+15%</span>
                <span>+30%</span>
              </div>
            </div>

          </div>

          {/* Results & Witty Verdict Panel */}
          <div className="lg:col-span-6 space-y-5">

            {/* Real-time Math Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              <div className="card-fun p-5">
                <span className="text-[11px] font-mono text-[#6e6e73] block">Two-Tailed P-Value</span>
                <span className={`text-xl sm:text-2xl font-mono font-extrabold mt-1.5 block ${
                  pValue < 0.01 ? 'text-emerald-600' : pValue < 0.05 ? 'text-[#0071e3]' : 'text-[#1d1d1f]'
                }`}>
                  {pValue < 0.0001 ? '< 0.0001' : pValue.toFixed(4)}
                </span>
                <span className="text-[10px] text-[#86868b]">Target: &lt; {alphaThreshold}</span>
              </div>

              <div className="card-fun p-5">
                <span className="text-[11px] font-mono text-[#6e6e73] block">Z-Score Statistic</span>
                <span className="text-xl sm:text-2xl font-mono font-extrabold text-[#1d1d1f] mt-1.5 block">
                  {zScore.toFixed(2)}
                </span>
                <span className="text-[10px] text-[#86868b]">Critical: ±1.96</span>
              </div>

              <div className="card-fun p-5 col-span-2 sm:col-span-1">
                <span className="text-[11px] font-mono text-[#6e6e73] block">Absolute Diff</span>
                <span className="text-xl sm:text-2xl font-mono font-extrabold text-[#0071e3] mt-1.5 block">
                  {(treatmentRate - baselineRate) > 0 ? `+${(treatmentRate - baselineRate).toFixed(2)}%` : `${(treatmentRate - baselineRate).toFixed(2)}%`}
                </span>
                <span className="text-[10px] text-[#86868b]">{baselineRate.toFixed(1)}% → {treatmentRate.toFixed(1)}%</span>
              </div>
            </div>

            {/* The Verdict Card */}
            <div className="card-fun p-7 sm:p-8">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${verdict.badgeColor}`}>
                  {verdict.badge}
                </span>
                <span className="text-xs font-mono text-[#6e6e73]">
                  Confidence: {isSignificant ? '95%+' : 'Insufficient'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">
                {verdict.title}
              </h3>

              <p className="text-sm text-[#424245] leading-relaxed mb-5">
                {verdict.description}
              </p>

              <div className="p-4 rounded-2xl bg-[#f5f5f7]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1d1d1f] mb-1">
                  <Zap className="w-4 h-4 text-[#0071e3]" />
                  <span>Decision Call:</span>
                </div>
                <p className="text-xs text-[#424245] font-medium pl-6">
                  {verdict.action}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#6e6e73]">
                <span className="italic">"In God we trust. All others must bring standard errors."</span>
                <span className="font-mono text-[#0071e3] font-semibold">kash.sh</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
