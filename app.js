/**
 * Jayram 2.o — Old-School Hypertrophy Workout Tracker
 *
 * Sections:
 *   1. Workout plan data
 *   2. State, persistence & data sanitizing
 *   3. Calculations (volume, progressive overload, formatting)
 *   4. Rendering (tabs, day view, exercise cards, progress report, guide)
 *   5. Logging actions (set inputs with auto-fill, done ticks, sets, finish)
 *   6. Workout session stopwatch
 *   7. Rest timer & attention-grabbing alarm
 *   8. Modals, backup import/export, toast
 *   9. PWA: service worker, install, update banner
 */
'use strict';

/* ============================================================================
 * 1. WORKOUT PLAN DATA (Jayram Choudhary / @Jayram2.o 4-day split)
 * ========================================================================== */
const WORKOUT_PLAN = [
  {
    id: 'day1',
    shortTitle: 'Day 1',
    title: 'Chest & Biceps',
    subtitle: 'Isolation Pre-Exhaust + Heavy Compound Presses',
    videoUrl: 'http://www.youtube.com/watch?v=3LQmbpDYSq4',
    videoTitle: 'WORKOUT SERIES chest or biceps full workout plan',
    sections: [
      {
        muscle: 'Chest',
        exercises: [
          {
            id: 'd1_pec_deck',
            name: 'Pec Deck Fly',
            tag: 'Warm-Up Isolation',
            tagColor: 'amber',
            sets: 4,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Keep elbows slightly bent; focus on full stretch and squeeze rather than heavy weight.'
          },
          {
            id: 'd1_flat_bench',
            name: 'Flat Bench Press',
            variants: ['Barbell Flat Bench', 'Smith Machine Flat Bench'],
            tag: 'Compound',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'If using Barbell here, use Dumbbells on Incline (and vice versa). Control the eccentric.'
          },
          {
            id: 'd1_incline_bench',
            name: 'Incline Bench Press',
            variants: ['Incline Dumbbell Press', 'Incline Barbell Press'],
            tag: 'Compound • 3–4 Sets',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Avoid Decline Bench completely to protect the shoulder joint.'
          },
          {
            id: 'd1_cable_cross',
            name: 'Low-to-High / Standing Cable Crossover',
            tag: 'Isolation',
            tagColor: 'zinc',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Step one pace forward; keep elbows fixed and contract hard at the lower/inner chest.'
          },
          {
            id: 'd1_chest_finisher',
            name: 'Chest Finisher (Pick One)',
            variants: ['Parallel Bar Dips', 'Dumbbell Pullover', 'Push-Ups'],
            tag: 'Finisher • To Failure',
            tagColor: 'rose',
            sets: 3,
            repMin: 12,
            repMax: 20,
            repLabel: 'Failure',
            isFailure: true,
            cue: 'Choose one finisher based on remaining energy and push to clean technical failure.'
          }
        ]
      },
      {
        muscle: 'Biceps',
        exercises: [
          {
            id: 'd1_primary_curl',
            name: 'Primary Biceps Curl',
            variants: ['EZ-Bar Barbell Curl', 'Alternating Dumbbell Curl'],
            tag: 'Primary • 3–4 Sets',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Pick one primary curl variation (or superset both for extra pump). Keep elbows pinned.'
          },
          {
            id: 'd1_hammer_curl',
            name: 'Dumbbell Hammer Curl',
            tag: 'Brachialis',
            tagColor: 'zinc',
            sets: 3,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Neutral grip; targets brachialis and forearm thickness without swinging torso.'
          },
          {
            id: 'd1_preacher_curl',
            name: 'Preacher Curl',
            tag: 'Peak Isolation',
            tagColor: 'zinc',
            sets: 3,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Full extension at the bottom without bouncing out of the stretch.'
          }
        ]
      }
    ]
  },
  {
    id: 'day2',
    shortTitle: 'Day 2',
    title: 'Legs (Quads) & Triceps',
    subtitle: 'Pre-Exhaust Quad Sweep + Heavy Triceps Pressing',
    videoUrl: 'http://www.youtube.com/watch?v=ysEQYTbhfwY',
    videoTitle: 'Workout series legs or triceps full workout plan',
    sections: [
      {
        muscle: 'Quads Focus',
        exercises: [
          {
            id: 'd2_leg_ext',
            name: 'Leg Extension',
            tag: 'Pre-Exhaust Isolation',
            tagColor: 'amber',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Place pad just above the ankles; point toes straight up at peak contraction.'
          },
          {
            id: 'd2_squat',
            name: 'Heavy Quad Compound',
            variants: ['Barbell Back Squat', 'Hack Squat'],
            tag: 'Compound',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Go full depth (hamstrings touching calves); drive up powerfully through the lower body.'
          },
          {
            id: 'd2_leg_press',
            name: 'Leg Press',
            tag: 'Compound • 3–4 Sets',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Place feet lower on the sled with toes angled slightly out; lower fully before pressing.'
          },
          {
            id: 'd2_lunges',
            name: 'Walking Lunges',
            tag: 'Optional Finisher',
            tagColor: 'rose',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 / leg',
            cue: 'Optional finisher if energy permits; reset to neutral stance between steps.'
          }
        ]
      },
      {
        muscle: 'Triceps',
        exercises: [
          {
            id: 'd2_cgbp',
            name: 'Close-Grip Bench Press',
            variants: ['Barbell Close-Grip Bench', 'Smith Close-Grip Bench'],
            tag: 'Heavy Compound',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Grip slightly narrower than shoulder-width; lower to lower chest and press smoothly.'
          },
          {
            id: 'd2_rope_pushdown',
            name: 'Cable Rope Pushdown',
            supersetGroup: 'SUPERSET A',
            tag: 'Superset 1/2',
            tagColor: 'sky',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Extend fully past the hips; let the rope stretch up until forearms touch biceps.'
          },
          {
            id: 'd2_overhead_ext',
            name: 'Cable Overhead Extension',
            supersetGroup: 'SUPERSET A',
            tag: 'Superset 2/2',
            tagColor: 'sky',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Performed back-to-back with pushdowns (alternate rope and straight bar across cycles).'
          },
          {
            id: 'd2_rev_pushdown',
            name: 'Reverse-Grip Cable Pushdown',
            tag: 'Long Head',
            tagColor: 'zinc',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Underhand grip focuses on the triceps long head; keep elbows locked at sides.'
          },
          {
            id: 'd2_kickbacks',
            name: 'Cable Kickbacks',
            tag: 'Optional Finisher',
            tagColor: 'rose',
            sets: 3,
            repMin: 12,
            repMax: 15,
            repLabel: '12–15 reps',
            cue: 'Optional pump finisher; keep upper arm parallel to the floor and squeeze at lockout.'
          }
        ]
      }
    ]
  },
  {
    id: 'day3',
    shortTitle: 'Day 3',
    title: 'Shoulders & Hamstrings',
    subtitle: 'Side/Front Delts + Posterior Chain & Glutes',
    videoUrl: 'http://www.youtube.com/watch?v=O-pHxQCSkDg',
    videoTitle: 'Shoulder or hamstring workout plan',
    sections: [
      {
        muscle: 'Shoulders (Front & Side Delts)',
        exercises: [
          {
            id: 'd3_lat_raise',
            name: 'Standing Dumbbell Lateral Raise',
            tag: 'Warm-Up Isolation',
            tagColor: 'amber',
            sets: 4,
            repMin: 10,
            repMax: 14,
            repLabel: '10–14 reps',
            cue: 'Lead with the elbows, keep wrists neutral, and push weights out away from the body.'
          },
          {
            id: 'd3_seated_press',
            name: 'Seated Shoulder Press',
            variants: ['Seated Dumbbell Press', 'Machine Shoulder Press'],
            tag: 'Compound • 3–4 Sets',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Set bench one notch below 90°; keep upper back locked firmly into the pad.'
          },
          {
            id: 'd3_military_press',
            name: 'Standing Barbell Military Press',
            tag: 'Compound • 3–4 Sets',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Lower to upper chest and press straight up in front (never behind the neck).'
          },
          {
            id: 'd3_front_raise',
            name: 'Dumbbell Front Raise',
            tag: 'Front Delt',
            tagColor: 'zinc',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Neutral/hammer grip; raise to shoulder height without shrugging the traps.'
          },
          {
            id: 'd3_upright_row',
            name: 'EZ-Bar Upright Row',
            tag: 'Shoulder Finisher',
            tagColor: 'rose',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Slightly wider-than-shoulder grip; pull upward in front of the torso to upper chest.'
          }
        ]
      },
      {
        muscle: 'Hamstrings & Glutes',
        exercises: [
          {
            id: 'd3_leg_curl',
            name: 'Leg Curl',
            variants: ['Lying Leg Curl', 'Seated Leg Curl'],
            tag: 'Isolation First',
            tagColor: 'amber',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Keep toes dorsiflexed (pulled up toward shins) throughout for full hamstring contraction.'
          },
          {
            id: 'd3_sldl',
            name: 'Stiff-Legged Deadlift',
            variants: ['Barbell Stiff-Leg Deadlift', 'Dumbbell Stiff-Leg Deadlift'],
            tag: 'Posterior Hinge • 3–4 Sets',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Soft knee bend; push hips back as the bar descends and squeeze glutes at the top.'
          },
          {
            id: 'd3_hip_thrust',
            name: 'Hip Thrust',
            variants: ['Barbell Hip Thrust', 'Dumbbell Hip Thrust'],
            tag: 'Glutes',
            tagColor: 'zinc',
            sets: 3,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Upper back on bench; drive hips until torso is parallel to the floor with chin tucked.'
          }
        ]
      }
    ]
  },
  {
    id: 'day4',
    shortTitle: 'Day 4',
    title: 'Back, Rear Delts & Traps',
    subtitle: 'Lat Width & Thickness + Rear Delt Supersets',
    videoUrl: 'http://www.youtube.com/watch?v=qglX_OArWm8',
    videoTitle: 'Workout plan back rear delt or traps',
    sections: [
      {
        muscle: 'Back',
        exercises: [
          {
            id: 'd4_wide_pulldown',
            name: 'Wide-Grip Lat Pulldown',
            supersetGroup: 'SUPERSET B',
            tag: 'Warm-Up Superset 1/2',
            tagColor: 'sky',
            sets: 4,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Pull to upper/lower chest with chest proud and elbows driving down.'
          },
          {
            id: 'd4_close_pulldown',
            name: 'Close / Reverse-Grip Lat Pulldown',
            supersetGroup: 'SUPERSET B',
            tag: 'Superset 2/2',
            tagColor: 'sky',
            sets: 4,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Immediately follow wide-grip sets without rest for full lower-lat fiber recruitment.'
          },
          {
            id: 'd4_bb_row',
            name: 'Barbell Bent-Over Row',
            tag: 'Thickness • 3–4 Sets',
            tagColor: 'zinc',
            sets: 4,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Overhand grip to target upper-back thickness; brace core and pull to lower ribs.'
          },
          {
            id: 'd4_seated_row',
            name: 'Seated Cable Row',
            tag: 'Mid-Back',
            tagColor: 'zinc',
            sets: 3,
            repMin: 8,
            repMax: 10,
            repLabel: '8–10 reps',
            cue: 'Slight knee bend, hinge slightly forward for full stretch, pull to navel without leaning back excessively.'
          },
          {
            id: 'd4_db_row',
            name: 'Single-Arm Dumbbell Row',
            tag: 'Unilateral Lat',
            tagColor: 'zinc',
            sets: 3,
            repMin: 8,
            repMax: 12,
            repLabel: '8–12 reps',
            cue: 'Brace hand on an incline bench (torso above 90°) for maximum lat stretch.'
          },
          {
            id: 'd4_straight_arm',
            name: 'Straight-Arm Lat Pulldown',
            tag: 'Lat Isolation',
            tagColor: 'zinc',
            sets: 3,
            repMin: 10,
            repMax: 14,
            repLabel: '10–14 reps',
            cue: 'Wide thumbless grip on lat bar; keep lower back braced and sweep bar to thighs.'
          },
          {
            id: 'd4_pullups',
            name: 'Pull-Ups / Chin-Ups Finisher',
            variants: ['Bodyweight Pull-Ups', 'Underhand Chin-Ups'],
            tag: 'Back Finisher • Failure',
            tagColor: 'rose',
            sets: 3,
            repMin: 8,
            repMax: 15,
            repLabel: 'Failure',
            isFailure: true,
            cue: 'Always saved for the end of back day; use full dead-hang stretch on every rep.'
          }
        ]
      },
      {
        muscle: 'Rear Delts',
        exercises: [
          {
            id: 'd4_face_pull',
            name: 'Rope Face Pull',
            supersetGroup: 'SUPERSET C',
            tag: 'Superset 1/2',
            tagColor: 'sky',
            sets: 3,
            repMin: 12,
            repMax: 15,
            repLabel: '12–15 reps',
            cue: 'Pull rope toward the forehead (not the neck) with elbows high and external rotation.'
          },
          {
            id: 'd4_rev_pec_deck',
            name: 'Reverse Pec Deck Fly',
            supersetGroup: 'SUPERSET C',
            tag: 'Superset 2/2',
            tagColor: 'sky',
            sets: 3,
            repMin: 12,
            repMax: 15,
            repLabel: '12–15 reps',
            cue: 'Performed immediately after face pulls; push handles back with soft elbows.'
          }
        ]
      },
      {
        muscle: 'Traps',
        exercises: [
          {
            id: 'd4_btn_shrug',
            name: 'Behind-the-Neck Barbell Shrug',
            tag: 'Traps',
            tagColor: 'zinc',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Shoulder-width grip; let shoulders drop fully, then shrug straight up.'
          },
          {
            id: 'd4_db_shrug',
            name: 'Seated Dumbbell Shrug',
            tag: 'Traps',
            tagColor: 'zinc',
            sets: 3,
            repMin: 10,
            repMax: 12,
            repLabel: '10–12 reps',
            cue: 'Sit on a bench, lean neck slightly forward, and pull shoulders up and slightly back.'
          }
        ]
      }
    ]
  }
];

