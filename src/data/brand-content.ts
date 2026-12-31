/**
 * SEO copy for the /brands/[slug] pages. Keyed by brand slug. Brands without an
 * entry keep the plain catalogue heading and description.
 */
export type BrandContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Under the H1, above the product list. */
  intro: string;
  about: { heading: string; body: string };
  products: { heading: string; items: { label: string; text: string }[] };
  /** Internal links to product pages on this brand. */
  links: { label: string; href: string }[];
  industries: { heading: string; body: string };
  whyBuy: { heading: string; points: string[] };
  faqHeading: string;
  faqs: { q: string; a: string }[];
};

export const brandContent: Record<string, BrandContent> = {
  "fluke": {
    metaTitle: "Fluke Supplier in Pakistan | Multimeters, Clamp Meters & More",
    metaDescription: "Fluke supplier in Pakistan for multimeters, clamp meters, insulation testers, calibrators and loggers. GST invoices, PO and LC, delivery from Karachi.",
    h1: "Fluke Test Tools in Pakistan",
    intro: "PAK Precision Tools is a Fluke supplier in Pakistan for companies that need genuine Fluke multimeters, clamp meters, insulation testers, process calibrators and condition monitoring tools. Browse the Fluke range below or send us a part number for a quote.",
    about: { heading: "About Fluke", body: "Fluke is an American test tool maker, founded in 1948, whose meters are used by electricians, instrument technicians and maintenance teams around the world. Fluke tools are known for their safety ratings (CAT III and CAT IV), accuracy and long service life, which is why many plants in Pakistan standardise on them." },
    products: {
      heading: "Fluke products we supply",
      items: [
        { label: "Digital multimeters", text: "Fluke 101, 107, 115, 116, 117, 177, 179 and 87V for field, HVAC and industrial use. Ask for the current Fluke multimeter price in Pakistan by model." },
        { label: "Clamp meters", text: "Fluke 302+, 323, 325, 376 FC with iFlex and 393 FC for solar. Request the Fluke clamp meter price in Pakistan for single units or bulk." },
        { label: "Insulation testers", text: "Fluke 1507 and 1587 FC for motors, cables and switchgear." },
        { label: "Process tools and calibrators", text: "Fluke 771/773 milliamp clamps, 789 ProcessMeter, 754 and 725 calibrators." },
        { label: "Condition monitoring and power", text: "Fluke 805 FC vibration meter, ii900 acoustic imager and 1732 energy logger." },
        { label: "Accessories", text: "Genuine Fluke fuses and TL175 test leads." },
      ],
    },
    links: [
      { label: "Fluke 87V", href: "/products/fluke-87v-87-5-heavy-duty-industrial-true-rms-multimeter" },
      { label: "Fluke 117", href: "/products/fluke-117-electrician-s-true-rms-digital-multimeter" },
      { label: "Fluke 376 FC", href: "/products/fluke-376-fc-1000a-ac-dc-wireless-clamp-meter-with-iflex" },
      { label: "Fluke 1587 FC", href: "/products/fluke-1507-fluke-1587-fc-digital-insulation-resistance-tester-megger" },
      { label: "Fluke 725", href: "/products/fluke-725" },
      { label: "Fluke 805 FC", href: "/products/fluke-805-fc" },
    ],
    industries: { heading: "Industries we supply", body: "Fluke products from PAK Precision Tools are used in power plants and utilities, oil and gas, textile, cement, sugar, pharma, solar EPCs and electrical contractors." },
    whyBuy: {
      heading: "Why buy Fluke from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Fluke FAQs",
    faqs: [
      { q: "Are your Fluke products genuine?", a: "Yes. We supply genuine imported Fluke tools with Fluke part numbers. We do not sell copies or grey-market look-alikes." },
      { q: "Can I buy Fluke tools in Karachi?", a: "Yes. PAK Precision Tools is based in Karachi, so buyers searching for Fluke Karachi can collect from us or arrange delivery, and we also ship across Pakistan." },
      { q: "Can you supply a Fluke model that is not on the website?", a: "Yes. Send the exact Fluke model or part number and we will quote it, importing to order if it is not in stock." },
    ],
  },
  "megger": {
    metaTitle: "Megger Supplier in Pakistan | Insulation Testers & Clamp Meters",
    metaDescription: "Megger supplier in Pakistan for insulation testers from 1 kV to 5 kV, earth testers and solar clamp meters. GST invoices, PO and LC accepted.",
    h1: "Megger Insulation Testers in Pakistan",
    intro: "PAK Precision Tools is a Megger supplier in Pakistan for electrical contractors, utilities and plant maintenance teams. We supply Megger insulation testers, solar clamp meters and earth testers, with quotes by exact model.",
    about: { heading: "About Megger", body: "Megger is a British test equipment maker whose name became the everyday word for an insulation tester. Its instruments are used to test motors, cables, transformers and switchgear, and are known for reliable readings on site and strong safety ratings." },
    products: {
      heading: "Megger products we supply",
      items: [
        { label: "Insulation testers", text: "Megger MIT420/2 (1 kV), MIT2500 (2.5 kV) and MIT515 (5 kV). Every Megger insulation tester in Pakistan we supply comes with Megger test leads and documentation." },
        { label: "Solar and clamp meters", text: "Megger DCM1500S for 1500 V DC solar strings." },
        { label: "Earth testers", text: "Megger earth and ground resistance testers, supplied as a Megger earth tester in Pakistan import to order." },
        { label: "Other Megger testers", text: "Low-resistance ohmmeters, cable and transformer test sets, quoted by part number." },
      ],
    },
    links: [
      { label: "Megger MIT420/2", href: "/products/megger-mit420-2" },
      { label: "Megger MIT2500", href: "/products/megger-mit2500" },
      { label: "Megger MIT515", href: "/products/megger-mit515" },
      { label: "Megger DCM1500S", href: "/products/megger-dcm1500s" },
    ],
    industries: { heading: "Industries we supply", body: "Megger products from PAK Precision Tools are used in power utilities, IPPs, solar EPCs, electrical contractors, oil and gas, and industrial maintenance teams." },
    whyBuy: {
      heading: "Why buy Megger from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Megger FAQs",
    faqs: [
      { q: "What is the Megger price in Pakistan?", a: "The Megger price in Pakistan depends on the model, voltage range and accessories. Send the model or test voltage you need and we will quote it." },
      { q: "Which Megger insulation tester should I choose?", a: "For LV panels and motors a 1 kV tester like the MIT420/2 is enough. For MV cables, motors and transformers choose 2.5 kV (MIT2500) or 5 kV (MIT515)." },
      { q: "Do you supply Megger testers in bulk?", a: "Yes. We quote single units and bulk orders for contractors and utilities, with GST invoices." },
    ],
  },
  "delta": {
    metaTitle: "Delta VFD & PLC Supplier in Pakistan | Delta Electronics",
    metaDescription: "Delta VFD and PLC supplier in Pakistan: VFD-E, C2000 drives and DVP PLCs. Request the Delta VFD price in Pakistan. GST invoices, PO and LC.",
    h1: "Delta Electronics VFDs & PLCs in Pakistan",
    intro: "PAK Precision Tools supplies Delta Electronics drives and controllers to OEMs, panel builders and plant maintenance teams. Browse Delta VFDs below and ask for the Delta VFD price in Pakistan by model and kW.",
    about: { heading: "About Delta", body: "Delta Electronics is a Taiwanese manufacturer of drives, PLCs, HMIs and power electronics. Delta drives are very common on textile, plastic and packaging machines imported into Pakistan, so replacement and spare drives are often needed quickly." },
    products: {
      heading: "Delta products we supply",
      items: [
        { label: "Compact VFDs", text: "Delta VFD-E series for small machines, pumps and fans." },
        { label: "Heavy-duty VFDs", text: "Delta C2000 series for cranes, extruders and heavy loads." },
        { label: "PLCs", text: "Delta DVP series PLCs, supplied as a Delta PLC in Pakistan import to order by part number." },
        { label: "HMIs and accessories", text: "Delta HMIs, communication cards and braking resistors, quoted on request." },
      ],
    },
    links: [
      { label: "Delta VFD-E", href: "/products/delta-vfd-e" },
      { label: "Delta C2000", href: "/products/delta-c2000" },
    ],
    industries: { heading: "Industries we supply", body: "Delta products from PAK Precision Tools are used in textile, plastics, packaging, food processing, HVAC and OEM machine builders." },
    whyBuy: {
      heading: "Why buy Delta from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Delta FAQs",
    faqs: [
      { q: "What is the Delta VFD price in Pakistan?", a: "It depends on the series, kW rating and supply voltage. Send the motor kW and application, or the old drive's model number, for a quote." },
      { q: "Can you replace a Delta drive on an imported machine?", a: "Yes. Send the model number from the drive's label and we will supply the same or a compatible current model." },
      { q: "Do you supply Delta PLCs?", a: "Yes. We import Delta DVP PLCs and expansion modules to order by part number." },
    ],
  },
  "abb": {
    metaTitle: "ABB Supplier in Pakistan | ABB Drives, Contactors & Relays",
    metaDescription: "ABB supplier in Pakistan for ACS580 drives, contactors and monitoring relays. Request the ABB VFD price in Pakistan. GST invoices, PO and LC.",
    h1: "ABB Drives & Control Products in Pakistan",
    intro: "PAK Precision Tools is an ABB supplier in Pakistan for industrial drives, motor control and protection products. Browse ABB products below and send your part numbers for a quote.",
    about: { heading: "About ABB", body: "ABB is a Swiss-Swedish engineering group and one of the world's largest makers of drives, motors and low-voltage control products. ABB equipment is widely used in Pakistan's power, water, cement and process industries." },
    products: {
      heading: "ABB products we supply",
      items: [
        { label: "Variable frequency drives", text: "ABB ACS580 general-purpose drives for pumps, fans and conveyors. Ask for the ABB VFD price in Pakistan by kW." },
        { label: "Contactors and motor starters", text: "ABB AF range contactors and motor protection, supplied as an ABB contactor in Pakistan import to order." },
        { label: "Monitoring relays", text: "ABB CM-MPS.31S three-phase monitoring relay." },
        { label: "Other ABB parts", text: "Breakers, soft starters and control parts quoted by part number." },
      ],
    },
    links: [
      { label: "ABB ACS580", href: "/products/abb-acs580" },
      { label: "ABB CM-MPS.31S", href: "/products/abb-cm-mps31s" },
    ],
    industries: { heading: "Industries we supply", body: "ABB products from PAK Precision Tools are used in water and wastewater, cement, power plants, HVAC, food and process industries." },
    whyBuy: {
      heading: "Why buy ABB from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "ABB FAQs",
    faqs: [
      { q: "What is the ABB VFD price in Pakistan?", a: "It depends on the drive series, kW rating and options such as filters and keypads. Send the motor kW and application for a quote." },
      { q: "Can you supply ABB parts that are not listed?", a: "Yes. Send the ABB part number and we will import it to order." },
      { q: "Do you issue GST invoices for ABB orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "schneider-electric": {
    metaTitle: "Schneider Electric Supplier in Pakistan | Contactors, VFDs, MCCBs",
    metaDescription: "Schneider Electric supplier in Pakistan for TeSys contactors, Altivar drives, ComPacT MCCBs and Harmony push buttons. GST invoices, PO and LC.",
    h1: "Schneider Electric Products in Pakistan",
    intro: "PAK Precision Tools is a Schneider Electric supplier in Pakistan for panel builders and plants that need contactors, drives, breakers and control units. Browse the Schneider range below or send your bill of materials for a quote.",
    about: { heading: "About Schneider Electric", body: "Schneider Electric is a French group specialising in power distribution and industrial automation. Its TeSys, Altivar, ComPacT and Harmony ranges are standard parts in motor control centres and distribution panels across Pakistan." },
    products: {
      heading: "Schneider Electric products we supply",
      items: [
        { label: "Contactors and starters", text: "TeSys D and LC1D contactors with overload relays. Ask for the Schneider contactor price in Pakistan by rating." },
        { label: "Variable speed drives", text: "Altivar ATV310, ATV320 and ATV610 drives." },
        { label: "Circuit breakers", text: "ComPacT NSX and EasyPact MCCBs." },
        { label: "Push buttons and pilot lights", text: "Harmony XB4 push buttons, selector switches, emergency stops and XVR tower lights." },
        { label: "PLCs", text: "Modicon PLCs, supplied as a Schneider PLC in Pakistan import to order by part number." },
      ],
    },
    links: [
      { label: "TeSys D contactors", href: "/products/schneider-tesys-d" },
      { label: "Altivar ATV320", href: "/products/schneider-altivar" },
      { label: "ComPacT NSX", href: "/products/schneider-compact" },
      { label: "Harmony XB4BA31", href: "/products/schneider-harmony-xb4ba31-green" },
    ],
    industries: { heading: "Industries we supply", body: "Schneider Electric products from PAK Precision Tools are used in panel builders, commercial buildings, textile and food plants, water utilities and solar installers." },
    whyBuy: {
      heading: "Why buy Schneider Electric from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Schneider Electric FAQs",
    faqs: [
      { q: "What is the Schneider contactor price in Pakistan?", a: "It depends on the rating and coil voltage. Send the LC1D part numbers and quantities for a quote." },
      { q: "Can you supply a full panel bill of materials?", a: "Yes. Send the BOM with Schneider part numbers and we will quote it as one order." },
      { q: "Are your Schneider products genuine?", a: "Yes. We supply genuine imported Schneider Electric parts with their original part numbers." },
    ],
  },
  "siemens": {
    metaTitle: "Siemens PLC Supplier in Pakistan | S7-1200, LOGO!, V20, SIRIUS",
    metaDescription: "Siemens PLC supplier in Pakistan for S7-1200, LOGO! 8, SINAMICS V20 drives, SIRIUS contactors and SENTRON breakers. GST invoices, PO and LC.",
    h1: "Siemens Automation Products in Pakistan",
    intro: "PAK Precision Tools is a Siemens PLC supplier in Pakistan for OEMs and plants that need PLCs, drives and motor control. Browse Siemens products below or send your MLFB part numbers for a quote.",
    about: { heading: "About Siemens", body: "Siemens is a German engineering group and a world leader in industrial automation. SIMATIC PLCs, SINAMICS drives and SIRIUS control products are found in factories across Pakistan, from textile mills to pharma plants." },
    products: {
      heading: "Siemens products we supply",
      items: [
        { label: "PLCs and logic modules", text: "SIMATIC S7-1200 (CPU 1214C) and LOGO! 8 logic modules." },
        { label: "Drives", text: "SINAMICS V20 compact drives. Ask about a Siemens VFD in Pakistan by kW and supply." },
        { label: "Contactors", text: "SIRIUS 3RT20 contactors. Request the Siemens contactor price in Pakistan by size and coil voltage." },
        { label: "Circuit protection", text: "SENTRON 5SL6 miniature circuit breakers." },
        { label: "Other Siemens parts", text: "We supply Siemens automation parts in Pakistan by MLFB part number, including I/O modules and HMIs." },
      ],
    },
    links: [
      { label: "S7-1200 CPU 1214C", href: "/products/siemens-s7-1200-1214c" },
      { label: "LOGO! 8", href: "/products/siemens-logo" },
      { label: "SINAMICS V20", href: "/products/siemens-sinamics" },
      { label: "SIRIUS 3RT20", href: "/products/siemens-sirius-3rt20" },
      { label: "SENTRON 5SL6", href: "/products/siemens-sentron" },
    ],
    industries: { heading: "Industries we supply", body: "Siemens products from PAK Precision Tools are used in textile, pharma, food and beverage, cement, water and OEM machine builders." },
    whyBuy: {
      heading: "Why buy Siemens from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Siemens FAQs",
    faqs: [
      { q: "Can you supply Siemens parts by MLFB number?", a: "Yes. Send the full MLFB / order number (for example 6ES7214-1AG40-0XB0) and we will quote it." },
      { q: "Do you supply Siemens PLCs for new projects and replacements?", a: "Yes, for both. We can also suggest current replacements for older Siemens models." },
      { q: "Do you deliver outside Karachi?", a: "Yes. We deliver Siemens orders from Karachi to sites across Pakistan." },
    ],
  },
  "omron": {
    metaTitle: "Omron Supplier in Pakistan | PLCs, Relays, Timers & Sensors",
    metaDescription: "Omron PLCs, relays, timers, limit switches and sensors in Pakistan. Request the Omron PLC price in Pakistan. GST invoices, PO and LC accepted.",
    h1: "Omron Automation Parts in Pakistan",
    intro: "PAK Precision Tools supplies Omron PLCs, relays, timers, switches and sensors to panel builders, OEMs and maintenance teams. Browse the Omron range below and ask for the Omron PLC price in Pakistan or any Omron part number.",
    about: { heading: "About Omron", body: "Omron is a Japanese automation company based in Kyoto. Its relays, timers, limit switches and sensors are some of the most common control parts in Pakistani machines and panels, valued for long life and consistent quality." },
    products: {
      heading: "Omron products we supply",
      items: [
        { label: "PLCs", text: "Omron CP1E and CP2E micro PLCs." },
        { label: "Relays and bases", text: "MY2N, MY3N, MY4N, LY, MK, G2R, G2RV and G7L relays with matching sockets." },
        { label: "Timers and counters", text: "H3CR, H3Y and H5CX timers, and 61F level controllers." },
        { label: "Switches", text: "D4MC, D4C limit switches, Z and V micro switches, and A16 push buttons." },
        { label: "Sensors", text: "E3FA photoelectric, E2A proximity and E6B2 encoders. Every Omron sensor in Pakistan we supply is quoted by full part number." },
      ],
    },
    links: [
      { label: "Omron CP1E / CP2E", href: "/products/omron-cp1e-cp2e" },
      { label: "Omron MY2N relay", href: "/products/omron-my2n-my2in-pyfz-08-e-base" },
      { label: "Omron H3CR-F8", href: "/products/omron-h3cr-f8" },
      { label: "Omron E3FA", href: "/products/omron-e3fa" },
    ],
    industries: { heading: "Industries we supply", body: "Omron products from PAK Precision Tools are used in panel builders, textile and packaging machines, food plants, elevators and OEMs." },
    whyBuy: {
      heading: "Why buy Omron from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Omron FAQs",
    faqs: [
      { q: "What is the Omron PLC price in Pakistan?", a: "It depends on the model and I/O count. Send the part number, such as CP1E-N30DR-A, for a quote." },
      { q: "Can you supply Omron relays in bulk?", a: "Yes. We supply relays, bases and timers in bulk for panel builders, with GST invoices." },
      { q: "Do you supply Omron parts not shown here?", a: "Yes. Send the full Omron part number and we will import it to order." },
    ],
  },
  "autonics": {
    metaTitle: "Autonics Supplier in Pakistan | Sensors, Timers & Controllers",
    metaDescription: "Autonics proximity sensors, temperature controllers, timers and counters in Pakistan. Request the Autonics sensor price in Pakistan. GST invoices.",
    h1: "Autonics Sensors & Controllers in Pakistan",
    intro: "PAK Precision Tools supplies Autonics sensors, temperature controllers, timers and counters to OEMs and maintenance teams. Browse the Autonics range below and ask for the Autonics sensor price in Pakistan by part number.",
    about: { heading: "About Autonics", body: "Autonics is a South Korean maker of sensors and controllers. Its proximity sensors, temperature controllers and timers are widely used on plastic, packaging and food machines in Pakistan because they are reliable and easy to replace." },
    products: {
      heading: "Autonics products we supply",
      items: [
        { label: "Proximity sensors", text: "Autonics PR series inductive sensors (PR12, PR18)." },
        { label: "Temperature controllers", text: "Autonics TC4S and TK4S PID controllers." },
        { label: "Timers and counters", text: "Autonics AT8N timers and LE3S / LE4S timers." },
        { label: "Other Autonics parts", text: "Photoelectric sensors, encoders and panel meters quoted by part number." },
      ],
    },
    links: [
      { label: "Autonics PR proximity sensors", href: "/products/autonics-pr-proximity" },
      { label: "Autonics TC4S / TK4S", href: "/products/autonics-tc4s-tk4s" },
      { label: "Autonics AT8N", href: "/products/autonics-at8n-most-searched-8-pin-timer-in-pk" },
    ],
    industries: { heading: "Industries we supply", body: "Autonics products from PAK Precision Tools are used in plastic and packaging machines, food processing, textile, ovens and furnaces, OEMs." },
    whyBuy: {
      heading: "Why buy Autonics from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Autonics FAQs",
    faqs: [
      { q: "What is the Autonics sensor price in Pakistan?", a: "It depends on the sensor type, size and output (NPN or PNP). Send the full part number for a quote." },
      { q: "Can you supply Autonics temperature controllers in bulk?", a: "Yes, for OEMs and panel builders, with GST invoices." },
      { q: "Do you supply Autonics parts not listed here?", a: "Yes. Send the part number and we will import it to order." },
    ],
  },
  "flir": {
    metaTitle: "FLIR Thermal Cameras in Pakistan | Teledyne FLIR E5, E8-XT",
    metaDescription: "Teledyne FLIR Pakistan supply: E5 Pro, E8-XT and other industrial thermal cameras. Request the FLIR thermal camera price in Pakistan.",
    h1: "FLIR Thermal Imaging Cameras in Pakistan",
    intro: "PAK Precision Tools supplies Teledyne FLIR thermal imaging cameras for electrical, mechanical and building inspection. Browse FLIR cameras below and request the FLIR thermal camera price in Pakistan by model.",
    about: { heading: "About FLIR", body: "FLIR, now part of Teledyne, is one of the best-known makers of thermal imaging cameras. FLIR cameras are used by maintenance teams to find hot connections, overloaded breakers and failing bearings before they cause breakdowns." },
    products: {
      heading: "FLIR products we supply",
      items: [
        { label: "Entry industrial cameras", text: "FLIR E5 Pro with 160 x 120 resolution and MSX." },
        { label: "Higher resolution cameras", text: "FLIR E8-XT with 320 x 240 resolution and an extended range to 550 C." },
        { label: "Other FLIR models", text: "Exx and T series cameras and accessories, supplied through FLIR Pakistan import to order." },
      ],
    },
    links: [
      { label: "FLIR E5 Pro", href: "/products/flir-e5" },
      { label: "FLIR E8-XT", href: "/products/flir-e8-xt" },
    ],
    industries: { heading: "Industries we supply", body: "FLIR products from PAK Precision Tools are used in electrical maintenance, power utilities, oil and gas, building inspection and HVAC contractors." },
    whyBuy: {
      heading: "Why buy FLIR from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "FLIR FAQs",
    faqs: [
      { q: "What is the FLIR thermal camera price in Pakistan?", a: "It depends on the resolution and features. Send the model, or the resolution and temperature range you need, for a quote." },
      { q: "Which FLIR camera is right for electrical panels?", a: "The E5 Pro suits routine panel checks. For smaller components or longer distances, choose a higher resolution camera such as the E8-XT." },
      { q: "Do you supply FLIR cameras with GST invoices?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "testo": {
    metaTitle: "Testo Supplier in Pakistan | Flue Gas Analyzers, Thermal Imagers",
    metaDescription: "Testo supplier in Pakistan for flue gas analyzers, thermal imagers, anemometers and thermohygrometers. Request the Testo price in Pakistan.",
    h1: "Testo Measuring Instruments in Pakistan",
    intro: "PAK Precision Tools is a Testo supplier in Pakistan for HVAC contractors, boiler service companies, pharma and food plants. Browse the Testo range below and request the Testo price in Pakistan by model.",
    about: { heading: "About Testo", body: "Testo is a German measuring instrument maker founded in 1957 in the Black Forest. Its handheld instruments for combustion, temperature, humidity and airflow are widely used by HVAC, building and process engineers." },
    products: {
      heading: "Testo products we supply",
      items: [
        { label: "Combustion analyzers", text: "Testo 310 and Testo 320 flue gas analyzers. Ask about any Testo combustion analyzer in Pakistan by model." },
        { label: "Thermal imagers", text: "Testo 868, supplied as a Testo thermal camera in Pakistan with other models on request." },
        { label: "Airflow", text: "Testo 417 vane anemometer for HVAC outlets." },
        { label: "Temperature and humidity", text: "Testo 608-H1 thermohygrometer and data loggers." },
      ],
    },
    links: [
      { label: "Testo 310", href: "/products/testo-310-combustion-analyzer" },
      { label: "Testo 320", href: "/products/testo-320" },
      { label: "Testo 868", href: "/products/testo-868-thermal-imager" },
      { label: "Testo 417", href: "/products/testo-417" },
      { label: "Testo 608-H1", href: "/products/ter-testo" },
    ],
    industries: { heading: "Industries we supply", body: "Testo products from PAK Precision Tools are used in HVAC contractors, boiler service, pharma and food plants, warehouses and building services." },
    whyBuy: {
      heading: "Why buy Testo from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Testo FAQs",
    faqs: [
      { q: "What is the Testo price in Pakistan?", a: "It depends on the model and probes included. Send the model, such as Testo 320, for a quote." },
      { q: "Which Testo analyzer is best for boiler service?", a: "The Testo 310 suits routine service; the Testo 320 adds a colour display, more measurement menus and an H2-compensated CO option." },
      { q: "Can you supply Testo probes and spares?", a: "Yes. Send the Testo order number for probes, filters and accessories." },
    ],
  },
  "honeywell": {
    metaTitle: "Honeywell Gas Detectors & Safety Products in Pakistan",
    metaDescription: "Honeywell gas detectors (BW, RAE Systems) and North respirators in Pakistan. Quotes by part number, GST invoices, PO and LC accepted.",
    h1: "Honeywell Gas Detection & Safety Products in Pakistan",
    intro: "PAK Precision Tools supplies Honeywell gas detectors in Pakistan from the BW Technologies and RAE Systems ranges, together with Honeywell North respiratory protection. Browse Honeywell products below or send us a part number for a quote.",
    about: { heading: "About Honeywell", body: "Honeywell is an American industrial group whose safety business includes some of the best-known names in gas detection and personal protection. BW Technologies makes portable gas detectors, RAE Systems makes wireless area monitors and PID detectors, and Honeywell North makes respirators and other PPE." },
    products: {
      heading: "Honeywell products we supply",
      items: [
        { label: "Portable gas detectors", text: "BW Ultra 5-gas confined space detector with built-in pump, plus BW Clip, MicroClip and GasAlertMax XT II on request." },
        { label: "Area monitors", text: "RAE Systems AreaRAE Plus wireless area monitor for shutdowns, tank work and perimeter monitoring." },
        { label: "Respiratory protection", text: "Honeywell North 5500 and 7700 half mask respirators with matching cartridges and filters. These are part of the Honeywell safety products in Pakistan we supply to plants and contractors." },
        { label: "Other Honeywell safety items", text: "Calibration gas, docking stations, sensors and spares, quoted by part number." },
      ],
    },
    links: [
      { label: "BW Ultra", href: "/products/bw-technologies" },
      { label: "RAE AreaRAE Plus", href: "/products/rae-arearae-plus" },
      { label: "Honeywell North 5500 / 7700", href: "/products/honeywell-north-5500-7700" },
    ],
    industries: { heading: "Industries we supply", body: "Honeywell products from PAK Precision Tools are used in oil and gas, refineries, fertilizer and chemical plants, power plants, water treatment and confined space contractors." },
    whyBuy: {
      heading: "Why buy Honeywell from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Honeywell FAQs",
    faqs: [
      { q: "Do you supply Honeywell gas detectors in Pakistan?", a: "Yes. We supply BW and RAE Systems portable and area gas detectors, quoted by model and gas configuration." },
      { q: "Can you supply sensors and calibration gas?", a: "Yes. Send the detector model and the gases it measures, and we will quote replacement sensors and the right calibration gas." },
      { q: "Do you issue GST invoices for Honeywell orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "bw-technologies": {
    metaTitle: "BW Gas Detectors in Pakistan | BW Ultra, Clip & MicroClip",
    metaDescription: "BW Technologies portable gas detectors in Pakistan: BW Ultra, BW Clip and MicroClip. Request the BW gas detector price in Pakistan. GST invoices.",
    h1: "BW Technologies Gas Detectors in Pakistan",
    intro: "PAK Precision Tools supplies BW Technologies portable gas detectors by Honeywell for confined space entry, plant safety and contractor crews. Browse the BW range below and ask for the BW gas detector price in Pakistan by model and gas configuration.",
    about: { heading: "About BW Technologies", body: "BW Technologies, founded in Canada and now part of Honeywell, makes rugged portable gas detectors for H2S, CO, O2, combustible gases and other toxic gases. BW detectors are used across oil and gas and process plants because they are simple to use and easy to bump test." },
    products: {
      heading: "BW Technologies products we supply",
      items: [
        { label: "Multi-gas detectors", text: "BW Ultra with up to 5 gases and a built-in pump for confined space entry, and GasAlertMax XT II on request." },
        { label: "Single and four-gas clips", text: "BW Clip single-gas detectors for H2S, CO or O2, and BW MicroClip four-gas detectors." },
        { label: "Docking and calibration", text: "IntelliDox docking stations, calibration gas and regulators." },
        { label: "Spares", text: "Replacement sensors, filters, batteries and belt clips, quoted by part number." },
      ],
    },
    links: [
      { label: "BW Ultra 5-gas detector", href: "/products/bw-technologies" },
      { label: "RAE AreaRAE Plus", href: "/products/rae-arearae-plus" },
    ],
    industries: { heading: "Industries we supply", body: "BW Technologies products from PAK Precision Tools are used in oil and gas fields, refineries, fertilizer plants, petrochemical sites, sewage and water utilities, and confined space contractors." },
    whyBuy: {
      heading: "Why buy BW Technologies from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "BW Technologies FAQs",
    faqs: [
      { q: "What is the BW gas detector price in Pakistan?", a: "It depends on the model and the gases it measures. Send the model, or tell us the gases and whether you need a pump, for a quote." },
      { q: "Which BW detector is right for confined space entry?", a: "A pumped multi-gas detector such as the BW Ultra, so you can sample the space before entry and monitor it during work." },
      { q: "Can you supply BW detectors in bulk for a crew?", a: "Yes. We quote bulk orders for crews and contractors, with GST invoices and PO or LC payment." },
    ],
  },
  "allen-bradley": {
    metaTitle: "Allen-Bradley PLC Supplier in Pakistan | CompactLogix, PowerFlex",
    metaDescription: "Allen-Bradley PLC Pakistan supply: CompactLogix, MicroLogix and PowerFlex 525 drives by Rockwell Automation. Quotes by catalogue number, GST invoices.",
    h1: "Allen-Bradley PLCs & Drives in Pakistan",
    intro: "PAK Precision Tools supplies Allen-Bradley controllers, drives and spare parts by Rockwell Automation to plants and OEMs. Browse the range below for any Allen Bradley PLC in Pakistan or send your catalogue numbers for a quote.",
    about: { heading: "About Allen-Bradley", body: "Allen-Bradley is the automation brand of Rockwell Automation, based in Milwaukee, USA. Its Logix controllers and PowerFlex drives run many production lines in Pakistan, especially on machines from American and multinational suppliers, so genuine spares are often needed at short notice." },
    products: {
      heading: "Allen-Bradley products we supply",
      items: [
        { label: "Controllers", text: "CompactLogix 5069 and MicroLogix 1400 PLCs, with ControlLogix and I/O modules on request." },
        { label: "AC drives", text: "PowerFlex 525 compact AC drives (25B series) for pumps, fans and conveyors." },
        { label: "Spare parts", text: "As an Allen Bradley parts supplier in Pakistan, we quote I/O cards, power supplies, communication modules and HMIs by catalogue number." },
      ],
    },
    links: [
      { label: "CompactLogix 5069 / MicroLogix 1400", href: "/products/allen-bradley-compactlogix-micrologix" },
      { label: "PowerFlex 525", href: "/products/allen-bradley-allen-bradley" },
    ],
    industries: { heading: "Industries we supply", body: "Allen-Bradley products from PAK Precision Tools are used in food and beverage, FMCG, pharma, oil and gas, packaging and OEM machine builders." },
    whyBuy: {
      heading: "Why buy Allen-Bradley from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Allen-Bradley FAQs",
    faqs: [
      { q: "Can you supply Allen-Bradley parts by catalogue number?", a: "Yes. Send the full catalogue number and series letter, for example 1769-L33ER, and we will quote it." },
      { q: "Can you supply replacements for older Allen-Bradley models?", a: "Yes. Send the old part number and we will quote it or a current replacement, with notes on any differences." },
      { q: "Do you issue GST invoices for Allen-Bradley orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "rosemount": {
    metaTitle: "Rosemount Transmitters in Pakistan | 3051 Pressure Transmitters",
    metaDescription: "Rosemount transmitter Pakistan supply: 3051C and 3051S pressure transmitters and OCX8800 analyzers by Emerson. Quotes by model code, GST invoices.",
    h1: "Rosemount Transmitters in Pakistan",
    intro: "PAK Precision Tools supplies Rosemount pressure, temperature and level instruments by Emerson to process plants and EPC contractors. Browse the range below for any Rosemount transmitter in Pakistan or send the full model code for a quote.",
    about: { heading: "About Rosemount", body: "Rosemount is an Emerson brand and one of the most widely used names in process measurement. Rosemount 3051 pressure transmitters are a standard choice for flow, level and pressure loops in oil and gas, refineries, fertilizer and power plants." },
    products: {
      heading: "Rosemount products we supply",
      items: [
        { label: "Pressure transmitters", text: "Rosemount 3051C coplanar and 3051S scalable transmitters for differential, gauge and absolute pressure. Ask for the Rosemount pressure transmitter price by model code." },
        { label: "Combustion analyzers", text: "Rosemount OCX8800 oxygen and combustibles analyzer for boilers and furnaces." },
        { label: "Other Rosemount instruments", text: "Temperature transmitters, radar level transmitters, manifolds and spares, quoted by model code." },
      ],
    },
    links: [
      { label: "Rosemount 3051C / 3051S", href: "/products/rosemount-3051-transmitter" },
      { label: "Rosemount OCX8800", href: "/products/rosemount-ocx8800" },
      { label: "Micro Motion ELITE", href: "/products/micro-motion-elite" },
    ],
    industries: { heading: "Industries we supply", body: "Rosemount products from PAK Precision Tools are used in oil and gas, refineries, fertilizer and petrochemical plants, power plants, and EPC contractors." },
    whyBuy: {
      heading: "Why buy Rosemount from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Rosemount FAQs",
    faqs: [
      { q: "What is the Rosemount pressure transmitter price?", a: "It depends on the full model code: range, materials, process connection, output protocol and options. Send the code or your datasheet for a quote." },
      { q: "Can you match an existing Rosemount transmitter?", a: "Yes. Send the model code from the nameplate and we will quote the same configuration." },
      { q: "Do you supply Rosemount transmitters for projects?", a: "Yes. We quote project quantities against your instrument datasheets, with GST invoices and PO or LC payment." },
    ],
  },
  "micro-motion": {
    metaTitle: "Micro Motion Coriolis Flow Meters in Pakistan | ELITE Series",
    metaDescription: "Micro Motion coriolis Pakistan supply: ELITE CMF and CMFS flow and density meters by Emerson. Quotes by model code, GST invoices, PO and LC.",
    h1: "Micro Motion Coriolis Flow Meters in Pakistan",
    intro: "PAK Precision Tools supplies Micro Motion coriolis flow and density meters by Emerson for custody transfer, batching and process measurement. Browse the range below for Micro Motion coriolis in Pakistan or send your model code for a quote.",
    about: { heading: "About Micro Motion", body: "Micro Motion, an Emerson brand, introduced the first practical coriolis flow meter and is still the reference name in coriolis measurement. Its meters measure mass flow, density and temperature directly, which makes them a strong choice for high-value liquids and gases." },
    products: {
      heading: "Micro Motion products we supply",
      items: [
        { label: "ELITE coriolis meters", text: "ELITE CMF and CMFS series sensors for high-accuracy mass flow and density measurement." },
        { label: "Transmitters", text: "Micro Motion 5700 and other transmitters, matched to the sensor and output you need." },
        { label: "Other Micro Motion meters", text: "F-Series and H-Series meters and spares, quoted by model code." },
      ],
    },
    links: [
      { label: "Micro Motion ELITE", href: "/products/micro-motion-elite" },
      { label: "Rosemount 3051", href: "/products/rosemount-3051-transmitter" },
    ],
    industries: { heading: "Industries we supply", body: "Micro Motion products from PAK Precision Tools are used in oil and gas, refineries, LPG and fuel terminals, chemical plants, and food and beverage producers." },
    whyBuy: {
      heading: "Why buy Micro Motion from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Micro Motion FAQs",
    faqs: [
      { q: "What do you need to quote a Micro Motion meter?", a: "The fluid, flow range, pressure, temperature, line size and required output. A full model code or datasheet is best." },
      { q: "Can you supply a replacement for an existing meter?", a: "Yes. Send the sensor and transmitter model codes from the nameplates and we will quote the same or a current equivalent." },
      { q: "Do you issue GST invoices for Micro Motion orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "yokogawa": {
    metaTitle: "Yokogawa Supplier in Pakistan | EJA, EJX Transmitters & ADMAG",
    metaDescription: "Yokogawa supplier in Pakistan for EJA110E and EJX110A transmitters and ADMAG AXG magnetic flowmeters. Quotes by model code, GST invoices.",
    h1: "Yokogawa Transmitters & Flowmeters in Pakistan",
    intro: "PAK Precision Tools is a Yokogawa supplier in Pakistan for pressure transmitters, flowmeters and process instruments. Browse the Yokogawa range below or send the full model and suffix code for a quote.",
    about: { heading: "About Yokogawa", body: "Yokogawa is a Japanese process automation company founded in 1915. Its DPharp pressure transmitters and ADMAG flowmeters are widely installed in Pakistan's fertilizer, refinery, power and chemical plants." },
    products: {
      heading: "Yokogawa products we supply",
      items: [
        { label: "Pressure transmitters", text: "DPharp EJA110E and EJX110A differential pressure transmitters. Every Yokogawa transmitter in Pakistan we supply is quoted by full model and suffix code." },
        { label: "Flowmeters", text: "ADMAG AXG electromagnetic flowmeters for water, slurries and process liquids." },
        { label: "Other Yokogawa instruments", text: "Temperature transmitters, analyzers and spares, quoted by model code." },
      ],
    },
    links: [
      { label: "Yokogawa EJA110E", href: "/products/yokogawa-eja110e" },
      { label: "Yokogawa EJX110A", href: "/products/yokogawa-ejx110a" },
      { label: "Yokogawa ADMAG AXG", href: "/products/yokogawa-admag" },
    ],
    industries: { heading: "Industries we supply", body: "Yokogawa products from PAK Precision Tools are used in fertilizer, refineries, oil and gas, power plants, chemical plants and water treatment." },
    whyBuy: {
      heading: "Why buy Yokogawa from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Yokogawa FAQs",
    faqs: [
      { q: "Can you supply Yokogawa transmitters by suffix code?", a: "Yes. Send the full model and suffix code from the nameplate or datasheet and we will quote that exact configuration." },
      { q: "What is the difference between EJA110E and EJX110A?", a: "Both are DPharp differential pressure transmitters. The EJX110A is the higher-performance series with better accuracy and stability." },
      { q: "Do you supply Yokogawa instruments for projects?", a: "Yes, against your datasheets, with GST invoices and PO or LC payment." },
    ],
  },
  "wika": {
    metaTitle: "WIKA Supplier in Pakistan | Pressure Gauges & Instruments",
    metaDescription: "WIKA supplier in Pakistan for stainless steel pressure gauges, diaphragm seals, thermometers and transmitters. GST invoices, PO and LC accepted.",
    h1: "WIKA Pressure Gauges & Instruments in Pakistan",
    intro: "PAK Precision Tools is a WIKA supplier in Pakistan for plants that need reliable pressure and temperature measurement. Browse WIKA products below and ask for any WIKA pressure gauge in Pakistan by model, size and range.",
    about: { heading: "About WIKA", body: "WIKA is a German family company founded in 1946 and one of the world's largest makers of pressure and temperature instruments. WIKA gauges are a common specification in oil and gas, chemical and process plants because of their build quality and long life." },
    products: {
      heading: "WIKA products we supply",
      items: [
        { label: "Stainless steel pressure gauges", text: "WIKA model 232.50 (dry) and 233.50 (liquid filled), 100 mm dial, ranges up to 400 bar." },
        { label: "Diaphragm seals and accessories", text: "Diaphragm seals, siphons, snubbers and gauge valves, quoted to your process connection." },
        { label: "Temperature and electronic instruments", text: "Bimetal thermometers, thermowells and pressure transmitters on request." },
      ],
    },
    links: [
      { label: "WIKA 232.50 / 233.50", href: "/products/wika-232-50-pressure-gauge" },
    ],
    industries: { heading: "Industries we supply", body: "WIKA products from PAK Precision Tools are used in oil and gas, refineries, chemical and fertilizer plants, food and pharma plants, and OEMs." },
    whyBuy: {
      heading: "Why buy WIKA from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "WIKA FAQs",
    faqs: [
      { q: "What do you need to quote a WIKA pressure gauge?", a: "The model, dial size, range, connection size and position, and whether it should be liquid filled." },
      { q: "What is the difference between 232.50 and 233.50?", a: "They are the same stainless steel gauge; the 233.50 is liquid filled to damp vibration and pulsation." },
      { q: "Do you supply WIKA gauges in bulk?", a: "Yes. We quote bulk and project quantities with GST invoices." },
    ],
  },
  "endress-hauser": {
    metaTitle: "Endress+Hauser Supplier in Pakistan | Flow, Level & Analysis",
    metaDescription: "Endress+Hauser supplier in Pakistan for Promag flowmeters, level transmitters and JT33 gas analyzers. Quotes by order code, GST invoices.",
    h1: "Endress+Hauser Instruments in Pakistan",
    intro: "PAK Precision Tools is an Endress Hauser supplier in Pakistan for flow, level, pressure and analysis instruments. Browse the range below or send the full order code for a quote.",
    about: { heading: "About Endress+Hauser", body: "Endress+Hauser is a Swiss family-owned group founded in 1953 and a world leader in process measurement. Its flowmeters, level instruments and analyzers are used in water, food, chemical and oil and gas plants across Pakistan." },
    products: {
      heading: "Endress+Hauser products we supply",
      items: [
        { label: "Flowmeters", text: "Promag W 400 and Promag 50W electromagnetic flowmeters for water and wastewater. Ask about any Endress Hauser flow meter in Pakistan by line size and order code." },
        { label: "Level instruments", text: "Radar, guided radar and point level switches. Request an Endress Hauser level transmitter in Pakistan by order code or application." },
        { label: "Gas analyzers", text: "JT33 TDLAS analyzer for H2S measurement in natural gas." },
        { label: "Other instruments", text: "Pressure transmitters, temperature instruments and spares, quoted by order code." },
      ],
    },
    links: [
      { label: "Promag W 400 / 50W", href: "/products/endress-promag-w400" },
      { label: "JT33 TDLAS analyzer", href: "/products/endresshauser-endress" },
    ],
    industries: { heading: "Industries we supply", body: "Endress+Hauser products from PAK Precision Tools are used in water and wastewater, oil and gas, food and beverage, chemical plants and power plants." },
    whyBuy: {
      heading: "Why buy Endress+Hauser from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Endress+Hauser FAQs",
    faqs: [
      { q: "Can you supply Endress+Hauser by order code?", a: "Yes. Send the full order code from the nameplate or datasheet and we will quote that configuration." },
      { q: "Can you help choose a level transmitter?", a: "Yes. Tell us the medium, tank height, process conditions and output, and we will suggest a suitable model to confirm with your engineer." },
      { q: "Do you issue GST invoices for Endress+Hauser orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "druck": {
    metaTitle: "Druck Pressure Calibrators in Pakistan | DPI 620 Genii, DPI 611",
    metaDescription: "Druck pressure calibrator Pakistan supply: DPI 620 Genii and DPI 611 calibrators by Baker Hughes. Quotes by model, GST invoices, PO and LC.",
    h1: "Druck Pressure Calibrators in Pakistan",
    intro: "PAK Precision Tools supplies Druck pressure calibrators and test equipment for instrument and calibration teams. Browse the range below for any Druck pressure calibrator in Pakistan or send your model and pressure range for a quote.",
    about: { heading: "About Druck", body: "Druck is a British pressure measurement brand, now part of Baker Hughes. Its DPI calibrators are used by instrument technicians and calibration labs to check pressure transmitters, gauges and switches in the field and on the bench." },
    products: {
      heading: "Druck products we supply",
      items: [
        { label: "Modular calibrators", text: "DPI 620 Genii advanced modular calibrator with pressure modules and stations, and DPI 611 with built-in pressure generation." },
        { label: "Older models", text: "DPI 615 is discontinued; we supply the DPI 620 Genii or DPI 611 as the current replacement." },
        { label: "Other Druck products", text: "Pressure controllers, transducers, hand pumps and pressure modules, quoted by model." },
      ],
    },
    links: [
      { label: "Druck DPI 620 Genii", href: "/products/druck-dpi-620-genii" },
      { label: "Druck DPI 611", href: "/products/druck-dpi-611" },
    ],
    industries: { heading: "Industries we supply", body: "Druck products from PAK Precision Tools are used in oil and gas, refineries, power plants, fertilizer plants, calibration labs and instrument contractors." },
    whyBuy: {
      heading: "Why buy Druck from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Druck FAQs",
    faqs: [
      { q: "Which Druck calibrator should I choose?", a: "The DPI 611 suits most field pressure work with its built-in pump. The DPI 620 Genii is the choice for multi-function calibration and higher pressures with external stations." },
      { q: "Do you still supply the DPI 615?", a: "The DPI 615 has been discontinued. We supply the DPI 620 Genii or DPI 611 instead." },
      { q: "Do you issue GST invoices for Druck orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "bently-nevada": {
    metaTitle: "Bently Nevada in Pakistan | 3500 Racks & 3300 XL Probes",
    metaDescription: "Bently Nevada Pakistan supply: 3500 machinery protection modules, 3300 XL proximity probes and TK-3E test kits. Quotes by part number, GST invoices.",
    h1: "Bently Nevada Machinery Protection in Pakistan",
    intro: "PAK Precision Tools supplies Bently Nevada in Pakistan for machinery protection and condition monitoring on turbines, compressors and pumps. Browse the range below or send your part numbers for a quote.",
    about: { heading: "About Bently Nevada", body: "Bently Nevada, a Baker Hughes business, is the best-known name in machinery protection. Its 3500 racks and 3300 XL proximity probes protect critical rotating machines in power plants, refineries, fertilizer plants and gas compression stations." },
    products: {
      heading: "Bently Nevada products we supply",
      items: [
        { label: "Monitoring systems", text: "3500 series racks and modules, including 3500/05 racks, 3500/22M interface and 3500/42M proximitor and seismic monitors." },
        { label: "Proximity probes", text: "3300 XL 8 mm probes, extension cables and Proximitor sensors. Every Bently Nevada proximity probe is quoted by full part number and length." },
        { label: "Test and calibration", text: "TK-3E portable test kit for checking proximity probe systems." },
        { label: "Other Bently Nevada parts", text: "Seismic transducers, velocity sensors and spares, quoted by part number." },
      ],
    },
    links: [
      { label: "Bently Nevada 3500", href: "/products/bently-nevada-3500" },
      { label: "3300 XL 8 mm probes", href: "/products/bently-nevada-3300-xl" },
      { label: "TK-3E test kit", href: "/products/bently-nevada" },
    ],
    industries: { heading: "Industries we supply", body: "Bently Nevada products from PAK Precision Tools are used in power plants, refineries, fertilizer plants, gas compression, petrochemical plants and sugar mills." },
    whyBuy: {
      heading: "Why buy Bently Nevada from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Bently Nevada FAQs",
    faqs: [
      { q: "What do you need to quote 3300 XL probes?", a: "The full part number, which sets the thread, case length, total length and connector. Extension cables and Proximitors must match the system length." },
      { q: "Can you supply 3500 modules for an existing rack?", a: "Yes. Send the module part numbers and any I/O module details and we will quote them." },
      { q: "Do you issue GST invoices for Bently Nevada orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "3m": {
    metaTitle: "3M PPE Supplier in Pakistan | 3M Respirators, Cartridges, Filters",
    metaDescription: "3M PPE supplier in Pakistan for 6200 and 6800 respirators, 6001/6003 cartridges and 2091 P100 filters. Bulk quotes, GST invoices, PO and LC.",
    h1: "3M Respirators & PPE in Pakistan",
    intro: "PAK Precision Tools is a 3M PPE supplier in Pakistan for plants, contractors and safety teams. Browse 3M respiratory protection below and ask for any 3M respirator in Pakistan with matching cartridges and filters.",
    about: { heading: "About 3M", body: "3M is an American science and manufacturing company based in Minnesota. Its reusable respirator system, where one facepiece takes a range of gas, vapour and particulate cartridges, is a standard choice for industrial safety teams around the world." },
    products: {
      heading: "3M products we supply",
      items: [
        { label: "Half face respirators", text: "3M 6200 reusable half facepiece respirator (medium), with small and large sizes on request." },
        { label: "Full face respirators", text: "3M 6800 reusable full facepiece respirator for eye and face protection with the same cartridges." },
        { label: "Gas and vapour cartridges", text: "3M 6001 organic vapour and 6003 organic vapour and acid gas cartridges." },
        { label: "Particulate filters", text: "3M 2091 P100 particulate filters, and filter retainers and pre-filters on request." },
      ],
    },
    links: [
      { label: "3M 6200", href: "/products/3m-6200-respirator" },
      { label: "3M 6800", href: "/products/3m-6800" },
      { label: "3M 6001 / 6003", href: "/products/3m-6003-6001-cartridges" },
      { label: "3M 2091 P100", href: "/products/3m-2091-filters" },
    ],
    industries: { heading: "Industries we supply", body: "3M products from PAK Precision Tools are used in oil and gas, chemical and paint plants, pharma, fertilizer, construction, welding and spray painting contractors." },
    whyBuy: {
      heading: "Why buy 3M from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "3M FAQs",
    faqs: [
      { q: "Which 3M cartridge should I use?", a: "It depends on the hazard. 6001 covers organic vapours, 6003 adds acid gases, and 2091 P100 filters cover dust, fumes and mists. Your safety officer should confirm the choice for your site." },
      { q: "Do 3M cartridges fit both the 6200 and 6800?", a: "Yes. The 6000 series half and full face respirators use the same bayonet cartridges and filters." },
      { q: "Can you supply 3M PPE in bulk?", a: "Yes. We quote bulk orders for plants and contractors, with GST invoices and PO or LC payment." },
    ],
  },
  "msa-safety": {
    metaTitle: "MSA Gas Detectors & Hard Hats in Pakistan | Altair 4XR, V-Gard",
    metaDescription: "MSA gas detector Pakistan supply: Altair 4XR multi-gas detectors and V-Gard hard hats by MSA Safety. Quotes by part number, GST invoices.",
    h1: "MSA Safety Gas Detectors & Head Protection in Pakistan",
    intro: "PAK Precision Tools supplies MSA Safety gas detection and head protection to plants, contractors and safety teams. Browse MSA products below or ask for any MSA gas detector in Pakistan by model and gas configuration.",
    about: { heading: "About MSA Safety", body: "MSA Safety is an American safety equipment maker founded in 1914 in Pittsburgh. Its Altair gas detectors and V-Gard hard hats are widely used across oil and gas, mining and heavy industry." },
    products: {
      heading: "MSA Safety products we supply",
      items: [
        { label: "Portable gas detectors", text: "MSA Altair 4XR four-gas detector for LEL, O2, CO and H2S, with Bluetooth and MotionAlert." },
        { label: "Hard hats", text: "MSA V-Gard industrial hard hats with Fas-Trac III ratchet suspension, in a range of colours." },
        { label: "Accessories", text: "Calibration gas, chargers, sensors and hard hat accessories, quoted by part number." },
      ],
    },
    links: [
      { label: "MSA Altair 4XR", href: "/products/msa-altair-4xr" },
      { label: "MSA V-Gard", href: "/products/msa-v-gard-hard-hat" },
    ],
    industries: { heading: "Industries we supply", body: "MSA Safety products from PAK Precision Tools are used in oil and gas, refineries, fertilizer plants, mining, construction and EPC contractors." },
    whyBuy: {
      heading: "Why buy MSA Safety from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "MSA Safety FAQs",
    faqs: [
      { q: "What gases does the Altair 4XR measure?", a: "The standard Altair 4XR measures combustible gas (LEL), oxygen, carbon monoxide and hydrogen sulphide." },
      { q: "Can you supply V-Gard hard hats in company colours?", a: "Yes. Send the colours, quantities and suspension type and we will quote them." },
      { q: "Do you issue GST invoices for MSA orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "draeger": {
    metaTitle: "Draeger Gas Detectors in Pakistan | Dräger X-am 2500, X-plore",
    metaDescription: "Draeger gas detector Pakistan supply: Dräger X-am 2500 multi-gas detectors and X-plore 3500 respirators. Quotes by part number, GST invoices.",
    h1: "Dräger Gas Detectors & Respirators in Pakistan",
    intro: "PAK Precision Tools supplies Dräger gas detection and respiratory protection to plants and contractors. Browse Dräger products below or ask for any Draeger gas detector in Pakistan by model and gas configuration.",
    about: { heading: "About Dräger", body: "Dräger is a German safety and medical technology company founded in 1889 in Lübeck. Its portable gas detectors and respirators are used by oil and gas, chemical and mining companies worldwide." },
    products: {
      heading: "Dräger products we supply",
      items: [
        { label: "Portable gas detectors", text: "Dräger X-am 2500 multi-gas detector for up to four gases, including combustibles, O2, CO and H2S." },
        { label: "Respiratory protection", text: "Dräger X-plore 3500 half mask respirator with gas and particle filters." },
        { label: "Accessories", text: "Calibration gas, sensors, pumps and filters, quoted by part number." },
      ],
    },
    links: [
      { label: "Dräger X-am 2500", href: "/products/draeger-x-am-2500" },
      { label: "Dräger X-plore 3500", href: "/products/drager-dr" },
    ],
    industries: { heading: "Industries we supply", body: "Dräger products from PAK Precision Tools are used in oil and gas, refineries, chemical and fertilizer plants, mining and confined space contractors." },
    whyBuy: {
      heading: "Why buy Dräger from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Dräger FAQs",
    faqs: [
      { q: "What gases can the X-am 2500 measure?", a: "Up to four gases from a set of sensors, typically combustibles, oxygen, carbon monoxide and hydrogen sulphide. Tell us the gases you need for a quote." },
      { q: "Can you supply Dräger sensors and filters?", a: "Yes. Send the detector or mask model and the part numbers you need." },
      { q: "Do you issue GST invoices for Dräger orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "rae-systems": {
    metaTitle: "RAE Systems Gas Monitors in Pakistan | AreaRAE Plus & Pro",
    metaDescription: "RAE Systems by Honeywell in Pakistan: AreaRAE Plus and Pro wireless area monitors and PID detectors. Quotes by part number, GST invoices.",
    h1: "RAE Systems Gas Monitors in Pakistan",
    intro: "PAK Precision Tools supplies RAE Systems by Honeywell wireless area monitors and gas detectors for shutdowns, turnarounds and perimeter monitoring. Browse RAE products below or send your part numbers for a quote.",
    about: { heading: "About RAE Systems", body: "RAE Systems, now part of Honeywell, is known for wireless gas monitors and photoionization (PID) detectors for VOCs. Its transportable AreaRAE monitors are used to watch large work areas and send live readings to a control point." },
    products: {
      heading: "RAE Systems products we supply",
      items: [
        { label: "Area monitors", text: "AreaRAE Plus and AreaRAE Pro transportable multi-threat monitors for toxic gases, combustibles, VOCs and radiation." },
        { label: "Portable detectors", text: "MiniRAE and ToxiRAE detectors, quoted on request." },
        { label: "Accessories", text: "Sensors, PID lamps, calibration gas and chargers, quoted by part number." },
      ],
    },
    links: [
      { label: "AreaRAE Plus / Pro", href: "/products/rae-arearae-plus" },
      { label: "BW Ultra", href: "/products/bw-technologies" },
    ],
    industries: { heading: "Industries we supply", body: "RAE Systems products from PAK Precision Tools are used in refineries, petrochemical plants, oil and gas fields, fertilizer plants and shutdown contractors." },
    whyBuy: {
      heading: "Why buy RAE Systems from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "RAE Systems FAQs",
    faqs: [
      { q: "What is the AreaRAE used for?", a: "Watching a large area such as a tank farm or turnaround site, with wireless readings sent to a central point." },
      { q: "Can you supply RAE sensors and PID lamps?", a: "Yes. Send the monitor model and the part numbers you need." },
      { q: "Do you issue GST invoices for RAE orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "fluke-calibration": {
    metaTitle: "Fluke Calibration in Pakistan | Dry-Wells & Calibrators",
    metaDescription: "Fluke calibrator Pakistan supply: Fluke Calibration 9142 and 9144 dry-wells and the 9500B oscilloscope calibrator. Quotes by model, GST invoices.",
    h1: "Fluke Calibration Instruments in Pakistan",
    intro: "PAK Precision Tools supplies Fluke Calibration temperature and electrical calibrators to calibration labs and instrument teams. Browse the range below for any Fluke calibrator in Pakistan or send your model for a quote.",
    about: { heading: "About Fluke Calibration", body: "Fluke Calibration is the calibration division of Fluke, and includes the Hart Scientific temperature range. Its dry-wells and electrical calibrators are used by calibration labs and plant instrument teams to check sensors and test equipment." },
    products: {
      heading: "Fluke Calibration products we supply",
      items: [
        { label: "Field dry-wells", text: "Hart Scientific 9142 and 9144 field metrology dry-wells for checking RTDs, thermocouples and temperature transmitters." },
        { label: "Electrical calibrators", text: "Fluke Calibration 9500B oscilloscope calibrator for labs that calibrate oscilloscopes." },
        { label: "Other Fluke Calibration products", text: "Pressure calibrators, reference thermometers and probes, quoted by model." },
      ],
    },
    links: [
      { label: "Hart Scientific 9142", href: "/products/fluke-9142-dry-well" },
      { label: "Hart Scientific 9144", href: "/products/fluke-9144-dry-well" },
      { label: "Fluke Calibration 9500B", href: "/products/fluke-calibration" },
    ],
    industries: { heading: "Industries we supply", body: "Fluke Calibration products from PAK Precision Tools are used in calibration labs, power plants, oil and gas, pharma, food plants and instrument contractors." },
    whyBuy: {
      heading: "Why buy Fluke Calibration from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Fluke Calibration FAQs",
    faqs: [
      { q: "What is the difference between the 9142 and 9144?", a: "They are field dry-wells for different temperature ranges. The 9142 covers lower temperatures and the 9144 covers higher temperatures. Tell us the range you need." },
      { q: "Do you supply probes and inserts?", a: "Yes. Send the dry-well model and the insert or probe part number." },
      { q: "Do you issue GST invoices for Fluke Calibration orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "additel": {
    metaTitle: "Additel Pressure Calibrators in Pakistan | ADT760, ADT761A",
    metaDescription: "Additel calibrator Pakistan supply: ADT760 and ADT761A automated handheld pressure calibrators. Quotes by model and range, GST invoices, PO and LC.",
    h1: "Additel Pressure Calibrators in Pakistan",
    intro: "PAK Precision Tools supplies Additel automated pressure calibrators to instrument and calibration teams. Browse the range below for any Additel calibrator in Pakistan or send your model and pressure range for a quote.",
    about: { heading: "About Additel", body: "Additel makes pressure and temperature calibration equipment. Its ADT760 series handheld calibrators have a built-in electric pump that generates and controls pressure automatically, so technicians do not need a separate hand pump." },
    products: {
      heading: "Additel products we supply",
      items: [
        { label: "Automated handheld calibrators", text: "Additel ADT760 and ADT761A with built-in electric pump, automatic pressure control and HART communication on suitable models." },
        { label: "Other Additel products", text: "Pressure gauges, hand pumps, temperature calibrators and accessories, quoted by model." },
      ],
    },
    links: [
      { label: "Additel ADT760", href: "/products/additel-adt760" },
      { label: "Additel ADT761A", href: "/products/additel-adt761a" },
    ],
    industries: { heading: "Industries we supply", body: "Additel products from PAK Precision Tools are used in oil and gas, power plants, fertilizer plants, pharma, calibration labs and instrument contractors." },
    whyBuy: {
      heading: "Why buy Additel from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Additel FAQs",
    faqs: [
      { q: "What makes the ADT760 series different?", a: "It has a built-in electric pump and controls pressure automatically, so field pressure calibration is faster and needs less equipment." },
      { q: "Which pressure range should I choose?", a: "Choose a range that covers the transmitters and gauges you calibrate. Send your ranges and we will suggest a model to confirm." },
      { q: "Do you issue GST invoices for Additel orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "keysight": {
    metaTitle: "Keysight Pakistan | Oscilloscopes, FieldFox Analyzers & SMUs",
    metaDescription: "Keysight Pakistan supply: InfiniiVision and Infiniium oscilloscopes, FieldFox analyzers and B2901A SMUs. Quotes by model, GST invoices, PO and LC.",
    h1: "Keysight Test & Measurement in Pakistan",
    intro: "PAK Precision Tools supplies Keysight in Pakistan for electronics labs, universities, telecom teams and R&D centres. Browse Keysight instruments below or send the model and options you need for a quote.",
    about: { heading: "About Keysight", body: "Keysight Technologies is an American electronic test and measurement company, formerly part of Agilent and originally Hewlett-Packard. Its oscilloscopes, analyzers and source/measure units are used in labs and on telecom sites worldwide." },
    products: {
      heading: "Keysight products we supply",
      items: [
        { label: "Oscilloscopes", text: "InfiniiVision DSOX1204G 4-channel oscilloscope and Infiniium high-performance oscilloscopes." },
        { label: "RF and microwave", text: "FieldFox N9918B handheld microwave analyzer for cable, antenna and spectrum work in the field." },
        { label: "Source/measure units", text: "B2901A precision SMU for semiconductor and component testing." },
        { label: "Other Keysight instruments", text: "Multimeters, power supplies and signal generators, quoted by model and options." },
      ],
    },
    links: [
      { label: "Keysight DSOX1204G", href: "/products/keysight-dsox1204g" },
      { label: "Keysight Infiniium", href: "/products/keysight-infiniium" },
      { label: "FieldFox N9918B", href: "/products/keysight-fieldfox-n9918b" },
      { label: "Keysight B2901A", href: "/products/keysight-b2901a" },
    ],
    industries: { heading: "Industries we supply", body: "Keysight products from PAK Precision Tools are used in universities and research labs, telecom operators, electronics manufacturers, defence suppliers and R&D centres." },
    whyBuy: {
      heading: "Why buy Keysight from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Keysight FAQs",
    faqs: [
      { q: "Can you supply Keysight instruments with options?", a: "Yes. Send the model and option codes, for example bandwidth or software licences, and we will quote that configuration." },
      { q: "Do you supply Keysight to universities?", a: "Yes. We quote labs and universities, including tender and PO-based purchases." },
      { q: "Do you issue GST invoices for Keysight orders?", a: "Yes, with PO and LC payments accepted for companies and institutions." },
    ],
  },
  "tektronix": {
    metaTitle: "Tektronix Oscilloscopes in Pakistan | TBS1000C, TBS2000B",
    metaDescription: "Tektronix oscilloscope Pakistan supply: TBS1000C and TBS2000B digital storage oscilloscopes for labs and maintenance. Quotes by model, GST invoices.",
    h1: "Tektronix Oscilloscopes in Pakistan",
    intro: "PAK Precision Tools supplies Tektronix oscilloscopes and test equipment to universities, electronics labs and maintenance teams. Browse the range below for any Tektronix oscilloscope in Pakistan or send the model and bandwidth you need.",
    about: { heading: "About Tektronix", body: "Tektronix is an American test and measurement company founded in 1946 in Oregon. Its oscilloscopes are a standard in teaching labs and electronics workshops because they are easy to use and built to last." },
    products: {
      heading: "Tektronix products we supply",
      items: [
        { label: "Basic oscilloscopes", text: "Tektronix TBS1000C digital storage oscilloscopes for teaching labs and service benches." },
        { label: "Larger display oscilloscopes", text: "Tektronix TBS2000B with a larger screen and longer record length." },
        { label: "Other Tektronix instruments", text: "Probes, higher-performance oscilloscopes and accessories, quoted by model." },
      ],
    },
    links: [
      { label: "Tektronix TBS1000C / TBS2000B", href: "/products/tektronix-tbs1000c-tbs2000b" },
      { label: "Keysight DSOX1204G", href: "/products/keysight-dsox1204g" },
    ],
    industries: { heading: "Industries we supply", body: "Tektronix products from PAK Precision Tools are used in universities and colleges, electronics labs, telecom, manufacturing maintenance and R&D teams." },
    whyBuy: {
      heading: "Why buy Tektronix from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Tektronix FAQs",
    faqs: [
      { q: "Which Tektronix oscilloscope suits a teaching lab?", a: "The TBS1000C is a common choice for teaching labs. The TBS2000B suits users who need a bigger screen and longer record length." },
      { q: "Can you supply oscilloscopes in bulk for a lab?", a: "Yes. We quote bulk orders for universities and labs, with GST invoices." },
      { q: "Do you supply Tektronix probes?", a: "Yes. Send the probe model or the oscilloscope it is for." },
    ],
  },
  "extech": {
    metaTitle: "Extech Instruments in Pakistan | Clamp Meters, Borescopes & More",
    metaDescription: "Extech clamp meters, multimeter kits, borescopes and moisture meters in Pakistan. Quotes by model, GST invoices, PO and LC accepted.",
    h1: "Extech Test Instruments in Pakistan",
    intro: "PAK Precision Tools supplies Extech test and inspection instruments to maintenance teams, electricians and HVAC contractors. Browse the Extech range below or send the model you need for a quote.",
    about: { heading: "About Extech", body: "Extech Instruments is an American test equipment brand, now part of Teledyne FLIR. Its clamp meters, multimeters, borescopes and moisture meters are popular with maintenance teams who want dependable tools at a practical price." },
    products: {
      heading: "Extech products we supply",
      items: [
        { label: "Clamp meters", text: "Extech EX830 1000 A true RMS clamp meter with a built-in IR thermometer." },
        { label: "Multimeter kits", text: "Extech MN16-KIT digital multimeter test kit for basic electrical work." },
        { label: "Borescopes", text: "Extech BR200 wireless video borescope and BR90 compact borescope for inspecting pipes, engines and machinery." },
        { label: "Moisture meters", text: "Extech MO290 pinless moisture psychrometer with IR thermometer for building and HVAC checks." },
      ],
    },
    links: [
      { label: "Extech EX830", href: "/products/extech-ex830" },
      { label: "Extech MN16-KIT", href: "/products/extech-mn16-kit" },
      { label: "Extech BR200", href: "/products/extech-br200" },
      { label: "Extech BR90", href: "/products/extech-br90" },
      { label: "Extech MO290", href: "/products/extech-mo290" },
    ],
    industries: { heading: "Industries we supply", body: "Extech products from PAK Precision Tools are used in electrical maintenance, HVAC contractors, building services, automotive workshops and plant maintenance teams." },
    whyBuy: {
      heading: "Why buy Extech from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Extech FAQs",
    faqs: [
      { q: "Do you supply Extech meters in bulk?", a: "Yes. We quote bulk orders for maintenance teams and contractors, with GST invoices." },
      { q: "Can you supply Extech models not listed here?", a: "Yes. Send the Extech model number and we will import it to order." },
      { q: "Do you issue GST invoices for Extech orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "keithley": {
    metaTitle: "Keithley SourceMeter SMUs in Pakistan | 2450, 2461, 2600B",
    metaDescription: "Keithley 2450, 2461 and 2600B SourceMeter SMUs and the 2281S battery simulator in Pakistan. Quotes by model, GST invoices, PO and LC.",
    h1: "Keithley Source Measure Units in Pakistan",
    intro: "PAK Precision Tools supplies Keithley SourceMeter instruments and precision power supplies to universities, R&D labs and electronics manufacturers. Browse the range below or send the model you need.",
    about: { heading: "About Keithley", body: "Keithley is an American maker of precision electrical measurement instruments, now part of Tektronix. Its SourceMeter SMUs combine a precision source and a meter in one instrument, which makes them a standard tool for semiconductor, materials and component testing." },
    products: {
      heading: "Keithley products we supply",
      items: [
        { label: "SourceMeter SMUs", text: "Keithley 2450 touchscreen SMU, 2461 high-current SMU and 2600B series SMUs." },
        { label: "Battery simulators and supplies", text: "Keithley 2281S battery simulator and precision DC supply." },
        { label: "Other Keithley instruments", text: "Digital multimeters, electrometers and test leads, quoted by model." },
      ],
    },
    links: [
      { label: "Keithley 2450", href: "/products/keithley-2450" },
      { label: "Keithley 2461", href: "/products/keithley-2461" },
      { label: "Keithley 2600B", href: "/products/keithley-2600b" },
      { label: "Keithley 2281S", href: "/products/keithley-2281" },
    ],
    industries: { heading: "Industries we supply", body: "Keithley products from PAK Precision Tools are used in universities and research labs, semiconductor and electronics R&D, battery development and component manufacturers." },
    whyBuy: {
      heading: "Why buy Keithley from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Keithley FAQs",
    faqs: [
      { q: "Which Keithley SMU should I choose?", a: "The 2450 suits most general lab work. Choose the 2461 for higher current, or a 2600B model for multi-channel or high-speed test systems." },
      { q: "Do you supply Keithley to universities?", a: "Yes. We quote labs and universities, including tender and PO-based purchases." },
      { q: "Do you issue GST invoices for Keithley orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "adash": {
    metaTitle: "Adash Vibration Analyzers in Pakistan | A4300 VA3, A4900 Vibrio",
    metaDescription: "Adash A4300 VA3 vibration analyzers and A4900 Vibrio meters, including ATEX versions, in Pakistan. Quotes by model, GST invoices, PO and LC.",
    h1: "Adash Vibration Analyzers in Pakistan",
    intro: "PAK Precision Tools supplies Adash vibration meters and analyzers for condition monitoring and predictive maintenance. Browse the range below or send your requirement for a quote.",
    about: { heading: "About Adash", body: "Adash is a Czech company that specialises in vibration diagnostics. Its handheld meters and analyzers are used by maintenance teams to find bearing faults, imbalance and misalignment on motors, pumps and fans before they fail." },
    products: {
      heading: "Adash products we supply",
      items: [
        { label: "Vibration analyzers", text: "Adash A4300 VA3 three-channel vibration analyzer and data collector." },
        { label: "Vibration meters", text: "Adash A4900 Vibrio meters, including the intrinsically safe ATEX version for hazardous areas." },
        { label: "Accessories", text: "Accelerometers, magnetic bases, cables and software, quoted by part number." },
      ],
    },
    links: [
      { label: "Adash A4300 VA3", href: "/products/adash-a4300" },
      { label: "Adash A4900 Vibrio", href: "/products/adash-a4900" },
    ],
    industries: { heading: "Industries we supply", body: "Adash products from PAK Precision Tools are used in power plants, refineries, cement, fertilizer, textile mills, sugar mills and maintenance contractors." },
    whyBuy: {
      heading: "Why buy Adash from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Adash FAQs",
    faqs: [
      { q: "Do you supply ATEX vibration meters?", a: "Yes. The Adash A4900 Vibrio is available in an intrinsically safe version for hazardous areas." },
      { q: "Can you supply spare accelerometers and cables?", a: "Yes. Send the instrument model and the part numbers you need." },
      { q: "Do you issue GST invoices for Adash orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "alicat-scientific": {
    metaTitle: "Alicat Mass Flow Controllers in Pakistan | MC, MCR & ISMC",
    metaDescription: "Alicat Scientific MC and MCR mass flow controllers and intrinsically safe ISMC controllers in Pakistan. Quotes by model and gas, GST invoices.",
    h1: "Alicat Mass Flow Controllers in Pakistan",
    intro: "PAK Precision Tools supplies Alicat Scientific mass flow meters and controllers to labs, gas systems and process plants. Browse the range below or send your gas, flow range and connections for a quote.",
    about: { heading: "About Alicat Scientific", body: "Alicat Scientific is an American maker of mass flow and pressure instruments based in Arizona. Its controllers are known for fast response and for storing many gas calibrations in one device, so one unit can be used with different gases." },
    products: {
      heading: "Alicat Scientific products we supply",
      items: [
        { label: "Mass flow controllers", text: "Alicat MC series for low flows and MCR series for high flows." },
        { label: "Hazardous area controllers", text: "Alicat ISMC intrinsically safe mass flow controllers." },
        { label: "Other Alicat instruments", text: "Mass flow meters, pressure controllers and accessories, quoted by model." },
      ],
    },
    links: [
      { label: "Alicat MC / MCR", href: "/products/alicat-mc-mcr" },
      { label: "Alicat ISMC", href: "/products/alicat-ismc" },
    ],
    industries: { heading: "Industries we supply", body: "Alicat Scientific products from PAK Precision Tools are used in research labs, gas blending, semiconductor and electronics, fuel cell testing, pharma and process plants." },
    whyBuy: {
      heading: "Why buy Alicat Scientific from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Alicat Scientific FAQs",
    faqs: [
      { q: "What do you need to quote an Alicat controller?", a: "The gas, flow range, inlet pressure, process connections and the output or communication you need." },
      { q: "Can one Alicat controller be used with different gases?", a: "Yes. Alicat units store calibrations for many gases, which you select on the device or by communication." },
      { q: "Do you issue GST invoices for Alicat orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "waygate-technologies": {
    metaTitle: "Waygate Technologies in Pakistan | Mentor Visual iQ Borescopes",
    metaDescription: "Waygate Technologies Mentor Visual iQ industrial video borescopes in Pakistan for turbine, engine and pipe inspection. Quotes by model, GST invoices.",
    h1: "Waygate Technologies Borescopes in Pakistan",
    intro: "PAK Precision Tools supplies Waygate Technologies industrial video borescopes for turbine, engine, boiler and pipe inspection. Browse the range below or send your probe length and diameter for a quote.",
    about: { heading: "About Waygate Technologies", body: "Waygate Technologies, a Baker Hughes business and formerly GE Inspection Technologies, makes industrial inspection equipment. Its Mentor Visual iQ borescopes are used by power, aviation and oil and gas teams for remote visual inspection." },
    products: {
      heading: "Waygate Technologies products we supply",
      items: [
        { label: "Video borescopes", text: "Mentor Visual iQ industrial video borescopes with different probe lengths and diameters." },
        { label: "Probes and tips", text: "Optical tip adapters, measurement tips and probe options, quoted by part number." },
        { label: "Other Waygate products", text: "Ultrasonic flaw detectors and thickness gauges on request." },
      ],
    },
    links: [
      { label: "Mentor Visual iQ", href: "/products/waygate-mentor-visual-iq" },
    ],
    industries: { heading: "Industries we supply", body: "Waygate Technologies products from PAK Precision Tools are used in power plants, aviation maintenance, oil and gas, refineries, fertilizer plants and inspection companies." },
    whyBuy: {
      heading: "Why buy Waygate Technologies from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Waygate Technologies FAQs",
    faqs: [
      { q: "What do you need to quote a Mentor Visual iQ?", a: "The probe diameter and length, articulation, and whether you need measurement features." },
      { q: "Can you supply probe tips and accessories?", a: "Yes. Send the borescope model and the part numbers you need." },
      { q: "Do you issue GST invoices for Waygate orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "dwyer-instruments": {
    metaTitle: "Dwyer Instruments in Pakistan | Magnehelic Gauges & Transmitters",
    metaDescription: "Dwyer Magnehelic Series 2000 differential pressure gauges and Series 605 transmitters in Pakistan. Quotes by range, GST invoices, PO and LC.",
    h1: "Dwyer Magnehelic Gauges & Transmitters in Pakistan",
    intro: "PAK Precision Tools supplies Dwyer Instruments differential pressure gauges and transmitters for HVAC, clean rooms and filter monitoring. Browse the range below or send the model and range you need.",
    about: { heading: "About Dwyer Instruments", body: "Dwyer Instruments is an American maker of pressure, flow and level instruments, founded in 1931. Its Magnehelic gauge is one of the most widely used instruments for measuring low differential pressure in HVAC and clean room systems." },
    products: {
      heading: "Dwyer Instruments products we supply",
      items: [
        { label: "Differential pressure gauges", text: "Dwyer Series 2000 Magnehelic gauges in a wide choice of low pressure ranges." },
        { label: "Differential pressure transmitters", text: "Dwyer Magnehelic Series 605 indicating transmitter with dial and 4-20 mA output." },
        { label: "Other Dwyer instruments", text: "Pressure switches, airflow sensors and accessories, quoted by model." },
      ],
    },
    links: [
      { label: "Dwyer Series 2000 Magnehelic", href: "/products/dwyer-2000-magnehelic" },
      { label: "Dwyer Series 605", href: "/products/dwyer-magnehelic" },
    ],
    industries: { heading: "Industries we supply", body: "Dwyer Instruments products from PAK Precision Tools are used in HVAC contractors, clean rooms, pharma plants, hospitals, food plants and building services." },
    whyBuy: {
      heading: "Why buy Dwyer Instruments from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Dwyer Instruments FAQs",
    faqs: [
      { q: "What do you need to quote a Magnehelic gauge?", a: "The model and pressure range, for example 2000-0 or 2001, and any mounting accessories." },
      { q: "What is the difference between the 2000 and 605?", a: "The Series 2000 is a gauge only. The Series 605 adds a 4-20 mA output so the reading can go to a BMS or PLC." },
      { q: "Do you issue GST invoices for Dwyer orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "danfoss": {
    metaTitle: "Danfoss in Pakistan | KP Pressure Switches & VLT HVAC Drives",
    metaDescription: "Danfoss KP35 and KP36 pressure switches and VLT HVAC Basic FC 101 drives in Pakistan. Quotes by part number, GST invoices, PO and LC.",
    h1: "Danfoss Pressure Switches & Drives in Pakistan",
    intro: "PAK Precision Tools supplies Danfoss pressure switches and VLT drives to HVAC contractors, panel builders and plant maintenance teams. Browse the range below or send your part numbers for a quote.",
    about: { heading: "About Danfoss", body: "Danfoss is a Danish engineering group founded in 1933. Its pressure switches and VLT drives are widely used in HVAC, refrigeration, water and pumping systems." },
    products: {
      heading: "Danfoss products we supply",
      items: [
        { label: "Pressure switches", text: "Danfoss KP35 and KP36 industrial pressure switches for pumps, compressors and HVAC." },
        { label: "AC drives", text: "Danfoss VLT HVAC Basic FC 101 drives for fans and pumps." },
        { label: "Other Danfoss products", text: "Pressure transmitters, solenoid valves and refrigeration controls, quoted by code number." },
      ],
    },
    links: [
      { label: "Danfoss KP35 / KP36", href: "/products/danfoss-kp35-kp36" },
      { label: "Danfoss VLT FC 101", href: "/products/danfoss-vlt" },
    ],
    industries: { heading: "Industries we supply", body: "Danfoss products from PAK Precision Tools are used in HVAC contractors, refrigeration, water and pumping, building services and food plants." },
    whyBuy: {
      heading: "Why buy Danfoss from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Danfoss FAQs",
    faqs: [
      { q: "Can you supply Danfoss parts by code number?", a: "Yes. Send the Danfoss code number from the label and we will quote it." },
      { q: "What is the difference between the KP35 and KP36?", a: "They are the same switch family with different pressure ranges. Send your working pressure and we will confirm the right model." },
      { q: "Do you issue GST invoices for Danfoss orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "vaisala": {
    metaTitle: "Vaisala in Pakistan | HMT330, DMT340 & DMT143 Transmitters",
    metaDescription: "Vaisala HMT330 humidity, DMT340 and DMT143 dew point transmitters in Pakistan. Quotes by model and order code, GST invoices, PO and LC.",
    h1: "Vaisala Humidity & Dew Point Transmitters in Pakistan",
    intro: "PAK Precision Tools supplies Vaisala humidity and dew point transmitters for compressed air, dryers, clean rooms and process plants. Browse the range below or send your order code for a quote.",
    about: { heading: "About Vaisala", body: "Vaisala is a Finnish measurement company founded in 1936. Its humidity and dew point instruments are known for long-term stability and are widely used in pharma, power and compressed air systems." },
    products: {
      heading: "Vaisala products we supply",
      items: [
        { label: "Humidity and dew point transmitters", text: "Vaisala HMT330 humidity transmitters and DMT340 dew point transmitters." },
        { label: "Compact dew point transmitters", text: "Vaisala DMT143 miniature dew point transmitter for compressed air and dryers." },
        { label: "Other Vaisala instruments", text: "Handheld meters, probes and calibration accessories, quoted by model." },
      ],
    },
    links: [
      { label: "Vaisala HMT330 / DMT340", href: "/products/vaisala-hmt330-dmt340" },
      { label: "Vaisala DMT143", href: "/products/vaisala-dmt143" },
    ],
    industries: { heading: "Industries we supply", body: "Vaisala products from PAK Precision Tools are used in pharma, power plants, compressed air and dryer systems, clean rooms, food plants and labs." },
    whyBuy: {
      heading: "Why buy Vaisala from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Vaisala FAQs",
    faqs: [
      { q: "Which Vaisala transmitter suits compressed air?", a: "The DMT143 is a compact choice for compressed air and dryers. The DMT340 suits very dry gases and process use." },
      { q: "Can you supply by Vaisala order code?", a: "Yes. Send the full order code and we will quote that configuration." },
      { q: "Do you issue GST invoices for Vaisala orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "sick": {
    metaTitle: "SICK Sensors in Pakistan | Photoelectric Sensors & FTMg Flow",
    metaDescription: "SICK photoelectric and proximity sensors and FTMg compressed air flow sensors in Pakistan. Quotes by part number, GST invoices, PO and LC.",
    h1: "SICK Sensors in Pakistan",
    intro: "PAK Precision Tools supplies SICK sensors to OEMs, packaging lines and plant maintenance teams. Browse the range below or send the SICK part number for a quote.",
    about: { heading: "About SICK", body: "SICK is a German sensor maker founded in 1946. Its photoelectric sensors, proximity sensors and flow sensors are used on packaging, logistics and production lines around the world." },
    products: {
      heading: "SICK products we supply",
      items: [
        { label: "Photoelectric and proximity sensors", text: "SICK V180-2 and WL100 photoelectric sensors and matching proximity sensors." },
        { label: "Flow sensors", text: "SICK FTMg thermal mass flow sensor for compressed air monitoring." },
        { label: "Other SICK products", text: "Safety light curtains, encoders and barcode readers, quoted by part number." },
      ],
    },
    links: [
      { label: "SICK V180-2 / WL100", href: "/products/sick-v180-2-wl100" },
      { label: "SICK FTMg", href: "/products/sick-ftmg" },
    ],
    industries: { heading: "Industries we supply", body: "SICK products from PAK Precision Tools are used in packaging and FMCG, food and beverage, logistics, textile, automotive and OEM machine builders." },
    whyBuy: {
      heading: "Why buy SICK from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "SICK FAQs",
    faqs: [
      { q: "Can you supply SICK sensors by part number?", a: "Yes. Send the full SICK part number and we will quote it." },
      { q: "Do you supply replacement sensors for imported machines?", a: "Yes. Send the part number from the sensor label and we will supply the same or a current replacement." },
      { q: "Do you issue GST invoices for SICK orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "merz": {
    metaTitle: "MERZ Switches in Pakistan | Rotary Cam & Changeover Switches",
    metaDescription: "MERZ rotary cam switches, changeover switches and volt/amp selector switches in Pakistan for control panels. Quotes by rating, GST invoices.",
    h1: "MERZ Rotary Cam & Changeover Switches in Pakistan",
    intro: "PAK Precision Tools supplies MERZ rotary cam switches and changeover switches to panel builders and electrical contractors. Browse the range below or send the rating and positions you need.",
    about: { heading: "About MERZ", body: "MERZ is a German maker of rotary cam switches, now sold under the PCE Merz name. Its switches are a common choice in Pakistani control panels for changeover, motor control and meter selection." },
    products: {
      heading: "MERZ products we supply",
      items: [
        { label: "Changeover switches", text: "MERZ P1 and M1 rotary cam switches and 32 A to 100 A changeover switches." },
        { label: "Selector switches", text: "PCE Merz MZ16 and MZ20 volt and amp selector switches for panel meters." },
        { label: "Other MERZ switches", text: "Isolators and motor control switches, quoted by rating and diagram." },
      ],
    },
    links: [
      { label: "MERZ P1 / M1 changeover", href: "/products/merz-germany-p1-m1-pce-merz-32a100a-changeover" },
      { label: "MERZ MZ16 / MZ20", href: "/products/merz-mz16-mz20-volt-amp-selector" },
    ],
    industries: { heading: "Industries we supply", body: "MERZ products from PAK Precision Tools are used in panel builders, electrical contractors, commercial buildings, textile and industrial plants." },
    whyBuy: {
      heading: "Why buy MERZ from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "MERZ FAQs",
    faqs: [
      { q: "What do you need to quote a cam switch?", a: "The current rating, number of poles and positions, and the switching diagram." },
      { q: "Do you supply MERZ switches in bulk?", a: "Yes. We quote bulk orders for panel builders, with GST invoices." },
      { q: "Do you issue GST invoices for MERZ orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "ansell": {
    metaTitle: "Ansell Safety Gloves in Pakistan | HyFlex & AlphaTec Gloves",
    metaDescription: "Ansell HyFlex 11-800 assembly gloves and AlphaTec 37-175 chemical gloves in Pakistan. Bulk quotes for plants, GST invoices, PO and LC.",
    h1: "Ansell Safety Gloves in Pakistan",
    intro: "PAK Precision Tools supplies Ansell hand protection to plants, contractors and safety teams. Browse the range below or send the glove model, size and quantity for a quote.",
    about: { heading: "About Ansell", body: "Ansell is an Australian company and one of the largest makers of protective gloves in the world. Its HyFlex and AlphaTec ranges are widely used for mechanical work and chemical handling." },
    products: {
      heading: "Ansell products we supply",
      items: [
        { label: "Mechanical and assembly gloves", text: "Ansell HyFlex 11-800 foam nitrile coated gloves for assembly and light handling." },
        { label: "Chemical gloves", text: "Ansell AlphaTec (Sol-Vex) 37-175 nitrile chemical gloves." },
        { label: "Other Ansell gloves", text: "Cut-resistant, heat-resistant and disposable gloves, quoted by model." },
      ],
    },
    links: [
      { label: "Ansell HyFlex 11-800", href: "/products/ansell-hyflex-11-800" },
      { label: "Ansell AlphaTec 37-175", href: "/products/ansell-alphatec-37-175" },
    ],
    industries: { heading: "Industries we supply", body: "Ansell products from PAK Precision Tools are used in oil and gas, chemical plants, pharma, food processing, automotive and assembly plants." },
    whyBuy: {
      heading: "Why buy Ansell from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Ansell FAQs",
    faqs: [
      { q: "Which Ansell glove should I choose?", a: "HyFlex 11-800 suits dry handling and assembly. AlphaTec 37-175 suits chemical handling. Your safety officer should confirm the choice for the chemicals on site." },
      { q: "Do you supply Ansell gloves in bulk?", a: "Yes. We quote cartons and bulk orders by size, with GST invoices." },
      { q: "Do you issue GST invoices for Ansell orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "crowcon": {
    metaTitle: "Crowcon Gas Detectors in Pakistan | T4 Portable & Xgard Bright",
    metaDescription: "Crowcon T4 portable 4-gas detectors and Xgard Bright fixed gas detectors in Pakistan. Quotes by model and gas, GST invoices, PO and LC.",
    h1: "Crowcon Gas Detectors in Pakistan",
    intro: "PAK Precision Tools supplies Crowcon portable and fixed gas detectors to oil and gas, process plants and contractors. Browse the range below or send the gases you need to detect for a quote.",
    about: { heading: "About Crowcon", body: "Crowcon is a British gas detection company founded in 1970. Its portable detectors and fixed detectors are used in oil and gas, water, steel and chemical industries." },
    products: {
      heading: "Crowcon products we supply",
      items: [
        { label: "Portable gas detectors", text: "Crowcon T4 four-gas detector for O2, flammable gas, H2S and CO." },
        { label: "Fixed gas detectors", text: "Crowcon Xgard Bright fixed detector with display, 4-20 mA, Modbus and relays." },
        { label: "Accessories", text: "Sensors, calibration gas, chargers and mounting kits, quoted by part number." },
      ],
    },
    links: [
      { label: "Crowcon T4", href: "/products/crowcon-t4" },
      { label: "Crowcon Xgard Bright", href: "/products/crowcon-xgard" },
    ],
    industries: { heading: "Industries we supply", body: "Crowcon products from PAK Precision Tools are used in oil and gas, refineries, water treatment, steel, chemical plants and confined space contractors." },
    whyBuy: {
      heading: "Why buy Crowcon from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Crowcon FAQs",
    faqs: [
      { q: "What gases does the Crowcon T4 measure?", a: "The standard T4 measures oxygen, flammable gas, hydrogen sulphide and carbon monoxide." },
      { q: "Can you supply Xgard Bright for a new plant?", a: "Yes. Send the gases, quantities and area classification and we will quote them." },
      { q: "Do you issue GST invoices for Crowcon orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "aemc": {
    metaTitle: "AEMC Instruments in Pakistan | Megohmmeters & Insulation Testers",
    metaDescription: "AEMC megohmmeters and insulation testers up to 5 kV in Pakistan for motors, cables and switchgear. Quotes by model, GST invoices, PO and LC.",
    h1: "AEMC Insulation Testers in Pakistan",
    intro: "PAK Precision Tools supplies AEMC insulation testers and electrical test instruments to utilities, contractors and maintenance teams. Browse the range below or send the model you need.",
    about: { heading: "About AEMC", body: "AEMC Instruments is an American maker of electrical test instruments and part of the Chauvin Arnoux group. Its megohmmeters are used to test the insulation of motors, cables, transformers and switchgear." },
    products: {
      heading: "AEMC products we supply",
      items: [
        { label: "Megohmmeters", text: "AEMC 1060 and 6505 megohmmeters covering test voltages from 1 kV to 5 kV." },
        { label: "Other AEMC instruments", text: "Ground resistance testers, power quality analyzers and clamp meters, quoted by model." },
      ],
    },
    links: [
      { label: "AEMC 1060 / 6505", href: "/products/aemc-1060-6505" },
    ],
    industries: { heading: "Industries we supply", body: "AEMC products from PAK Precision Tools are used in power utilities, IPPs, electrical contractors, oil and gas, and industrial maintenance teams." },
    whyBuy: {
      heading: "Why buy AEMC from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "AEMC FAQs",
    faqs: [
      { q: "Which test voltage do I need?", a: "For LV motors and panels, 1 kV is usually enough. For MV cables, motors and transformers, choose 2.5 kV or 5 kV." },
      { q: "Can you supply AEMC test leads and accessories?", a: "Yes. Send the instrument model and the part numbers you need." },
      { q: "Do you issue GST invoices for AEMC orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "gems-sensors": {
    metaTitle: "Gems Sensors in Pakistan | LS-7 & LS-800 Level Switches",
    metaDescription: "Gems Sensors LS-7 and LS-800 level switches and sensors in Pakistan for tanks and machines. Quotes by part number, GST invoices, PO and LC.",
    h1: "Gems Level Switches & Sensors in Pakistan",
    intro: "PAK Precision Tools supplies Gems Sensors level switches to OEMs, water systems and plant maintenance teams. Browse the range below or send the Gems part number for a quote.",
    about: { heading: "About Gems Sensors", body: "Gems Sensors & Controls is an American maker of level, flow and pressure sensors. Its compact float level switches are used in tanks, hydraulic units, compressors and water treatment equipment." },
    products: {
      heading: "Gems Sensors products we supply",
      items: [
        { label: "Level switches", text: "Gems LS-7 and LS-800 compact float level switches and sensors." },
        { label: "Other Gems sensors", text: "Flow switches, pressure transducers and multi-point level sensors, quoted by part number." },
      ],
    },
    links: [
      { label: "Gems LS-7 / LS-800", href: "/products/gems-ls-7-ls-800" },
    ],
    industries: { heading: "Industries we supply", body: "Gems Sensors products from PAK Precision Tools are used in water treatment, HVAC, hydraulic units, compressors, food and OEM machine builders." },
    whyBuy: {
      heading: "Why buy Gems Sensors from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Gems Sensors FAQs",
    faqs: [
      { q: "What do you need to quote a Gems level switch?", a: "The part number, or the liquid, mounting thread, material and switching type." },
      { q: "Can you supply replacements for OEM machines?", a: "Yes. Send the part number from the switch and we will supply the same or a current equivalent." },
      { q: "Do you issue GST invoices for Gems orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "carlo-gavazzi": {
    metaTitle: "Carlo Gavazzi in Pakistan | Sensors, Relays & Safety Components",
    metaDescription: "Carlo Gavazzi sensors, relays and safety components, with Pilz PNOZ and Schmersal safety switches, in Pakistan. Quotes by part number, GST invoices.",
    h1: "Carlo Gavazzi Automation Components in Pakistan",
    intro: "PAK Precision Tools supplies Carlo Gavazzi automation components to panel builders, OEMs and plant maintenance teams, alongside Pilz and Schmersal safety products. Browse the range below or send your part numbers for a quote.",
    about: { heading: "About Carlo Gavazzi", body: "Carlo Gavazzi is an international automation group founded in Milan in 1931. It makes sensors, solid state relays, monitoring relays and energy meters used in control panels and machines." },
    products: {
      heading: "Carlo Gavazzi products we supply",
      items: [
        { label: "Safety relays and switches", text: "Pilz PNOZ safety relays, Schmersal safety switches and Carlo Gavazzi magnetic safety switches." },
        { label: "Relays and sensors", text: "Carlo Gavazzi solid state relays, monitoring relays and proximity sensors, quoted by part number." },
        { label: "Energy meters", text: "Carlo Gavazzi energy meters and current transformers on request." },
      ],
    },
    links: [
      { label: "Pilz PNOZ, Schmersal & Carlo Gavazzi safety", href: "/products/carlo-gavazzi-pilz-germany-pnoz-series-safety-relays-schmersal-carlo-gavazzi-mag" },
    ],
    industries: { heading: "Industries we supply", body: "Carlo Gavazzi products from PAK Precision Tools are used in panel builders, OEM machine builders, packaging and food plants, and industrial maintenance teams." },
    whyBuy: {
      heading: "Why buy Carlo Gavazzi from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Carlo Gavazzi FAQs",
    faqs: [
      { q: "Can you supply Carlo Gavazzi parts by part number?", a: "Yes. Send the full part number and we will quote it." },
      { q: "Do you supply Pilz and Schmersal safety products?", a: "Yes. We supply Pilz PNOZ safety relays and Schmersal safety switches by part number." },
      { q: "Do you issue GST invoices for Carlo Gavazzi orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "dupont": {
    metaTitle: "DuPont Tyvek Coveralls in Pakistan | Tyvek 400 & 500",
    metaDescription: "DuPont Tyvek 400 and 500 protective coveralls in Pakistan for pharma, chemical and clean work. Bulk quotes by size, GST invoices, PO and LC.",
    h1: "DuPont Tyvek Protective Coveralls in Pakistan",
    intro: "PAK Precision Tools supplies DuPont Tyvek protective coveralls to pharma, chemical and food plants and to contractors. Browse the range below or send the model, sizes and quantity for a quote.",
    about: { heading: "About DuPont", body: "DuPont is an American science and materials company. Its Tyvek fabric is light, breathable and resists particles and light liquid splashes, which makes Tyvek coveralls a standard choice for clean and dirty jobs alike." },
    products: {
      heading: "DuPont products we supply",
      items: [
        { label: "Tyvek coveralls", text: "DuPont Tyvek 400 and Tyvek 500 hooded coveralls in a full size range." },
        { label: "Other DuPont protective wear", text: "Tychem chemical suits, shoe covers and sleeves on request." },
      ],
    },
    links: [
      { label: "DuPont Tyvek 400 / 500", href: "/products/dupont-tyvek-400-500" },
    ],
    industries: { heading: "Industries we supply", body: "DuPont products from PAK Precision Tools are used in pharma, chemical plants, food processing, asbestos and insulation work, painting and clean rooms." },
    whyBuy: {
      heading: "Why buy DuPont from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "DuPont FAQs",
    faqs: [
      { q: "What is the difference between Tyvek 400 and 500?", a: "Tyvek 500 is the higher protection model, certified for more types of particle and light splash protection. Tyvek 400 suits general particle protection." },
      { q: "Do you supply Tyvek coveralls in bulk?", a: "Yes. We quote cartons and bulk orders by size, with GST invoices." },
      { q: "Do you issue GST invoices for DuPont orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "protimeter": {
    metaTitle: "Protimeter Moisture Meters in Pakistan | Surveymaster",
    metaDescription: "Protimeter Surveymaster dual-function moisture meters in Pakistan for building surveys and damp checks. Quotes by model, GST invoices, PO and LC.",
    h1: "Protimeter Moisture Meters in Pakistan",
    intro: "PAK Precision Tools supplies Protimeter moisture meters to building surveyors, contractors and maintenance teams. Browse the range below or send the model you need.",
    about: { heading: "About Protimeter", body: "Protimeter is a British moisture measurement brand, now part of Amphenol. Its meters are widely used by building surveyors and contractors to find damp in walls, floors and timber." },
    products: {
      heading: "Protimeter products we supply",
      items: [
        { label: "Moisture meters", text: "Protimeter Surveymaster dual-function meter with pin and non-invasive search modes." },
        { label: "Other Protimeter products", text: "Hygrometers, probes and accessories, quoted by model." },
      ],
    },
    links: [
      { label: "Protimeter Surveymaster", href: "/products/protimeter-surveymaster" },
    ],
    industries: { heading: "Industries we supply", body: "Protimeter products from PAK Precision Tools are used in building surveyors, construction contractors, waterproofing companies, facility management and insurance inspectors." },
    whyBuy: {
      heading: "Why buy Protimeter from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Protimeter FAQs",
    faqs: [
      { q: "What does dual-function mean?", a: "The Surveymaster can measure with pins for exact readings and without pins for quick, non-damaging searches." },
      { q: "Can you supply probes and accessories?", a: "Yes. Send the meter model and the part numbers you need." },
      { q: "Do you issue GST invoices for Protimeter orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "flowline": {
    metaTitle: "Flowline Level Transmitters in Pakistan | EchoPod & EchoTouch",
    metaDescription: "Flowline EchoPod and EchoTouch ultrasonic level transmitters in Pakistan for water and chemical tanks. Quotes by model and range, GST invoices.",
    h1: "Flowline Ultrasonic Level Transmitters in Pakistan",
    intro: "PAK Precision Tools supplies Flowline ultrasonic level transmitters and switches for water, wastewater and chemical tanks. Browse the range below or send your tank height and liquid for a quote.",
    about: { heading: "About Flowline", body: "Flowline is an American maker of level sensors for liquids. Its EchoPod and EchoTouch ultrasonic transmitters measure level without contact, which suits corrosive and dirty liquids." },
    products: {
      heading: "Flowline products we supply",
      items: [
        { label: "Ultrasonic level transmitters", text: "Flowline EchoPod and EchoTouch non-contact level transmitters." },
        { label: "Other Flowline sensors", text: "Level switches and controllers, quoted by model." },
      ],
    },
    links: [
      { label: "Flowline EchoPod / EchoTouch", href: "/products/flowline-echopod-echotouch" },
    ],
    industries: { heading: "Industries we supply", body: "Flowline products from PAK Precision Tools are used in water and wastewater, chemical storage, food and beverage, and industrial tank farms." },
    whyBuy: {
      heading: "Why buy Flowline from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Flowline FAQs",
    faqs: [
      { q: "What do you need to quote a Flowline transmitter?", a: "The tank height, the liquid, the process connection and the output you need." },
      { q: "Is ultrasonic level suitable for chemicals?", a: "Often yes, because it does not touch the liquid. Foam, vapour and tank fittings should be checked first." },
      { q: "Do you issue GST invoices for Flowline orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "krohne": {
    metaTitle: "KROHNE in Pakistan | OPTIMASS Coriolis & Flow Instruments",
    metaDescription: "KROHNE OPTIMASS 6400 coriolis mass flowmeters and other flow instruments in Pakistan. Quotes by order code, GST invoices, PO and LC.",
    h1: "KROHNE Flow Instruments in Pakistan",
    intro: "PAK Precision Tools supplies KROHNE flow and process instruments to oil and gas, chemical and process plants. Browse the range below or send your order code or datasheet for a quote.",
    about: { heading: "About KROHNE", body: "KROHNE is a German process instrumentation company founded in 1921. Its coriolis, electromagnetic and ultrasonic flowmeters are used across oil and gas, chemical, water and food industries." },
    products: {
      heading: "KROHNE products we supply",
      items: [
        { label: "Coriolis mass flowmeters", text: "KROHNE OPTIMASS 6400 coriolis mass flowmeter for liquids and gases." },
        { label: "Other KROHNE instruments", text: "Electromagnetic flowmeters, radar level transmitters and variable area meters, quoted by order code." },
      ],
    },
    links: [
      { label: "KROHNE OPTIMASS 6400", href: "/products/krohne-optimass" },
    ],
    industries: { heading: "Industries we supply", body: "KROHNE products from PAK Precision Tools are used in oil and gas, refineries, chemical plants, LPG terminals, water and food plants." },
    whyBuy: {
      heading: "Why buy KROHNE from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "KROHNE FAQs",
    faqs: [
      { q: "What do you need to quote a KROHNE flowmeter?", a: "The fluid, flow range, pressure, temperature, line size and output. A datasheet or order code is best." },
      { q: "Can you replace an existing KROHNE meter?", a: "Yes. Send the order code from the nameplate and we will quote the same or a current equivalent." },
      { q: "Do you issue GST invoices for KROHNE orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "ametek": {
    metaTitle: "AMETEK JOFRA Calibrators in Pakistan | Dry-Block Calibrators",
    metaDescription: "AMETEK JOFRA dry-block temperature calibrators and pressure calibrators in Pakistan for instrument teams. Quotes by model, GST invoices.",
    h1: "AMETEK JOFRA Calibrators in Pakistan",
    intro: "PAK Precision Tools supplies AMETEK JOFRA temperature and pressure calibrators to calibration labs and instrument teams. Browse the range below or send the temperature range you need.",
    about: { heading: "About AMETEK", body: "AMETEK is an American maker of electronic instruments. Its JOFRA range of dry-block and pressure calibrators is widely used to calibrate temperature sensors, transmitters and gauges in the field." },
    products: {
      heading: "AMETEK products we supply",
      items: [
        { label: "Dry-block calibrators", text: "AMETEK JOFRA CTC and PTC series dry-block temperature calibrators." },
        { label: "Pressure calibrators", text: "AMETEK pressure calibrators and test gauges, quoted by model and range." },
        { label: "Accessories", text: "Inserts, reference sensors and cases, quoted by part number." },
      ],
    },
    links: [
      { label: "AMETEK JOFRA dry-block calibrators", href: "/products/ametek-jofra" },
    ],
    industries: { heading: "Industries we supply", body: "AMETEK products from PAK Precision Tools are used in calibration labs, pharma, power plants, oil and gas, food plants and instrument contractors." },
    whyBuy: {
      heading: "Why buy AMETEK from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "AMETEK FAQs",
    faqs: [
      { q: "What do you need to quote a JOFRA dry-block?", a: "The temperature range, the sensor sizes you calibrate and whether you need a reference sensor input." },
      { q: "Can you supply inserts?", a: "Yes. Send the calibrator model and the insert part number or sensor diameters." },
      { q: "Do you issue GST invoices for AMETEK orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "pepperl-fuchs": {
    metaTitle: "Pepperl+Fuchs in Pakistan | K-System Isolated Barriers (KFD2)",
    metaDescription: "Pepperl+Fuchs K-System isolated barriers such as KFD2-STC4 and KFD2-SR2 in Pakistan for hazardous areas. Quotes by part number, GST invoices.",
    h1: "Pepperl+Fuchs Isolated Barriers in Pakistan",
    intro: "PAK Precision Tools supplies Pepperl+Fuchs intrinsic safety barriers and sensors to oil and gas, chemical and process plants. Browse the range below or send your part numbers for a quote.",
    about: { heading: "About Pepperl+Fuchs", body: "Pepperl+Fuchs is a German company founded in 1945, known for intrinsic safety and industrial sensors. Its K-System isolated barriers protect field instruments in hazardous areas and are a standard in many control rooms." },
    products: {
      heading: "Pepperl+Fuchs products we supply",
      items: [
        { label: "Isolated barriers", text: "K-System KFD2-STC4 transmitter power supplies and KFD2-SR2 switch amplifiers." },
        { label: "Other Pepperl+Fuchs products", text: "Power rails, sensors and HART interfaces, quoted by part number." },
      ],
    },
    links: [
      { label: "Pepperl+Fuchs KFD2", href: "/products/pepperl-fuchs-kfd2" },
    ],
    industries: { heading: "Industries we supply", body: "Pepperl+Fuchs products from PAK Precision Tools are used in oil and gas, refineries, chemical and fertilizer plants, pharma and system integrators." },
    whyBuy: {
      heading: "Why buy Pepperl+Fuchs from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Pepperl+Fuchs FAQs",
    faqs: [
      { q: "Can you supply K-System barriers by part number?", a: "Yes. Send the full part number, for example KFD2-STC4-Ex1, and we will quote it." },
      { q: "Do you supply barriers for projects?", a: "Yes. We quote project quantities against your I/O list, with GST invoices." },
      { q: "Do you issue GST invoices for Pepperl+Fuchs orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "karam": {
    metaTitle: "Karam Safety Harnesses in Pakistan | PN112 & PN113 Fall Arrest",
    metaDescription: "Karam PN112 and PN113 full body fall arrest harnesses in Pakistan for work at height. Bulk quotes for contractors, GST invoices, PO and LC.",
    h1: "Karam Fall Protection Harnesses in Pakistan",
    intro: "PAK Precision Tools supplies Karam fall protection equipment to construction, telecom and industrial contractors. Browse the range below or send the model and quantity for a quote.",
    about: { heading: "About Karam", body: "Karam is an Indian maker of personal protective equipment, known for fall protection, helmets and other safety gear used on construction and industrial sites." },
    products: {
      heading: "Karam products we supply",
      items: [
        { label: "Full body harnesses", text: "Karam PN112 and PN113 full body fall arrest harnesses." },
        { label: "Other fall protection", text: "Lanyards, shock absorbers and anchors, quoted by model." },
      ],
    },
    links: [
      { label: "Karam PN112 / PN113", href: "/products/karam-pn112-pn113" },
    ],
    industries: { heading: "Industries we supply", body: "Karam products from PAK Precision Tools are used in construction, telecom tower work, oil and gas, power utilities and maintenance contractors." },
    whyBuy: {
      heading: "Why buy Karam from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Karam FAQs",
    faqs: [
      { q: "Which Karam harness should I choose?", a: "Choose based on the job and the attachment points you need. Your safety officer should confirm the harness and lanyard for the work." },
      { q: "Do you supply harnesses in bulk?", a: "Yes. We quote bulk orders for contractors, with GST invoices." },
      { q: "Do you issue GST invoices for Karam orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "michell-instruments": {
    metaTitle: "Michell Instruments in Pakistan | MDM300 Dew Point Hygrometer",
    metaDescription: "Michell Instruments MDM300 portable dew point hygrometers in Pakistan for compressed air, gases and dryers. Quotes by model, GST invoices.",
    h1: "Michell Dew Point Instruments in Pakistan",
    intro: "PAK Precision Tools supplies Michell Instruments dew point and moisture instruments for compressed air, natural gas and industrial gases. Browse the range below or send your application for a quote.",
    about: { heading: "About Michell Instruments", body: "Michell Instruments is a British maker of humidity, dew point and moisture instruments. Its portable hygrometers are used to check dryers, gas lines and compressed air quality." },
    products: {
      heading: "Michell Instruments products we supply",
      items: [
        { label: "Portable hygrometers", text: "Michell MDM300 portable dew point hygrometer for spot checks." },
        { label: "Other Michell instruments", text: "Dew point transmitters, moisture analyzers and sampling systems, quoted by model." },
      ],
    },
    links: [
      { label: "Michell MDM300", href: "/products/michell-instruments" },
    ],
    industries: { heading: "Industries we supply", body: "Michell Instruments products from PAK Precision Tools are used in compressed air systems, natural gas, power plants, industrial gas suppliers and pharma." },
    whyBuy: {
      heading: "Why buy Michell Instruments from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Michell Instruments FAQs",
    faqs: [
      { q: "What is the MDM300 used for?", a: "Spot checks of dew point in compressed air, dryers and process gases." },
      { q: "Can you supply sampling accessories?", a: "Yes. Send the instrument model and the connections you need." },
      { q: "Do you issue GST invoices for Michell orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "amprobe": {
    metaTitle: "Amprobe Clamp Meters in Pakistan | ACD-14-PRO & Test Tools",
    metaDescription: "Amprobe ACD-14-PRO clamp meters and electrical test tools in Pakistan for electricians and HVAC work. Quotes by model, GST invoices, PO and LC.",
    h1: "Amprobe Electrical Test Tools in Pakistan",
    intro: "PAK Precision Tools supplies Amprobe clamp meters and electrical test tools to electricians, HVAC technicians and maintenance teams. Browse the range below or send the model you need.",
    about: { heading: "About Amprobe", body: "Amprobe is an American electrical test tool brand, part of the same group as Fluke. Its clamp meters and testers are made for everyday electrical and HVAC work." },
    products: {
      heading: "Amprobe products we supply",
      items: [
        { label: "Clamp meters", text: "Amprobe ACD-14-PRO dual display clamp meter." },
        { label: "Other Amprobe tools", text: "Multimeters, voltage testers and insulation testers, quoted by model." },
      ],
    },
    links: [
      { label: "Amprobe ACD-14-PRO", href: "/products/amprobe-acd-14-pro" },
    ],
    industries: { heading: "Industries we supply", body: "Amprobe products from PAK Precision Tools are used in electrical contractors, HVAC technicians, building maintenance and industrial maintenance teams." },
    whyBuy: {
      heading: "Why buy Amprobe from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Amprobe FAQs",
    faqs: [
      { q: "Do you supply Amprobe tools in bulk?", a: "Yes. We quote bulk orders for contractors and maintenance teams, with GST invoices." },
      { q: "Can you supply Amprobe models not listed here?", a: "Yes. Send the model and we will import it to order." },
      { q: "Do you issue GST invoices for Amprobe orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "ashcroft": {
    metaTitle: "Ashcroft Pressure Gauges in Pakistan | 1009 & 1279 Gauges",
    metaDescription: "Ashcroft 1009 stainless steel and 1279 process pressure gauges in Pakistan. Quotes by range, size and connection, GST invoices, PO and LC.",
    h1: "Ashcroft Pressure Gauges in Pakistan",
    intro: "PAK Precision Tools supplies Ashcroft pressure gauges to process plants, OEMs and contractors. Browse the range below or send the model, range and connection you need.",
    about: { heading: "About Ashcroft", body: "Ashcroft is an American pressure and temperature instrument maker founded in 1852. Its gauges are a common specification in oil and gas, chemical and process plants." },
    products: {
      heading: "Ashcroft products we supply",
      items: [
        { label: "Pressure gauges", text: "Ashcroft 1009 stainless steel gauges and 1279 phenolic case process gauges." },
        { label: "Other Ashcroft products", text: "Diaphragm seals, pressure switches and transmitters, quoted by model." },
      ],
    },
    links: [
      { label: "Ashcroft 1009 / 1279", href: "/products/ashcroft-1009-1279" },
    ],
    industries: { heading: "Industries we supply", body: "Ashcroft products from PAK Precision Tools are used in oil and gas, refineries, chemical plants, power plants, water and OEMs." },
    whyBuy: {
      heading: "Why buy Ashcroft from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Ashcroft FAQs",
    faqs: [
      { q: "What do you need to quote an Ashcroft gauge?", a: "The model, dial size, range, connection size and position, and whether it should be liquid filled." },
      { q: "Do you supply Ashcroft gauges in bulk?", a: "Yes. We quote bulk and project quantities with GST invoices." },
      { q: "Do you issue GST invoices for Ashcroft orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "ter": {
    metaTitle: "TER Pendant Control Stations in Pakistan | Hoist & Crane",
    metaDescription: "TER (Italy) 2, 4, 6 and 8-button pendant control stations in Pakistan for hoists and cranes. Quotes by configuration, GST invoices, PO and LC.",
    h1: "TER Hoist & Crane Pendant Stations in Pakistan",
    intro: "PAK Precision Tools supplies TER pendant control stations to crane builders, workshops and plant maintenance teams. Browse the range below or send the number of buttons and speeds you need.",
    about: { heading: "About TER", body: "TER (Tecno Elettrica Ravasi) is an Italian maker of industrial control stations and switches. Its pendant stations are widely used on hoists and overhead cranes." },
    products: {
      heading: "TER products we supply",
      items: [
        { label: "Pendant control stations", text: "TER 2, 4, 6 and 8-button pendant stations with single or two-speed buttons." },
        { label: "Other TER products", text: "Emergency stop buttons, limit switches and foot switches, quoted by model." },
      ],
    },
    links: [
      { label: "TER pendant control stations", href: "/products/ter-ter-tecno-elettrica-ravasi-italy-2-4-6-8-button-multi-speed-hoist-crane-pend" },
    ],
    industries: { heading: "Industries we supply", body: "TER products from PAK Precision Tools are used in crane and hoist builders, steel and fabrication workshops, warehouses and plant maintenance." },
    whyBuy: {
      heading: "Why buy TER from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "TER FAQs",
    faqs: [
      { q: "What do you need to quote a TER pendant?", a: "The number of buttons, single or two-speed, emergency stop and key switch options." },
      { q: "Can you replace an existing pendant?", a: "Yes. Send the model from the label or a photo of the layout and we will quote a match." },
      { q: "Do you issue GST invoices for TER orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "keller": {
    metaTitle: "Keller Pressure Transmitters in Pakistan | Series 33X & 21Y",
    metaDescription: "Keller Series 33X and 21Y piezoresistive pressure transmitters in Pakistan for process and level. Quotes by range and output, GST invoices.",
    h1: "Keller Pressure Transmitters in Pakistan",
    intro: "PAK Precision Tools supplies Keller pressure transmitters to OEMs, water systems and process plants. Browse the range below or send your range, output and connection for a quote.",
    about: { heading: "About Keller", body: "Keller is a Swiss maker of piezoresistive pressure sensors and transmitters founded in 1974. Its transmitters are known for accuracy and stability and are used in water level, hydraulics and process measurement." },
    products: {
      heading: "Keller products we supply",
      items: [
        { label: "Pressure transmitters", text: "Keller Series 33X high-accuracy digital transmitters and Series 21Y compact transmitters." },
        { label: "Other Keller products", text: "Level probes, digital manometers and data loggers, quoted by model." },
      ],
    },
    links: [
      { label: "Keller 33X / 21Y", href: "/products/keller-33x-21y" },
    ],
    industries: { heading: "Industries we supply", body: "Keller products from PAK Precision Tools are used in water and groundwater monitoring, hydraulics, OEMs, oil and gas and process plants." },
    whyBuy: {
      heading: "Why buy Keller from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Keller FAQs",
    faqs: [
      { q: "What do you need to quote a Keller transmitter?", a: "The pressure range, output signal, process connection and electrical connection." },
      { q: "Do you supply Keller level probes?", a: "Yes. Send the range and cable length and we will quote them." },
      { q: "Do you issue GST invoices for Keller orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "panametrics": {
    metaTitle: "Panametrics in Pakistan | moisture.IQ & flare.IQ Instruments",
    metaDescription: "Panametrics moisture.IQ moisture analyzers and flare.IQ ultrasonic flare gas meters in Pakistan. Quotes by model and order code, GST invoices.",
    h1: "Panametrics Moisture & Flow Instruments in Pakistan",
    intro: "PAK Precision Tools supplies Panametrics moisture analyzers and ultrasonic flowmeters to oil and gas, refineries and gas processing plants. Browse the range below or send your application for a quote.",
    about: { heading: "About Panametrics", body: "Panametrics, a Baker Hughes business, makes moisture, oxygen and ultrasonic flow instruments. Its flare gas meters and moisture analyzers are widely used in oil and gas and petrochemical plants." },
    products: {
      heading: "Panametrics products we supply",
      items: [
        { label: "Moisture analyzers", text: "Panametrics moisture.IQ analyzer for moisture in natural gas and process gases." },
        { label: "Flare gas meters", text: "Panametrics flare.IQ ultrasonic flare gas flowmeter." },
        { label: "Other Panametrics instruments", text: "Oxygen analyzers, moisture probes and ultrasonic flowmeters, quoted by model." },
      ],
    },
    links: [
      { label: "Panametrics moisture.IQ / flare.IQ", href: "/products/panametrics-moisture-iq" },
    ],
    industries: { heading: "Industries we supply", body: "Panametrics products from PAK Precision Tools are used in oil and gas, refineries, gas processing, petrochemical plants and LNG and LPG terminals." },
    whyBuy: {
      heading: "Why buy Panametrics from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Panametrics FAQs",
    faqs: [
      { q: "What do you need to quote a flare.IQ?", a: "The pipe size, gas composition, flow range, pressure and temperature." },
      { q: "Can you supply moisture probes and spares?", a: "Yes. Send the analyzer model and the part numbers you need." },
      { q: "Do you issue GST invoices for Panametrics orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "vaultex": {
    metaTitle: "Vaultex Safety Shoes in Pakistan | Steel-Toe Safety Footwear",
    metaDescription: "Vaultex steel-toe safety footwear in Pakistan, including V-Cut and high-ankle styles for industrial sites. Bulk quotes by size, GST invoices.",
    h1: "Vaultex Safety Footwear in Pakistan",
    intro: "PAK Precision Tools supplies Vaultex safety footwear to plants, contractors and site teams. Browse the range below or send the styles, sizes and quantity for a quote.",
    about: { heading: "About Vaultex", body: "Vaultex makes industrial safety footwear and PPE. Its steel-toe shoes and boots are a popular choice for site teams that need dependable foot protection for daily wear." },
    products: {
      heading: "Vaultex products we supply",
      items: [
        { label: "Safety shoes and boots", text: "Vaultex V-Cut and high-ankle steel-toe safety footwear." },
        { label: "Other Vaultex PPE", text: "Safety gloves, helmets and workwear, quoted by model." },
      ],
    },
    links: [
      { label: "Vaultex safety footwear", href: "/products/vaultex-safety-footwear" },
    ],
    industries: { heading: "Industries we supply", body: "Vaultex products from PAK Precision Tools are used in construction, oil and gas, manufacturing plants, warehouses and maintenance contractors." },
    whyBuy: {
      heading: "Why buy Vaultex from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Vaultex FAQs",
    faqs: [
      { q: "Do you supply Vaultex shoes in bulk?", a: "Yes. We quote bulk orders by size for plants and contractors, with GST invoices." },
      { q: "Which style should I choose?", a: "Low-cut styles suit general plant work. High-ankle boots give more ankle support on rough sites." },
      { q: "Do you issue GST invoices for Vaultex orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
  "rosemount-analytical": {
    metaTitle: "Rosemount Analytical in Pakistan | OCX8800 O2 Analyzers",
    metaDescription: "Rosemount Analytical OCX8800 oxygen and combustibles transmitters in Pakistan for boilers and furnaces. Quotes by model code, GST invoices.",
    h1: "Rosemount Analytical Combustion Analyzers in Pakistan",
    intro: "PAK Precision Tools supplies Rosemount Analytical combustion and gas analyzers by Emerson for boilers, furnaces and heaters. Browse the range below or send your model code for a quote.",
    about: { heading: "About Rosemount Analytical", body: "Rosemount Analytical is the gas and liquid analysis brand of Emerson. Its in-situ oxygen and combustibles analyzers help plants run boilers and furnaces at the right air-to-fuel ratio." },
    products: {
      heading: "Rosemount Analytical products we supply",
      items: [
        { label: "Combustion analyzers", text: "Rosemount OCX8800 oxygen and combustibles transmitter." },
        { label: "Other analyzers", text: "Oxygen probes, pH and conductivity analyzers and spares, quoted by model code." },
      ],
    },
    links: [
      { label: "Rosemount OCX8800", href: "/products/rosemount-ocx8800" },
      { label: "Rosemount 3051", href: "/products/rosemount-3051-transmitter" },
    ],
    industries: { heading: "Industries we supply", body: "Rosemount Analytical products from PAK Precision Tools are used in power plants, refineries, petrochemical plants, fertilizer plants, cement and sugar mills." },
    whyBuy: {
      heading: "Why buy Rosemount Analytical from PAK Precision Tools",
      points: [
        "Genuine imported products, with the brand's own part numbers and documentation",
        "Import to order by exact part number, including models not listed on the website",
        "GST invoices, with PO and LC payments accepted for companies",
        "Bulk and project quotes for plants, contractors and OEMs",
        "Delivery from Karachi to sites across Pakistan",
      ],
    },
    faqHeading: "Rosemount Analytical FAQs",
    faqs: [
      { q: "What is the OCX8800 used for?", a: "Measuring oxygen and combustibles in flue gas so boilers and furnaces can be tuned for efficiency and safety." },
      { q: "Can you supply OCX8800 spares?", a: "Yes. Send the model code and the parts you need." },
      { q: "Do you issue GST invoices for Rosemount Analytical orders?", a: "Yes, with PO and LC payments accepted for companies." },
    ],
  },
};
