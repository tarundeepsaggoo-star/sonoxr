// SonoXR — shared patient dataset + AI-agent narration.
// Mirrors the in-headset Unity demo (5 real CAMUS patients). The `agent` strings are the
// web equivalent of what the VR analysis panel speaks. Not clinical advice.
// Ported verbatim from the design handoff (reference/patients.js).

export type Tone = 'normal' | 'mid' | 'low'

export interface Patient {
  id: string
  label: string
  ef: number
  edv: number
  esv: number
  quality: string
  category: string
  tone: Tone
  summary: string
  uncertainty: { region: string; confidence: number; note: string }
  agent: Record<string, string>
}

export const PATIENTS: Patient[] = [
  {
    id: 'patient0001',
    label: 'Patient 0001',
    ef: 64,
    edv: 91,
    esv: 33,
    quality: 'Good',
    category: 'Normal',
    tone: 'normal',
    summary: 'Normal left-ventricular systolic function.',
    uncertainty: {
      region: 'Basal region (near mitral valve)',
      confidence: 30,
      note: 'Basal discs have systematically lower certainty — the contour sits where the mitral annulus moves most between frames.',
    },
    agent: {
      'Explain this heart':
        'This left ventricle contracts normally. End-diastolic volume is 91 mL and end-systolic volume is 33 mL, giving an ejection fraction of 64% — squarely in the normal range. Wall motion is uniform with no regional dropout.',
      'What is ejection fraction?':
        "Ejection fraction is the percentage of blood the left ventricle pushes out with each beat: (EDV − ESV) / EDV. Here that's (91 − 33) / 91 ≈ 64%.",
      'Why uncertain here?':
        'The model is least confident at the basal segments near the mitral valve (≈30%). That annulus moves the most between frames, so the reconstructed contour there is the least stable. Everything apical is high-confidence.',
      'Normal range?':
        'A normal ejection fraction is roughly 52–72% for this population. At 64% this heart is comfortably normal.',
    },
  },
  {
    id: 'patient0112',
    label: 'Patient 0112',
    ef: 30,
    edv: 165,
    esv: 116,
    quality: 'Good',
    category: 'Reduced · HFrEF',
    tone: 'low',
    summary: 'Severely reduced function with a dilated cavity.',
    uncertainty: {
      region: 'Apical segments',
      confidence: 35,
      note: 'The dilated, thin-walled apex gives weaker echo returns; apical contour confidence drops to ≈35%.',
    },
    agent: {
      'Explain this heart':
        'This is a dilated, poorly-contracting left ventricle. EDV is 165 mL with ESV 116 mL — a large cavity that empties little, giving an ejection fraction of 30%. The pattern is consistent with heart failure with reduced ejection fraction (HFrEF).',
      'What is ejection fraction?':
        '(EDV − ESV) / EDV = (165 − 116) / 165 ≈ 30%. Less than a third of the diastolic volume is ejected per beat.',
      'Why uncertain here?':
        'Confidence is lowest at the apex (≈35%). The cavity is dilated and the apical wall is thin, so the echo signal there is weak and the reconstructed surface is less certain.',
      'Normal range?':
        'Normal is ~52–72%. At 30% this is severely reduced — well below the 40% threshold that defines HFrEF.',
    },
  },
  {
    id: 'patient0168',
    label: 'Patient 0168',
    ef: 45,
    edv: 120,
    esv: 66,
    quality: 'Good',
    category: 'Mildly reduced · HFmrEF',
    tone: 'mid',
    summary: 'Mildly reduced systolic function.',
    uncertainty: {
      region: 'Mid lateral wall',
      confidence: 40,
      note: 'The mid-lateral wall sits at the edge of the acoustic sector; contour confidence there is ≈40%.',
    },
    agent: {
      'Explain this heart':
        'Function is mildly reduced. EDV 120 mL and ESV 66 mL give an ejection fraction of 45%, in the mid-range band (HFmrEF). Contraction is global rather than a discrete regional defect.',
      'What is ejection fraction?':
        '(120 − 66) / 120 ≈ 45%. Just under half the diastolic volume is ejected each beat.',
      'Why uncertain here?':
        'The mid-lateral wall is least certain (≈40%) because it falls near the edge of the ultrasound sector, where lateral resolution is weakest.',
      'Normal range?':
        "Normal is ~52–72%. 45% lands in the 41–49% 'mildly reduced' band — borderline, worth follow-up.",
    },
  },
  {
    id: 'patient0109',
    label: 'Patient 0109',
    ef: 55,
    edv: 105,
    esv: 47,
    quality: 'Medium',
    category: 'Borderline normal',
    tone: 'mid',
    summary: 'Low-normal function on a medium-quality study.',
    uncertainty: {
      region: 'Basal-inferior wall',
      confidence: 45,
      note: 'Image quality is medium overall; basal-inferior confidence is ≈45%, so read the EF as a range, not a point.',
    },
    agent: {
      'Explain this heart':
        'Systolic function is low-normal. EDV 105 mL and ESV 47 mL give an ejection fraction of 55%. The acoustic windows are only medium quality, so treat this as a borderline-normal study.',
      'What is ejection fraction?':
        '(105 − 47) / 105 ≈ 55%. A little over half the diastolic volume is ejected.',
      'Why uncertain here?':
        'Overall image quality is medium and the basal-inferior wall is the weakest segment (≈45%). The true EF could reasonably sit a few points either side of 55%.',
      'Normal range?':
        'Normal is ~52–72%. 55% is at the low end of normal — acceptable, but the medium image quality widens the margin of error.',
    },
  },
  {
    id: 'patient0107',
    label: 'Patient 0107',
    ef: 50,
    edv: 110,
    esv: 55,
    quality: 'Poor',
    category: 'Reduced image quality',
    tone: 'low',
    summary: 'Reduced study quality — interpret with caution.',
    uncertainty: {
      region: 'Global (poor acoustic windows)',
      confidence: 50,
      note: 'Poor acoustic windows lower confidence across the whole contour (≈50%). The model flags the entire reconstruction as provisional.',
    },
    agent: {
      'Explain this heart':
        'Image quality is poor, so every number here is provisional. The best estimate is EDV 110 mL, ESV 55 mL, ejection fraction 50%. The model deliberately widens its uncertainty rather than over-committing to a contour it cannot see clearly.',
      'What is ejection fraction?':
        '(110 − 55) / 110 ≈ 50% — but with poor acoustic windows this estimate carries a large uncertainty band.',
      'Why uncertain here?':
        'Confidence is reduced across the entire contour (≈50%) because the acoustic windows are poor. This is exactly the case where the honesty layer matters: it tells you not to trust a single crisp number.',
      'Normal range?':
        "Normal is ~52–72%. The point estimate of 50% is borderline, but the poor image quality means the true value can't be pinned down precisely here.",
    },
  },
]

export const toneColor = (tone: Tone): string =>
  tone === 'normal' ? '#3FB861' : tone === 'mid' ? '#F5C24A' : '#FF6B7E'