/* ============================================================================
 * 2. STATE, PERSISTENCE & DATA SANITIZING
 * ========================================================================== */
// The storage key is unchanged from v1, so existing logs carry over (and the
// v1.0-stable version can still read data saved by this version).
const STORAGE_KEY = 'jayram_2o_workout_pwa_v1';
const REST_PRESETS = [45, 60, 90, 120];
const MAX_SETS = 6;
const DAY_IDS = WORKOUT_PLAN.map(d => d.id);
const TAB_IDS = [...DAY_IDS, 'progress', 'guide'];

const EXERCISES = {}; // exerciseId -> { ex, day }
WORKOUT_PLAN.forEach(day => day.sections.forEach(sec => sec.exercises.forEach(ex => {
  EXERCISES[ex.id] = { ex, day };
})));

function defaultState() {
  return {
    activeTab: 'day1',
    cycleWeek: 1,
    completedWorkouts: [], // { id, dayId, dayTitle, week, date, volume, durationSec, setsDone, exercises }
    logs: {},              // { [exerciseId]: { variantIndex, sets: [{ weight, reps, done, touched: {weight, reps} }] } }
    previousLogs: {},      // last completed session per exercise (pre-fill + overload check)
    session: null,         // running workout stopwatch: { dayId, startedAt }
    restPreset: 90         // rest length used when a set is ticked
  };
}

let appState = defaultState();

// --- Sanitizers: everything loaded from storage or a backup file passes through
// these, so a corrupt or tampered file can never inject HTML or break the app.
function cleanNum(v) {
  if (v === null || v === undefined) return '';
  const s = String(v).trim().replace(',', '.');
  return /^\d{0,4}(\.\d{0,2})?$/.test(s) ? s : '';
}

function cleanInt(v, min, max, fallback) {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

function cleanSets(arr, live) {
  if (!Array.isArray(arr)) return null;
  const out = arr.slice(0, MAX_SETS).map(s => {
    const o = { weight: cleanNum(s && s.weight), reps: cleanNum(s && s.reps) };
    if (live) {
      o.done = !!(s && s.done);
      const t = (s && s.touched) || {};
      o.touched = { weight: !!t.weight, reps: !!t.reps };
    }
    return o;
  });
  return out.length ? out : null;
}

function cleanLogMap(map, live) {
  const out = {};
  if (!map || typeof map !== 'object') return out;
  Object.keys(EXERCISES).forEach(id => {
    const e = map[id];
    if (!e || typeof e !== 'object') return;
    const sets = cleanSets(e.sets, live);
    if (!sets) return;
    const nVariants = (EXERCISES[id].ex.variants || []).length;
    out[id] = { variantIndex: nVariants ? cleanInt(e.variantIndex, 0, nVariants - 1, 0) : 0, sets };
  });
  return out;
}

function cleanWorkout(w) {
  if (!w || typeof w !== 'object' || !DAY_IDS.includes(w.dayId)) return null;
  const day = dayById(w.dayId);
  const t = Date.parse(w.date);
  const exercises = w.exercises && typeof w.exercises === 'object' ? cleanLogMap(w.exercises, false) : null;
  return {
    id: Number(w.id) || Date.now(),
    dayId: w.dayId,
    dayTitle: day.title,
    week: cleanInt(w.week, 1, 24, 1),
    date: Number.isFinite(t) ? new Date(t).toISOString() : new Date().toISOString(),
    volume: Math.max(0, Math.round(Number(w.volume) || 0)),
    durationSec: w.durationSec == null || !Number.isFinite(Number(w.durationSec))
      ? null : Math.max(0, Math.round(Number(w.durationSec))),
    setsDone: w.setsDone == null ? null : cleanInt(w.setsDone, 0, 500, null),
    exercises: exercises && Object.keys(exercises).length ? exercises : null
  };
}

function sanitizeState(raw) {
  const s = defaultState();
  if (!raw || typeof raw !== 'object') return s;
  if (TAB_IDS.includes(raw.activeTab)) s.activeTab = raw.activeTab;
  s.cycleWeek = cleanInt(raw.cycleWeek, 1, 24, 1);
  s.completedWorkouts = Array.isArray(raw.completedWorkouts)
    ? raw.completedWorkouts.map(cleanWorkout).filter(Boolean) : [];
  s.logs = cleanLogMap(raw.logs, true);
  s.previousLogs = cleanLogMap(raw.previousLogs, false);
  if (raw.session && DAY_IDS.includes(raw.session.dayId)) {
    const t = Number(raw.session.startedAt);
    if (Number.isFinite(t) && t > 0 && t <= Date.now() + 60000) {
      s.session = { dayId: raw.session.dayId, startedAt: t };
    }
  }
  if (REST_PRESETS.includes(Number(raw.restPreset))) s.restPreset = Number(raw.restPreset);
  return s;
}

function loadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    appState = sanitizeState(raw ? JSON.parse(raw) : null);
  } catch (e) {
    console.error('Saved data could not be read; keeping a copy and starting fresh:', e);
    try { if (raw) localStorage.setItem(STORAGE_KEY + '_corrupt_backup', raw); } catch (_) { /* ignore */ }
    appState = defaultState();
  }
  ensureExerciseEntries();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.error('Failed to save state to localStorage:', e);
    showToast('Could not save — storage is full or blocked.');
  }
}

