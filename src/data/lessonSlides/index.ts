import type { SlideBank } from './types';
import { F5_SLIDES } from './f5';
import { RP_SLIDES } from './rp';
import { NS_SLIDES } from './ns';
import { EE_SLIDES } from './ee';
import { G_SLIDES } from './g';
import { SP_SLIDES } from './sp';
import { A1_SLIDES_U01_04 } from './a1_u01_04';
import { A1_SLIDES_U05_08 } from './a1_u05_08';
import { A1_SLIDES_U09_11 } from './a1_u09_11';
import { A1_SLIDES_U12_14 } from './a1_u12_14';
import { PC_SLIDES_U01_04 } from './pc_u01_04';
import { PC_SLIDES_U05_08 } from './pc_u05_08';
import { PC_SLIDES_U09_11 } from './pc_u09_11';
import { PC_SLIDES_U12_14 } from './pc_u12_14';
import { SAT_SLIDES_U01_06 } from './sat_u01_06';
import { SAT_SLIDES_U07_12 } from './sat_u07_12';
import { SAT_SLIDES_U13_18 } from './sat_u13_18';
import { F5_SLIDES_U07_16 } from './f5_u07_16';
import { GEO_SLIDES_U01_07 } from './geo_u01_07';
import { GEO_SLIDES_U08_14 } from './geo_u08_14';
import { TRIG_SLIDES_U01_07 } from './trig_u01_07';
import { TRIG_SLIDES_U08_14 } from './trig_u08_14';
import { CALC_SLIDES_U01_07 } from './calc_u01_07';
import { CALC_SLIDES_U08_14 } from './calc_u08_14';
import { CALC_SLIDES_U15_16 } from './calc_u15_16';
import { CALC_SLIDES_U17 } from './calc_u17';
import { STAT_SLIDES_U01_07 } from './stat_u01_07';
import { STAT_SLIDES_U08_14 } from './stat_u08_14';
import { A2_SLIDES_U01_02 } from './a2_u01_02';
import { A2_SLIDES_U03_04 } from './a2_u03_04';
import { A2_SLIDES_U05_06 } from './a2_u05_06';
import { A2_SLIDES_U07_08 } from './a2_u07_08';
import { A2_SLIDES_U09_10 } from './a2_u09_10';
import { A2_SLIDES_U11_12 } from './a2_u11_12';
import { A2_SLIDES_U13_14 } from './a2_u13_14';
import { ODDS_SLIDES_U01_02 } from './odds_u01_02';
import { ODDS_SLIDES_U03_04 } from './odds_u03_04';
import { ODDS_SLIDES_U05_06 } from './odds_u05_06';
import { ODDS_SLIDES_U07_08 } from './odds_u07_08';
import { ODDS_SLIDES_U09_10 } from './odds_u09_10';
import { ODDS_SLIDES_U11_12 } from './odds_u11_12';

export type { LessonSlide, SlideBank } from './types';

// One slide deck per lesson, keyed by `${domain}-${unit}` (see lessonKey).
export const LESSON_SLIDES: SlideBank = {
  ...F5_SLIDES,
  ...RP_SLIDES,
  ...NS_SLIDES,
  ...EE_SLIDES,
  ...G_SLIDES,
  ...SP_SLIDES,
  ...A1_SLIDES_U01_04,
  ...A1_SLIDES_U05_08,
  ...A1_SLIDES_U09_11,
  ...A1_SLIDES_U12_14,
  ...PC_SLIDES_U01_04,
  ...PC_SLIDES_U05_08,
  ...PC_SLIDES_U09_11,
  ...PC_SLIDES_U12_14,
  ...SAT_SLIDES_U01_06,
  ...SAT_SLIDES_U07_12,
  ...SAT_SLIDES_U13_18,
  ...F5_SLIDES_U07_16,
  ...GEO_SLIDES_U01_07,
  ...GEO_SLIDES_U08_14,
  ...TRIG_SLIDES_U01_07,
  ...TRIG_SLIDES_U08_14,
  ...CALC_SLIDES_U01_07,
  ...CALC_SLIDES_U08_14,
  ...CALC_SLIDES_U15_16,
  ...CALC_SLIDES_U17,
  ...STAT_SLIDES_U01_07,
  ...STAT_SLIDES_U08_14,
  ...A2_SLIDES_U01_02,
  ...A2_SLIDES_U03_04,
  ...A2_SLIDES_U05_06,
  ...A2_SLIDES_U07_08,
  ...A2_SLIDES_U09_10,
  ...A2_SLIDES_U11_12,
  ...A2_SLIDES_U13_14,
  ...ODDS_SLIDES_U01_02,
  ...ODDS_SLIDES_U03_04,
  ...ODDS_SLIDES_U05_06,
  ...ODDS_SLIDES_U07_08,
  ...ODDS_SLIDES_U09_10,
  ...ODDS_SLIDES_U11_12,
};
