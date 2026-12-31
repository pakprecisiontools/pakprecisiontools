/**
 * Product slugs that were published twice. The key redirects (301) to the value,
 * and the catalogue drops the key, so it is not listed in the sitemap, /products,
 * categories, brands, search or related products.
 */
export const productRedirects: Record<string, string> = {
  "fluke-302-325-clamp-meter": "fluke-302-fluke-323-fluke-325-compact-clamp-meters",
  "fluke-376-fc-iflex": "fluke-376-fc-1000a-ac-dc-wireless-clamp-meter-with-iflex",
  // Duplicate pages from the doc's delete list (22 Dec 2026).
  "fluke-87v": "fluke-87v-87-5-heavy-duty-industrial-true-rms-multimeter",
  "fluke-117": "fluke-117-electrician-s-true-rms-digital-multimeter",
  "fluke-1507": "fluke-1507-fluke-1587-fc-digital-insulation-resistance-tester-megger",
  "fluke-1587-fc": "fluke-1507-fluke-1587-fc-digital-insulation-resistance-tester-megger",
  "fluke-789": "fluke-789-processmeter-fluke-754-documenting-process-calibrator",
  "3m-6200": "3m-6200-respirator",
  "testo-310": "testo-310-combustion-analyzer",
  "rosemount-3051": "rosemount-3051-transmitter",
  "vaisala-hmt330": "vaisala-hmt330-dmt340",
  "tektronix-tbs1000c": "tektronix-tbs1000c-tbs2000b",
  "wika-232": "wika-232-50-pressure-gauge",
  "ashcroft-1009": "ashcroft-1009-1279",
  "alicat-mc-series": "alicat-mc-mcr",
  "siemens-simatic-s7": "siemens-s7-1200-1214c",
  "msa-safety": "msa-altair-4xr",
  // From the doc's fix list (31 Dec 2026).
  "emerson-micro": "micro-motion-elite",
  "waygate-everest": "waygate-mentor-visual-iq",
};