function ensureExerciseEntries() {
  Object.values(EXERCISES).forEach(({ ex }) => {
    if (appState.logs[ex.id]) return;
    const prev = appState.previousLogs[ex.id];
    appState.logs[ex.id] = {
      variantIndex: prev ? prev.variantIndex : 0,
      sets: Array.from({ length: ex.sets }, (_, idx) => ({
        weight: prev && prev.sets[idx] ? prev.sets[idx].weight : '',
        reps: prev && prev.sets[idx] ? prev.sets[idx].reps : '',
        done: false,
        touched: { weight: false, reps: false }
      }))
    };
  });
}

/* ============================================================================
 * 3. CALCULATIONS & FORMATTING
 * ========================================================================== */
function dayById(id) {
  return WORKOUT_PLAN.find(d => d.id === id);
}

function currentDay() {
  return dayById(appState.activeTab) || null;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function isProgressiveOverloadReady(ex) {
  const entry = appState.logs[ex.id];
  const prev = appState.previousLogs[ex.id];
  const setsToCheck = (entry && entry.sets.some(s => s.done)) ? entry.sets : (prev ? prev.sets : null);
  if (!setsToCheck || setsToCheck.length === 0) return false;
  // All target sets have reached or exceeded the top of the rep range
  return setsToCheck.every(s => {
    const repsNum = parseInt(s.reps, 10);
    return !isNaN(repsNum) && repsNum >= ex.repMax;
  });
}

function setVolume(s) {
  return (parseFloat(s.weight) || 0) * (parseInt(s.reps, 10) || 0);
}

function calculateDayVolume(dayId) {
  const day = dayById(dayId);
  if (!day) return 0;
  let vol = 0;
  day.sections.forEach(sec => sec.exercises.forEach(ex => {
    const entry = appState.logs[ex.id];
    if (entry) entry.sets.forEach(s => { if (s.done) vol += setVolume(s); });
  }));
  return Math.round(vol);
}

function daySetCounts(dayId) {
  let total = 0, done = 0;
  const day = dayById(dayId);
  if (day) day.sections.forEach(sec => sec.exercises.forEach(ex => {
    const entry = appState.logs[ex.id];
    if (entry) {
      total += entry.sets.length;
      done += entry.sets.filter(s => s.done).length;
    }
  }));
  return { total, done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
}

function getTotalCycleVolume() {
  const logged = appState.completedWorkouts.reduce((acc, w) => acc + (w.volume || 0), 0);
  // Include the unfinished session too
  const active = DAY_IDS.reduce((acc, id) => acc + calculateDayVolume(id), 0);
  return logged + active;
}

// Estimated one-rep max (Epley). Used to compare sessions with different rep counts.
function e1rm(weight, reps) {
  const w = parseFloat(weight) || 0;
  const r = parseInt(reps, 10) || 0;
  if (w <= 0 || r <= 0) return 0;
  return r === 1 ? w : w * (1 + r / 30);
}

function fmtClock(sec) {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function fmtDuration(sec) {
  if (sec == null) return '—';
  const totalMin = Math.round(sec / 60);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`;
}

function fmtKg(n) {
  return `${Math.round(n).toLocaleString()} kg`;
}

function fmtWeight(n) {
  return `${Number(n.toFixed(1)).toLocaleString()} kg`;
}

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

/* ============================================================================
 * 4. RENDERING
 * ========================================================================== */
function renderTabs() {
  const nav = document.getElementById('day-tabs');
  const tabs = [
    ...WORKOUT_PLAN.map(d => ({ id: d.id, label: d.shortTitle, sub: d.title.split('&')[0].trim() })),
    { id: 'progress', label: 'Progress', sub: 'Report' },
    { id: 'guide', label: 'Guide', sub: 'Rules & YT' }
  ];

  nav.innerHTML = tabs.map(t => {
    const isActive = appState.activeTab === t.id;
    return `
      <button onclick="switchTab('${t.id}')"
        class="flex-1 min-w-[74px] py-2 px-2.5 rounded-xl border text-left transition active:scale-95 ${
          isActive
            ? 'bg-volt-400 border-volt-400 text-obsidian-950 shadow-md shadow-amber-500/15'
            : 'bg-obsidian-900 border-obsidian-800 text-zinc-400 hover:text-zinc-200'
        }">
        <div class="text-xs font-extrabold leading-none">${t.label}</div>
        <div class="text-[10px] font-semibold mt-1 truncate ${isActive ? 'text-obsidian-900' : 'text-zinc-500'}">${t.sub}</div>
      </button>
    `;
  }).join('');

  document.getElementById('header-subtitle').textContent = `Week ${appState.cycleWeek} of 24 • Old-School Split`;
  const active = nav.querySelector('.bg-volt-400');
  if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function switchTab(tabId) {
  if (!TAB_IDS.includes(tabId)) return;
  appState.activeTab = tabId;
  saveState();
  renderTabs();
  renderMain();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderMain() {
  const container = document.getElementById('app-content');
  if (appState.activeTab === 'guide') {
    container.innerHTML = renderGuideView();
    return;
  }
  if (appState.activeTab === 'progress') {
    container.innerHTML = renderProgressView();
    initVolumeChart();
    return;
  }

  const day = currentDay() || WORKOUT_PLAN[0];
  const dayVol = calculateDayVolume(day.id);
  const { total, done, pct } = daySetCounts(day.id);

  let html = `
    <!-- Day Hero Banner -->
    <div class="bg-gradient-to-br from-obsidian-900 to-obsidian-850 border border-obsidian-800 rounded-2xl p-4 shadow-lg">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-volt-400/15 text-volt-400 border border-volt-400/30 mb-1.5">
            ${day.shortTitle} • Hypertrophy
          </span>
          <h2 class="text-xl font-black tracking-tight text-white">${esc(day.title)}</h2>
          <p class="text-xs text-zinc-400 mt-0.5">${esc(day.subtitle)}</p>
        </div>
        <a href="${esc(day.videoUrl)}" target="_blank" rel="noopener noreferrer"
          class="shrink-0 px-2.5 py-1.5 rounded-xl bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 text-red-400 text-[11px] font-bold flex items-center gap-1.5 transition">
          <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          <span>Watch YT</span>
        </a>
      </div>

      <!-- Whole-workout stopwatch -->
      <div id="hero-session" class="mt-3">${renderSessionControls(day)}</div>

      <!-- Progress Bar & Active Volume -->
      <div class="mt-3 pt-3 border-t border-obsidian-800/80">
        <div class="flex items-center justify-between text-xs mb-1.5">
          <span class="font-semibold text-zinc-300">Session Progress: <strong class="text-white" id="hero-sets">${done}/${total} sets</strong> (<span id="hero-pct">${pct}%</span>)</span>
          <span class="font-mono font-bold text-volt-400" id="hero-volume">${fmtKg(dayVol)}</span>
        </div>
        <div class="w-full h-2 rounded-full bg-obsidian-950 overflow-hidden border border-obsidian-800">
          <div id="hero-bar" class="h-full bg-gradient-to-r from-volt-500 to-volt-400 transition-all duration-300" style="width: ${pct}%"></div>
        </div>
      </div>
    </div>
  `;

  day.sections.forEach(sec => {
    html += `
      <div class="space-y-3 pt-1">
        <div class="flex items-center gap-2 px-1">
          <div class="w-1.5 h-4 rounded-full bg-volt-400"></div>
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-zinc-300">${esc(sec.muscle)}</h3>
        </div>
        ${sec.exercises.map(renderExerciseCard).join('')}
      </div>
    `;
  });

  html += `
    <div class="pt-3 pb-4">
      <button onclick="finishWorkoutSession('${day.id}')"
        class="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-volt-400 to-amber-500 hover:from-volt-500 hover:to-amber-600 text-obsidian-950 font-black text-sm tracking-wide shadow-xl shadow-amber-500/15 flex items-center justify-center gap-2 transition active:scale-98">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
        <span>Complete ${day.shortTitle} & Save Baseline</span>
      </button>
      <p class="text-[11px] text-zinc-500 text-center mt-2">
        Saves today's weights, reps & workout time as your baseline for next session and logs it to your progress report.
      </p>
    </div>
  `;

  container.innerHTML = html;
}

// Refresh only the hero numbers (never rebuilds inputs, so typing focus is kept)
function refreshHero() {
  const day = currentDay();
  if (!day) return;
  const { total, done, pct } = daySetCounts(day.id);
  const sets = document.getElementById('hero-sets');
  if (!sets) return;
  sets.textContent = `${done}/${total} sets`;
  document.getElementById('hero-pct').textContent = `${pct}%`;
  document.getElementById('hero-volume').textContent = fmtKg(calculateDayVolume(day.id));
  document.getElementById('hero-bar').style.width = `${pct}%`;
}

const TAG_STYLES = {
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  sky: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  rose: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  zinc: 'bg-obsidian-800 text-zinc-300 border-obsidian-700'
};
const CARD_BASE = 'bg-obsidian-900 border rounded-2xl p-3.5 shadow-md';
const CARD_NORMAL = 'border-obsidian-800';
const CARD_OVERLOAD = 'border-volt-400/60 overload-glow';

function renderOverloadBadge(ready) {
  return ready
    ? `<div class="mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-[11px] font-extrabold">
        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
        <span>Progressive Overload Ready (+2.5–5 kg)</span>
      </div>`
    : '';
}

function renderExerciseCard(ex) {
  const entry = appState.logs[ex.id];
  const prev = appState.previousLogs[ex.id];
  const overloadReady = isProgressiveOverloadReady(ex);
  const badgeClass = TAG_STYLES[ex.tagColor] || TAG_STYLES.zinc;

  const variantSelectorHtml = ex.variants && ex.variants.length
    ? `<div class="mt-2.5 flex flex-wrap gap-1.5">
        ${ex.variants.map((v, i) => `
          <button onclick="selectVariant('${ex.id}', ${i})"
            class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
              entry.variantIndex === i
                ? 'bg-volt-400/20 border-volt-400 text-volt-400'
                : 'bg-obsidian-950 border-obsidian-800 text-zinc-400 hover:text-zinc-200'
            }">${esc(v)}</button>
        `).join('')}
      </div>`
    : '';

  const supersetBanner = ex.supersetGroup
    ? `<div class="mb-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[10px] font-black tracking-wider text-sky-400">
        <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        ${esc(ex.supersetGroup)} — NO REST BETWEEN MOVEMENTS
      </div>`
    : '';

  const setsHtml = entry.sets.map((setObj, idx) => {
    const prevSet = prev && prev.sets[idx] ? prev.sets[idx] : null;
    const phW = prevSet && prevSet.weight ? prevSet.weight : 'kg';
    const phR = prevSet && prevSet.reps ? prevSet.reps : `${ex.repMin}-${ex.repMax}`;
    const inputCls = 'w-full bg-obsidian-900 border border-obsidian-700 focus:border-volt-400 rounded-lg py-1.5 px-2 text-center font-mono text-sm font-bold text-white placeholder-zinc-600 focus:outline-none';

    return `
      <div class="grid grid-cols-12 items-center gap-2 py-1.5 px-2 rounded-xl transition ${
        setObj.done ? 'bg-emerald-500/10 border border-emerald-500/25' : 'bg-obsidian-950/80 border border-obsidian-800/80'
      }">
        <div class="col-span-2 flex items-center gap-1">
          <span class="w-5 h-5 rounded-md bg-obsidian-800 text-[11px] font-mono font-bold text-zinc-300 flex items-center justify-center">${idx + 1}</span>
        </div>
        <div class="col-span-4">
          <div class="relative">
            <input type="number" inputmode="decimal" step="0.5" min="0" placeholder="${esc(phW)}"
              value="${esc(setObj.weight)}" data-ex="${ex.id}" data-idx="${idx}" data-field="weight"
              oninput="onSetInput(this)" onfocus="this.select()" aria-label="Set ${idx + 1} weight in kg"
              class="${inputCls}" />
            <span class="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-zinc-500 pointer-events-none">kg</span>
          </div>
        </div>
        <div class="col-span-4">
          <div class="relative">
            <input type="number" inputmode="numeric" min="0" placeholder="${esc(phR)}"
              value="${esc(setObj.reps)}" data-ex="${ex.id}" data-idx="${idx}" data-field="reps"
              oninput="onSetInput(this)" onfocus="this.select()" aria-label="Set ${idx + 1} reps"
              class="${inputCls}" />
            <span class="absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] font-bold text-zinc-500 pointer-events-none">reps</span>
          </div>
        </div>
        <div class="col-span-2 flex justify-end">
          <button onclick="toggleSetDone('${ex.id}', ${idx})"
            class="w-9 h-9 rounded-xl flex items-center justify-center border transition active:scale-90 ${
              setObj.done
                ? 'bg-emerald-500 border-emerald-400 text-obsidian-950 shadow-md shadow-emerald-500/20'
                : 'bg-obsidian-850 border-obsidian-700 text-zinc-500 hover:text-zinc-300'
            }" aria-label="Complete Set ${idx + 1}" aria-pressed="${setObj.done}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div id="card-${ex.id}" class="${CARD_BASE} ${overloadReady ? CARD_OVERLOAD : CARD_NORMAL}">
      ${supersetBanner}
      <div class="flex items-start justify-between gap-2">
        <div>
          <h4 class="font-bold text-sm text-white leading-snug">${esc(ex.name)}</h4>
          <div class="flex flex-wrap items-center gap-1.5 mt-1">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded border ${badgeClass}">${esc(ex.tag)}</span>
            <span class="text-[11px] font-mono font-semibold text-zinc-400">${ex.sets} × ${esc(ex.repLabel)}</span>
          </div>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button onclick="adjustSetCount('${ex.id}', -1)" title="Remove Set" class="w-6 h-6 rounded-lg bg-obsidian-850 border border-obsidian-700 text-zinc-400 hover:text-white text-xs font-bold flex items-center justify-center">-</button>
          <button onclick="adjustSetCount('${ex.id}', 1)" title="Add Set" class="w-6 h-6 rounded-lg bg-obsidian-850 border border-obsidian-700 text-zinc-400 hover:text-white text-xs font-bold flex items-center justify-center">+</button>
        </div>
      </div>

      ${variantSelectorHtml}
      <div id="ol-${ex.id}">${renderOverloadBadge(overloadReady)}</div>

      <div class="mt-2.5 bg-obsidian-950/90 border-l-2 border-volt-400 px-2.5 py-1.5 rounded-r-lg text-[11px] text-zinc-300 leading-relaxed">
        <span class="font-bold text-volt-400">Form Cue:</span> ${esc(ex.cue)}
      </div>

      <div class="grid grid-cols-12 gap-2 px-2 mt-3 mb-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
        <div class="col-span-2">Set</div>
        <div class="col-span-4 text-center">Weight</div>
        <div class="col-span-4 text-center">Reps</div>
        <div class="col-span-2 text-right">Done</div>
      </div>

      <div class="space-y-1.5">${setsHtml}</div>
      ${entry.sets.length > 1 ? `<p class="mt-1.5 px-1 text-[10px] text-zinc-500">Set 1 copies down to the sets you haven't changed.</p>` : ''}
    </div>
  `;
}

function rerenderCard(exId) {
  const card = document.getElementById(`card-${exId}`);
  if (card && EXERCISES[exId]) card.outerHTML = renderExerciseCard(EXERCISES[exId].ex);
}

// Update the overload glow/badge without touching the inputs
function refreshCardStatus(exId) {
  const card = document.getElementById(`card-${exId}`);
  if (!card || !EXERCISES[exId]) return;
  const ready = isProgressiveOverloadReady(EXERCISES[exId].ex);
  card.className = `${CARD_BASE} ${ready ? CARD_OVERLOAD : CARD_NORMAL}`;
  document.getElementById(`ol-${exId}`).innerHTML = renderOverloadBadge(ready);
}

/* ---------- Progress report ---------- */
let volumeWeeks = []; // data behind the weekly volume chart (used by the tap readout)

function weeklyBuckets() {
  const ws = appState.completedWorkouts;
  const maxWeek = Math.max(appState.cycleWeek, ...ws.map(w => w.week), 1);
  const weeks = Array.from({ length: maxWeek }, (_, i) => ({ week: i + 1, volume: 0, sessions: 0, timeSec: 0 }));
  ws.forEach(w => {
    const b = weeks[w.week - 1];
    b.volume += w.volume;
    b.sessions += 1;
    b.timeSec += w.durationSec || 0;
  });
  return weeks;
}

function exerciseHistory(exId) {
  return appState.completedWorkouts
    .filter(w => w.exercises && w.exercises[exId])
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
    .map(w => {
      const sets = w.exercises[exId].sets;
      let best = null;
      sets.forEach(s => {
        const score = e1rm(s.weight, s.reps);
        const w2 = parseFloat(s.weight) || 0;
        const r2 = parseInt(s.reps, 10) || 0;
        // Rank by estimated 1RM; for bodyweight moves (no weight) rank by reps
        const rank = score > 0 ? score : r2 / 1000;
        if (!best || rank > best.rank) best = { rank, score, weight: w2, reps: r2 };
      });
      return { date: w.date, best };
    })
    .filter(h => h.best);
}

function sparkline(values) {
  if (values.length < 2) return '';
  const W = 96, H = 30, P = 4;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [
    P + (i * (W - 2 * P)) / (values.length - 1),
    H - P - ((v - min) * (H - 2 * P)) / span
  ]);
  const last = pts[pts.length - 1];
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true" class="shrink-0">
    <polyline points="${pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="4" fill="#ca8a04" stroke="#121215" stroke-width="2"/>
  </svg>`;
}

