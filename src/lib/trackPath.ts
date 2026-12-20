export interface TrackGeometry {
  readonly d: string;
  readonly start: readonly [number, number];
}

/** Projects [lon, lat] points into an SVG box (aspect kept, Y flipped, padded), as Pitwall's circuit silhouette does. */
export function buildTrackGeometry(
  coords: ReadonlyArray<readonly [number, number]>,
  width: number,
  height: number,
  padding = 14,
): TrackGeometry {
  const lons = coords.map((c) => c[0]);
  const lats = coords.map((c) => c[1]);
  const minLon = Math.min(...lons);
  const maxLat = Math.max(...lats);
  const lonRange = Math.max(...lons) - minLon || 1;
  const latRange = maxLat - Math.min(...lats) || 1;
  const usableW = width - padding * 2;
  const usableH = height - padding * 2;
  const scale = Math.min(usableW / lonRange, usableH / latRange);
  const offX = padding + (usableW - lonRange * scale) / 2;
  const offY = padding + (usableH - latRange * scale) / 2;
  const pts = coords.map(([lon, lat]): [number, number] => [
    offX + (lon - minLon) * scale,
    offY + (maxLat - lat) * scale,
  ]);
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z';
  return { d, start: pts[0] };
}
