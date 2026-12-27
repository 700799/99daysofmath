/**
 * The two figure libraries behind one union, so a spec file, the generator,
 * the preview page and the tests all speak of "a figure" and never have to
 * care which module draws it.
 *
 * angleFigures.ts draws what angle problems describe — the standard angle,
 * the unit circle, the transversal, the wave. measureFigures.ts draws the
 * rest of geometry and measurement — the beam with three marks on it, the
 * two triangles a builder calls identical, the box, the net, the line plot.
 */
import { renderAngleFigure, type AngleFigure } from './angleFigures.js';
import { renderMeasureFigure, type MeasureFigure } from './measureFigures.js';

export type { AngleFigure, MeasureFigure };
/**
 * `keep`: the drawing in the problem file was corrected by hand, so the writer leaves it alone.
 * `alt`: the description to use when the drawn default would mislead or give the answer away.
 */
export type Figure = (AngleFigure | MeasureFigure) & { keep?: true; alt?: string };

const MEASURE_KINDS = new Set([
  'segment', 'congruence', 'solid', 'net', 'logic',
  'circle-eq', 'composite', 'lineplot', 'convert', 'pattern', 'shapes',
]);

export function renderFigure(fig: Figure): { svg: string; alt: string } {
  const drawn = MEASURE_KINDS.has(fig.kind)
    ? renderMeasureFigure(fig as MeasureFigure)
    : renderAngleFigure(fig as AngleFigure);
  return fig.alt ? { ...drawn, alt: fig.alt } : drawn;
}