function renderProgressView() {
  const ws = appState.completedWorkouts;
  const header = `
    <div class="bg-gradient-to-br from-obsidian-900 to-obsidian-850 border border-obsidian-800 rounded-2xl p-4">
      <span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-volt-400/15 text-volt-400 border border-volt-400/30 mb-1.5">
        Progress Report
      </span>
      <h2 class="text-xl font-black text-white">Week ${appState.cycleWeek} of 24</h2>
      <p class="text-xs text-zinc-400 mt-1">Volume, workout time and strength trends from every completed session.</p>
    </div>`;

  if (!ws.length) {
    return `<div class="space-y-4 pb-6">${header}
      <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-5 text-center">
        <p class="text-sm font-bold text-white">No completed workouts yet</p>
        <p class="text-xs text-zinc-400 mt-1 leading-relaxed">Log your sets on a day tab and tap <strong class="text-zinc-200">Complete</strong> at the bottom. Your report builds from there.</p>
      </div></div>`;
  }

  // --- KPI tiles
  const totalVol = ws.reduce((a, w) => a + w.volume, 0);
  const timed = ws.filter(w => w.durationSec);
  const totalTime = timed.reduce((a, w) => a + w.durationSec, 0);
  const avgTime = timed.length ? totalTime / timed.length : null;
  const tile = (label, value, note) => `
    <div class="bg-obsidian-900 border border-obsidian-800 rounded-xl p-3">
      <div class="text-[10px] uppercase font-bold tracking-wider text-zinc-400">${label}</div>
      <div class="text-lg font-black text-white mt-0.5 font-mono">${value}</div>
      ${note ? `<div class="text-[10px] text-zinc-500 mt-0.5">${note}</div>` : ''}
    </div>`;
  const kpis = `
    <div class="grid grid-cols-2 gap-2">
      ${tile('Workouts', ws.length, `${new Set(ws.map(w => w.week)).size} week(s) trained`)}
      ${tile('Total volume', fmtKg(totalVol), 'weight × reps')}
      ${tile('Training time', fmtDuration(timed.length ? totalTime : null), timed.length < ws.length ? `${timed.length} of ${ws.length} sessions timed` : 'all sessions timed')}
      ${tile('Avg workout', fmtDuration(avgTime), timed.length ? 'per timed session' : 'start the workout timer')}
    </div>`;

  // --- Weekly volume chart (single series → no legend; tap a bar for its numbers)
  volumeWeeks = weeklyBuckets();
  const maxVol = Math.max(...volumeWeeks.map(w => w.volume), 1);
  const showLabel = (i, n) => n <= 8 || i === 0 || i === n - 1 || (i + 1) % 4 === 0;
  const cols = volumeWeeks.map((w, i) => {
    const h = w.volume ? Math.max(3, (w.volume / maxVol) * 100) : 0;
    return `
      <button type="button" class="vol-col group flex-1 min-w-0 h-full flex flex-col justify-end items-stretch"
        data-i="${i}" aria-label="Week ${w.week}: ${fmtKg(w.volume)}, ${w.sessions} sessions">
        <div class="vol-bar w-full rounded-t ${w.week === appState.cycleWeek ? 'bg-volt-400' : 'bg-volt-600'} group-hover:brightness-125" style="height:${h}%"></div>
      </button>`;
  }).join('');
  const xLabels = volumeWeeks.map((w, i) => `
    <div class="flex-1 min-w-0 text-center text-[9px] font-mono text-zinc-500">${showLabel(i, volumeWeeks.length) ? 'W' + w.week : ''}</div>`).join('');
  const weekRows = volumeWeeks.filter(w => w.sessions).map(w => `
    <tr class="border-t border-obsidian-800"><td class="py-1.5 font-mono">W${w.week}</td><td class="text-right">${w.sessions}</td><td class="text-right font-mono">${fmtKg(w.volume)}</td><td class="text-right font-mono">${w.timeSec ? fmtDuration(w.timeSec) : '—'}</td></tr>`).join('');

  const chart = `
    <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-4">
      <div class="flex items-baseline justify-between gap-2">
        <h3 class="text-xs font-extrabold uppercase tracking-wider text-zinc-300">Weekly volume</h3>
        <span class="text-[10px] text-zinc-500">Tap a bar</span>
      </div>
      <div id="vol-readout" class="mt-2 min-h-[34px]" aria-live="polite"></div>
      <div class="relative mt-2">
        <div class="absolute inset-x-0 top-0 border-t border-dashed border-obsidian-700"></div>
        <div class="absolute right-0 -top-4 text-[9px] font-mono text-zinc-500">${fmtKg(maxVol)}</div>
        <div id="vol-chart" class="h-36 flex items-end gap-[2px] border-b border-obsidian-700">${cols}</div>
        <div class="flex gap-[2px] mt-1">${xLabels}</div>
      </div>
      <details class="mt-3 text-xs text-zinc-300">
        <summary class="cursor-pointer text-[11px] font-bold text-zinc-400">Show as table</summary>
        <table class="w-full mt-2 text-[11px]">
          <thead class="text-zinc-500"><tr><th class="text-left font-bold">Week</th><th class="text-right font-bold">Sessions</th><th class="text-right font-bold">Volume</th><th class="text-right font-bold">Time</th></tr></thead>
          <tbody>${weekRows}</tbody>
        </table>
      </details>
    </div>`;

  // --- Strength trends per exercise
  let untracked = 0;
  const daysHtml = WORKOUT_PLAN.map(day => {
    const rows = [];
    day.sections.forEach(sec => sec.exercises.forEach(ex => {
      const hist = exerciseHistory(ex.id);
      if (!hist.length) { untracked++; return; }
      const first = hist[0].best, latest = hist[hist.length - 1].best;
      const bestEver = hist.reduce((b, h) => (h.best.rank > b.rank ? h.best : b), hist[0].best);
      const usesWeight = latest.score > 0;
      let trend = '<span class="text-zinc-500">First session logged</span>';
      if (hist.length > 1) {
        const a = usesWeight ? first.score : first.reps;
        const b = usesWeight ? latest.score : latest.reps;
        const diff = b - a;
        const pct = a > 0 ? Math.round((diff / a) * 100) : 0;
        const unit = usesWeight ? ' kg' : ' reps';
        const amount = usesWeight ? Number(Math.abs(diff).toFixed(1)) : Math.abs(diff);
        if (Math.abs(diff) < 0.05) trend = '<span class="text-zinc-400">■ No change yet</span>';
        else if (diff > 0) trend = `<span class="text-emerald-400 font-bold">▲ +${amount}${unit} (+${pct}%)</span>`;
        else trend = `<span class="text-rose-400 font-bold">▼ −${amount}${unit} (${pct}%)</span>`;
      }
      const values = hist.map(h => (usesWeight ? h.best.score : h.best.reps));
      const lastSet = latest.weight > 0 ? `${latest.weight} kg × ${latest.reps}` : `${latest.reps} reps`;
      const bestSet = bestEver.weight > 0 ? `${bestEver.weight} kg × ${bestEver.reps}` : `${bestEver.reps} reps`;
      rows.push(`
        <div class="flex items-center justify-between gap-3 py-2.5 border-t border-obsidian-800 first:border-t-0">
          <div class="min-w-0">
            <div class="text-xs font-bold text-white truncate">${esc(ex.name)}</div>
            <div class="text-[11px] text-zinc-400 mt-0.5">Last: <span class="font-mono text-zinc-200">${lastSet}</span> · Best: <span class="font-mono text-zinc-200">${bestSet}</span></div>
            <div class="text-[11px] mt-0.5">${trend} <span class="text-zinc-500">· ${hist.length} session${hist.length > 1 ? 's' : ''}</span></div>
          </div>
          ${sparkline(values)}
        </div>`);
    }));
    if (!rows.length) return '';
    return `
      <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-4">
        <h3 class="text-xs font-extrabold uppercase tracking-wider text-zinc-300">${day.shortTitle}: ${esc(day.title)}</h3>
        <div class="mt-1">${rows.join('')}</div>
      </div>`;
  }).join('');
  const legacyCount = ws.filter(w => !w.exercises).length;
  const strength = `
    <div class="space-y-1 px-1">
      <h3 class="text-xs font-extrabold uppercase tracking-wider text-zinc-300">Strength trends</h3>
      <p class="text-[11px] text-zinc-500 leading-relaxed">Change in estimated 1-rep max of your best set, first session → latest. Line shows every session.${legacyCount ? ` ${legacyCount} older session(s) saved before this update have totals only.` : ''}</p>
    </div>
    ${daysHtml || '<div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-4 text-xs text-zinc-400">Complete a workout with this version to start tracking per-exercise trends.</div>'}`;

  // --- Session history
  const history = [...ws].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 40).map(w => `
    <tr class="border-t border-obsidian-800">
      <td class="py-2 font-mono text-zinc-300 whitespace-nowrap">${fmtDate(w.date)}</td>
      <td class="py-2 px-2"><div class="font-bold text-white">${dayById(w.dayId).shortTitle}</div><div class="text-[10px] text-zinc-500">W${w.week}</div></td>
      <td class="py-2 text-right font-mono">${fmtDuration(w.durationSec)}</td>
      <td class="py-2 text-right font-mono">${fmtKg(w.volume)}</td>
      <td class="py-2 text-right font-mono">${w.setsDone == null ? '—' : w.setsDone}</td>
    </tr>`).join('');
  const sessions = `
    <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-4">
      <h3 class="text-xs font-extrabold uppercase tracking-wider text-zinc-300">Recent workouts</h3>
      <table class="w-full mt-2 text-[11px] text-zinc-300">
        <thead class="text-zinc-500"><tr><th class="text-left font-bold">Date</th><th class="text-left font-bold px-2">Day</th><th class="text-right font-bold">Time</th><th class="text-right font-bold">Volume</th><th class="text-right font-bold">Sets</th></tr></thead>
        <tbody>${history}</tbody>
      </table>
    </div>`;

  return `<div class="space-y-4 pb-6">${header}${kpis}${chart}${strength}${sessions}</div>`;
}

