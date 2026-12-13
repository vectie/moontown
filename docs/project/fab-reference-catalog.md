# MoonTown fab picture references

Public equipment references for the walkable Three.js fab and its MoonMold layouts. This is a fictional line with equipment from several manufacturers. Dimensions, equipment placement, enlarged wafer details, and motion timing are chosen for the walkthrough. The linked illustrations and photos belong to their publishers.

## 2026-12-02 model and workshop review

The current [equipment fidelity ranking](equipment-manufacturing-review.md) compares each model with the reference machine. The historical scores below record **clarity / correctness** out of five for the walkthrough and the workshops. A 4 for clarity means the default camera or the named mechanical chapter shows the action, its moving part and the point of contact or transfer. A 4 for correctness means the simulation follows the public mechanism and the checked parts, paths and handoffs behave consistently at the model's scale. Workshop scores also cover the same serial through assembly, a product-specific simulated test and release.

| Equipment | Product model | Workshop | Review evidence |
| --- | --- | --- | --- |
| ST-01 · Overhead carrier | 4 / 4 | 4 / 4 | Drive, belt and jaws open separately. All four wheels meet the trial and installed rails. Both jaws contact the first FOUP flange before the lift. |
| DP-02 · Deposition | 4 / 4 | 4 / 4 | A single wafer passes the load lock and indexes across fixed heads. The test exposes the center and edge gas paths and the film on the tracked wafer. |
| LI-03 · EUV scanner | 4 / 4 | 4 / 4 | The collector, relay, six mirrors and exposure slit are visible at the alignment station. The two wafer tables exchange along separate paths. |
| ET-04 · Plasma etch | 4 / 4 | 4 / 4 | The plasma gap, exposed film and throttle-to-pump exhaust are visible together. The simulated acceptance checks film removal and exhaust continuity. |
| IN-05 · Optical metrology | 4 / 4 | 4 / 4 | The reflected alignment image, wafer grating and sampling paths can be inspected. The main beam appears after focus verification. |
| TE-06 · Wafer prober | 4 / 4 | 4 / 4 | The guide pins, cams and spring contacts seat before the signal reaches the wafer. A displaced wafer pad makes the simulated joint test fail. |
| WC-07 · Single-wafer cleaner | 4 / 4 | 4 / 4 | Liquid and mist use separate routes. The test shows spray impact, waste discharge and exhaust while the wafer spins. |
| CT-08 · Coating and developing track | 4 / 4 | 4 / 4 | The top-down view shows the two sides of the rinse front. The same wafer reaches the actual develop chuck position. Moving that position makes release fail. |
| IM-09 · Ion implanter | 4 / 4 | 4 / 4 | The analyzing magnet, correction and post-deceleration paths are visible in successive chapters. The fixture shows the selected beam at the wafer and the rejected neutral branch. |
| CP-10 · CMP | 4 / 4 | 4 / 4 | The model follows one wafer from the platen to opposed brushes. Brush rollers, edge rollers and liquid feeds are separately visible. |
| PK-11 · Dicer and die bonder | 4 / 4 | 4 / 4 | The model checks blade clearance before cutting and shows wet cuts. The die stays with the nozzle as it moves between the ejector and substrate. |
| FT-12 · Packaged-device tester | 4 / 4 | 4 / 4 | The test card connects with the socket. Devices reach separate trays based on their responses. Changing the passing sample's response stops release. |

The separate wafer fab walkthrough also scores **4 / 4**. The tracking pin, destination station and path are derived from the selected simulated batch. The carrier route follows the overhead rail, and packages travel on the separate tray conveyor after packaging. The scanner's dual-stage view includes incoming light and both wafer stages on desktop and mobile. The teaching itinerary groups process steps and omits intermediate package finishing. [Daifuku carrier system](https://www.daifuku.com/solution/cleanroom/) · [ASML EUV scanner and dual stages](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3600d)

Public drawings and product pages establish the mechanisms and external layout. The factory fixtures, timings and test values are illustrative. Engineering-grade evaluation would require dimensioned data and measured traces for a specific machine and manufacturing line.

## Equipment

