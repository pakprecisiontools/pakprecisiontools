/**
 * Corrections applied on top of the dashboard catalogue, keyed by product slug.
 *
 * The dashboard's Excel importer guesses the brand and part number from the product
 * title, which left truncated values ("Nevada", "Micro") and whole titles in the MPN
 * field. Remove an entry once the row itself is corrected in the dashboard.
 *
 * An empty `mpn` means the listing covers a product family with no single part
 * number, and an empty `brand` means it is unbranded. The pages leave those out.
 */
export type ProductOverride = { mpn?: string; brand?: string; category?: string };

export const productOverrides: Record<string, ProductOverride> = {
  /* ------------------- Truncated part numbers ------------------- */
  "bently-nevada": { mpn: "TK-3E / TK3-2E" },
  "waygate-everest": { mpn: "Mentor Visual iQ+" },
  "endresshauser-endress": { mpn: "JT33" },
  "emerson-micro": { mpn: "ELITE" },
  "krohne-optimass": { mpn: "OPTIMASS 6400" },
  "ter-testo": { mpn: "608-H1" },
  "michell-instruments": { mpn: "MDM300" },
  "keithley-2281": { mpn: "2281S" },
  "yokogawa-admag": { mpn: "ADMAG AXG" },
  "dwyer-magnehelic": { mpn: "605" },
  "bw-technologies": { mpn: "BW Ultra" },
  "drager-dr": { mpn: "X-plore 3500" },
  "crowcon-xgard": { mpn: "Xgard Bright" },
  "fluke-calibration": { mpn: "9500B", brand: "fluke-calibration" },
  "druck-dpi": { mpn: "DPI 615" },
  "flir-e5": { mpn: "E5 Pro", category: "thermal-imaging-cameras" },
  "siemens-sinamics": { mpn: "6SL3210-5BB / 6SL3210-5BE" },
  "siemens-sentron": { mpn: "5SL64-7" },
  "siemens-logo": { mpn: "6ED1052-1CC08-0BA1" },
  "schneider-altivar": { mpn: "ATV320" },
  "schneider-compact": { mpn: "NSX100–NSX630" },
  "allen-bradley-allen-bradley": { mpn: "PowerFlex 525 (25B)" },
  "danfoss-vlt": { mpn: "FC 101" },
  "omron-e3fa": { mpn: "E3FA / E6B2 / E2A" },

  /* -------------- Product titles in the part number -------------- */
  "omron-g2rv-sr500-g3rv-slim-i-o-relay": { mpn: "G2RV-SR500 / G3RV" },
  "omron-g7l-2a-tub-g7j-power-relay": { mpn: "G7L-2A-TUB / G7J" },
  "mean-well-fotek-ssr-25da-ssr-40da-solid-state-relay-mean-well-ndr-120-24-din-rai": {
    mpn: "SSR-25DA / SSR-40DA / NDR-120-24",
  },
  "autonics-at8n-most-searched-8-pin-timer-in-pk": { mpn: "AT8N" },
  "autonics-le3s-le4s": { mpn: "LE3S / LE4S" },
  "omron-3y-4-h3yn-4-14-pin": { mpn: "H3Y-4 / H3YN-4" },
  "hugo-hugo-muller-germany-170410-sc0811pro-tense-entes-24-hour-daily-7-day-weekly": {
    mpn: "170410 / SC0811pro",
  },
  "omron-v-15-1a5-pin": { mpn: "V-15-1A5" },
  "schneider-harmony-xb4ba31-green": { mpn: "XB4BA31" },
  "schneider-xb4bw33b5-24v": { mpn: "XB4BW33B5" },
  "schneider-xb4bs8442-metal": { mpn: "XB4BS8442" },
  "schneider-xb4bd21-2-pos-xb4bd33-3-pos": { mpn: "XB4BD21 / XB4BD33" },
  "schneider-xb4bk123b5-24v": { mpn: "XB4BK123B5" },
  "omron-a165s-a16-series": { mpn: "A165S / A16" },
  "merz-mz16-mz20-volt-amp-selector": { mpn: "MZ16 / MZ20" },
  "merz-germany-p1-m1-pce-merz-32a100a-changeover": { mpn: "P1 / M1" },
  "kedu-kedu-waterproof-electromagnetic-pushbutton-switches-kjd17-kjd18-hy12-hy56-i": {
    mpn: "KJD17 / KJD18 / HY12 / HY56",
  },
  "carlo-gavazzi-pilz-germany-pnoz-series-safety-relays-schmersal-carlo-gavazzi-mag": { mpn: "PNOZ" },
  "schneider-tesys-lc1d-contactors-easypact-mccbs": { mpn: "LC1D" },
  "ter-ter-tecno-elettrica-ravasi-italy-2-4-6-8-button-multi-speed-hoist-crane-pend": { mpn: "" },
  "revalco-revalco-italy-tense-turkey-entes-turkey-phase-failure-phase-sequence-und": { mpn: "" },
  "revalco-revalco-italy-ter-csq-96x96mm-72x72mm-digital-moving-iron-analog-ammeter": { mpn: "" },

  /* ------- Words from the title that were stored as a brand ------- */
  "heavy-duty-heavy-duty-aluminum-foot-switches-pull-cord-emergency-limit-switches-": { mpn: "", brand: "moujen" },
  "motor-motor-forward-reverse-drum-rotary-cam-switches-20a63a": { mpn: "", brand: "" },
  "22mm-22mm-mini-digital-voltmeter-ammeter-led-panel-indicators": { mpn: "", brand: "" },
  "low-voltage-low-voltage-moulded-case-toroidal-current-transformers-cts-50-5a-to-": { mpn: "", brand: "" },

  /* ------------------------- Fluke / UNI-T ------------------------- */
  "fluke-101-fluke-107-pocket-digital-multimeter": { mpn: "101 / 107" },
  "fluke-115-fluke-116-compact-true-rms-digital-multimeter": { mpn: "115 / 116" },
  "fluke-117-electrician-s-true-rms-digital-multimeter": { mpn: "117" },
  "fluke-177-fluke-179-industrial-true-rms-digital-multimeter": { mpn: "177 / 179" },
  "fluke-87v-87-5-heavy-duty-industrial-true-rms-multimeter": { mpn: "87V" },
  "fluke-302-fluke-323-fluke-325-compact-clamp-meters": { mpn: "302+ / 323 / 325" },
  "fluke-376-fc-1000a-ac-dc-wireless-clamp-meter-with-iflex": { mpn: "376 FC" },
  "fluke-393-fc-cat-iii-1500v-dc-solar-clamp-meter-hioki-cm4375-50-solar-clamp": { mpn: "393 FC / CM4375-50" },
  "fluke-1507-fluke-1587-fc-digital-insulation-resistance-tester-megger": {
    mpn: "1507 / 1587 FC",
    category: "insulation-resistance-testers",
  },
  "fluke-789-processmeter-fluke-754-documenting-process-calibrator": {
    mpn: "789 / 754",
    category: "pressure-and-temperature-calibrators",
  },
  "fluke-3000-fc-wireless-dmm-t3000-fc-k-type-temperature-module-system": { mpn: "3000 FC / t3000 FC" },
  "fluke-genuine-fluke-803293-11a-440ma-fuses-tl175-twistguard-test-leads": { mpn: "803293 / TL175" },
  "uni-t-ut33b-ut33d-palm-size-digital-multimeter": { mpn: "UT33B+ / UT33D+" },
  "uni-t-ut201-ut202-ut202a-ac-digital-clamp-meters": { mpn: "UT201+ / UT202+ / UT202A+" },
  "uni-t-ut203-ut204-ac-dc-true-rms-clamp-meters": { mpn: "UT203+ / UT204+" },
  "uni-t-ut139c-ut89x-professional-true-rms-industrial-dmms": { mpn: "UT139C / UT89X" },
  "uni-t-ut501a-1000v-ut502a-2500v-insulation-resistance-testers-meggers": {
    mpn: "UT501A / UT502A",
    category: "insulation-resistance-testers",
  },
  "uni-t-ut513a-5000v-5kv-digital-high-voltage-insulation-resistance-tester": {
    mpn: "UT513A",
    category: "insulation-resistance-testers",
  },
  "uni-t-ut196-1700v-dc-solar-dmm-ut219pv-solar-clamp-meter": { mpn: "UT196 / UT219PV" },
  "uni-t-ut673pv-handheld-solar-panel-mppt-meter": { mpn: "UT673PV" },
  "uni-t-ut211b-60a-0-1ma-ut210e-100a-mini-earth-leakage-milliamp-clamp-meters": { mpn: "UT211B / UT210E" },
  "uni-t-ut233-ut243-1000a-3-phase-digital-power-harmonics-clamp-meter": {
    mpn: "UT233 / UT243",
    category: "power-quality-analyzers",
  },
  "uni-t-uti120s-uti260b-industrial-handheld-infrared-thermal-imaging-cameras": {
    mpn: "UTi120S / UTi260B",
    category: "thermal-imaging-cameras",
  },

  /* --------------------------- Mitutoyo --------------------------- */
  "mitutoyo-530-104-6-150mm-standard-analog-vernier-caliper": { mpn: "530-104" },
  "mitutoyo-530-114-8-200mm-530-115-12-300mm-standard-vernier-calipers": { mpn: "530-114 / 530-115" },
  "mitutoyo-500-196-30-6-150mm-absolute-aos-digimatic-caliper": { mpn: "500-196-30" },
  "mitutoyo-500-752-20-6-500-753-20-8-ip67-coolant-proof-digital-calipers": { mpn: "500-752-20 / 500-753-20" },
  "mitutoyo-103-137-025mm-analog-outside-micrometer": { mpn: "103-137" },
  "mitutoyo-103-138-2550mm-to-103-140-10-75100mm-larger-range-outside-micrometers": { mpn: "103-138 / 103-140-10" },
  "mitutoyo-293-240-30-293-340-30-025mm-ip65-coolant-proof-digimatic-micrometer": { mpn: "293-240-30 / 293-340-30" },
  "mitutoyo-2046a-2046s-standard-plunger-dial-indicator-2109a-10-micron-dial-indica": {
    mpn: "2046A / 2046S / 2109A-10",
  },
  "mitutoyo-513-404-10e-dial-test-lever-puppitast-indicator": { mpn: "513-404-10E" },
  "mitutoyo-511-701-511-702-511-703-cylinder-bore-gauge-sets": { mpn: "511-701 / 511-702 / 511-703" },
  "mitutoyo-184-301s-184-304s-metric-feeler-thickness-gauge-leaf-sets": { mpn: "184-301S / 184-304S" },

  /* ------------------------ Category only ------------------------ */
  "testo-868-thermal-imager": { mpn: "868", category: "thermal-imaging-cameras" },
  "flir-e8-xt": { category: "thermal-imaging-cameras" },
  "megger-mit420-2": { category: "insulation-resistance-testers" },
  "megger-mit515": { category: "insulation-resistance-testers" },
  "megger-mit2500": { category: "insulation-resistance-testers" },
  "aemc-1060-6505": { category: "insulation-resistance-testers" },
  "fluke-1732": { category: "power-quality-analyzers" },
  "testo-310-combustion-analyzer": { category: "environmental-and-analytical-sensors" },
  "testo-320": { category: "environmental-and-analytical-sensors" },
};

/** Whole brands whose products all belong in one category. */
export const brandCategories: Record<string, string> = {
  mitutoyo: "precision-measuring-tools",
};