function initVolumeChart() {
  const chart = document.getElementById('vol-chart');
  if (!chart) return;
  const select = (i) => {
    const w = volumeWeeks[i];
    if (!w) return;
    chart.querySelectorAll('.vol-col').forEach(c => c.classList.toggle('opacity-60', c.dataset.i !== String(i)));
    const out = document.getElementById('vol-readout');
    out.textContent = '';
    const v = document.createElement('div');
    v.className = 'text-base font-black font-mono text-white';
    v.textContent = fmtKg(w.volume);
    const l = document.createElement('div');
    l.className = 'text-[11px] text-zinc-400';
    l.textContent = `Week ${w.week} · ${w.sessions} workout${w.sessions === 1 ? '' : 's'}${w.timeSec ? ' · ' + fmtDuration(w.timeSec) : ''}`;
    out.append(v, l);
  };
  chart.querySelectorAll('.vol-col').forEach(col => {
    const i = Number(col.dataset.i);
    col.addEventListener('pointerenter', () => select(i));
    col.addEventListener('focus', () => select(i));
    col.addEventListener('click', () => select(i));
  });
  chart.addEventListener('pointerleave', () => {
    chart.querySelectorAll('.vol-col').forEach(c => c.classList.remove('opacity-60'));
  });
  // Default readout: the current week, or the latest week with data
  let start = appState.cycleWeek - 1;
  if (!volumeWeeks[start] || !volumeWeeks[start].sessions) {
    for (let i = volumeWeeks.length - 1; i >= 0; i--) if (volumeWeeks[i].sessions) { start = i; break; }
  }
  select(start);
  chart.querySelectorAll('.vol-col').forEach(c => c.classList.remove('opacity-60'));
}