| Station | Manufacturer pictures and drawings | What to look for in MoonTown |
| --- | --- | --- |
| ST-01 · Receiving and stocker | [Daifuku overhead carrier in service](https://www.daifuku.com/daifuku-square/assets/images/article/000999/innovation09_img002.jpg), [Daifuku cleanroom transport and storage](https://www.daifuku.com/solution/cleanroom/), [Samsung fab automation](https://semiconductor.samsung.com/foundry/manufacturing/fab-automation/) | Light trolley fairings, belt hoist, ribbed FOUPs, and a stocker lift with separately visible guide rails and shelf bays. |
| DP-02 · Film deposition | [Lam VECTOR chamber photo](https://www.lamresearch.com/content/dam/lamresearch/2017/09/VECTOR_Products_1920x600.jpg), [VECTOR family](https://www.lamresearch.com/product/vector-product-family/) | Circular process modules behind a transfer enclosure. The cutaway shows a gas-distribution plate and a film growing on the wafer. The scene uses two simplified modules. |
| LI-03 · EUV scanner | [ASML NXE:3400C](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c), [ASML EUV system images and cutaway](https://www.asml.com/en/products/euv-lithography-systems), [ASML light-path animation](https://www.youtube.com/watch?v=aR-4AH6n_w8) | Scanner enclosure, tin droplet source, collector, reflective reticle path and the two wafer stages. The purple beam makes the normally invisible light path legible. |
| ET-04 · Plasma etch | [Lam Kiyo process-module photo](https://www.lamresearch.com/content/dam/lamresearch/2017/09/Kiyo_Products_1920x600.jpg), [Kiyo family](https://www.lamresearch.com/product/kiyo-product-family/) | Raised chamber and electrode assembly, edge ring and separate service cabinet. The cutaway includes a magnified view of pattern transfer. |
| IN-05 · Optical metrology | [ASML YieldStar 1385 product image](https://edge.sitecorecloud.io/asmlnetherlaaea-asmlcom-prd-5369/media/project/asmlcom/asmlcom/asml/images/products/metrology-and-inspection/yieldstar-1385h.png?mw=1200), [YieldStar 1385](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385) | Tall pale housing, recessed dark loading bay and amber FOUP. The optical head and illuminated measurement spot are a simplified reconstruction. |
| TE-06 · Wafer probing | [TEL Prexa product and wafer pictures](https://www.tel.com/product/prexa.html), [close-up of the wafer on the stage](https://www.tel.com/product/pv8va20000001kxt-img/pv8va20000001ky6.jpg) | Low test head and round chuck on a positioning stage. The probe card and electrical readout are enlarged for inspection. |
| WC-07 · Single-wafer clean | [TEL CELLESTA in the fab](https://www.tel.com/product/pv8va20000001ci7-img/pv8va20000001ck0.jpg), [CELLESTA variants](https://www.tel.com/product/cellesta.html) | Blue service doors, separate loading shelves and spin-clean cups. The spray and rinse are simplified animations. |
| CT-08 · Coat/develop track | [TEL LITHIUS front](https://www.tel.com/product/pv8va20000001boh-img/pro-mv_3.jpg), [LITHIUS three-quarter view](https://www.tel.com/product/pv8va20000001boh-img/pv8va20000001bqw.jpg), [LITHIUS family](https://www.tel.com/product/lithius.html) | Tiered modules, load ports and dark service panels. The mode explainer follows spin coating, the bake plate and develop. |
| IM-09 · Ion implant | [Applied Materials VIISta 900 3D](https://www.appliedmaterials.com/us/en/product-library/viista-900-3d.html), [Applied Materials ion implant overview](https://www.appliedmaterials.com/content/applied-materials/us/en/semiconductor/products/processes/implant) | Separated source cabinet and wafer end station. The flanged beamline and mass-selection magnet illustrate the function, with routing chosen for readability. |
| CP-10 · CMP | [Applied Materials Opta CMP](https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html), [Applied Materials CMP illustration in the master class, page 31](https://ir.appliedmaterials.com/static-files/109fae11-37aa-4eb4-993a-f82f880dfc3b#page=31), [CMP process reference](https://www.appliedmaterials.com/in/en/semiconductor/products/shape/cmp.html) | A moving carrier head over a grooved pad, slurry arm, conditioning arm and a physically separated rinse bay. |
| PK-11 · Dicing and die attach | [DISCO DFD6363 exterior and spindle views](https://www.disco.co.jp/eg/products/dicer/dfd6363.html), [DISCO spindle close-up](https://www.disco.co.jp/eg/products/dicer/img/dfd6363_1.jpg), [DISCO tape frames](https://www-hq.disco.co.jp/eg/products/related/tapeframe.html), [ASMPT AD830Plus bonder](https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/) | Two separate enclosures, a spindle and blade over a blue tape frame, then a die pickup head and attach stage. The teaching route skips intermediate package finishing before tray transfer. |
| FT-12 · Packaged-device test | [Advantest V93000 tester and test instruments](https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/), [M4871 handler data sheet](https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=1) | Independent tester electronics, signal connections to the socket, and input/output trays with a pick-and-place handler. |

## Building and material flow

- Intel's cross-sections locate the cleanroom over a subfab, with a fan deck above. MoonTown shows all four levels, including a separate utility level, distributed ceiling lights, floor return grilles and overhead rail supports. [Building layout](https://virtualmuseum.intel.com/fabtour/building-layout-contruction.html) · [Cleanroom](https://virtualmuseum.intel.com/fabtour/cleanroom.html)
- Air, exhaust, ultra-pure water, drain and electrical paths can be traced separately. The walkthrough uses distinct illustrative paths for each system. [Airflow cross-section](https://virtualmuseum.intel.com/fabtour/airflow.html) · [Electrical distribution](https://virtualmuseum.intel.com/fabtour/electricity.html)
- The overhead rail carries sealed FOUPs through wafer processing. Finished packages switch to a separate tray conveyor. The route revisits several bays to show how the same tool family can serve different steps. [Daifuku transport photo and case study](https://www.daifuku.com/daifuku-square/article/000999/)

## Machine-by-machine rebuild

Each flow below follows the three chapters in the cutaway. Equipment links document observable hardware. Theoretical sources document how it works. Dimensions, internal packaging, signal colors and animation timing are illustrative wherever the manufacturer does not publish them.

### Inspectable assemblies across the line

Use **机械总成** to isolate an assembly and focus its active stage. **整机** restores the full cutaway. In the browser, fittings follow the moving hardware where the table, rotor, shuttle, actuator or head already has an animation. The totals shown in the viewer count rendered part instances, including individual pipe segments and fasteners. They describe the simulation and are independent of the manufacturers' parts lists.

| Machine | Selectable assemblies | Public basis |
| --- | --- | --- |
| ST-01 receiving | Receiving and hoist, lift guides and carriage, telescoping fork, storage and sensors | [Daifuku cleanroom storage and transport](https://www.daifuku.com/solution/cleanroom/) |
| DP-02 deposition | Load lock, indexing table, four gas distribution heads, chamber services | [Lam VECTOR chamber](https://www.lamresearch.com/product/vector-product-family/) |
| LI-03 lithography | Ten [NXE mechanical assemblies](#mechanical-assemblies) | [ASML NXE:3400C](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c) |
| ET-04 etch | Slit transfer, plasma/RF hardware, electrostatic chuck, vacuum and gas | [Lam Kiyo chamber and chuck](https://www.lamresearch.com/product/kiyo-product-family/) |
| IN-05 metrology | Load and isolation platform, positioning table, optics and receivers, signal electronics | [ASML YieldStar 1385](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385) |
| TE-06 wafer probe | Wafer positioner, probe card, test electronics, loader | [TEL Prexa](https://www.tel.com/product/prexa.html), [Advantest testing glossary](https://www.advantest.com/en/investors/ir-library/glossary/) |
| WC-07 cleaning | Spin cup and drive, moving spray arm, rinse and drain, wet-process valves | [TEL CELLESTA](https://www.tel.com/product/cellesta.html) |
| CT-08 coat/develop | Transfer shuttle, coat bowl and dispense lines, bake stack, develop and waste | [TEL LITHIUS](https://www.tel.com/product/lithius.html) |
| IM-09 implant | Source and extraction, analyzer magnets, wafer end station, vacuum | [Applied Materials VIISta](https://www.appliedmaterials.com/us/en/product-library/viista-900-3d.html), [Axcelis beamline schematic, figure 2](https://www.axcelis.com/wp-content/uploads/2019/03/Major-Innovations-in-Beamline-Design.pdf#page=3) |
| CP-10 CMP | Rotating carrier head, platen, conditioner and slurry, dual scrub rollers | [Applied Materials CMP](https://www.appliedmaterials.com/in/en/semiconductor/products/shape/cmp.html), [Post-CMP scrubber drawings](https://patents.google.com/patent/US7685667B2/en) |
| PK-11 dicing and bonding | Travelling table and clamps, opposed spindles, die attach head, drain and vacuum | [DISCO DFD6363](https://www.disco.co.jp/eg/products/dicer/dfd6363.html), [ASMPT AD830Plus](https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/) |
| FT-12 final test | Three tray positions, traversing handler, socket and interface, ATE rack | [Advantest V93000](https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/) |

MoonMold gets independent static placements for the four assemblies of each machine. The scanner assemblies use individual files. Every file shares the factory's coordinate system.

### ST-01 · Receiving and stocker

- **Evidence.** Daifuku shows an overhead hoist moving sealed wafer carriers in a cleanroom and describes separate automated storage. This supports the carrier and handoff topology. [Hoist photo](https://www.daifuku.com/daifuku-square/assets/images/article/000999/innovation09_img002.jpg) · [Storage and transport](https://www.daifuku.com/solution/cleanroom/)
- **Rebuild.** `Carrier handoff → vertical lift → lateral fork and shelf`. The mast, lift carriage, telescoping fork and carrier are separate objects. The carriage stays on its guides during shelf placement, the fork retracts and the carrier stays at the addressed slot. The mast and fork are representative mechanisms for a stocker instead of a dimensional model of a specific Daifuku unit.

### DP-02 · Film deposition

- **Evidence.** The VECTOR photograph shows circular pockets in a shared module. The VECTOR Extreme announcement describes up to three sequential modules and twelve deposition stations. That supports showing one representative four-position module. [Chamber photograph](https://www.lamresearch.com/content/dam/lamresearch/2017/09/VECTOR_Products_1920x600.jpg) · [VECTOR architecture](https://newsroom.lamresearch.com/2007-07-16-Novellus-Systems-Sets-New-Industry-Benchmark-for-PECVD-Throughput-with-VECTOR-Extreme)
- **Rebuild.** `Transfer buffer → four indexed stations → exit`. One fixture indexes clockwise beneath four fixed gas-distribution heads. The wafer enters through a side isolation gate and the film becomes visible during the deposition chapter. The piecewise rotation makes the dwell and index actions distinct. Plasma glow, wafer thickness, station spacing and timing are enlarged or slowed for the viewer.

### LI-03 · EUV scanner

- **Evidence.** ASML documents tin droplets and two laser pulses, imaging with reflective mirrors, and the NXE scanner's exposure and measurement stages. Its public open-machine image establishes the major compartments. [NXE:3400C](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c) · [Light source](https://www.asml.com/en/technology/lithography-principles/light-and-lasers) · [Light-path diagram and system imagery](https://www.asml.com/en/products/euv-lithography-systems)
- **Rebuild.** `Laser delivery → droplet and collector → illuminator, reticle and projection → exposure slit`. The source vignette shows its supply duct and collector backing, while the scanner stage chapter adds alignment marks to the second wafer. The pulse and reflective path stay separate from the stage drive. The mirrors illustrate optical topology, with illustrative geometry and individual reflection angles.

#### Mechanical assemblies

ASML and TNO-ESI's annotated cutaway gives a scale of about 100,000 parts and highlights the density of bolts, cables and sensors. It also shows wafer handling on the left, the central optical path, the dense top and right service wiring, and the lower machine compartments. The public material gives subsystem relationships and some visible mounting details. MoonTown uses those relationships to make each group inspectable with the existing animation. Hardware counts in the viewer refer to modeled mesh instances, with tubing segments counted separately. They are independent of the manufacturer part count. [ASML and TNO-ESI annotated cutaway, PDF page 3](https://a.storyblok.com/f/74249/x/52e563b935/p3-jvschoubroeck-tnagele_asml-esi.pdf?cv=1761230056683#page=3)

| Assembly | What the model shows | Design evidence |
| --- | --- | --- |
| Frame and isolation | Base rails, reinforced joints, mounts and access panels | [Annotated machine cutaway](https://a.storyblok.com/f/74249/x/52e563b935/p3-jvschoubroeck-tnagele_asml-esi.pdf?cv=1761230056683#page=3), [ASML mechanics](https://www.asml.com/technology/lithography-principles/mechanics-and-mechatronics) |
| Wafer handling | Load port, exchange chamber, robot upper drive, wrist and grippers | [ASML wafer handling](https://www.asml.com/technology/lithography-principles/mechanics-and-mechatronics) |
| Reticle handling and scan stage | Upper transfer guide and mounting hardware on the moving reticle frame | [ASML NXE:3400C](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c) |
| Illumination | Mirror brackets and local harnesses between the collector and reticle | [ZEISS EUV optics](https://www.zeiss.com/semiconductor-manufacturing-technology/inspiring-technology/euv-lithography.html) |
| Projection | Six schematic mirror mounts between the reticle and wafer, with individual braces and local routing | [ZEISS EUV optics](https://www.zeiss.com/semiconductor-manufacturing-technology/inspiring-technology/euv-lithography.html) |
| Dual stage and metrology | Shared platform and alignment frame with details attached to two moving wafer tables | [ASML dual-stage mechanics](https://www.asml.com/technology/lithography-principles/mechanics-and-mechatronics) |
| Laser and tin source | Source chamber junctions, collector support, droplet generator and beam-delivery fittings | [ASML light source](https://www.asml.com/en/technology/lithography-principles/light-and-lasers), [TRUMPF drive laser](https://www.trumpf.com/en_US/solutions/applications/euv-lithography/euv-drive-laser/) |
| Vacuum | Representative valve bodies, flanges, pressure ports and flexible bellows | [ASML EUV system](https://www.asml.com/en/products/euv-lithography-systems) |
| Thermal control | Representative supply and return plumbing and interfaces into the machine base | [Annotated machine cutaway](https://a.storyblok.com/f/74249/x/52e563b935/p3-jvschoubroeck-tnagele_asml-esi.pdf?cv=1761230056683#page=3) |
| Control and wiring | Representative controller racks, module connectors and data and power harnesses | [Annotated machine cutaway](https://a.storyblok.com/f/74249/x/52e563b935/p3-jvschoubroeck-tnagele_asml-esi.pdf?cv=1761230056683#page=3) |

Part dimensions, series-specific service routing, internal connections and fastener placement are illustrative. The positional GLBs package the ten additions individually, with a common origin shared by the scanner.

### ET-04 · Plasma etch

- **Source basis.** Lam describes a symmetric Kiyo chamber, electrostatic wafer retention and plasma/sheath tuning. Its technical reference explains how masked regions are protected during pattern transfer. [Kiyo chamber image](https://www.lamresearch.com/content/dam/lamresearch/2017/09/Kiyo_Products_1920x600.jpg) · [Kiyo system](https://www.lamresearch.com/product/kiyo-product-family/) · [Etch principle](https://www.lamresearch.com/products/our-processes/etch/)
- **Model flow.** `Slit transfer → electrostatic chuck → plasma over masked wafer`. The process chamber holds the wafer stationary on a chuck with a surrounding edge ring. The cutaway uses a representative inductive source, a translucent plasma and downward ion traces. The third chapter enlarges the cross-section to show the material receding only between mask strips. Specific Kiyo antenna geometry, gas chemistry and tuning are outside the model.

### IN-05 · Optical overlay metrology

- **Source basis.** YieldStar 1385 is an optical post-etch overlay tool. ASML explains the use of diffraction patterns to measure the registration of successive patterned layers. [YieldStar 1385 and product photo](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385) · [Measuring accuracy](https://www.asml.com/technology/lithography-principles/measuring-accuracy)
- **Model flow.** `XY positioning → illumination and diffraction → overlay readout`. The chuck moves an enlarged two-layer grating under a fixed head. One illuminated path enters and two paths leave toward schematic receivers. The comparison conveys the measurement principle. The actual receiver architecture and proprietary extraction algorithm are outside the model.

### TE-06 · Wafer electrical probing

- **Source basis.** TEL shows Prexa prober hardware and wafers at the station. Advantest distinguishes the prober, probe card and tester in wafer-level electrical test. [TEL Prexa photos](https://www.tel.com/product/prexa.html) · [Advantest test glossary](https://www.advantest.com/en/investors/ir-library/glossary/)
- **Model flow.** `Position die → lift chuck into pin contact → tester stimulus and response`. The chuck has a translation fixture and rises into a stationary ring and angled probe pins. The electrical chapter shows a pulse moving along a separate cable path. Probe pins, pads and cable routing are enlarged and schematic.

### WC-07 · Single-wafer cleaning

- **Source basis.** TEL's CELLESTA materials establish a single-wafer platform and variations for different cleaning processes. The model uses a representative spin-spray cup. [CELLESTA product variants and photos](https://www.tel.com/product/cellesta.html) · [TEL single-wafer cleaning announcement](https://www.tel.com/news/product/2019/20190313_001.html)
- **Model flow.** `Grip wafer → sweep spray over rotating wafer → rinse and spin dry`. The chuck, edge fingers, swing arm and drain are individually modeled. Surface flow travels out to the cup. The dry portion continues spinning after the spray stops. The cutaway illustrates the mechanical and liquid paths without assuming specific TEL nozzle or chemistry details.

### CT-08 · Coat and develop track

- **Reference.** LITHIUS photos distinguish the load area and modular banks. TEL describes coat/develop as complementary to exposure, with wafer treatment stages before and after exposure. [LITHIUS photos](https://www.tel.com/product/lithius.html) · [TEL track overview](https://www.tel.com/blog/all/20260428_001.html)
- **Cutaway.** `Resist coat → bake plate → return after exposure and develop`. The cutaway shows a transfer spine and shuttle beside distinct bowls and a thermal module. The coat step grows a visual film. The develop step leaves a patterned layer after a rinse. The factory route still visits the bay twice, so the UI does not imply that exposure happens inside this track.

### IM-09 · Ion implantation

- **Reference.** Applied Materials documents the VIISta family and implant's role in doping. Its public glossary and process material establish source, selected ions and end station as functions. [VIISta machine](https://www.appliedmaterials.com/us/en/product-library/viista-900-3d.html) · [Ion implant process](https://www.appliedmaterials.com/content/applied-materials/us/en/semiconductor/products/processes/implant) · [Published beamline schematic, figure 2](https://www.axcelis.com/wp-content/uploads/2019/03/Major-Innovations-in-Beamline-Design.pdf#page=3)
- **Cutaway.** `Ion source → bend and acceptance slit → scan at wafer`. The selected beam passes through a separate aperture, while a differently colored rejected trajectory stops at a collector in the selection chapter. The chuck moves in the scan chapter. This is a generic mass-analysis drawing with exaggerated paths. VIISta magnet geometry and scan method may vary by system.

### CP-10 · Chemical mechanical planarization

- **Reference.** Applied Materials' CMP illustration shows the wafer face against a rotating pad and the combination of chemicals and abrasion. Product documentation separates polishing and post-polish surface cleaning. [Opta product](https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html) · [CMP diagram](https://www.appliedmaterials.com/in/en/semiconductor/products/shape/cmp.html) · [Opta technical presentation, page 31](https://ir.appliedmaterials.com/static-files/109fae11-37aa-4eb4-993a-f82f880dfc3b#page=31) · [Post-CMP brush drawings](https://patents.google.com/patent/US7685667B2/en)
- **Cutaway.** `Flip face-down → platen, rotating head, slurry and conditioner → brush clean`. The head and platen rotate independently with the wafer between them. A separate scrub bay uses opposing roller brushes above and below the wafer in the cleaning chapter. The roller arrangement is representative, with dimensions and cleaner layout chosen for the cutaway.

### PK-11 · Blade dicing and die attach

- **Evidence.** DISCO publishes photos and diagrams of two facing spindles and two-line dual cutting. ASMPT publishes a separate die bonder with its own staging and pickup hardware. [DISCO DFD6363 photos](https://www.disco.co.jp/eg/products/dicer/dfd6363.html) · [Dual-cut diagram](https://disco.co.jp/eg/solution/library/dicing/img/basic_3.png) · [ASMPT AD830Plus](https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/)
- **Rebuild.** `Mount tape frame → move chuck under paired saws → eject and pick a die`. The wafer and frame travel together on the dicing table while the dual spindles sit over the cut. Cut lines grow behind the blades. A separate attach head lifts a die and brings it to a carrier. Packaging steps after attach remain outside this demonstration.

### FT-12 · Final test and sorting

- **Evidence.** Advantest describes a separate automatic test system and a handler that loads devices, presents them for test and sorts them by outcome. [V93000 system photos](https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/) · [M4871 handler drawing and specifications](https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=1)
- **Rebuild.** `Input tray → socket contact and tester response → output bin`. The cutaway shows socket pins and a short signal path into an independent tester. The sorting example sends two sample outcomes to distinct trays. The example outcomes are scripted, and the test head, socket and handler layout are representative.
