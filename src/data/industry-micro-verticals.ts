export interface MicroVertical {
  title: string;
  href: string;
  image: string;
  badge: string;
  cluster: string;
  description: string;
}

export const microVerticalClusters = [
  "Food, Beverage & Cold Chain",
  "Pharma, Chemicals & Cleanrooms",
  "Energy, Water & Critical Infrastructure",
  "Automotive, CNC & Heavy Materials",
  "Aerospace, Marine & Packaging",
  "Commercial Print, Textile & Timber"
] as const;

export const industryMicroVerticals: MicroVertical[] = [
  // 1. Food, Beverage & Cold Chain (8)
  {
    title: "Dairy & Milk Processing Automation",
    href: "/industries/dairy-milk-processing-automation/",
    image: "/images/dairy-milk-processing-automation.jpg",
    badge: "EHEDG / BS EN 1672-2",
    cluster: "Food, Beverage & Cold Chain",
    description: "IP69K 316L stainless control panels, HTST/UHT pasteurisation skid control, and automated multi-circuit CIP loops."
  },
  {
    title: "Craft Brewing & Distilling Automation",
    href: "/industries/brewing-distilling-automation/",
    image: "/images/brewing-distilling-automation.jpg",
    badge: "DSEAR / ATEX Zone 2",
    cluster: "Food, Beverage & Cold Chain",
    description: "Brewhouse recipe management, ATEX grain milling safety, and multi-zone glycol fermentation temperature control."
  },
  {
    title: "Industrial Bakery Automation",
    href: "/industries/industrial-bakery-automation/",
    image: "/images/industrial-bakery-automation.jpg",
    badge: "EN 1672-2 / ISO 13849",
    cluster: "Food, Beverage & Cold Chain",
    description: "Multi-zone tunnel oven PID temperature profiling, continuous dough mixing, and automated proofer humidity control."
  },
  {
    title: "Meat, Poultry & Seafood Processing",
    href: "/industries/meat-poultry-seafood-processing/",
    image: "/images/meat-poultry-seafood-processing.jpg",
    badge: "IP69K / BRCGS Hygienic",
    cluster: "Food, Beverage & Cold Chain",
    description: "High-pressure washdown 316L enclosures, high-speed portion slicing synchronization, and blast freezer temperature logic."
  },
  {
    title: "Confectionery & Chocolate Manufacturing",
    href: "/industries/confectionery-chocolate-manufacturing/",
    image: "/images/confectionery-chocolate-manufacturing.jpg",
    badge: "BRCGS / Precision PID",
    cluster: "Food, Beverage & Cold Chain",
    description: "Precision chocolate tempering, continuous enrobing line control, multi-zone cooling tunnels, and recipe batching."
  },
  {
    title: "Grain Handling, Milling & Feed Processing",
    href: "/industries/grain-handling-milling-feed-processing/",
    image: "/images/grain-handling-milling-feed-processing.jpg",
    badge: "ATEX Zone 21/22 / DSEAR",
    cluster: "Food, Beverage & Cold Chain",
    description: "Intake silo routing, roll stand gap automation, micro-ingredient batch dosing, and ATEX dust explosion interlocking."
  },
  {
    title: "Cold Storage & Industrial Refrigeration",
    href: "/industries/cold-storage-industrial-refrigeration/",
    image: "/images/cold-storage-industrial-refrigeration.jpg",
    badge: "BS EN 378 / NH3 & CO2",
    cluster: "Food, Beverage & Cold Chain",
    description: "Ammonia NH3 and CO2 cascade refrigeration controls, defrost sequencing, compressor VFD profiling, and leak safety SCADA."
  },
  {
    title: "Plastics & Polymer Extrusion Lines",
    href: "/industries/plastics-polymer-extrusion-lines/",
    image: "/images/plastics-polymer-extrusion-lines.jpg",
    badge: "EN 1114-1 / BS EN 60204-1",
    cluster: "Food, Beverage & Cold Chain",
    description: "Multi-zone barrel PID heating, melt pressure safety interlocks, gravimetric dosing, and synchronized turret winders."
  },

  // 2. Pharma, Chemicals & Cleanrooms (4)
  {
    title: "Pharmaceutical Formulation & Blending",
    href: "/industries/pharmaceutical-formulation-blending/",
    image: "/images/pharmaceutical-formulation-blending.jpg",
    badge: "GAMP 5 / 21 CFR Part 11",
    cluster: "Pharma, Chemicals & Cleanrooms",
    description: "Validated sterile liquid blending skids, sanitary reactor controls, CIP/SIP validation, and electronic batch records."
  },
  {
    title: "Specialty Chemicals & Exd Batch Reactions",
    href: "/industries/specialty-chemicals-batch-reactions/",
    image: "/images/specialty-chemicals-batch-reactions.jpg",
    badge: "ISA-88 / ATEX Zone 1 / SIL 2-3",
    cluster: "Pharma, Chemicals & Cleanrooms",
    description: "Modular ISA-88 batch recipe control, ATEX Zone 1 Ex d/p enclosures, cascade reactor loops, and SIL-rated interlocks."
  },
  {
    title: "Paints, Resins & Industrial Coatings",
    href: "/industries/paints-inks-industrial-coatings/",
    image: "/images/paints-inks-industrial-coatings.jpg",
    badge: "ATEX Zone 1 / DSEAR",
    cluster: "Pharma, Chemicals & Cleanrooms",
    description: "Hazardous solvent batching, explosion-proof mixer MCCs, high-viscosity media pumping, and automated colorant dosing."
  },
  {
    title: "Cleanroom HVAC & Pressure Cascades",
    href: "/industries/cleanroom-hvac-pressure-cascades/",
    image: "/images/cleanroom-hvac-pressure-cascades.jpg",
    badge: "ISO 14644-1 / EU GMP Annex 1",
    cluster: "Pharma, Chemicals & Cleanrooms",
    description: "Differential pressure cascade control, fast VAV damper modulation, HEPA monitoring, and 21 CFR Part 11 EMS telemetry."
  },

  // 3. Energy, Water & Critical Infrastructure (6)
  {
    title: "Battery Energy Storage Systems (BESS) SCADA",
    href: "/industries/bess-battery-storage-scada/",
    image: "/images/bess-battery-storage-scada.jpg",
    badge: "ENA G99 / NFPA 855",
    cluster: "Energy, Water & Critical Infrastructure",
    description: "Utility BESS master control panels, G99/G100 grid synchronization, liquid cooling loops, and DNP3/IEC 61850 SCADA."
  },
  {
    title: "Municipal Clean Water Treatment",
    href: "/industries/municipal-clean-water-treatment/",
    image: "/images/municipal-clean-water-treatment.jpg",
    badge: "WIMES 3.01 / DWI Reg 31",
    cluster: "Energy, Water & Critical Infrastructure",
    description: "Form 4 Type 6/7 MCC switchboards, rapid gravity filter backwash sequencing, chemical dosing skids, and MCERTS RTUs."
  },
  {
    title: "Industrial Wastewater & Effluent Treatment",
    href: "/industries/industrial-wastewater-effluent-treatment/",
    image: "/images/industrial-wastewater-effluent-treatment.jpg",
    badge: "MCERTS / EA Consent",
    cluster: "Energy, Water & Critical Infrastructure",
    description: "Automated DAF plant control, pH neutralization, chemical dosing, sludge dewatering, and EA discharge monitoring SCADA."
  },
  {
    title: "Biomass & Waste-to-Energy Combustion",
    href: "/industries/biomass-waste-to-energy-combustion/",
    image: "/images/biomass-waste-to-energy-combustion.jpg",
    badge: "BS EN 12952 / WID Compliant",
    cluster: "Energy, Water & Critical Infrastructure",
    description: "Moving grate boiler sequencing, flue gas recirculation optimization, ash handling interlocks, and emissions SCADA."
  },
  {
    title: "Data Centre Chiller Plant Automation",
    href: "/industries/data-centre-chiller-plant-automation/",
    image: "/images/data-centre-chiller-plant-automation.jpg",
    badge: "ASHRAE TC 9.9 / Tier III-IV",
    cluster: "Energy, Water & Critical Infrastructure",
    description: "Dual-redundant hot-standby PLCs, variable primary chiller staging, free cooling economizers, and CRAH synchronization."
  },
  {
    title: "Data Centre Emergency Power & ATS",
    href: "/industries/data-centre-emergency-power-ats/",
    image: "/images/data-centre-emergency-power-ats.jpg",
    badge: "ENA G99 / Form 4 Type 7",
    cluster: "Energy, Water & Critical Infrastructure",
    description: "Multi-generator paralleling switchgear, closed-transition soft-load ATS, G99 protection, and EPMS power SCADA."
  },

  // 4. Automotive, CNC & Heavy Materials (8)
  {
    title: "Automotive Press Line Automation",
    href: "/industries/automotive-press-line-automation/",
    image: "/images/automotive-press-line-automation.jpg",
    badge: "BS EN ISO 16092 / Cat 4",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "High-speed stamping press control, failsafe safety PLCs, servo coil feed synchronization, and real-time tonnage monitoring."
  },
  {
    title: "EV Battery Pack & Module Assembly",
    href: "/industries/ev-battery-pack-assembly/",
    image: "/images/ev-battery-pack-assembly.jpg",
    badge: "ISO 13849 Cat 4 / Cleanroom",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "Laser busbar weld stations, 5kV Hipot dielectric testing, 2K TIM robotic dispensing, and automated BMS flashing cells."
  },
  {
    title: "Metal Stamping, Pressing & Forming",
    href: "/industries/metal-stamping-pressing-forming/",
    image: "/images/metal-stamping-pressing-forming.jpg",
    badge: "BS EN 692 / Cat 4 Safety",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "Servo transfer press automation, hydraulic cushion control, in-die part presence sensing, and progressive die protection."
  },
  {
    title: "CNC Machining & Flexible Cells (FMS)",
    href: "/industries/cnc-machining-flexible-cells/",
    image: "/images/cnc-machining-flexible-cells.jpg",
    badge: "BS EN ISO 23125 / OPC UA",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "Automated pallet pool scheduling, robotic machine tending, tool-life SCADA tracking, and coolants/swarf interlocks."
  },
  {
    title: "Aggregate, Quarry & Crushing Plants",
    href: "/industries/aggregate-quarry-crushing-plants/",
    image: "/images/aggregate-quarry-crushing-plants.jpg",
    badge: "Quarries Regs 1999 / Heavy MCC",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "Jaw and cone crusher load controls, overland conveyor pre-start safety, dust suppression, and plant-wide quarry SCADA."
  },
  {
    title: "Asphalt & Concrete Batching Plants",
    href: "/industries/asphalt-concrete-batching-plants/",
    image: "/images/asphalt-concrete-batching-plants.jpg",
    badge: "BS EN 206 / BS EN 13108",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "High-precision aggregate weigh hopper batching, twin-shaft mixer sequencing, burner drum control, and ticketing SCADA."
  },
  {
    title: "Brick, Tile & Ceramic Kiln Automation",
    href: "/industries/brick-tile-ceramic-kiln-automation/",
    image: "/images/brick-tile-ceramic-kiln-automation.jpg",
    badge: "BS EN 746-2 Thermoprocess",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "Tunnel and shuttle kiln automation, multi-burner management systems, thermal profiling up to 1,250C, and car pusher hydraulics."
  },
  {
    title: "Glass Bottle & Container Manufacturing",
    href: "/industries/glass-bottle-container-manufacturing/",
    image: "/images/glass-bottle-container-manufacturing.jpg",
    badge: "BS EN 60204-1 / High Temp",
    cluster: "Automotive, CNC & Heavy Materials",
    description: "IS machine electronic timing, forehearth gas/air ratio PID loops, servo gob shearing, and annealing lehr automation."
  },

  // 5. Aerospace, Marine & Logistics Packaging (5)
  {
    title: "Aerospace Surface Treatment & Plating",
    href: "/industries/aerospace-surface-treatment-plating/",
    image: "/images/aerospace-surface-treatment-plating.jpg",
    badge: "Nadcap AC7108 / IP66",
    cluster: "Aerospace, Marine & Packaging",
    description: "Automated flight-bar transporter hoists, rectifier current control, tank chemistry dosing, and Nadcap compliant SCADA."
  },
  {
    title: "Marine Winch, Crane & Deck Machinery",
    href: "/industries/marine-winch-crane-deck-machinery/",
    image: "/images/marine-winch-crane-deck-machinery.jpg",
    badge: "DNV-GL / Lloyd's Register",
    cluster: "Aerospace, Marine & Packaging",
    description: "Active heave compensation winch drives, IP67 saltwater 316L cabinets, crane overload interlocks, and offshore telemetry."
  },
  {
    title: "Automated Storage & Retrieval (ASRS)",
    href: "/industries/asrs-automated-storage-retrieval/",
    image: "/images/asrs-automated-storage-retrieval.jpg",
    badge: "BS EN 528 / WMS-WCS",
    cluster: "Aerospace, Marine & Packaging",
    description: "High-bay twin-mast stacker crane servo positioning, optical laser distance loops, shuttle tele-forks, and WMS handshakes."
  },
  {
    title: "Commercial Packaging & Cartoning",
    href: "/industries/commercial-packaging-cartoning/",
    image: "/images/commercial-packaging-cartoning.jpg",
    badge: "PackML / ISO 13849 PLe",
    cluster: "Aerospace, Marine & Packaging",
    description: "High-speed delta robot pick-and-place, automated case erectors, integrated barcode vision inspection, and line balancing."
  },
  {
    title: "End-of-Line Robotic Palletising",
    href: "/industries/robotic-palletising-automation/",
    image: "/images/robotic-palletising-automation.jpg",
    badge: "EN ISO 10218-1/2 / Cat 4",
    cluster: "Aerospace, Marine & Packaging",
    description: "6-axis robotic palletising cells, multi-infeed collation conveyors, automated stretch wrapper interlocks, and light curtains."
  },

  // 6. Commercial Print, Textile & Timber (4)
  {
    title: "Corrugated Board & Carton Converting",
    href: "/industries/corrugated-board-carton-converting/",
    image: "/images/corrugated-board-carton-converting.jpg",
    badge: "BS EN 1010 / Servo Sync",
    cluster: "Commercial Print, Textile & Timber",
    description: "Corrugator wet-end steam and knife cut-off sync, flexo folder gluers, rotary die-cutters, and strapping lines."
  },
  {
    title: "Commercial Print, Binding & Finishing",
    href: "/industries/commercial-print-binding-finishing/",
    image: "/images/commercial-print-binding-finishing.jpg",
    badge: "BS EN 1010 / Electronic Cam",
    cluster: "Commercial Print, Textile & Timber",
    description: "High-speed electronic servo camming, PUR perfect binding lines, multi-pocket gatherers, and automated guillotine safety."
  },
  {
    title: "Commercial Laundry & Textile Finishing",
    href: "/industries/commercial-laundry-textile-finishing/",
    image: "/images/commercial-laundry-textile-finishing.jpg",
    badge: "BS EN ISO 10472 Safety",
    cluster: "Commercial Print, Textile & Timber",
    description: "Continuous tunnel batch washers, overhead rail bag sorting systems, steam ironers, and industrial stenter frames."
  },
  {
    title: "Timber Processing, Sawmills & Kiln Drying",
    href: "/industries/timber-processing-sawmills-kiln-drying/",
    image: "/images/timber-processing-sawmills-kiln-drying.jpg",
    badge: "ATEX Wood Dust / BS 7671",
    cluster: "Commercial Print, Textile & Timber",
    description: "3D laser log scanning, servo bandsaw setworks, moisture-controlled kiln drying SCADA, and wood dust safety systems."
  }
];