function renderGuideView() {
  return `
    <div class="space-y-4 pb-6">
      <div class="bg-gradient-to-br from-obsidian-900 to-obsidian-850 border border-obsidian-800 rounded-2xl p-4">
        <span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-volt-400/15 text-volt-400 border border-volt-400/30 mb-1.5">
          Training Philosophy
        </span>
        <h2 class="text-xl font-black text-white">Jayram 2.o Rules & Split Guide</h2>
        <p class="text-xs text-zinc-400 mt-1 leading-relaxed">
          Old-school double-body-part hypertrophy built around basic, joint-safe compound and isolation movements rather than flashy variations.
        </p>
      </div>

      <div class="space-y-2.5">
        <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-3.5">
          <div class="flex items-center gap-2 text-volt-400 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>1. Isolation-First Joint Warm-Up</span>
          </div>
          <p class="text-xs text-zinc-300 leading-relaxed">
            Begin every major muscle group with <strong>1 isolation movement</strong> (Pec Deck Fly, Leg Extension, Lateral Raise, Lat Pulldown) to lubricate joints and establish a strong mind-muscle connection before heavy presses or squats.
          </p>
        </div>

        <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-3.5">
          <div class="flex items-center gap-2 text-volt-400 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>2. Sets, Reps & Double Progression</span>
          </div>
          <p class="text-xs text-zinc-300 leading-relaxed">
            Start primary lifts with <strong>4 sets</strong>, dropping to <strong>3 sets</strong> as fatigue builds. Aim for <strong>8–12 reps</strong> (10–14 on lateral raises & straight-arm pulldowns). Once all sets hit <strong>12+ clean reps</strong>, this app flags <span class="text-emerald-400 font-bold">Progressive Overload Ready</span>—increase weight next session.
          </p>
        </div>

        <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-3.5">
          <div class="flex items-center gap-2 text-volt-400 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>3. 4 to 6 Month Cycle Consistency</span>
          </div>
          <p class="text-xs text-zinc-300 leading-relaxed">
            Run the exact same movement selection for <strong>4 to 6 months (16–24 weeks)</strong> without random exercise hopping. Progress via load, reps, or alternating Barbell/Dumbbell variants across cycles.
          </p>
        </div>

        <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-3.5">
          <div class="flex items-center gap-2 text-volt-400 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>4. Weekly Schedule Options</span>
          </div>
          <ul class="text-xs text-zinc-300 space-y-1.5 mt-1.5 leading-relaxed">
            <li><strong class="text-white">Option A (4 Days/Week — High Recovery):</strong> Train Mon, Tue, Thu, Fri. Rest or do light cardio/abs on Wed & weekends.</li>
            <li><strong class="text-white">Option B (5–6 Days/Week — Rotating Split):</strong> Run Days 1–4 continuously, take 1 rest day after Day 4, and immediately restart from Day 1.</li>
          </ul>
        </div>

        <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-3.5">
          <div class="flex items-center gap-2 text-volt-400 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>5. Using the App</span>
          </div>
          <ul class="text-xs text-zinc-300 space-y-1.5 mt-1.5 leading-relaxed list-disc pl-4">
            <li>Type weight & reps in <strong>set 1</strong> — they copy down to the other sets. Change any set that differs.</li>
            <li>Ticking a set starts the rest timer (your last-used preset: 45/60/90/120s). When it ends, the alarm rings until you tap <strong>STOP</strong>.</li>
            <li>The <strong>workout timer</strong> starts with your first ticked set (or tap Start) and stops when you tap Complete.</li>
            <li>Keep the app open on screen during rest — phones may silence web apps in the background.</li>
          </ul>
        </div>
      </div>

      <div class="bg-obsidian-900 border border-obsidian-800 rounded-2xl p-4 space-y-2.5">
        <h3 class="text-xs font-extrabold uppercase tracking-wider text-zinc-300">Official @Jayram2.o Series Videos</h3>
        <div class="space-y-2">
          ${WORKOUT_PLAN.map(d => `
            <a href="${esc(d.videoUrl)}" target="_blank" rel="noopener noreferrer"
              class="flex items-center justify-between p-2.5 rounded-xl bg-obsidian-950 hover:bg-obsidian-850 border border-obsidian-800 transition">
              <div>
                <div class="text-[11px] font-extrabold text-volt-400">${d.shortTitle}: ${esc(d.title)}</div>
                <div class="text-xs text-zinc-300 mt-0.5">${esc(d.videoTitle)}</div>
              </div>
              <svg class="w-4 h-4 text-red-500 shrink-0 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 * 5. LOGGING ACTIONS
 * ========================================================================== */
function selectVariant(exId, variantIndex) {
  if (!appState.logs[exId]) return;
  appState.logs[exId].variantIndex = variantIndex;
  saveState();
  rerenderCard(exId);
}

// Called on every keystroke. Updates state without re-rendering the inputs, so
// focus and the on-screen keyboard stay put. Set 1 copies down to every set the
// user hasn't edited (and hasn't ticked) yet.
function onSetInput(el) {
  const exId = el.dataset.ex;
  const idx = Number(el.dataset.idx);
  const field = el.dataset.field;
  const entry = appState.logs[exId];
  if (!entry || !entry.sets[idx] || (field !== 'weight' && field !== 'reps')) return;

  const value = cleanNum(el.value);
  const set = entry.sets[idx];
  set[field] = value;
  set.touched[field] = true;

  if (idx === 0) {
    entry.sets.forEach((s, i) => {
      if (i === 0 || s.done || s.touched[field]) return;
      s[field] = value;
      const input = document.querySelector(`#card-${exId} input[data-idx="${i}"][data-field="${field}"]`);
      if (input) input.value = value;
    });
  }

  saveState();
  refreshCardStatus(exId);
  refreshHero();
}

function toggleSetDone(exId, setIdx) {
  const entry = appState.logs[exId];
  if (!entry || !entry.sets[setIdx]) return;
  const setObj = entry.sets[setIdx];
  const prev = appState.previousLogs[exId];

  // Tapping Done with blank inputs uses last session's numbers
  if (!setObj.done && prev && prev.sets[setIdx]) {
    if (!setObj.weight && prev.sets[setIdx].weight) setObj.weight = prev.sets[setIdx].weight;
    if (!setObj.reps && prev.sets[setIdx].reps) setObj.reps = prev.sets[setIdx].reps;
  }

  setObj.done = !setObj.done;
  if (setObj.done && !appState.session) startSession(EXERCISES[exId].day.id, true);
  saveState();
  rerenderCard(exId);
  refreshHero();

  if (setObj.done) startRestTimer(appState.restPreset);
}

function adjustSetCount(exId, delta) {
  const entry = appState.logs[exId];
  if (!entry) return;
  if (delta > 0 && entry.sets.length < MAX_SETS) {
    const last = entry.sets[entry.sets.length - 1] || { weight: '', reps: '' };
    entry.sets.push({ weight: last.weight, reps: last.reps, done: false, touched: { weight: false, reps: false } });
  } else if (delta < 0 && entry.sets.length > 1) {
    entry.sets.pop();
  } else {
    return;
  }
  saveState();
  rerenderCard(exId);
  refreshHero();
}

function finishWorkoutSession(dayId) {
  const day = dayById(dayId);
  if (!day) return;

  const vol = calculateDayVolume(dayId);
  let setsDone = 0;
  const exercises = {};

  day.sections.forEach(sec => sec.exercises.forEach(ex => {
    const current = appState.logs[ex.id];
    if (!current) return;
    const doneSets = current.sets.filter(s => s.done);
    setsDone += doneSets.length;
    if (doneSets.length) {
      exercises[ex.id] = {
        variantIndex: current.variantIndex,
        sets: doneSets.map(s => ({ weight: s.weight, reps: s.reps }))
      };
    }
  }));

  if (!setsDone) {
    showToast('Tick at least one set before completing.');
    return;
  }

  // Today's numbers become next session's baseline; reset ticks for next time
  day.sections.forEach(sec => sec.exercises.forEach(ex => {
    const current = appState.logs[ex.id];
    if (!current) return;
    appState.previousLogs[ex.id] = {
      variantIndex: current.variantIndex,
      sets: current.sets.map(s => ({ weight: s.weight, reps: s.reps }))
    };
    current.sets.forEach(s => {
      s.done = false;
      s.touched = { weight: false, reps: false };
    });
  }));

  const durationSec = appState.session ? sessionElapsedSec() : null;
  appState.session = null;

  appState.completedWorkouts.push({
    id: Date.now(),
    dayId: day.id,
    dayTitle: day.title,
    week: appState.cycleWeek,
    date: new Date().toISOString(),
    volume: vol,
    durationSec,
    setsDone,
    exercises
  });

  // Advance the cycle week once all 4 days are done for the current week
  let msg = `${day.shortTitle} saved! ${fmtKg(vol)}${durationSec ? ' in ' + fmtDuration(durationSec) : ''}`;
  const doneDays = new Set(appState.completedWorkouts.filter(w => w.week === appState.cycleWeek).map(w => w.dayId));
  if (doneDays.size === DAY_IDS.length && appState.cycleWeek < 24) {
    appState.cycleWeek += 1;
    msg = `Week complete! On to week ${appState.cycleWeek}.`;
  }

  saveState();
  renderTabs();
  renderMain();
  renderSessionUI();
  syncWakeLock();
  showToast(msg);
}

/* ============================================================================
 * 6. WORKOUT SESSION STOPWATCH (whole-workout time)
 * ========================================================================== */
function sessionElapsedSec() {
  return appState.session ? Math.max(0, Math.floor((Date.now() - appState.session.startedAt) / 1000)) : 0;
}

function startSession(dayId, silent) {
  if (appState.session) return;
  appState.session = { dayId: dayId || (currentDay() || WORKOUT_PLAN[0]).id, startedAt: Date.now() };
  saveState();
  renderSessionUI();
  syncWakeLock();
  if (!silent) showToast('Workout timer started');
  else showToast('Workout timer started with your first set');
}

function resetSession() {
  if (!appState.session) return;
  if (!confirm('Reset the workout timer? Your logged sets are kept.')) return;
  appState.session = null;
  saveState();
  renderSessionUI();
  syncWakeLock();
}

function renderSessionControls(day) {
  const s = appState.session;
  if (!s) {
    return `
      <div class="flex items-center justify-between gap-2 bg-obsidian-950/70 border border-obsidian-800 rounded-xl px-3 py-2">
        <div class="text-[11px] text-zinc-400 leading-snug">Workout timer<br><span class="text-zinc-500">Starts with your first ticked set</span></div>
        <button onclick="startSession('${day.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-obsidian-950 text-xs font-extrabold active:scale-95 transition">
          Start Workout
        </button>
      </div>`;
  }
  const other = s.dayId !== day.id ? `<span class="text-zinc-500"> · started on ${dayById(s.dayId).shortTitle}</span>` : '';
  return `
    <div class="flex items-center justify-between gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3 py-2">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Workout time${other}</div>
        <div class="text-xl font-black font-mono text-white leading-tight" data-session-time>${fmtClock(sessionElapsedSec())}</div>
      </div>
      <button onclick="resetSession()" class="px-2.5 py-1 rounded-lg bg-obsidian-800 text-zinc-400 hover:text-white text-[11px] font-semibold">Reset</button>
    </div>`;
}

function renderSessionUI() {
  const pill = document.getElementById('session-pill');
  pill.classList.toggle('hidden', !appState.session);
  pill.classList.toggle('flex', !!appState.session);
  // Narrow phones: make room for the stopwatch by hiding the offline badge
  document.getElementById('pwa-status-badge').classList.toggle('max-[419px]:invisible', !!appState.session);
  const hs = document.getElementById('hero-session');
  const day = currentDay();
  if (hs && day) hs.innerHTML = renderSessionControls(day);
  updateSessionClock();
}

function updateSessionClock() {
  if (!appState.session) return;
  const t = fmtClock(sessionElapsedSec());
  document.getElementById('session-pill-time').textContent = t;
  document.querySelectorAll('[data-session-time]').forEach(el => { el.textContent = t; });
}

/* ============================================================================
 * 7. REST TIMER & ALARM
 *
 * The countdown is based on an end timestamp (not "subtract 1 every second"),
 * so it stays accurate when the phone throttles the page. The alarm sound is
 * queued on the audio clock ahead of time, so it still fires on time if timers
 * are throttled, and it keeps repeating until the user taps STOP.
 * ========================================================================== */
const timer = {
  endAt: 0,            // ms timestamp when rest ends (while running)
  pausedLeftMs: 0,     // remaining ms while paused
  paused: false,
  alarming: false,
  alarmStartedAt: 0,
  lastVibrate: 0,
  interval: null
};

function timerActive() {
  return timer.alarming || timer.paused || timer.endAt > Date.now();
}

function timerLeftSec() {
  if (timer.paused) return Math.ceil(timer.pausedLeftMs / 1000);
  return Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
}

function renderRestPresets() {
  document.getElementById('rest-presets').innerHTML = REST_PRESETS.map(sec => `
    <button onclick="startRestTimer(${sec}, true)" aria-pressed="${appState.restPreset === sec}"
      class="px-2.5 py-2 rounded-xl border text-xs font-mono font-bold active:scale-95 transition ${
        appState.restPreset === sec
          ? 'bg-volt-400/15 border-volt-400/60 text-volt-400'
          : 'bg-obsidian-850 hover:bg-obsidian-800 border-obsidian-700 text-zinc-200'
      }">${sec}s</button>`).join('');
}

function startRestTimer(seconds, fromPreset) {
  if (fromPreset) {
    appState.restPreset = seconds;
    saveState();
    renderRestPresets();
  }
  stopAlarm(true);
  unlockAudio();
  timer.endAt = Date.now() + seconds * 1000;
  timer.paused = false;
  timer.pausedLeftMs = 0;
  scheduleAlarmIn(seconds);
  ensureTicking();
  updateTimerUI();
  syncWakeLock();
}

function toggleTimerPause() {
  if (timer.alarming || !timerActive()) return;
  if (timer.paused) {
    timer.endAt = Date.now() + timer.pausedLeftMs;
    timer.paused = false;
    scheduleAlarmIn(timer.pausedLeftMs / 1000);
  } else {
    timer.pausedLeftMs = Math.max(0, timer.endAt - Date.now());
    timer.paused = true;
    cancelAlarmSound();
  }
  updateTimerUI();
}

function resetTimer() {
  stopAlarm(true);
  timer.endAt = 0;
  timer.paused = false;
  timer.pausedLeftMs = 0;
  cancelAlarmSound();
  updateTimerUI();
  syncWakeLock();
}

function ensureTicking() {
  if (!timer.interval) timer.interval = setInterval(timerTick, 250);
}

function timerTick() {
  if (timer.alarming) {
    topUpAlarm();
    const over = Math.floor((Date.now() - timer.alarmStartedAt) / 1000);
    document.getElementById('alarm-overdue').textContent = `+${fmtClock(over)}`;
    if (Date.now() - timer.lastVibrate > 1600 && navigator.vibrate) {
      navigator.vibrate([400, 150, 400, 150, 400]);
      timer.lastVibrate = Date.now();
    }
    return;
  }
  if (timer.paused) return;
  if (timer.endAt && Date.now() >= timer.endAt) {
    timer.endAt = 0;
    triggerAlarm();
    return;
  }
  if (!timer.endAt) {
    clearInterval(timer.interval);
    timer.interval = null;
    return;
  }
  topUpAlarm();
  updateTimerUI();
}

function triggerAlarm() {
  timer.alarming = true;
  timer.alarmStartedAt = Date.now();
  timer.lastVibrate = 0;
  if (!alarmBus) scheduleAlarmIn(0); // sound wasn't queued (audio was locked) — start now
  const overlay = document.getElementById('alarm-overlay');
  overlay.classList.remove('hidden');
  updateTimerUI();
  ensureTicking();
  timerTick();
}

function stopAlarm(silent) {
  const wasAlarming = timer.alarming;
  timer.alarming = false;
  cancelAlarmSound();
  if (navigator.vibrate) navigator.vibrate(0);
  document.getElementById('alarm-overlay').classList.add('hidden');
  updateTimerUI();
  syncWakeLock();
  if (wasAlarming && !silent) showToast('Go! Hit your next set.');
}

function updateTimerUI() {
  const ring = document.getElementById('timer-ring');
  const label = document.getElementById('timer-label');
  const pauseBtn = document.getElementById('timer-pause-btn');
  const resetBtn = document.getElementById('timer-reset-btn');
  const left = timer.alarming ? 0 : timerLeftSec();
  const running = !timer.alarming && (timer.paused || left > 0);

  ring.textContent = fmtClock(left);
  ring.classList.toggle('border-volt-400', running);
  ring.classList.toggle('bg-volt-400/10', running);
  label.classList.toggle('text-volt-400', running);
  pauseBtn.classList.toggle('hidden', !running);
  resetBtn.classList.toggle('hidden', !running);
  label.textContent = running ? (timer.paused ? 'Paused' : 'Resting...') : 'Rest Timer';
  pauseBtn.textContent = timer.paused ? 'Resume' : 'Pause';
}

/* ---------- Audio ---------- */
let audioCtx = null;
let audioUnlocked = false;
let alarmBus = null;
let alarmStartTime = 0;     // audio-clock time the alarm begins
let alarmScheduledUntil = 0;
const ALARM_LOOKAHEAD = 90; // seconds of alarm queued ahead
const ALARM_CYCLE = 1.5;    // seconds per siren pattern

function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audioCtx = new AC(); } catch (e) { return null; }
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

