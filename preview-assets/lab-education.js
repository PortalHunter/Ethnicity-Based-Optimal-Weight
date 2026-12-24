/* Optional laboratory education. No network, storage or changes to EBOW calculations. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SOURCES = {
    adaDx: ['ADA 2026: Diagnosis and Classification', 'https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926'],
    adaFood: ['ADA 2026: Nutrition and Health Behaviors', 'https://doi.org/10.2337/dc26-S005'],
    acc: ['ACC/AHA 2026 Dyslipidemia Guideline', 'https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016'],
    tg: ['ACC 2021 Hypertriglyceridemia Consensus', 'https://www.jacc.org/doi/10.1016/j.jacc.2021.06.011'],
    lab: ['MedlinePlus: Understanding Laboratory Results', 'https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/'],
    low: ['CDC: Low Blood Sugar', 'https://www.cdc.gov/diabetes/about/low-blood-sugar-hypoglycemia.html'],
    potassium: ['National Kidney Foundation: Potassium', 'https://www.kidney.org/kidney-topics/hyperkalemia-high-potassium'],
    kdigo: ['KDIGO 2024: CKD Evaluation (eGFR and Urine ACR)', 'https://doi.org/10.1016/j.kint.2023.10.016'],
    acrGout: ['ACR 2020: Guideline for the Management of Gout', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/'],
    easlIron: ['EASL 2022: Haemochromatosis Clinical Practice Guideline', 'https://doi.org/10.1016/j.jhep.2022.03.033'],
    niddkIron: ['NIDDK: Hemochromatosis (Eating, Diet, & Nutrition)', 'https://www.niddk.nih.gov/health-information/liver-disease/hemochromatosis/eating-diet-nutrition'],
    acgCeliac: ['ACG 2023: Guidelines on Diagnosis and Management of Celiac Disease', 'https://pubmed.ncbi.nlm.nih.gov/36602836/'],
    easLpa: ['EAS 2022: Lipoprotein(a) Consensus Statement', 'https://academic.oup.com/eurheartj/article/43/39/3925/6670882'],
    acc26Erratum: ['ACC/AHA 2026 Dyslipidemia Guideline (June 2026 Correction)', 'https://doi.org/10.1161/CIR.0000000000001457'],
    aasldLiver: ['AASLD 2023: NAFLD Practice Guidance', 'https://doi.org/10.1097/HEP.0000000000000323'],
    easlLiver: ['EASL-EASD-EASO 2024: MASLD Clinical Practice Guidelines', 'https://doi.org/10.1016/j.jhep.2024.04.031'],
    ataThyroid: ['American Thyroid Association: Thyroid Function Tests', 'https://www.thyroid.org/thyroid-function-tests/'],
    niceB12: ['NICE NG239 (2024): Vitamin B12 Deficiency', 'https://www.nice.org.uk/guidance/ng239/chapter/recommendations'],
    odsFolate: ['NIH ODS: Folate Fact Sheet (Health Professionals)', 'https://ods.od.nih.gov/factsheets/Folate-HealthProfessional/'],
    odsIron: ['NIH ODS: Iron Fact Sheet (Health Professionals)', 'https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/'],
    agaIda: ['AGA 2020: Gastrointestinal Evaluation of Iron Deficiency Anemia', 'https://gastro.org/clinical-guidance/gastrointestinal-evaluation-of-iron-deficiency-anemia/']
  };
  var MARKERS = {
    a1c: {name: 'Hemoglobin A1c', units: ['%', 'mmol/mol']},
    glucose: {name: 'Fasting plasma glucose', units: ['mg/dL', 'mmol/L']},
    ldl: {name: 'LDL cholesterol', units: ['mg/dL', 'mmol/L']},
    tg: {name: 'Triglycerides', units: ['mg/dL', 'mmol/L']},
    total: {name: 'Total cholesterol', units: ['mg/dL', 'mmol/L']},
    hdl: {name: 'HDL cholesterol', units: ['mg/dL', 'mmol/L']},
    potassium: {name: 'Potassium (safety/context only)', units: ['mmol/L', 'mEq/L']},
    egfr: {name: 'Reported eGFR (kidney context only)', units: ['mL/min/1.73 m²']},
    uacr: {name: 'Urine albumin-to-creatinine ratio (kidney context only)', units: ['mg/g', 'mg/mmol']},
    alt: {name: 'ALT (alanine aminotransferase, liver context only)', units: ['U/L', 'IU/L']},
    apob: {name: 'ApoB (apolipoprotein B, lipid context only)', units: ['mg/dL', 'g/L']},
    ast: {name: 'AST (aspartate aminotransferase, liver context only)', units: ['U/L', 'IU/L']},
    ferritin: {name: 'Ferritin (iron storage context only)', units: ['ng/mL', 'µg/L']},
    folate: {name: 'Folate (serum/RBC, micronutrient context only)', units: ['ng/mL', 'nmol/L']},
    iron: {name: 'Serum iron (micronutrient/anemia context only)', units: ['µg/dL', 'µmol/L']},
    lpa: {name: 'Lipoprotein(a) [Lp(a)] (lipid context only)', units: ['nmol/L', 'mg/dL']},
    tsat: {name: 'Transferrin saturation (TSAT, iron context only)', units: ['%']},
    tsh: {name: 'TSH (thyroid-stimulating hormone, thyroid context only)', units: ['mIU/L', 'µIU/mL']},
    ttg_iga: {name: 'tTG-IgA (celiac serology context only)', units: ['U/mL', 'AU/mL', 'units']},
    uric_acid: {name: 'Uric acid (urate, gout context only)', units: ['mg/dL', 'µmol/L']},
    b12: {name: 'Vitamin B12 (micronutrient context only)', units: ['pg/mL', 'ng/L', 'pmol/L']},
    other: {name: 'Another test (explanation not yet supported)', units: ['mg/dL', 'mmol/L', '%', 'g/dL', 'U/L', 'mEq/L', 'other / not listed']}
  };
  var MARKER_OPTIONS = [
    ['a1c', 'Hemoglobin A1c'],
    ['glucose', 'Fasting plasma glucose'],
    ['ldl', 'LDL cholesterol'],
    ['tg', 'Triglycerides'],
    ['total', 'Total cholesterol'],
    ['hdl', 'HDL cholesterol'],
    ['potassium', 'Potassium (safety/context)'],
    ['egfr', 'Reported eGFR (kidney context)'],
    ['uacr', 'Urine albumin-to-creatinine ratio (kidney context)'],
    ['alt', 'ALT (liver enzyme context)'],
    ['apob', 'ApoB (lipid particle context)'],
    ['ast', 'AST (liver enzyme context)'],
    ['ferritin', 'Ferritin (iron context)'],
    ['folate', 'Folate (micronutrient context)'],
    ['iron', 'Iron (serum micronutrient context)'],
    ['lpa', 'Lipoprotein(a) / Lp(a) (lipid context)'],
    ['tsat', 'Transferrin saturation / TSAT (iron context)'],
    ['tsh', 'TSH (thyroid context)'],
    ['ttg_iga', 'tTG-IgA (celiac serology context)'],
    ['uric_acid', 'Uric acid (gout context)'],
    ['b12', 'Vitamin B12 (micronutrient context)'],
    ['other', 'Another test (not yet interpreted)']
  ];
  function isCatchAllLabel(label) {
    return /^(?:other|another)\b/i.test(String(label || '').trim());
  }
  function compareOptionLabels(a, b) {
    var aOther = isCatchAllLabel(a), bOther = isCatchAllLabel(b);
    if (aOther !== bOther) return aOther ? 1 : -1;
    return String(a || '').localeCompare(String(b || ''), 'en', { sensitivity: 'base' });
  }
  function markerOptionsHtml() {
    return MARKER_OPTIONS.slice().sort(function (a, b) {
      return compareOptionLabels(a[1], b[1]);
    }).map(function (item) {
      return '<option value="' + item[0] + '"' + (item[0] === 'a1c' ? ' selected' : '') + '>' + item[1] + '</option>';
    }).join('');
  }
  var serial = 0;
  function node(tag, cls, text) {
    var x = document.createElement(tag);
    if (cls) x.className = cls;
    if (text !== undefined) x.textContent = text;
    return x;
  }
  function paragraph(parent, message, cls) {
    var p = node('p', cls || '', message);
    parent.appendChild(p);
    return p;
  }
  function appendSource(parent, key) {
    var source = SOURCES[key] || SOURCES.lab;
    var link = node('a', '', source[0]);
    link.href = source[1];
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    var line = node('p', 'lab-source');
    line.appendChild(link);
    parent.appendChild(line);
  }
  function putUnits(row, marker) {
    var units = MARKERS[marker].units;
    var select = row.querySelector('.lab-unit');
    var previous = select.value;
    select.replaceChildren();
    units.forEach(function (unit) {
      var option = node('option', '', unit);
      option.value = unit;
      select.appendChild(option);
    });
    select.value = units.indexOf(previous) !== -1 ? previous : units[0];
  }
  function addRow() {
    serial += 1;
    var row = node('fieldset', 'lab-entry');
    row.innerHTML =
      '<legend>Lab result ' + serial + '</legend>' +
      '<div class="lab-grid">' +
      '<label>Test<select class="lab-marker">' +
      markerOptionsHtml() +
      '</select></label>' +
      '<label class="lab-other-label" hidden>Test name<input class="lab-other" type="text" maxlength="80" autocomplete="off" placeholder="As written on the report"></label>' +
      '<label>Reported value<input class="lab-value" type="text" inputmode="decimal" maxlength="25" autocomplete="off" placeholder="e.g. 6.1"></label>' +
      '<label>Units<select class="lab-unit"></select></label>' +
      '<label>Flag on report<select class="lab-flag">' +
      '<option value="other">Not flagged / not sure</option>' +
      '<option value="high">High</option><option value="low">Low</option>' +
      '<option value="critical">Critical / urgent</option>' +
      '</select></label>' +
      '<label>Laboratory reference interval (optional)<input class="lab-range" type="text" maxlength="100" autocomplete="off" placeholder="e.g. 3.5-5.0"></label>' +
      '<label>Collection date (optional)<input class="lab-date" type="date"></label>' +
      '<label class="lab-fasting-label" hidden>Was this blood glucose sample fasting?<select class="lab-fasting"><option value="unknown">Not sure</option><option value="yes">Yes</option><option value="no">No</option></select></label>' +
      '</div><button type="button" class="lab-remove">Remove this result</button>';
    var marker = row.querySelector('.lab-marker');
    marker.addEventListener('change', function () {
      putUnits(row, marker.value);
      row.querySelector('.lab-other-label').hidden = marker.value !== 'other';
      row.querySelector('.lab-fasting-label').hidden = marker.value !== 'glucose';
      $('labOutput').hidden = true;
    });
    row.querySelector('.lab-remove').addEventListener('click', function () {
      row.remove();
      $('labOutput').hidden = true;
    });
    row.querySelectorAll('input,select').forEach(function (field) {
      field.addEventListener('input', function () {
        field.removeAttribute('aria-invalid');
        $('labOutput').hidden = true;
      });
    });
    putUnits(row, 'a1c');
    $('labRows').appendChild(row);
  }
  function collect() {
    var values = [];
    var errors = [];
    var rows = Array.prototype.slice.call(document.querySelectorAll('#labRows .lab-entry'));
    rows.forEach(function (row, index) {
      var marker = row.querySelector('.lab-marker').value;
      var valueField = row.querySelector('.lab-value');
      var raw = valueField.value.trim();
      var numeric = Number(raw);
      var other = row.querySelector('.lab-other').value.trim();
      var unit = row.querySelector('.lab-unit').value;
      var flag = row.querySelector('.lab-flag').value;
      if (!/^\d+(?:\.\d+)?$/.test(raw) || !Number.isFinite(numeric) || numeric <= 0 || numeric > 100000) {
        valueField.setAttribute('aria-invalid', 'true');
        errors.push('Result ' + (index + 1) + ': enter a positive numeric value using a period for decimals.');
      }
      if (marker === 'other' && !other) {
        row.querySelector('.lab-other').setAttribute('aria-invalid', 'true');
        errors.push('Result ' + (index + 1) + ': enter the laboratory test name.');
      }
      if (marker === 'glucose' && row.querySelector('.lab-fasting').value !== 'yes') {
        // Leave the result visible, but do not call an unconfirmed specimen "fasting."
      }
      values.push({
        marker: marker,
        name: marker === 'other' ? other : MARKERS[marker].name,
        value: numeric,
        raw: raw,
        unit: unit,
        flag: flag,
        range: row.querySelector('.lab-range').value.trim(),
        date: row.querySelector('.lab-date').value,
        fasting: row.querySelector('.lab-fasting').value
      });
    });
    if (!rows.length) errors.push('Add at least one lab result.');
    return {values: values, errors: errors};
  }
  function severeTG(record) {
    return record.marker === 'tg' &&
      ((record.unit === 'mg/dL' && record.value >= 500) ||
       (record.unit === 'mmol/L' && record.value >= 5.7));
  }
  function veryLowGlucose(record) {
    return record.marker === 'glucose' &&
      ((record.unit === 'mg/dL' && record.value < 54) ||
       (record.unit === 'mmol/L' && record.value < 3.0));
  }
  function describe(record, blockNutrition) {
    if (record.flag === 'critical') return {
      text: 'Your report marked this result critical. Contact the reporting clinician or laboratory immediately for instructions. If you have severe symptoms, seek emergency care. This page cannot assess urgency or choose a treatment.',
      source: 'lab', urgent: true
    };
    if (record.marker === 'potassium') return {
      text: 'Potassium disturbances can sometimes be serious. Kidney function, medicines, specimen quality and symptoms matter. Contact your clinician promptly about this flag; do not start potassium supplements or potassium restriction based on this form.',
      source: 'potassium', caution: true
    };
    if (record.marker === 'egfr' || record.marker === 'uacr') return {
      text: record.marker === 'egfr' ?
        'eGFR is an estimate of kidney filtration, not a diagnosis from one measurement. KDIGO recommends considering urine albumin, repeat results, duration and clinical context. Race or ancestry should not be inserted into the eGFR equation. This page does not recommend a kidney-specific diet.' :
        'Urine albumin-to-creatinine ratio (ACR) helps assess kidney health alongside eGFR. KDIGO recommends confirming an abnormal urine ACR and evaluating persistence over time; one number does not establish chronic kidney disease. This page does not recommend a kidney-specific diet.',
      source: 'kdigo', caution: record.flag !== 'other'
    };
    if (veryLowGlucose(record)) return {
      text: 'This reported glucose value is in a range associated with clinically significant low blood sugar. If this value is current, seek prompt medical guidance; confusion, seizure, unconsciousness or inability to swallow requires emergency help. This is not a dietary assessment.',
      source: 'low', urgent: true
    };
    if (severeTG(record)) return {
      text: 'This entered triglyceride value reaches the range addressed as severe hypertriglyceridemia in ACC guidance. Contact a clinician promptly to review pancreatitis risk and treatment; a general food suggestion is not sufficient.',
      source: 'tg', caution: true
    };
    if (record.marker === 'a1c') {
      if (record.flag !== 'high') return {text: 'A low or unclassified HbA1c flag does not establish a nutritional deficiency or justify increasing sugar intake. Test method and red blood cell conditions may affect interpretation.', source: 'adaDx'};
      return {text: 'HbA1c reflects average glucose exposure over roughly 2–3 months; one flagged result does not by itself establish a diagnosis. ADA nutrition guidance supports individualized patterns that emphasize vegetables, whole fruit, legumes, whole grains and fiber, while limiting sugary drinks and refined grains. This is not an individual diet prescription.', source: 'adaFood', nutrition: true};
    }
    if (record.marker === 'glucose') {
      if (record.flag === 'low') return {text: 'Your laboratory flagged this glucose result low. Low blood sugar can be dangerous, particularly with some diabetes medicines. If the reading is current, follow your established care plan or contact your treating clinician promptly; severe symptoms require emergency help. Do not use this page for treatment or restrictive diet choices.', source: 'low', caution: true};
      if (record.flag !== 'high') return {text: 'An unflagged or uncertain glucose result cannot be classified as normal by this form. Symptoms, fasting status and glucose-lowering medicines affect interpretation.', source: 'adaDx'};
      if (record.fasting !== 'yes') return {text: 'This test was not confirmed fasting. Meal timing, illness, medications and sample handling matter; ask your clinician how this value should be interpreted before using fasting-glucose guidance.', source: 'adaDx'};
      return {text: 'A reported high fasting glucose result warrants discussion of follow-up testing and overall metabolic risk. ADA guidance supports individualized high-fiber dietary patterns and replacing sugar-sweetened drinks with water or unsweetened alternatives; this is general education, not treatment.', source: 'adaFood', nutrition: true};
    }
    if (record.marker === 'ldl') {
      if (record.flag !== 'high') return {text: 'An isolated low or uncertain LDL flag is not evidence that you should increase saturated fat. Review the full cardiovascular and medication context with a clinician.', source: 'acc'};
      return {text: 'LDL cholesterol is used to assess cardiovascular risk. Replacing sources of saturated fat with unsaturated fats, and including fiber-rich foods, is supported by lipid guidelines. The need for medication or a specific LDL goal depends on your wider clinical risk.', source: 'acc', nutrition: true};
    }
    if (record.marker === 'tg') {
      if (record.flag !== 'high') return {text: 'An isolated low or uncertain triglyceride flag does not identify a dietary problem. Discuss the full panel and any symptoms or medicines with your clinician.', source: 'acc'};
      return {text: 'For elevated triglycerides, guidelines support reducing added sugars and refined carbohydrates and minimizing alcohol. The appropriate approach depends on the triglyceride level, whether fasting, medical conditions and medicines.', source: 'acc', nutrition: true};
    }
    if (record.marker === 'hdl' || record.marker === 'total') {
      return {text: 'Total cholesterol and HDL are most meaningful alongside other lipid measurements and overall cardiovascular risk. A single flag does not justify a specific diet or an attempt to raise HDL directly.', source: 'acc'};
    }
    if (record.marker === 'uric_acid') {
      return {
        text: 'Uric acid (urate) reference ranges vary by lab, sex and assay method. An isolated high uric acid result does not diagnose gout and is not by itself a reason to start strict purine restriction or urate-lowering medication. Discuss symptoms, joint history, kidney function, medicines and hydration with a clinician.',
        source: 'acrGout'
      };
    }
    if (record.marker === 'ferritin') {
      if (record.flag === 'high') {
        return {
          text: 'Ferritin reflects stored iron but also rises with inflammation, liver conditions, infection and metabolic factors. High ferritin alone does not diagnose hemochromatosis or prove iron overload; transferrin saturation (TSAT) and clinical evaluation are needed. Reference ranges vary by lab. Discuss with a clinician before changing iron intake or supplements.',
          source: 'easlIron'
        };
      }
      if (record.flag === 'low') {
        return {
          text: 'Low ferritin can point toward low iron stores, though interpretation depends on anemia status, inflammation and kidney health, and reference ranges vary by lab. Do not start iron supplements or high-dose iron changes without discussing the cause and full blood count with a clinician.',
          source: 'agaIda'
        };
      }
      return {
        text: 'Ferritin reference ranges vary by lab and clinical context; inflammation, liver disease and chronic kidney disease can alter interpretation. An unflagged or unsure result is not a diagnosis of iron sufficiency or overload. Discuss with a clinician alongside transferrin saturation and CBC results.',
        source: 'easlIron'
      };
    }
    if (record.marker === 'tsat') {
      return {
        text: 'Transferrin saturation (TSAT) estimates how much iron is bound to transferrin and is interpreted alongside ferritin, CBC and clinical history. Fasting status, recent iron supplements and inflammation can affect results, and reference ranges vary by lab. High or low TSAT alone does not diagnose hemochromatosis or iron deficiency; discuss with a clinician.',
        source: 'easlIron'
      };
    }
    if (record.marker === 'ttg_iga') {
      return {
        text: 'Tissue transglutaminase IgA (tTG-IgA) is a common screening blood test for celiac disease, not a stand-alone diagnosis. Reference ranges vary by lab. Because total IgA deficiency can cause a false-negative tTG-IgA result, and avoiding gluten before testing can lower antibodies, discuss total IgA status and whether you were eating gluten regularly before the blood draw with a clinician. Do not start a strict gluten-free diet for diagnostic reasons before discussing confirmatory testing.',
        source: 'acgCeliac'
      };
    }
    if (record.marker === 'apob') {
      return {
        text: 'Apolipoprotein B (ApoB) measures the number of atherogenic lipid particles and can add context alongside LDL cholesterol, non-HDL cholesterol and triglycerides (note that the June 2026 ACC/AHA correction updated the triglyceride example for ApoB context to >=150 mg/dL). Reference ranges vary by lab, and ApoB should not be estimated from an unvalidated formula. Discuss your overall cardiovascular risk and any medication decisions with a clinician.',
        source: 'acc26Erratum'
      };
    }
    if (record.marker === 'lpa') {
      return {
        text: 'Lipoprotein(a), or Lp(a), is a largely inherited lipid particle that can add cardiovascular risk context. Standard lifestyle changes do not reliably lower Lp(a). Units matter: mg/dL and nmol/L cannot be reliably converted with a single multiplier, and reference ranges vary by lab and assay. Average Lp(a) levels differ across populations (including higher median values reported in some South Asian cohorts), but ancestry cannot estimate your individual result or set an ancestry-adjusted cutoff. Discuss a measured Lp(a) result with a clinician.',
        source: 'easLpa'
      };
    }
    if (record.marker === 'alt') {
      return {
        text: 'ALT is a liver enzyme whose reference range varies by lab and sex. Mild elevations can occur with metabolic liver conditions (such as MASLD), medications, alcohol, viral hepatitis, exercise or other causes, while normal ALT does not rule out significant liver fibrosis or disease. An isolated value does not diagnose liver disease. Discuss repeat testing, AST, platelets and overall metabolic risk with a clinician.',
        source: 'aasldLiver'
      };
    }
    if (record.marker === 'ast') {
      return {
        text: 'AST is found in the liver as well as muscle, heart and other tissues, so reference ranges vary by lab and elevations are nonspecific. Recent intense exercise, medications, alcohol or liver conditions can raise AST, and normal AST does not exclude liver disease. Discuss with a clinician alongside ALT and other liver or metabolic tests.',
        source: 'easlLiver'
      };
    }
    if (record.marker === 'tsh') {
      return {
        text: 'Thyroid-stimulating hormone (TSH) helps evaluate thyroid function, but reference ranges vary by lab, age and pregnancy status. Biotin supplements, acute illness, medications and time of day can affect results, and TSH alone does not capture every thyroid pattern without free T4 or clinical context. This educational note never adjusts your calculated ideal weight. Discuss thyroid results and symptoms with a clinician.',
        source: 'ataThyroid'
      };
    }
    if (record.marker === 'b12') {
      return {
        text: 'Vitamin B12 reference ranges vary by lab and assay. Low or borderline B12 can matter even without anemia or large red blood cells, and factors such as dietary pattern, absorption, metformin, acid-suppressing medicines or prior GI surgery can affect levels. Do not self-diagnose deficiency or start high-dose therapy without discussing symptoms and confirmatory testing with a clinician.',
        source: 'niceB12'
      };
    }
    if (record.marker === 'folate') {
      return {
        text: 'Folate (serum or red blood cell) reference ranges vary by lab and assay. Levels can reflect recent intake, malabsorption, medications, alcohol or pregnancy needs, and folate is commonly interpreted alongside vitamin B12 and a complete blood count. Discuss abnormal or uncertain flags with a clinician before starting high-dose folic acid supplements, since folic acid can mask signs of B12 deficiency.',
        source: 'odsFolate'
      };
    }
    if (record.marker === 'iron') {
      return {
        text: 'Serum iron fluctuates substantially across the day, after meals, with inflammation and with recent supplements, and reference ranges vary by lab. Serum iron alone does not diagnose iron deficiency or iron overload; clinicians interpret it alongside ferritin, transferrin saturation (TSAT), total iron-binding capacity and CBC. Discuss with a clinician before taking iron supplements, which can be harmful if iron stores are already high.',
        source: 'odsIron'
      };
    }
    return {text: 'This marker is not yet supported for individualized nutrition education. Keep its original report and discuss the abnormal or uncertain flag with the ordering clinician. No diagnosis or diet recommendation is generated.', source: 'lab'};
  }
  // These are prompts, not conclusions drawn from a patient's value or a care plan.
  function clinicianQuestion(record) {
    if (record.marker === 'a1c') return 'Should this finding be compared with a plasma glucose result, and could my red blood cell health or test method affect HbA1c?';
    if (record.marker === 'glucose') return record.fasting === 'yes' ?
      'Does the specimen and fasting history support interpreting this as a fasting result, and is follow-up testing appropriate?' :
      'Does the meal timing or specimen type change how this result should be interpreted?';
    if (record.marker === 'ldl') return 'How does LDL fit with my complete lipid panel, medical and family history, and any medicines?';
    if (record.marker === 'tg') return 'Was this sample fasting, and do medications, alcohol use or other conditions change the next steps?';
    if (record.marker === 'total' || record.marker === 'hdl') return 'How does this measurement fit with LDL, triglycerides, and overall cardiovascular risk?';
    if (record.marker === 'potassium') return 'Does this result need prompt rechecking, especially considering sample handling, kidney function and medicines?';
    if (record.marker === 'egfr') return 'Should we also review urine ACR, past kidney tests and the equation or method used to report this result?';
    if (record.marker === 'uacr') return 'Should an unexpected urine ACR be confirmed using a first-morning sample and reviewed alongside eGFR and earlier tests?';
    if (record.marker === 'uric_acid') return 'Do I have any joint symptoms, gout history or kidney findings that change how this uric acid value should be interpreted?';
    if (record.marker === 'ferritin') return 'Should this ferritin result be interpreted alongside transferrin saturation (TSAT), CBC, markers of inflammation and liver tests?';
    if (record.marker === 'tsat') return 'Was this sample fasting, and how does TSAT compare with my ferritin, CBC and family history?';
    if (record.marker === 'ttg_iga') return 'Was total IgA measured alongside tTG-IgA, and does my recent gluten intake affect whether confirmatory testing is needed?';
    if (record.marker === 'apob') return 'How does this ApoB result fit with my LDL-C, non-HDL-C, triglycerides and overall cardiovascular risk?';
    if (record.marker === 'lpa') return 'Which assay unit was used (nmol/L or mg/dL), and how does Lp(a) fit into my long-term cardiovascular risk discussion?';
    if (record.marker === 'alt' || record.marker === 'ast') return 'Should these liver enzymes be repeated or reviewed with medications, alcohol use, metabolic risk factors or a fibrosis screening score such as FIB-4?';
    if (record.marker === 'tsh') return 'Do my symptoms, medications (including biotin), age or pregnancy status call for checking free T4 or repeating TSH?';
    if (record.marker === 'b12') return 'Could my diet, medications or absorption affect vitamin B12, and are symptoms or follow-up markers (such as MMA or homocysteine) relevant?';
    if (record.marker === 'folate') return 'How should this folate result be reviewed together with my vitamin B12 level, complete blood count and any medications?';
    if (record.marker === 'iron') return 'Should we review ferritin, transferrin saturation (TSAT) and a CBC together rather than interpreting serum iron alone?';
    return 'What does this exact test measure, and what further clinical information is needed to interpret the reported flag?';
  }
  function generalFoodExamples(record) {
    if (record.marker === 'a1c' || record.marker === 'glucose') {
      return 'water or unsweetened drinks instead of sugar-sweetened beverages; vegetables, beans, whole grains and other fiber-rich foods. Medication use, pregnancy and other conditions can change what is appropriate.';
    }
    if (record.marker === 'ldl') {
      return 'swapping butter or cream for unsaturated oils where suitable, and choosing foods with soluble fiber such as oats or beans. This does not replace medical assessment for very high LDL.';
    }
    if (record.marker === 'tg') {
      return 'discussing added sugars, refined carbohydrates and alcohol intake with a clinician; very high triglycerides need a different, clinician-led approach.';
    }
    return 'There is not enough context here for a lab-specific food recommendation.';
  }
  // Choose research *topics* from explicitly user-reported high flags, not a
  // safe/personalized diet. Missing diagnoses/medications are unknown.
  function renderDietStudyDiscussion(output, records, suppressNutrition) {
    if (suppressNutrition) return;
    var glycemic = records.some(function (r) {
      return r.flag === 'high' && (r.marker === 'a1c' ||
        (r.marker === 'glucose' && r.fasting === 'yes'));
    });
    var ldl = records.some(function (r) { return r.marker === 'ldl' && r.flag === 'high'; });
    var tg = records.some(function (r) {
      return r.marker === 'tg' && r.flag === 'high' && !severeTG(r);
    });
    if (!(glycemic || ldl || tg)) return;
    var section = node('section', 'lab-diet-research');
    section.appendChild(node('h4', '', 'Dietary patterns to discuss — study comparisons'));
    paragraph(section,
      'These are not ranked recommendations, a prescription, or a prediction of your results. ' +
      'Your laboratory flags are self-reported and have not been independently assessed. ' +
      'Discuss medical history, medicines, existing diagnoses, nutritional needs and preferences with your clinician or a registered dietitian.');
    var patterns = node('div', 'lab-diet-pattern-grid');
    function pattern(label, studiedScope, uncertainty, url, studyTitle) {
      var card = node('article', 'lab-diet-study-card');
      card.appendChild(node('h5', '', label));
      paragraph(card, 'Research context: ' + studiedScope);
      paragraph(card, 'Important limitation: ' + uncertainty, 'lab-diet-limitation');
      var sourceLine = node('p', 'lab-source');
      var a = node('a', '', studyTitle);
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      sourceLine.appendChild(a);
      card.appendChild(sourceLine);
      patterns.appendChild(card);
    }
    // No more than three distinct studied patterns for overlapping high flags.
    pattern('Mediterranean-style',
      'A plant-rich pattern studied for cardiovascular prevention and glucose-related outcomes.',
      'The studied populations and interventions do not establish your individual response.',
      glycemic ? 'https://doi.org/10.2337/dc26-S005' : 'https://doi.org/10.1056/NEJMoa1800389',
      glycemic ? 'ADA 2026 guidance' : 'PREDIMED 2018 reanalysis (corrected)');
    if (ldl) {
      pattern('Portfolio diet',
        'Trials involving people with elevated cholesterol evaluated plant proteins, nuts, viscous fiber and plant sterols.',
        'Reported LDL changes are averages and surrogate outcomes, not proof of an event reduction for you.',
        'https://pubmed.ncbi.nlm.nih.gov/29807048/', 'Portfolio controlled-trial meta-analysis');
    }
    if (glycemic || tg) {
      pattern('Quality-focused lower-carbohydrate pattern',
        'Some controlled studies found short-term glycemic or triglyceride benefits from lower-carbohydrate eating.',
        'Moderate lower-carb is not the same as ketogenic; benefits and adherence at 12 months are less certain, and medicine needs may change.',
        'https://pubmed.ncbi.nlm.nih.gov/33441384/', 'Lower-carbohydrate randomized-trials review');
    }
    section.appendChild(patterns);
    if (glycemic || tg) {
      var note = node('aside', 'lab-diet-tradeoff');
      note.appendChild(node('h5', '', 'Ketogenic versus Mediterranean — comparison, not a recommendation'));
      paragraph(note,
        'A small randomized crossover trial found no significant difference in HbA1c between diets after 12 weeks. ' +
        'In that trial triglycerides favored keto but LDL and fiber/nutrient intake favored Mediterranean. ' +
        'This is a tradeoff to discuss, not an instruction to start keto. ' +
        'Ketogenic eating needs medical review, especially with diabetes medicines including SGLT2 inhibitors.');
      var line = node('p', 'lab-source');
      var link = node('a', '', 'Keto-Med trial (2022)');
      link.href = 'https://pubmed.ncbi.nlm.nih.gov/35641199/';
      link.rel = 'noopener noreferrer';
      link.target = '_blank';
      line.appendChild(link);
      note.appendChild(line);
      section.appendChild(note);
    }
    paragraph(section,
      'Other research, including DASH, plant-forward and time-restricted eating, is in the separate optional study library below. ' +
      'The library is general education and does not check whether any diet is safe for you.');
    output.appendChild(section);
  }
  function render(records) {
    var output = $('labOutput');
    output.replaceChildren();
    output.appendChild(node('h3', '', 'Your lab discussion notes'));
    paragraph(output, 'These are educational notes based on the values and lab flags you selected, not a diagnosis. Food-pattern guidance is only shown for selected supported tests with a reported high flag; numeric safety exceptions are specifically identified. We do not independently verify the lab flag or infer normality from a number. No result changes the calculator’s weight estimate.');
    var suppressNutrition = records.some(function (r) {
      return r.flag === 'critical' || r.marker === 'potassium' ||
        (r.marker === 'glucose' && r.flag === 'low') ||
        ((r.marker === 'egfr' || r.marker === 'uacr') && r.flag !== 'other') ||
        severeTG(r) || veryLowGlucose(r);
    });
    if (suppressNutrition) {
      paragraph(output, 'A potential safety concern was entered. General food-change suggestions are withheld for this group of results until a clinician reviews the whole situation.', 'lab-alert');
    }
    records.forEach(function (r) {
      var box = node('section', 'lab-result-card');
      box.appendChild(node('h4', '', r.name + ' — ' + (r.flag === 'critical' ? 'Critical flag' : r.flag === 'other' ? 'Not flagged / unsure' : r.flag === 'high' ? 'High flag' : 'Low flag')));
      paragraph(box, 'You entered: ' + r.raw + ' ' + r.unit +
        (r.date ? ' | Collected: ' + r.date : '') +
        (r.range ? ' | Report interval: ' + r.range + ' (not independently verified)' : ' | No laboratory interval provided'));
      var item = describe(r, suppressNutrition);
      paragraph(box, (suppressNutrition && item.nutrition) ?
        'Diet-specific interpretation is withheld because another entered result may require more urgent or specialized clinical review. Discuss this flag with your clinician alongside the complete report.' :
        item.text, item.urgent ? 'lab-alert' : item.caution ? 'lab-caution' : '');
      if (r.marker === 'a1c') {
        paragraph(box, 'Ancestry-aware testing note: certain verified hemoglobin variants and red-cell conditions can make some HbA1c results misleading. These occur in diverse populations; ancestry alone cannot establish whether a person has a variant. Discuss known variants or disagreement with glucose results.', 'lab-ancestry');
        appendSource(box, 'adaDx');
      }
      if (r.marker === 'egfr') {
        paragraph(box, 'Ancestry and kidney testing: KDIGO recommends an eGFR calculation without a race factor. This tool does not calculate eGFR from ancestry.', 'lab-ancestry');
      }
      if (r.marker === 'ferritin' || r.marker === 'tsat') {
        paragraph(box, 'Ancestry and iron testing: hereditary hemochromatosis risk varies across populations, but ancestry is not an HFE genotype. Do not change iron intake or take iron supplements based on ancestry or a single lab value alone.', 'lab-ancestry');
        if (r.flag === 'high') appendSource(box, 'niddkIron');
      }
      if (r.marker === 'lpa') {
        paragraph(box, 'Ancestry and Lp(a): population-level Lp(a) distributions differ across ancestry groups, including higher median levels reported in some South Asian cohorts, but ancestry alone cannot predict an individual value or replace a measured result.', 'lab-ancestry');
      }
      if (r.marker === 'glucose' && r.fasting !== 'yes') {
        paragraph(box, 'Fasting status was not confirmed; this is not interpreted as a fasting laboratory result.');
      }
      if (!item.urgent) {
        paragraph(box, 'For your clinician: ' + clinicianQuestion(r), 'lab-question');
      }
      if (!suppressNutrition && item.nutrition) {
        paragraph(box, 'Food-pattern examples to discuss: ' + generalFoodExamples(r), 'lab-food');
      }
      appendSource(box, (suppressNutrition && item.nutrition) ? 'lab' : item.source);
      output.appendChild(box);
    });
    if (records.some(function (r) { return r.marker === 'a1c' && r.flag === 'high'; }) &&
        records.some(function (r) { return r.marker === 'tg' && r.flag === 'high'; })) {
      paragraph(output, 'For your clinician: HbA1c and triglycerides were both reported high. Ask whether these findings should be assessed together in the context of glucose metabolism, medications and overall cardiovascular risk. This is not a diagnosis.', 'lab-ancestry');
    }
    renderDietStudyDiscussion(output, records, suppressNutrition);
    paragraph(output, $('labOtherUnflagged').checked ?
      'You reported that the rest of your panel had no flags. Those unentered values remain unknown here; a non-flagged result is not a guarantee of health.' :
      'Other tests were not provided, so their values and status are unknown.');
    paragraph(output, 'Choose culturally familiar foods to apply any relevant eating pattern; ethnicity does not determine a diet, test threshold, genotype or treatment.');
    appendSource(output, 'lab');
    output.hidden = false;
    output.focus();
  }
  function init() {
    if (!$('labForm')) return;
    $('labAdd').addEventListener('click', addRow);
    // Prevent stale notes when the unflagged-panel self-report changes.
    $('labOtherUnflagged').addEventListener('change', function () {
      $('labOutput').hidden = true;
    });
    $('labForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var data = collect();
      var errorBox = $('labErrors');
      errorBox.replaceChildren();
      if (data.errors.length) {
        errorBox.textContent = data.errors.join(' ');
        errorBox.hidden = false;
        $('labOutput').hidden = true;
        errorBox.focus();
        return;
      }
      errorBox.hidden = true;
      render(data.values);
    });
    $('labClear').addEventListener('click', function () {
      $('labRows').replaceChildren();
      $('labOtherUnflagged').checked = false;
      $('labErrors').hidden = true;
      $('labOutput').replaceChildren();
      $('labOutput').hidden = true;
      addRow();
    });
    addRow();
  }
  window.EBOWLabEdu = {describe: describe, severeTG: severeTG, veryLowGlucose: veryLowGlucose};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();