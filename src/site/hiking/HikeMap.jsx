import { useMemo } from 'react';

import { layoutMap, MIN_PIN_GAP, VB_H, VB_W } from './mapGeometry';

/**
 * One numbered pin. A <g> with role="button" because an SVG child cannot be a real <button>; Enter
 * and Space are wired by hand to match. A pin whose state is closed stays in the DOM, so it can
 * shrink and fade in place, but leaves the tab order and the accessibility tree.
 * Position and scale live in a style transform, not the attribute, so CSS transitions can move them.
 */
function Pin({ pin, active, visible, onSelect }) {
  const number = pin.i + 1;
  const r = active ? 28 : 22;
  const choose = () => onSelect(pin.i);
  const onKeyDown = (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault(); // Space would otherwise scroll the page
    choose();
  };
  return (
    <g
      className="sp-pin"
      role="button"
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : true}
      aria-pressed={active}
      aria-label={`${number}. ${pin.name}`}
      style={{ transform: `translate(${pin.x.toFixed(1)}px, ${pin.y.toFixed(1)}px) scale(calc(var(--pk, 1) * ${visible ? 1 : 0.2}))` }}
      onClick={choose}
      onKeyDown={onKeyDown}
    >
      <circle className="sp-pin-ring" r={r + 7} />
      <circle className="sp-pin-dot" r={r} />
      <text textAnchor="middle" dominantBaseline="central">{number}</text>
    </g>
  );
}

/**
 * The tap target for one pin. All of these sit in a group drawn before every visible pin, so a dot
 * always wins over a neighbour's hit area. The radius is half the layout's minimum pin gap, and the
 * circle ignores the pin scale, so two hit areas never overlap at any size.
 */
function PinHit({ pin, visible, onSelect }) {
  return (
    <circle
      className="sp-pin-hit"
      r={MIN_PIN_GAP / 2}
      aria-hidden="true"
      style={{ transform: `translate(${pin.x.toFixed(1)}px, ${pin.y.toFixed(1)}px)`, pointerEvents: visible ? undefined : 'none' }}
      onClick={() => onSelect(pin.i)}
    />
  );
}

/**
 * A light locator map: three state outlines and a numbered pin per hike in an open state. The
 * list beside it does the same job, so the map is a second way in, not the only one.
 */
export default function HikeMap({ hikes, active, visible, onSelect }) {
  const { paths, labels, pins } = useMemo(() => layoutMap(hikes), [hikes]);
  return (
    <div className="sp-map-box">
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} role="group" aria-label="Hike locations" className="sp-map">
        {paths.map(({ key, d }) => <path key={key} d={d} className="sp-state-shape" aria-hidden="true" />)}
        {labels.map(({ key, text, x, y }) => (
          <text key={key} x={x} y={y} textAnchor="middle" className="sp-map-label">{text}</text>
        ))}
        <g className="sp-hits">
          {pins.map((pin) => <PinHit key={pin.i} pin={pin} visible={visible.has(pin.i)} onSelect={onSelect} />)}
        </g>
        {pins.map((pin) => (
          <Pin key={pin.i} pin={pin} active={pin.i === active} visible={visible.has(pin.i)} onSelect={onSelect} />
        ))}
      </svg>
    </div>
  );
}