// Browsers (iOS especially) only allow sound after a tap. Every tap keeps the
// audio context awake; the first one also plays a silent blip to unlock it.
function unlockAudio() {
  const ctx = getAudioCtx();
  if (!ctx || audioUnlocked) return;
  try {
    const src = ctx.createBufferSource();
    src.buffer = ctx.createBuffer(1, 1, 22050);
    src.connect(ctx.destination);
    src.start(0);
    audioUnlocked = true;
  } catch (e) { /* ignore */ }
}
document.addEventListener('pointerdown', unlockAudio, { passive: true });
document.addEventListener('pointerdown', () => { if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {}); }, { passive: true });

function scheduleAlarmIn(seconds) {
  const ctx = getAudioCtx();
  cancelAlarmSound();
  if (!ctx) return;
  const bus = ctx.createGain();
  const comp = ctx.createDynamicsCompressor(); // keeps it loud without distortion
  bus.connect(comp);
  comp.connect(ctx.destination);
  alarmBus = { bus, comp };
  alarmStartTime = ctx.currentTime + Math.max(0, seconds);
  alarmScheduledUntil = alarmStartTime;
  topUpAlarm();
}

function topUpAlarm() {
  if (!alarmBus || !audioCtx) return;
  const horizon = Math.max(audioCtx.currentTime, alarmStartTime) + ALARM_LOOKAHEAD;
  while (alarmScheduledUntil < horizon) {
    if (alarmScheduledUntil + ALARM_CYCLE > audioCtx.currentTime) scheduleSirenPattern(alarmScheduledUntil);
    alarmScheduledUntil += ALARM_CYCLE;
  }
}

