import React from 'react';

/**
 * Candle Plot Example for Image-to-Typst Skill
 * 
 * This template demonstrates how to create candlestick diagrams
 * using React and SVG for faithful recreation of handwritten charts.
 */

interface CandleProps {
  open: number;
  close: number;
  high: number;
  low: number;
  x: number;
  width?: number;
  colorOverride?: string;
}

const Candle: React.FC<CandleProps> = ({ 
  open, 
  close, 
  high, 
  low, 
  x, 
  width = 18, 
  colorOverride 
}) => {
  const isUp = close > open;
  const color = colorOverride || (isUp ? '#22c55e' : '#ef4444');
  const bodyY = Math.min(open, close);
  const bodyHeight = Math.abs(open - close);

  return (
    <g className="transition-all duration-300 hover:opacity-80 cursor-pointer">
      <line 
        x1={x + width / 2} 
        y1={high} 
        x2={x + width / 2} 
        y2={low} 
        stroke={color} 
        strokeWidth="1.5" 
      />
      <rect 
        x={x} 
        y={bodyY} 
        width={width} 
        height={Math.max(bodyHeight, 1)} 
        fill={color} 
        stroke={color} 
        strokeWidth="0.5" 
      />
    </g>
  );
};

interface PlotProps {
  type: 'strong' | 'weak';
}

const CandlePlot: React.FC<PlotProps> = ({ type }) => {
  const width = 500;
  const height = 350;
  
  // Example data for strong zone (immediate reaction)
  const strongCandles = [
    { x: 40, open: 260, close: 220, high: 270, low: 210, colorOverride: '#22c55e' },
    { x: 70, open: 220, close: 225, high: 230, low: 215, colorOverride: '#22c55e' },
    { x: 100, open: 225, close: 180, high: 230, low: 170, colorOverride: '#22c55e' },
    { x: 130, open: 180, close: 130, high: 190, low: 120, colorOverride: '#ef4444' },
  ];

  // Example data for weak zone (multiple swings)
  const weakCandles = [
    { x: 40, open: 280, close: 240, high: 290, low: 230, colorOverride: '#22c55e' },
    { x: 70, open: 240, close: 245, high: 250, low: 235, colorOverride: '#22c55e' },
    { x: 100, open: 245, close: 242, high: 250, low: 240, colorOverride: '#ef4444' },
    { x: 130, open: 242, close: 180, high: 250, low: 170, colorOverride: '#22c55e' },
    { x: 160, open: 180, close: 140, high: 190, low: 130, colorOverride: '#ef4444' },
    { x: 190, open: 140, close: 145, high: 150, low: 135, colorOverride: '#ef4444' },
    { x: 220, open: 145, close: 170, high: 175, low: 140, colorOverride: '#ef4444' },
    { x: 250, open: 170, close: 200, high: 210, low: 165, colorOverride: '#ef4444' },
  ];

  const candles = type === 'strong' ? strongCandles : weakCandles;
  const zoneY = type === 'strong' ? 215 : 235;
  const zoneHeight = type === 'strong' ? 40 : 45;
  const zoneWidth = type === 'strong' ? 380 : 420;
  const zoneX = 60;

  return (
    <div className="relative group w-full">
      <svg 
        width="100%" 
        height={height} 
        viewBox={`0 0 ${width} ${height}`} 
        className="bg-white rounded-xl border border-slate-200 shadow-inner overflow-visible"
      >
        <defs>
          <marker 
            id={`arrow-${type}`} 
            markerWidth="10" 
            markerHeight="10" 
            refX="0" 
            refY="3" 
            orient="auto" 
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#000" />
          </marker>
        </defs>

        {/* Zone Box */}
        <rect 
          x={zoneX} 
          y={zoneY} 
          width={zoneWidth} 
          height={zoneHeight} 
          fill="none" 
          stroke="#000" 
          strokeWidth="1" 
        />
        <text 
          x={zoneX + 100} 
          y={zoneY + 25} 
          className="text-[14px] font-medium italic" 
          fill="#000"
        >
          {type === 'strong' ? 'strong zone' : 'weak zone'}
        </text>

        {/* Candles */}
        {candles.map((c, i) => (
          <Candle key={i} {...c} />
        ))}

        {/* Annotations */}
        {type === 'strong' ? (
          <g>
            <path 
              d="M 150 150 Q 130 180 130 210" 
              fill="none" 
              stroke="#000" 
              strokeWidth="1" 
              markerEnd={`url(#arrow-${type})`} 
            />
            <text x="160" y="120" className="text-[13px] font-medium">
              Order Fills just after
              <tspan x="160" dy="15">zone formation</tspan>
            </text>
          </g>
        ) : (
          <g>
            <path 
              d="M 270 180 Q 240 200 240 230" 
              fill="none" 
              stroke="#000" 
              strokeWidth="1" 
              markerEnd={`url(#arrow-${type})`} 
            />
            <text x="260" y="120" className="text-[13px] font-medium">
              Order Fills
              <tspan x="260" dy="15">after one to two</tspan>
              <tspan x="260" dy="15">price swings</tspan>
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export default CandlePlot;

/**
 * Usage Instructions:
 * 
 * 1. Analyze the original image to extract exact candle data
 * 2. Update the candle arrays with precise coordinates:
 *    - x: horizontal position
 *    - open: opening price level
 *    - close: closing price level
 *    - high: highest price level
 *    - low: lowest price level
 *    - colorOverride: optional color (green for up, red for down)
 * 
 * 3. Adjust zone parameters:
 *    - zoneY: vertical position of zone
 *    - zoneHeight: height of zone box
 *    - zoneWidth: width of zone box
 * 
 * 4. Update annotations to match original labels and arrows
 * 
 * 5. Export as high-resolution image for Typst document
 */
