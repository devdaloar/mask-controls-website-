import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont('Helvetica', 8)
        self.setFillColor(colors.HexColor('#64748B'))
        
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 750, 'MASK Control Systems Ltd : 100+ B2B Industry Vertical Expansion Strategy')
            self.setStrokeColor(colors.HexColor('#CBD5E1'))
            self.setLineWidth(0.5)
            self.line(54, 742, 558, 742)
            
        # Footer
        self.setStrokeColor(colors.HexColor('#E2E8F0'))
        self.setLineWidth(0.5)
        self.line(54, 45, 558, 45)
        
        self.drawString(54, 32, 'CONFIDENTIAL : Prepared for Adam Halsall (Director, MASK Control Systems Ltd)')
        page_text = f'Page {self._pageNumber} of {page_count}'
        self.drawRightString(558, 32, page_text)
        self.restoreState()

def build_pdf(filename="MASK_Controls_100_Industry_Expansion_Blueprint.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )
    
    styles = getSampleStyleSheet()
    
    # Custom Palette
    c_primary = colors.HexColor('#0F172A')    # Deep Slate Navy
    c_secondary = colors.HexColor('#0284C7')  # Electric Tech Blue
    c_accent = colors.HexColor('#0D9488')     # Teal / Engineering Cyan
    c_text = colors.HexColor('#334155')       # Body text slate
    c_muted = colors.HexColor('#64748B')      # Muted slate
    c_light = colors.HexColor('#F8FAFC')      # Light background
    c_border = colors.HexColor('#E2E8F0')     # Subtle borders
    
    # Typography Styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=c_primary,
        spaceAfter=4
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=c_secondary,
        spaceAfter=12
    )
    
    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        textColor=c_primary,
        spaceBefore=12,
        spaceAfter=6,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=14,
        textColor=c_secondary,
        spaceBefore=8,
        spaceAfter=4,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=c_text,
        spaceAfter=6
    )
    
    callout_style = ParagraphStyle(
        'Callout_Text',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12.5,
        textColor=colors.HexColor('#1E293B')
    )
    
    tbl_header = ParagraphStyle(
        'TblHdr',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=colors.white
    )
    
    tbl_cell = ParagraphStyle(
        'TblCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.5,
        leading=10,
        textColor=c_text
    )

    tbl_cell_bold = ParagraphStyle(
        'TblCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=10,
        textColor=c_primary
    )
    
    story = []
    
    # ==========================================
    # COVER / HEADER BLOCK
    # ==========================================
    header_data = [
        [
            Paragraph("<b>MASK CONTROL SYSTEMS LTD</b><br/><font color='#64748B' size='7.5'>Engineering Headquarters: Unit 11, Simmonds Place, Cullompton, Devon, EX15 1BS, UK</font>", body_style),
            Paragraph("<b>COMMERCIAL BRIEF</b><br/><font color='#0284C7' size='8'>Strategic Expansion Roadmap</font><br/><font color='#64748B' size='7.5'>Date: November 2026</font>", ParagraphStyle('HdrR', parent=body_style, alignment=2))
        ]
    ]
    hdr_table = Table(header_data, colWidths=[330, 174])
    hdr_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(hdr_table)
    story.append(Spacer(1, 10))
    story.append(HRFlowable(width="100%", thickness=1.5, color=c_secondary, spaceBefore=2, spaceAfter=12))
    
    story.append(Paragraph("100+ B2B Industry Vertical Expansion Strategy", title_style))
    story.append(Paragraph("Engineering Market Dominance: High-Intent B2B Lead Engine for UK & Worldwide Industrial Automation", subtitle_style))
    
    # Executive Callout Banner
    exec_summary_html = """
    <b>EXECUTIVE SUMMARY &amp; COMMERCIAL PURPOSE:</b><br/>
    This strategic blueprint outlines the expansion of MASK Control Systems Ltd from its current 7 core sectors to over <b>100 high-intent B2B industry verticals</b>. While tier-1 UK competitors (Iconsys, ATS Global, PPV, Duke) limit their web presence to 5 to 8 generic industry landing pages, industrial decision-makers (Plant Managers, Operations Directors, Chief Engineers) rarely search with broad queries. Instead, they search for hyper-specific automation engineering partners (e.g. <i>'Dairy pasteurisation PLC control UK'</i>, <i>'ATEX solvent recovery control panel'</i>, <i>'BESS battery storage SCADA integration'</i>). By capturing these uncompeted micro-verticals, MASK establishes an unassailable organic search monopoly across the UK, Europe, and the Middle East.
    """
    callout_tbl = Table([[Paragraph(exec_summary_html, callout_style)]], colWidths=[504])
    callout_tbl.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#F0F9FF')),
        ('BORDER', (0, 0), (-1, -1), 1, colors.HexColor('#BAE6FD')),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
    ]))
    story.append(callout_tbl)
    story.append(Spacer(1, 12))
    
    # ==========================================
    # SECTION 1: COMPETITIVE BENCHMARKING
    # ==========================================
    story.append(Paragraph("1. Competitive Intelligence &amp; Market Vulnerability Analysis", h1_style))
    story.append(Paragraph(
        "A rigorous audit of the top 20 UK industrial automation competitors reveals a universal digital weakness: <b>the Generic Sector Fallacy</b>. Major competitors bundle complex, multi-billion-pound industries into single shallow overview pages. The table below illustrates the competitive gap MASK will exploit:",
        body_style
    ))
    
    comp_data = [
        [
            Paragraph("Competitor Sector Focus", tbl_header),
            Paragraph("Current Competitor Limitation", tbl_header),
            Paragraph("MASK 100-Vertical Counter-Strategy", tbl_header)
        ],
        [
            Paragraph("<b>Generic 'Food &amp; Beverage'</b><br/>(Covered by Duke, PPV, ACS)", tbl_cell),
            Paragraph("Single page with high-level buzzwords. Fails to address individual hygiene directives, clean-in-place (CIP), or specific machinery kinematics.", tbl_cell),
            Paragraph("<b>12 Granular Sub-Sectors:</b> Dairy Processing, Craft Brewing, Industrial Bakeries, Meat &amp; Poultry IP69K, Grain Milling, Bottling/Canning, etc.", tbl_cell_bold)
        ],
        [
            Paragraph("<b>Generic 'Manufacturing'</b><br/>(Covered by Iconsys, ATS)", tbl_cell),
            Paragraph("Vague references to Industry 4.0 and OEE without addressing bespoke machine requirements or tooling safety protocols.", tbl_cell),
            Paragraph("<b>15 Specialized Sectors:</b> CNC Machine Tending, Steel Casting, Plastic Extrusion, Additive Manufacturing, Brick &amp; Tile Kilns, etc.", tbl_cell_bold)
        ],
        [
            Paragraph("<b>Generic 'Energy &amp; Utilities'</b><br/>(Covered by Cougar, Actemium)", tbl_cell),
            Paragraph("Focuses solely on clean water and traditional power; completely misses the green energy boom and industrial refrigeration.", tbl_cell),
            Paragraph("<b>12 High-Yield Energy Verticals:</b> Battery Energy Storage (BESS), Hydrogen Electrolysers, Solar PV, Ammonia/CO2 Chilling, Biomass, etc.", tbl_cell_bold)
        ],
        [
            Paragraph("<b>Hazardous &amp; Regulated Sectors</b><br/>(Often completely omitted)", tbl_cell),
            Paragraph("Lack of dedicated pages for ATEX Zone 1/2, DSEAR compliance, GAMP 5 pharma validation, or nuclear auxiliary systems.", tbl_cell),
            Paragraph("<b>Full Regulatory Dominance:</b> Dedicated landing pages highlighting MASK's ISO 9001/17020/17025 accreditations and SIL2/3 engineering.", tbl_cell_bold)
        ]
    ]
    comp_tbl = Table(comp_data, colWidths=[120, 184, 200])
    comp_tbl.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), c_primary),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, c_light]),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(comp_tbl)
    story.append(Spacer(1, 14))
    
    # ==========================================
    # SECTION 2: THE 100 INDUSTRY DIRECTORY
    # ==========================================
    story.append(Paragraph("2. The Master 100 B2B Industry Directory", h1_style))
    story.append(Paragraph(
        "The following 100 targeted verticals represent high-margin, capital-intensive manufacturing and infrastructure sectors. Each page will feature dedicated technical schematics, PLC platform pairings (Siemens, Rockwell, Schneider, Mitsubishi), statutory compliance codes, and actionable engineering CTAs.",
        body_style
    ))
    
    # 10 Clusters
    clusters = [
        (
            "Cluster 1: Food, Beverage & Fast-Moving Consumer Goods (12 Verticals)",
            [
                ("01. Dairy & Milk Processing", "Pasteurisation skid control, separator automation, automated CIP cycles", "EHEDG, 3-A Sanitary, BS EN 1672-2"),
                ("02. Brewing, Distilling & Spirits", "Brewhouse automated recipe management, fermentation temperature loops, ATEX milling", "DSEAR, ATEX Zone 2, BS 7671"),
                ("03. Industrial Bakery & Confectionery", "Continuous dough mixing, precision proofing, multi-zone oven temperature profiles", "EN 1672-2, ISO 13849-1 Cat 3"),
                ("04. Meat, Poultry & Seafood Processing", "Washdown automation, slicing line synchronization, blast freezer temperature logic", "IP69K, Stainless 316L, Machinery Directive"),
                ("05. Bottling, Canning & Liquid Filling", "High-speed servo indexing, flow meter feedback, neck-handling pneumatic logic", "PackML, OMAC Guidelines, CE/UKCA"),
                ("06. Snack Foods & Extrusion Lines", "Twin-screw extruder controls, oil fryer temperature interlocks, flavour seasoning drums", "BS EN 60204-1, PUWER 1998"),
                ("07. Commercial Packaging & Cartoning", "Delta robot pick-and-place, automated box erectors, integrated barcode vision check", "ISO 13849-1 PLe, IEC 62061"),
                ("08. End-of-Line Robotic Palletising", "Gantry and 6-axis palletising cells, stretch wrapper interlocks, light curtain muting", "EN ISO 10218-1/2, Cat 4 Safety"),
                ("09. Vertical Farming & Agritech", "Automated nutrient dosing, LED spectrum scheduling, closed-loop HVAC/CO2 regulation", "IP66, Low Voltage Directive"),
                ("10. Grain Storage & Animal Feed Milling", "Silo level telemetry, automated batch weighing, spark detection & explosion venting", "ATEX Dust St 1/2, DSEAR 2002"),
                ("11. Fresh Produce Grading & Sorting", "Optical camera inspection, weight grading lanes, gentle drop discharge conveyors", "CE/UKCA, BS 7671 18th Edition"),
                ("12. Edible Oils & Sauce Blending", "High-shear homogeniser control, load cell ingredient batching, jacketed kettle heating", "FDA 21 CFR Part 110, EHEDG")
            ]
        ),
        (
            "Cluster 2: Chemical, Petrochemical & Hazardous Process (10 Verticals)",
            [
                ("13. Specialty Chemicals & Batch Reactions", "Exothermic reactor temperature cascades, emergency quench valve interlocks, SCADA", "ATEX Directive, IECEx, SIL 2/3"),
                ("14. Paints, Inks & Industrial Coatings", "Explosion-proof mixer drives, high-viscosity media pumping, automatic colorant dosing", "ATEX Zone 1 Ex d/Ex e, DSEAR"),
                ("15. Plastics & Polymer Extrusion", "Extruder multi-zone PID heating, melt pressure safety shutoff, haul-off puller sync", "EN 1114-1, BS EN 60204-1"),
                ("16. Rubber Compounding & Vulcanisation", "Banbury internal mixer automation, hydraulic curing press cycle control, steam valves", "ISO 13849-1 Cat 4, PUWER"),
                ("17. Petrochemicals & Bulk Fuel Storage", "Fiscal custody transfer metering, overfill prevention systems, emergency shutdown (ESD)", "IEC 61508 / 61511, API 2350"),
                ("18. Industrial Gases & Cryogenics", "Cryogenic valve sequencing, pressure relief automation, ambient air vaporiser skid PLC", "ASME B31.3, EIGA Standards"),
                ("19. Adhesives, Resins & Sealants", "High-vacuum degassing chambers, automated catalyst dosing, dynamic inline mixing", "ATEX Zone 2, BS 7671"),
                ("20. Agrochemicals & Fertilizer Blending", "Corrosive chemical batching, bulk solids blender controls, scrubber fan telemetry", "Stainless 316L, DSEAR"),
                ("21. Hazardous Industrial Waste Neutralisation", "Automated acid/alkali dosing, redox measurement, continuous effluent discharge monitoring", "Environment Agency EPR, MCERTS"),
                ("22. Hydrogen Generation & Electrolysers", "High-pressure electrolyser stack monitoring, H2 leak interlocks, buffer storage telemetry", "ISO 22734, IECEx, ATEX Zone 1")
            ]
        ),
        (
            "Cluster 3: Energy, Utilities & Environmental Infrastructure (10 Verticals)",
            [
                ("23. Municipal Clean Water Treatment", "Rapid gravity filter backwash sequencing, chemical dosing pumps, telemetry outstations", "WIMES 3.01, BS 7671, NIS Directive"),
                ("24. Wastewater & Sewage Pumping Stations", "Variable frequency pump sequencing, ultrasonic well level telemetry, storm overflow logs", "WIMES, ATEX Zone 1 wet well"),
                ("25. Battery Energy Storage Systems (BESS)", "Battery container HVAC control, fire suppression interlocks, grid inverter synchronization", "NFPA 855, IEC 62933, G99 Grid"),
                ("26. Solar PV Utility Farms & Microgrids", "String inverter data acquisition, weather station solar tracking, MV switchgear trips", "G99 Grid Code, IEC 62446"),
                ("27. Biomass & Waste-to-Energy Plants", "Fuel feed screw conveyor sequencing, combustion grate modulation, boiler water level", "BS EN 12952, WID Directive"),
                ("28. Combined Heat & Power (CHP) Plants", "Engine telemetry, heat recovery boiler damper modulation, district heating distribution", "G99 / G100, UKCA / CE"),
                ("29. Nuclear Decommissioning Auxiliaries", "Remote manipulator motor control, glovebox negative pressure cascades, seismic panels", "BS EN 61508, NQA-1 Assurance"),
                ("30. Low Voltage (LV) Power Distribution", "Custom Form 4 Type 2/7 Motor Control Centres (MCCs), automatic transfer switches (ATS)", "BS EN 61439-1/2, BS 7671"),
                ("31. EV Fleet Depot Charging Hubs", "Dynamic grid load balancing, smart charger OCPP management, transformer monitoring", "IET Code of Practice EV, G99"),
                ("32. Seawater Desalination (RO Plants)", "High-pressure pump VFDs, energy recovery device sequencing, membrane flush cycles", "ISO 9001, IP66 Marine Stainless")
            ]
        ),
        (
            "Cluster 4: Automotive, Aerospace, Defense & Transport (10 Verticals)",
            [
                ("33. Automotive Tier 2/3 Component Press Lines", "Servo press automation, coil feeding lines, blank destacker synchronization, safety PLC", "ISO 13849-1 PLe, EN 692/693"),
                ("34. EV Battery Pack & Module Assembly", "Automated laser weld positioning, cell adhesive dispense robotics, EOL dielectric test", "ISO 13849 Cat 4, Cleanroom ISO 8"),
                ("35. Aerospace Test Rigs & Structural Dynos", "Multi-axis hydraulic actuator control, load cell data acquisition, high-speed strain log", "AS9100 Aligned, BS EN 60204-1"),
                ("36. Aircraft Ground Support Equipment (GSE)", "Hydraulic scissor lift maintenance trolleys, 400Hz frequency converter monitoring", "BS EN 1915, CAP 642 Airport"),
                ("37. Naval & Defense Marine Systems", "Mil-spec shock-mounted control consoles, weapon lift interlocks, damage control SCADA", "Def Stan 00-56, Lloyd's Naval"),
                ("38. Commercial Marine & Workboat Systems", "Engine room monitoring, propulsion telegraph integration, ballast water valve manifolds", "Lloyd's Register, DNV, MCA"),
                ("39. Rail Depots & Rolling Stock Maintenance", "Bogie drop table electro-hydraulics, traverser automation, train wash plant PLC", "Network Rail Standards, BS 7671"),
                ("40. Automated Guided Vehicles (AGVs) & AMRs", "Fleet traffic management, floor tag navigation sensors, obstacle laser scanner safety", "EN ISO 3691-4 Safety Standard"),
                ("41. Precision CNC Machine Tending", "Robotic arm CNC door integration, pneumatic gripper air-check, chip conveyor control", "ISO 10218-2, CE/UKCA"),
                ("42. Carbon Fibre & Composite Autoclaves", "Precision ramp-soak thermal profiles, vacuum bag pressure monitoring, cycle recipe log", "AMS 2750 Pyrometry, Nadcap")
            ]
        ),
        (
            "Cluster 5: Life Sciences, Pharmaceuticals & Medical Tech (10 Verticals)",
            [
                ("43. Pharmaceutical Formulation & Blending", "Sanitary batch reactor control, CIP/SIP sequence automation, electronic batch records", "GAMP 5, 21 CFR Part 11, cGMP"),
                ("44. Cleanroom HVAC & Pressure Cascades", "Multi-zone air handler modulation, HEPA filter differential pressure, room lockouts", "ISO 14644-1, EU GMP Annex 1"),
                ("45. Medical Device Assembly Automation", "Ultrasonic plastic welding, catheter catheter forming, automated syringe siliconisation", "ISO 13485, FDA 21 CFR Part 820"),
                ("46. Bioreactors & Fermentation Skids", "DO2, pH, impeller agitation cascade, automated nutrient feed, sterile valve blocks", "GAMP 5 Category 4/5, ASME BPE"),
                ("47. Active Pharmaceutical Ingredients (API)", "Corrosive solvent distillation columns, filter dryer automation, nitrogen blanket control", "ATEX Zone 1/2, 21 CFR Part 11"),
                ("48. Sterile Vial Filling & Lyophilisation", "Restricted Access Barrier Systems (RABS), peristaltic fill pumps, freeze dryer PLC", "EU GMP Annex 1, cGMP"),
                ("49. Diagnostic Test Kit Packaging", "Lateral flow strip reel feed, automated cassette assembly, serialization datamatrix", "ISO 13485, GS1 Serialization"),
                ("50. Hospital Clinical Waste Sterilisation", "High-temperature shredder autoclaves, effluent quarantine hold tanks, bio-seal valves", "HTM 07-01, Pressure Systems PSSR"),
                ("51. Ophthalmic & Contact Lens Manufacturing", "Mould curing UV conveyor, automated lens demoulding, saline hydration carousel", "ISO 13485, Cleanroom Class 7"),
                ("52. Blood Fractionation & Plasma Cold Storage", "Sub-zero cold room PLC, dual redundant refrigeration switchover, remote SMS telemetry", "MHRA Blood Directives, cGMP")
            ]
        ),
        (
            "Cluster 6: Heavy Materials, Metals & Mining (10 Verticals)",
            [
                ("53. Steel & Iron Foundries", "Induction furnace melt controls, continuous billet caster, overhead crane interlocks", "BS EN 60204-1, ISO 13849"),
                ("54. Aluminium Extrusion Plants", "Billet pre-heat furnace control, 3000-tonne hydraulic press sequencing, puller sync", "EN 12437, BS 7671"),
                ("55. Quarrying & Aggregate Crushing", "Jaw/cone crusher vibration monitor, heavy belt feeder sequencing, dust suppression", "Quarries Regulations 1999"),
                ("56. Ready-Mix Concrete & Mortar Batching", "Aggregate weigh hopper load cells, cement screw conveyor PLC, moisture sensor comp", "EN 206, BS 8500"),
                ("57. Asphalt & Bitumen Coating Plants", "Continuous dryer drum burner modulation, hot aggregate elevator, bitumen weigh pot", "DSEAR, Environmental Permitting"),
                ("58. Glass Container Forming & Forehearths", "Precision gas/air ratio forehearth heating, IS machine gob distributor synchronization", "BS EN 60204-1, High Temp"),
                ("59. Brick, Tile & Structural Ceramic Kilns", "Tunnel kiln car pusher hydraulics, continuous burner sequencing, draft damper loops", "EN 746-2 Industrial Thermoprocess"),
                ("60. Metal Recycling & Hydraulic Scrap Balers", "500-bar hydraulic manifold logic, scrap shear safety interlocks, auto bale eject", "ISO 13849-1 Cat 4, PUWER"),
                ("61. Industrial Plating & Surface Treatment", "Automated overhead transporter hoists, flight bar dip tank timer loops, rectifier bus", "IP66 Corrosive, BS 7671"),
                ("62. Mining Mineral Beneficiation Skids", "Flotation cell agitator control, cyclone pump density loop, tailings thickener rake", "IEC 61850 / Modbus, Heavy Duty")
            ]
        ),
        (
            "Cluster 7: Logistics, Warehousing & Material Handling (10 Verticals)",
            [
                ("63. Automated Parcel & Courier Sortation Hubs", "High-speed cross-belt sorters, barcode camera trigger gates, destination diverters", "EN 619 Conveyor Safety, CE/UKCA"),
                ("64. Automated Storage & Retrieval (ASRS)", "Twin-mast crane servo positioning, pallet shuttle tele-forks, warehouse rack interlocks", "BS EN 528 Rail Dependent Storage"),
                ("65. Airport Baggage Handling Systems (BHS)", "100% in-line explosive detection conveyor tracking, carousels, tray diverters", "IATA Baggage Standards, CAP 670"),
                ("66. Cold Storage Distribution Hubs", "-25C rated low-temperature PLC hardware, high-speed insulated spiral door interlocks", "EN 378 Refrigeration Safety"),
                ("67. Pallet & Case Conveyor Networks", "Zero Pressure Accumulation (ZPA) roller zones, pneumatic pop-up transfer tables", "BS EN 60204-1, ISO 13849"),
                ("68. E-Commerce Goods-to-Person Automation", "Mobile rack AMR fleet integration, pick-to-light put walls, automated packing lines", "EN ISO 3691-4, CE/UKCA"),
                ("69. Bulk Port Terminals & Ship Unloaders", "Ship hold clamshell crane control, traveling tripper car conveyors, belt weighers", "IP67 Marine, Lloyd's Standards"),
                ("70. Electrified Overhead Monorails (EMS)", "Overhead carrier positioning, contact rail power pickup, carrier collision avoidance", "EN 619, Cat 3 Safety"),
                ("71. Intermodal Rail Freight Terminals", "Gantry crane spreader twistlock control, container tracking SCADA, weigh-in-motion", "Network Rail / DfT Directives"),
                ("72. Supermarket Automated FMCG Depots", "Mixed-case automated palletising robotics, high-speed tote sortation loops", "ISO 13849-1 PLe, PackML")
            ]
        ),
        (
            "Cluster 8: Paper, Packaging, Print & Converting (8 Verticals)",
            [
                ("73. Corrugated Box Board Manufacturing", "Corrugator wet-end steam heating, knife cut-off synchronization, stacker drop tables", "BS EN 1010 Printing/Paper"),
                ("74. Paper & Pulp Mills", "Headbox slice lip precision actuators, wire section drainage, calender roll web tension", "BS EN 1034 Pulp & Paper Safety"),
                ("75. Flexographic & Rotogravure Printing", "Multi-color print cylinder servo electronic gearing, stroboscopic inspection trigger", "ATEX Zone 1/2 Solvent Inks"),
                ("76. Flexible Packaging Slitting & Rewinding", "Dual differential rewind shaft tension loops, ultrasonic edge guide web steering", "BS EN 1010-1/2, CE/UKCA"),
                ("77. High-Speed Carton Die-Cutting", "Servo gripper bar feed, optical sheet register, automated blank stripping stations", "ISO 13849-1 Cat 4, EN 1010"),
                ("78. Industrial Label Printing & Application", "Rotary magnetic die stations, servo label wipe-down heads, print engine interface", "PackML, BS 7671"),
                ("79. Commercial Bookbinding & Stitching", "Multi-pocket gatherer chain timing, inline saddle stitcher wire feed, three-knife trim", "EN 1010 Machinery Safety"),
                ("80. Paper Bag & Heavy Sack Converting", "Pneumatic sack tube formation, valve bottom folding cylinders, hot-melt glue control", "CE / UKCA Marking")
            ]
        ),
        (
            "Cluster 9: Building Services, HVAC & Critical Facilities (10 Verticals)",
            [
                ("81. Data Centre Chiller & Cooling Plants", "N+1 redundant PLC hot-standby, chilled water loop differential pressure, cooling tower", "Uptime Institute Tier III/IV"),
                ("82. Data Centre Emergency Power & ATS", "Multi-generator auto-synchronization, load shed sequencing, bypass breaker logic", "BS EN 61439, IEEE 1547"),
                ("83. Commercial BMS & Central HVAC Hubs", "Air Handling Unit (AHU) enthalpy economisers, variable air volume (VAV), Trend/BACnet", "BREEAM, Part L Building Regs"),
                ("84. Industrial Ammonia & CO2 Refrigeration", "Twin-screw compressor slide valve positioning, liquid receiver ammonia leak shutoff", "BS EN 378, DSEAR, Pressure PSSR"),
                ("85. Cleanroom Bio-Containment Isolators", "Negative pressure HEPA airflow interlocks, hydrogen peroxide vaporisation (VHP) cycles", "ISO 14644, ACDP Guidelines"),
                ("86. Road & Rail Tunnel Emergency Ventilation", "Reversible jet fan staging, CO/NO2 sensor telemetry, fire emergency smoke extraction", "BS 7974, NFPA 502 Tunnel Safety"),
                ("87. Industrial Fire Sprinkler & Deluge Panels", "Dual diesel/electric fire pump controllers, jockey pump start/stop, alarm panel relays", "BS EN 12845, LPCB Approved"),
                ("88. Industrial Steam Boiler & Steam Plants", "Modulating feedwater level probes, continuous burner TDS blowdown, flame safeguard", "BS EN 12953, SAFed BG01"),
                ("89. Commercial Wastewater Lift Stations", "Macerator pump auto-reverse logic, dual float switch fail-safes, GSM SMS alarm dials", "BS EN 12056, Building Regs"),
                ("90. Industrial Fume Scrubbers & Bio-Filters", "Chemical scrub liquid circulation loop, differential packed bed pressure, exhaust fans", "Environment Agency EPR, ATEX")
            ]
        ),
        (
            "Cluster 10: Specialized OEM Machinery & Engineering Niches (10 Verticals)",
            [
                ("91. Turnkey OEM Machinery Builders", "White-label control engineering partnerships, modular panel design, global field commissioning", "BS EN 60204-1, CE/UKCA/UL 508A"),
                ("92. Aerospace & Automotive Dyno Test Rigs", "Eddy-current dynamometer speed/torque PID control, CANbus/EtherCAT telemetry logging", "High Speed DAQ, ISO 17025"),
                ("93. Heat Treatment & Industrial Furnaces", "Nadcap pyrometry compliance, carburising furnace gas atmosphere control, quench tank", "AMS 2750G, CQI-9 Automotive"),
                ("94. Hydraulic Power Units (HPU) & Manifolds", "Proportional servo valve positioning, oil accumulator safety dump valves, temp switch", "BS EN ISO 4413 Hydraulics"),
                ("95. Ultrasonic Industrial Degreasing Tanks", "Multi-stage basket hoist immersion, solvent recovery chiller coil, ultrasonics frequency", "DSEAR / ATEX Solvent Degrease"),
                ("96. Industrial High-Shear Blending Skids", "Sanitary top-drive impeller speed loops, jacketed thermal heating, automated drain valve", "EHEDG, ASME BPE Standards"),
                ("97. Dust Extraction & Baghouse Pulse Jet", "Differential pressure pulse-jet solenoid pulsing, rotary airlock valve, spark quench", "ATEX Dust Explosion, DSEAR"),
                ("98. Robotic Arc Welding & Plasma Workcells", "6-axis robot weld arc tracking, rotary turn-tilt positioner sync, fume extraction gate", "BS EN ISO 13849, BS EN 15614"),
                ("99. Automated Parts Washing & Passivation", "Acid passivation chemical recirculation, DI water rinse conductivity monitoring, dry oven", "ASTM A967, Medical / Aero"),
                ("100. Nuclear & Hazardous Glovebox Automation", "Hermetic seal pressure regulation, automated transfer airlocks, radioactive shielding", "Def Stan, ISO 10648 Containment")
            ]
        )
    ]
    
    for cluster_title, items in clusters:
        story.append(Paragraph(cluster_title, h2_style))
        tbl_data = [
            [
                Paragraph("Target Industry Vertical", tbl_header),
                Paragraph("Primary Automation &amp; Panel Engineering Scope", tbl_header),
                Paragraph("Core UK / Global Standards", tbl_header)
            ]
        ]
        for name, scope, stds in items:
            tbl_data.append([
                Paragraph(f"<b>{name}</b>", tbl_cell),
                Paragraph(scope, tbl_cell),
                Paragraph(f"<font color='#0D9488'>{stds}</font>", tbl_cell)
            ])
            
        cluster_table = Table(tbl_data, colWidths=[130, 244, 130])
        cluster_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), c_secondary),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('GRID', (0, 0), (-1, -1), 0.5, c_border),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, c_light]),
            ('TOPPADDING', (0, 0), (-1, -1), 4),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
            ('LEFTPADDING', (0, 0), (-1, -1), 5),
            ('RIGHTPADDING', (0, 0), (-1, -1), 5),
        ]))
        story.append(cluster_table)
        story.append(Spacer(1, 8))
        
    story.append(Spacer(1, 10))
    
    # ==========================================
    # SECTION 3: PHASED ACTION PLAN
    # ==========================================
    story.append(Paragraph("3. Strategic Phased Implementation Action Plan", h1_style))
    story.append(Paragraph(
        "To ensure sustainable execution without diluting engineering focus, the 100 verticals will be released in five structured phases. Each phase will be paired with internal link silos, automated Schema.org metadata, and Google Search Console indexing tracking.",
        body_style
    ))
    
    phases_data = [
        [
            Paragraph("Phase / Release", tbl_header),
            Paragraph("Target Sectors", tbl_header),
            Paragraph("Strategic Rationale &amp; Commercial ROI", tbl_header)
        ],
        [
            Paragraph("<b>Phase 1<br/>(Immediate: Month 1)</b><br/><font color='#0D9488'>Top 15 Quick Wins</font>", tbl_cell),
            Paragraph("Brewery/Distilling, Dairy Processing, Industrial Bakery, BESS Battery Storage, Clean Water Pumping, Automotive Tier 2/3, EV Batteries, Data Centre Chillers, Chemical Batch Skids, Packaging/Palletising.", tbl_cell),
            Paragraph("Immediate capture of highest-volume UK search queries with zero direct competitor landing page competition. Generates instant commercial enquiries.", tbl_cell)
        ],
        [
            Paragraph("<b>Phase 2<br/>(Month 2)</b><br/><font color='#0284C7'>Hazardous &amp; Regulated</font>", tbl_cell),
            Paragraph("Specialty Chemicals, Paints/Coatings, Plastics Extrusion, Pharmaceutical Formulation, Cleanrooms, Medical Devices, Industrial Ammonia Refrigeration, Hydrogen Generation.", tbl_cell),
            Paragraph("Positions MASK as the authoritative UK specialist for ATEX, DSEAR, and GAMP 5 environments where panel contract values regularly exceed 100k GBP.", tbl_cell)
        ],
        [
            Paragraph("<b>Phase 3<br/>(Month 3)</b><br/><font color='#0284C7'>Infrastructure &amp; Logistics</font>", tbl_cell),
            Paragraph("Parcel Sortation Hubs, ASRS Warehouse Cranes, Airport Baggage GSE, Municipal Sewage Lift Stations, Solar PV Microgrids, District Heating CHP, Rail Depot Maintenance.", tbl_cell),
            Paragraph("Targets public sector and multi-site logistics operators with ongoing preventative maintenance and telemetry SLA contracts.", tbl_cell)
        ],
        [
            Paragraph("<b>Phase 4<br/>(Month 4)</b><br/><font color='#0284C7'>Heavy Materials &amp; OEM</font>", tbl_cell),
            Paragraph("Steel &amp; Foundries, Quarrying/Crushers, Concrete Batching, Asphalt Drum Plants, Turnkey OEM Machine Partnerships, Heat Treatment Dyno Test Rigs, Hydraulic HPUs.", tbl_cell),
            Paragraph("Secures high-capacity OEM machinery partnerships that deliver recurring control panel manufacturing volume year after year.", tbl_cell)
        ],
        [
            Paragraph("<b>Phase 5<br/>(Month 5)</b><br/><font color='#0D9488'>Global &amp; Specialized</font>", tbl_cell),
            Paragraph("Seawater Desalination (RO), Port Cargo Cranes, Offshore FPSO Systems, Converting Presses, Bio-Containment Gloveboxes, Nuclear Decommissioning Rigs.", tbl_cell),
            Paragraph("Captures high-ticket international export enquiries across the UAE/Middle East, North America, and European manufacturing hubs.", tbl_cell)
        ]
    ]
    phases_tbl = Table(phases_data, colWidths=[110, 194, 200])
    phases_tbl.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), c_primary),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, c_light]),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(phases_tbl)
    story.append(Spacer(1, 14))
    
    # ==========================================
    # SECTION 4: TECHNICAL ARCHITECTURE
    # ==========================================
    story.append(Paragraph("4. Technical Architecture: Scalable Hub &amp; Spoke Engine", h1_style))
    story.append(Paragraph(
        "To ensure the website remains lightning-fast, maintainable, and completely resistant to Google thin-content penalties, the 100 pages will be engineered using a programmatic Next.js architecture:",
        body_style
    ))
    
    tech_points = [
        "<b>Programmatic Data Schemas:</b> Rather than duplicating code across 100 individual folders, pages will be rendered from a centralized TypeScript data dictionary (`src/data/industry-sectors.ts`), ensuring single-point styling and instant global updates.",
        "<b>Zero Web Bloat:</b> All 100 pages are statically generated at build time (`output: 'export'`) in Next.js 16 Turbopack, maintaining 100/100 Google Lighthouse performance scores and sub-50ms TTFB on Cloudflare's global edge network.",
        "<b>Automatic Rich Schema Generation:</b> Every page automatically renders synchronized `Service`, `BreadcrumbList`, and `FAQPage` JSON-LD schemas incorporating MASK's official Cullompton NAP and tri-certified credentials (ISO 9001, 17020, 17025).",
        "<b>Bi-Directional Internal Linking:</b> Every sector page cross-links directly to relevant PLC platforms (Siemens, Rockwell, Schneider, Mitsubishi) and matching Case Studies, creating an inescapable semantic web for Google crawlers."
    ]
    for pt in tech_points:
        bullet_tbl = Table([[Paragraph("&bull;", tbl_cell_bold), Paragraph(pt, body_style)]], colWidths=[15, 489])
        bullet_tbl.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('TOPPADDING', (0, 0), (-1, -1), 1),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 1),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ]))
        story.append(bullet_tbl)
        
    story.append(Spacer(1, 12))
    
    # ==========================================
    # SIGN-OFF BLOCK
    # ==========================================
    sign_data = [
        [
            Paragraph("<b>Prepared by:</b> Daloar (Lead Digital &amp; Technical Growth Consultant)", body_style),
            Paragraph("<b>Presented to:</b> Adam Halsall (Director, MASK Control Systems Ltd)", body_style)
        ],
        [
            Paragraph("<b>Company:</b> MASK Control Systems Ltd (Devon, UK)", body_style),
            Paragraph("<b>Action Status:</b> Phase 1 Ready for Implementation", body_style)
        ]
    ]
    sign_tbl = Table(sign_data, colWidths=[252, 252])
    sign_tbl.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#F1F5F9')),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(sign_tbl)
    
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Successfully generated PDF: {filename}")

if __name__ == '__main__':
    build_pdf()