// Hi-lo siren, three times, then a short gap. Square waves cut through gym noise.
function scheduleSirenPattern(t) {
  const HI = 1760, LO = 1175, BEEP = 0.15, STEP = 0.18;
  [HI, LO, HI, LO, HI, LO].forEach((f, i) => beepAt(t + i * STEP, f, BEEP));
}

function beepAt(t, freq, dur) {
  const ctx = audioCtx;
  if (t + dur < ctx.currentTime) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.5, t + 0.01);
  gain.gain.setValueAtTime(0.5, t + dur - 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(alarmBus.bus);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function cancelAlarmSound() {
  if (!alarmBus) return;
  try {
    alarmBus.bus.disconnect();
    alarmBus.comp.disconnect();
  } catch (e) { /* ignore */ }
  alarmBus = null;
}

/* ---------- Keep the screen on during a workout ---------- */
let wakeLock = null;

async function requestWakeLock() {
  if (!('wakeLock' in navigator) || wakeLock || document.visibilityState !== 'visible') return;
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    wakeLock.addEventListener('release', () => { wakeLock = null; });
  } catch (e) { /* not allowed right now */ }
}

function syncWakeLock() {
  if (appState.session || timerActive()) {
    requestWakeLock();
  } else if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    syncWakeLock();
    updateSessionClock();
    if (timer.endAt || timer.alarming) timerTick();
  }
});

/* ============================================================================
 * 8. MODALS, BACKUP JSON EXPORT/IMPORT & TOAST
 * ========================================================================== */
let toastTimeout = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.remove('opacity-0', '-translate-y-2');
  toast.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('opacity-0', '-translate-y-2');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 2800);
}

function openModal(id) {
  const m = document.getElementById(id);
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function openInstallModal() { openModal('install-modal'); }
function closeInstallModal() { closeModal('install-modal'); }

function openStatsModal() {
  renderStatsModalContent();
  openModal('stats-modal');
}
function closeStatsModal() { closeModal('stats-modal'); }

function renderStatsModalContent() {
  document.getElementById('stat-week').textContent = `${appState.cycleWeek} / 24`;
  document.getElementById('modal-week-display').textContent = appState.cycleWeek;
  document.getElementById('stat-sessions').textContent = appState.completedWorkouts.length;
  document.getElementById('stat-volume').textContent = fmtKg(getTotalCycleVolume());

  document.getElementById('week-grid').innerHTML = Array.from({ length: 24 }, (_, i) => {
    const wk = i + 1;
    const isCurrent = wk === appState.cycleWeek;
    const isPast = wk < appState.cycleWeek;
    return `
      <button onclick="setCycleWeek(${wk})"
        class="py-1.5 rounded-lg text-[11px] font-mono font-bold border transition ${
          isCurrent
            ? 'bg-volt-400 border-volt-400 text-obsidian-950'
            : isPast
            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
            : 'bg-obsidian-950 border-obsidian-800 text-zinc-500'
        }">W${wk}</button>
    `;
  }).join('');
}

function changeCycleWeek(delta) {
  setCycleWeek(Math.min(24, Math.max(1, appState.cycleWeek + delta)));
}

function setCycleWeek(wk) {
  appState.cycleWeek = cleanInt(wk, 1, 24, 1);
  saveState();
  renderTabs();
  renderStatsModalContent();
  if (appState.activeTab === 'progress') renderMain();
}

function exportBackupJSON() {
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `jayram-2o-workout-backup-week${appState.cycleWeek}-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Workout backup exported!');
}

function importBackupJSON(event) {
  const input = event.target;
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      if (!imported || typeof imported !== 'object' || (!imported.logs && !imported.completedWorkouts)) {
        showToast('Invalid backup file format.');
        return;
      }
      appState = sanitizeState(imported);
      ensureExerciseEntries();
      saveState();
      renderTabs();
      renderMain();
      renderSessionUI();
      renderRestPresets();
      renderStatsModalContent();
      showToast('Backup restored successfully!');
    } catch (err) {
      showToast('Error reading JSON file.');
    } finally {
      input.value = ''; // allow importing the same file again
    }
  };
  reader.readAsText(file);
}

let resetConfirmArmed = false;
function handleResetCycle() {
  const btn = document.getElementById('reset-confirm-btn');
  if (!resetConfirmArmed) {
    resetConfirmArmed = true;
    btn.textContent = 'Tap Again to Confirm Full Reset';
    btn.classList.add('bg-red-600', 'text-white');
    setTimeout(() => {
      resetConfirmArmed = false;
      btn.textContent = 'Reset All Workout Logs';
      btn.classList.remove('bg-red-600', 'text-white');
    }, 3500);
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  appState = defaultState();
  ensureExerciseEntries();
  saveState();
  resetConfirmArmed = false;
  btn.textContent = 'Reset All Workout Logs';
  btn.classList.remove('bg-red-600', 'text-white');
  resetTimer();
  closeStatsModal();
  renderTabs();
  renderMain();
  renderSessionUI();
  renderRestPresets();
  showToast('All workout logs cleared.');
}

/* ============================================================================
 * 9. PWA: SERVICE WORKER, INSTALL & UPDATES
 * ========================================================================== */
let deferredInstallPrompt = null;
let swRegistration = null;
let updateRequested = false;

function setPwaBadge(state) {
  const b = document.getElementById('pwa-status-badge');
  b.classList.remove('hidden', 'bg-emerald-500/15', 'text-emerald-400', 'border-emerald-500/30', 'bg-obsidian-800', 'text-zinc-400', 'border-obsidian-700');
  if (state === 'offline-ready') {
    b.textContent = 'Offline Ready';
    b.classList.add('bg-emerald-500/15', 'text-emerald-400', 'border-emerald-500/30');
  } else {
    b.textContent = 'Online Only';
    b.classList.add('bg-obsidian-800', 'text-zinc-400', 'border-obsidian-700');
  }
}

function showUpdateBanner() {
  document.getElementById('update-banner').classList.remove('hidden');
}

function applyUpdate() {
  if (swRegistration && swRegistration.waiting) {
    updateRequested = true;
    swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
  } else {
    location.reload();
  }
}

async function triggerNativeInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const { outcome } = await deferredInstallPrompt.userChoice;
  if (outcome === 'accepted') {
    showToast('Installing Jayram 2.o App...');
    closeInstallModal();
  }
  deferredInstallPrompt = null;
}

function initPWA() {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) document.getElementById('install-btn').classList.add('hidden');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    document.getElementById('native-install-box').classList.remove('hidden');
  });
  window.addEventListener('appinstalled', () => {
    document.getElementById('install-btn').classList.add('hidden');
    closeInstallModal();
  });

  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    setPwaBadge('online');
    return;
  }

  navigator.serviceWorker.register('sw.js').then((reg) => {
    swRegistration = reg;
    if (reg.waiting && navigator.serviceWorker.controller) showUpdateBanner();
    reg.addEventListener('updatefound', () => {
      const worker = reg.installing;
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdateBanner();
      });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch((err) => {
    console.warn('Service worker registration failed:', err);
    setPwaBadge('online');
  });

  navigator.serviceWorker.ready.then(() => setPwaBadge('offline-ready'));

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updateRequested) location.reload();
  });
}

/* ============================================================================
 * BOOT
 * ========================================================================== */
loadState();
renderTabs();
renderRestPresets();
renderMain();
renderSessionUI();
updateTimerUI();
syncWakeLock();
initPWA();
setInterval(updateSessionClock, 1000);
