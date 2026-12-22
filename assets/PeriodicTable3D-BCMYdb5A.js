import { j as jsxRuntimeExports, N as ArrowLeft, t as ChevronLeft, v as ChevronRight, S as Sparkles } from "./index-BOULlPxO.js";
import { b as reactExports } from "./vendor-charts-CW5CsxqW.js";
import { g as getShellCountsFromConfig } from "./chemistryEngine-B3GxxMya.js";
import { W as WebGLRenderer, S as Scene, P as PerspectiveCamera, A as AmbientLight, D as DirectionalLight, G as Group, k as Color, l as BoxGeometry, E as EdgesGeometry, L as LineBasicMaterial, m as LineSegments, M as MeshBasicMaterial, n as DoubleSide, c as Mesh, j as OctahedronGeometry, b as SphereGeometry, d as MeshStandardMaterial, T as TorusGeometry } from "./three.module-DyhZ3SHm.js";
import { T as TriangleAlert, S as SimulatorWorkspace } from "./ToolsLabDashboard-DfGRpqUA.js";
import { A as ArrowRight } from "./arrow-right-CFzdBxXq.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./QuestionsPage-X_f0CyWx.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-DKnzuAV3.js";
import "./trash-2-CSRmWSCy.js";
import "./info-Y5UsnQLw.js";
import "./ellipsis-vertical-B7jKk9ui.js";
import "./clock-DxyIFg2S.js";
import "./circle-check-B48ID7SR.js";
import "./circle-x-DHT6Yqt1.js";
import "./minimize-2-y_boZ0wG.js";
import "./star-B3u5ExdE.js";
import "./OthersPage-iFc_S62z.js";
import "./badge-BEQrYykN.js";
import "./refresh-cw-B78wPQjz.js";
import "./folder-open-DDHLfeKb.js";
import "./download-C_ipGfP9.js";
import "./waves-12LC16iJ.js";
const RAW_ELEMENTS = [
  [1, "H", "Hydrogen", 1.008, "nonmetal", 1, 1, 1, 1, 2.2, 53, 1312, 72.8, "1s¹", "-1, +1", "Gas", 14, 20, 9e-5],
  [2, "He", "Helium", 4.0026, "noble-gas", 1, 18, 1, 18, null, 31, 2372, -48, "1s²", "0", "Gas", null, 4, 18e-5],
  [3, "Li", "Lithium", 6.94, "alkali-metal", 2, 1, 2, 1, 0.98, 167, 520, 59.6, "[He] 2s¹", "+1", "Solid", 454, 1615, 0.534],
  [4, "Be", "Beryllium", 9.0122, "alkaline-earth", 2, 2, 2, 2, 1.57, 112, 900, -48, "[He] 2s²", "+2", "Solid", 1560, 2742, 1.85],
  [5, "B", "Boron", 10.81, "metalloid", 2, 13, 2, 13, 2.04, 87, 801, 26.7, "[He] 2s² 2p¹", "+3", "Solid", 2349, 4200, 2.34],
  [6, "C", "Carbon", 12.011, "nonmetal", 2, 14, 2, 14, 2.55, 67, 1086, 121.8, "[He] 2s² 2p²", "-4, +2, +4", "Solid", 3823, 4098, 2.267],
  [7, "N", "Nitrogen", 14.007, "nonmetal", 2, 15, 2, 15, 3.04, 56, 1402, -7, "[He] 2s² 2p³", "-3, +3, +5", "Gas", 63, 77, 125e-5],
  [8, "O", "Oxygen", 15.999, "nonmetal", 2, 16, 2, 16, 3.44, 48, 1314, 141, "[He] 2s² 2p⁴", "-2, -1", "Gas", 54, 90, 143e-5],
  [9, "F", "Fluorine", 18.998, "halogen", 2, 17, 2, 17, 3.98, 42, 1681, 328.2, "[He] 2s² 2p⁵", "-1", "Gas", 53, 85, 17e-4],
  [10, "Ne", "Neon", 20.18, "noble-gas", 2, 18, 2, 18, null, 38, 2081, -116, "[He] 2s² 2p⁶", "0", "Gas", 25, 27, 9e-4],
  [11, "Na", "Sodium", 22.99, "alkali-metal", 3, 1, 3, 1, 0.93, 190, 496, 52.8, "[Ne] 3s¹", "+1", "Solid", 371, 1156, 0.97],
  [12, "Mg", "Magnesium", 24.305, "alkaline-earth", 3, 2, 3, 2, 1.31, 145, 738, -40, "[Ne] 3s²", "+2", "Solid", 923, 1363, 1.738],
  [13, "Al", "Aluminium", 26.982, "post-transition", 3, 13, 3, 13, 1.61, 118, 578, 41.8, "[Ne] 3s² 3p¹", "+3", "Solid", 933, 2792, 2.7],
  [14, "Si", "Silicon", 28.085, "metalloid", 3, 14, 3, 14, 1.9, 111, 787, 134.1, "[Ne] 3s² 3p²", "-4, +4", "Solid", 1687, 3538, 2.33],
  [15, "P", "Phosphorus", 30.974, "nonmetal", 3, 15, 3, 15, 2.19, 98, 1012, 72, "[Ne] 3s² 3p³", "-3, +3, +5", "Solid", 317, 554, 1.82],
  [16, "S", "Sulfur", 32.06, "nonmetal", 3, 16, 3, 16, 2.58, 88, 1e3, 200.4, "[Ne] 3s² 3p⁴", "-2, +4, +6", "Solid", 388, 718, 2.07],
  [17, "Cl", "Chlorine", 35.45, "halogen", 3, 17, 3, 17, 3.16, 79, 1251, 348.6, "[Ne] 3s² 3p⁵", "-1, +1, +3, +5, +7", "Gas", 172, 239, 32e-4],
  [18, "Ar", "Argon", 39.948, "noble-gas", 3, 18, 3, 18, null, 71, 1521, -96, "[Ne] 3s² 3p⁶", "0", "Gas", 84, 87, 178e-5],
  [19, "K", "Potassium", 39.098, "alkali-metal", 4, 1, 4, 1, 0.82, 243, 419, 48.4, "[Ar] 4s¹", "+1", "Solid", 337, 1032, 0.862],
  [20, "Ca", "Calcium", 40.078, "alkaline-earth", 4, 2, 4, 2, 1, 194, 590, 2.4, "[Ar] 4s²", "+2", "Solid", 1115, 1757, 1.54],
  [21, "Sc", "Scandium", 44.956, "transition-metal", 4, 3, 4, 3, 1.36, 184, 633, 18.1, "[Ar] 3d¹ 4s²", "+3", "Solid", 1814, 3109, 2.99],
  [22, "Ti", "Titanium", 47.867, "transition-metal", 4, 4, 4, 4, 1.54, 176, 659, 7.6, "[Ar] 3d² 4s²", "+2, +3, +4", "Solid", 1941, 3560, 4.54],
  [23, "V", "Vanadium", 50.942, "transition-metal", 4, 5, 4, 5, 1.63, 171, 651, 50.6, "[Ar] 3d³ 4s²", "+2, +3, +4, +5", "Solid", 2183, 3680, 6.11],
  [24, "Cr", "Chromium", 51.996, "transition-metal", 4, 6, 4, 6, 1.66, 166, 653, 64.3, "[Ar] 3d⁵ 4s¹", "+2, +3, +6", "Solid", 2180, 2944, 7.19],
  [25, "Mn", "Manganese", 54.938, "transition-metal", 4, 7, 4, 7, 1.55, 161, 717, -50, "[Ar] 3d⁵ 4s²", "+2, +4, +6, +7", "Solid", 1519, 2334, 7.44],
  [26, "Fe", "Iron", 55.845, "transition-metal", 4, 8, 4, 8, 1.83, 156, 762, 14.6, "[Ar] 3d⁶ 4s²", "+2, +3", "Solid", 1811, 3134, 7.874],
  [27, "Co", "Cobalt", 58.933, "transition-metal", 4, 9, 4, 9, 1.88, 152, 760, 63.9, "[Ar] 3d⁷ 4s²", "+2, +3", "Solid", 1768, 3200, 8.86],
  [28, "Ni", "Nickel", 58.693, "transition-metal", 4, 10, 4, 10, 1.91, 149, 737, 111.6, "[Ar] 3d⁸ 4s²", "+2, +3", "Solid", 1728, 3186, 8.912],
  [29, "Cu", "Copper", 63.546, "transition-metal", 4, 11, 4, 11, 1.9, 145, 745, 119.2, "[Ar] 3d¹⁰ 4s¹", "+1, +2", "Solid", 1358, 2835, 8.96],
  [30, "Zn", "Zinc", 65.38, "transition-metal", 4, 12, 4, 12, 1.65, 142, 906, -58, "[Ar] 3d¹⁰ 4s²", "+2", "Solid", 693, 1180, 7.134],
  [31, "Ga", "Gallium", 69.723, "post-transition", 4, 13, 4, 13, 1.81, 136, 579, 41, "[Ar] 3d¹⁰ 4s² 4p¹", "+3", "Solid", 303, 2477, 5.91],
  [32, "Ge", "Germanium", 72.63, "metalloid", 4, 14, 4, 14, 2.01, 125, 762, 119, "[Ar] 3d¹⁰ 4s² 4p²", "+2, +4", "Solid", 1211, 3106, 5.323],
  [33, "As", "Arsenic", 74.922, "metalloid", 4, 15, 4, 15, 2.18, 114, 947, 78.2, "[Ar] 3d¹⁰ 4s² 4p³", "-3, +3, +5", "Solid", 1090, 887, 5.776],
  [34, "Se", "Selenium", 78.971, "nonmetal", 4, 16, 4, 16, 2.55, 103, 941, 195, "[Ar] 3d¹⁰ 4s² 4p⁴", "-2, +4, +6", "Solid", 494, 958, 4.809],
  [35, "Br", "Bromine", 79.904, "halogen", 4, 17, 4, 17, 2.96, 94, 1140, 324.5, "[Ar] 3d¹⁰ 4s² 4p⁵", "-1, +1, +3, +5", "Liquid", 266, 332, 3.122],
  [36, "Kr", "Krypton", 83.798, "noble-gas", 4, 18, 4, 18, 3, 88, 1351, -96, "[Ar] 3d¹⁰ 4s² 4p⁶", "0, +2", "Gas", 116, 120, 375e-5],
  [37, "Rb", "Rubidium", 85.468, "alkali-metal", 5, 1, 5, 1, 0.82, 265, 403, 46.9, "[Kr] 5s¹", "+1", "Solid", 312, 961, 1.532],
  [38, "Sr", "Strontium", 87.62, "alkaline-earth", 5, 2, 5, 2, 0.95, 219, 549, 5, "[Kr] 5s²", "+2", "Solid", 1050, 1655, 2.64],
  [39, "Y", "Yttrium", 88.906, "transition-metal", 5, 3, 5, 3, 1.22, 212, 600, 29.6, "[Kr] 4d¹ 5s²", "+3", "Solid", 1799, 3609, 4.469],
  [40, "Zr", "Zirconium", 91.224, "transition-metal", 5, 4, 5, 4, 1.33, 206, 640, 41.1, "[Kr] 4d² 5s²", "+4", "Solid", 2128, 4682, 6.506],
  [41, "Nb", "Niobium", 92.906, "transition-metal", 5, 5, 5, 5, 1.6, 198, 652, 86.1, "[Kr] 4d⁴ 5s¹", "+3, +5", "Solid", 2750, 5017, 8.57],
  [42, "Mo", "Molybdenum", 95.95, "transition-metal", 5, 6, 5, 6, 2.16, 190, 684, 72.1, "[Kr] 4d⁵ 5s¹", "+2, +4, +6", "Solid", 2896, 4912, 10.22],
  [43, "Tc", "Technetium", 98, "transition-metal", 5, 7, 5, 7, 1.9, 183, 702, 53, "[Kr] 4d⁵ 5s²", "+4, +7", "Solid", 2430, 4538, 11.5],
  [44, "Ru", "Ruthenium", 101.07, "transition-metal", 5, 8, 5, 8, 2.2, 178, 710, 101.3, "[Kr] 4d⁷ 5s¹", "+3, +4, +8", "Solid", 2607, 4423, 12.37],
  [45, "Rh", "Rhodium", 102.91, "transition-metal", 5, 9, 5, 9, 2.28, 173, 720, 109.7, "[Kr] 4d⁸ 5s¹", "+3", "Solid", 2237, 3968, 12.41],
  [46, "Pd", "Palladium", 106.42, "transition-metal", 5, 10, 5, 10, 2.2, 169, 804, 54.2, "[Kr] 4d¹⁰", "+2, +4", "Solid", 1828, 3236, 12.02],
  [47, "Ag", "Silver", 107.87, "transition-metal", 5, 11, 5, 11, 1.93, 165, 731, 125.6, "[Kr] 4d¹⁰ 5s¹", "+1", "Solid", 1235, 2435, 10.501],
  [48, "Cd", "Cadmium", 112.41, "transition-metal", 5, 12, 5, 12, 1.69, 161, 868, -68, "[Kr] 4d¹⁰ 5s²", "+2", "Solid", 594, 1040, 8.69],
  [49, "In", "Indium", 114.82, "post-transition", 5, 13, 5, 13, 1.78, 156, 558, 37, "[Kr] 4d¹⁰ 5s² 5p¹", "+3", "Solid", 430, 2345, 7.31],
  [50, "Sn", "Tin", 118.71, "post-transition", 5, 14, 5, 14, 1.96, 145, 709, 107.3, "[Kr] 4d¹⁰ 5s² 5p²", "+2, +4", "Solid", 505, 2875, 7.287],
  [51, "Sb", "Antimony", 121.76, "metalloid", 5, 15, 5, 15, 2.05, 133, 834, 101.1, "[Kr] 4d¹⁰ 5s² 5p³", "-3, +3, +5", "Solid", 904, 1860, 6.685],
  [52, "Te", "Tellurium", 127.6, "metalloid", 5, 16, 5, 16, 2.1, 123, 869, 190.2, "[Kr] 4d¹⁰ 5s² 5p⁴", "-2, +4, +6", "Solid", 723, 1261, 6.232],
  [53, "I", "Iodine", 126.9, "halogen", 5, 17, 5, 17, 2.66, 115, 1008, 295.2, "[Kr] 4d¹⁰ 5s² 5p⁵", "-1, +1, +5, +7", "Solid", 387, 457, 4.93],
  [54, "Xe", "Xenon", 131.29, "noble-gas", 5, 18, 5, 18, 2.6, 108, 1170, -77, "[Kr] 4d¹⁰ 5s² 5p⁶", "0, +2, +4, +6, +8", "Gas", 161, 165, 589e-5],
  [55, "Cs", "Caesium", 132.91, "alkali-metal", 6, 1, 6, 1, 0.79, 298, 376, 45.5, "[Xe] 6s¹", "+1", "Solid", 302, 944, 1.873],
  [56, "Ba", "Barium", 137.33, "alkaline-earth", 6, 2, 6, 2, 0.89, 253, 503, 13.9, "[Xe] 6s²", "+2", "Solid", 1e3, 2170, 3.594],
  [57, "La", "Lanthanum", 138.91, "lanthanide", 6, 3, 9, 4, 1.1, 195, 538, 53.8, "[Xe] 5d¹ 6s²", "+3", "Solid", 1193, 3737, 6.145],
  [58, "Ce", "Cerium", 140.12, "lanthanide", 6, null, 9, 5, 1.12, 185, 534, 62.7, "[Xe] 4f¹ 5d¹ 6s²", "+3, +4", "Solid", 1068, 3716, 6.77],
  [59, "Pr", "Praseodymium", 140.91, "lanthanide", 6, null, 9, 6, 1.13, 247, 527, 93, "[Xe] 4f³ 6s²", "+3", "Solid", 1208, 3793, 6.773],
  [60, "Nd", "Neodymium", 144.24, "lanthanide", 6, null, 9, 7, 1.14, 206, 533, 184.9, "[Xe] 4f⁴ 6s²", "+3", "Solid", 1297, 3347, 7.007],
  [61, "Pm", "Promethium", 145, "lanthanide", 6, null, 9, 8, 1.13, 205, 540, 12.4, "[Xe] 4f⁵ 6s²", "+3", "Solid", 1315, 3273, 7.26],
  [62, "Sm", "Samarium", 150.36, "lanthanide", 6, null, 9, 9, 1.17, 238, 545, 15.6, "[Xe] 4f⁶ 6s²", "+2, +3", "Solid", 1345, 2067, 7.52],
  [63, "Eu", "Europium", 151.96, "lanthanide", 6, null, 9, 10, 1.2, 231, 547, 11.2, "[Xe] 4f⁷ 6s²", "+2, +3", "Solid", 1099, 1802, 5.243],
  [64, "Gd", "Gadolinium", 157.25, "lanthanide", 6, null, 9, 11, 1.2, 233, 593, 13.2, "[Xe] 4f⁷ 5d¹ 6s²", "+3", "Solid", 1585, 3546, 7.895],
  [65, "Tb", "Terbium", 158.93, "lanthanide", 6, null, 9, 12, 1.2, 225, 566, 112.4, "[Xe] 4f⁹ 6s²", "+3, +4", "Solid", 1629, 3503, 8.229],
  [66, "Dy", "Dysprosium", 162.5, "lanthanide", 6, null, 9, 13, 1.22, 228, 573, 33.9, "[Xe] 4f¹⁰ 6s²", "+3", "Solid", 1680, 2840, 8.55],
  [67, "Ho", "Holmium", 164.93, "lanthanide", 6, null, 9, 14, 1.23, 226, 581, 32.6, "[Xe] 4f¹¹ 6s²", "+3", "Solid", 1734, 2993, 8.795],
  [68, "Er", "Erbium", 167.26, "lanthanide", 6, null, 9, 15, 1.24, 226, 589, 30.1, "[Xe] 4f¹² 6s²", "+3", "Solid", 1802, 3141, 9.066],
  [69, "Tm", "Thulium", 168.93, "lanthanide", 6, null, 9, 16, 1.25, 222, 597, 99.3, "[Xe] 4f¹³ 6s²", "+2, +3", "Solid", 1818, 2223, 9.321],
  [70, "Yb", "Ytterbium", 173.05, "lanthanide", 6, null, 9, 17, 1.1, 222, 603, -1.9, "[Xe] 4f¹⁴ 6s²", "+2, +3", "Solid", 1097, 1469, 6.965],
  [71, "Lu", "Lutetium", 174.97, "lanthanide", 6, null, 9, 18, 1.27, 217, 524, 33.4, "[Xe] 4f¹⁴ 5d¹ 6s²", "+3", "Solid", 1925, 3675, 9.84],
  [72, "Hf", "Hafnium", 178.49, "transition-metal", 6, 4, 6, 4, 1.3, 208, 659, 17.2, "[Xe] 4f¹⁴ 5d² 6s²", "+4", "Solid", 2506, 4876, 13.31],
  [73, "Ta", "Tantalum", 180.95, "transition-metal", 6, 5, 6, 5, 1.5, 200, 761, 31.1, "[Xe] 4f¹⁴ 5d³ 6s²", "+5", "Solid", 3290, 5731, 16.654],
  [74, "W", "Tungsten", 183.84, "transition-metal", 6, 6, 6, 6, 2.36, 193, 770, 78.8, "[Xe] 4f¹⁴ 5d⁴ 6s²", "+4, +6", "Solid", 3695, 5828, 19.25],
  [75, "Re", "Rhenium", 186.21, "transition-metal", 6, 7, 6, 7, 1.9, 188, 760, 14.5, "[Xe] 4f¹⁴ 5d⁵ 6s²", "+4, +6, +7", "Solid", 3459, 5869, 21.02],
  [76, "Os", "Osmium", 190.23, "transition-metal", 6, 8, 6, 8, 2.2, 185, 840, 106.1, "[Xe] 4f¹⁴ 5d⁶ 6s²", "+4, +8", "Solid", 3306, 5285, 22.59],
  [77, "Ir", "Iridium", 192.22, "transition-metal", 6, 9, 6, 9, 2.2, 180, 880, 151, "[Xe] 4f¹⁴ 5d⁷ 6s²", "+3, +4", "Solid", 2719, 4701, 22.56],
  [78, "Pt", "Platinum", 195.08, "transition-metal", 6, 10, 6, 10, 2.28, 177, 870, 205.3, "[Xe] 4f¹⁴ 5d⁹ 6s¹", "+2, +4", "Solid", 2041, 4098, 21.46],
  [79, "Au", "Gold", 196.97, "transition-metal", 6, 11, 6, 11, 2.54, 174, 890, 222.8, "[Xe] 4f¹⁴ 5d¹⁰ 6s¹", "+1, +3", "Solid", 1337, 3129, 19.282],
  [80, "Hg", "Mercury", 200.59, "transition-metal", 6, 12, 6, 12, 2, 171, 1007, -48, "[Xe] 4f¹⁴ 5d¹⁰ 6s²", "+1, +2", "Liquid", 234, 630, 13.5336],
  [81, "Tl", "Thallium", 204.38, "post-transition", 6, 13, 6, 13, 1.62, 156, 589, 36.4, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹", "+1, +3", "Solid", 577, 1746, 11.85],
  [82, "Pb", "Lead", 207.2, "post-transition", 6, 14, 6, 14, 2.33, 154, 716, 35.1, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²", "+2, +4", "Solid", 601, 2022, 11.342],
  [83, "Bi", "Bismuth", 208.98, "post-transition", 6, 15, 6, 15, 2.02, 143, 703, 91.2, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³", "+3, +5", "Solid", 545, 1837, 9.807],
  [84, "Po", "Polonium", 209, "post-transition", 6, 16, 6, 16, 2, 135, 812, 135.2, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴", "+2, +4", "Solid", 527, 1235, 9.32],
  [85, "At", "Astatine", 210, "halogen", 6, 17, 6, 17, 2.2, 127, 899, 233, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵", "-1, +1", "Solid", 575, 610, null],
  [86, "Rn", "Radon", 222, "noble-gas", 6, 18, 6, 18, 2.2, 120, 1037, -68, "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶", "0, +2", "Gas", 202, 211, 973e-5],
  [87, "Fr", "Francium", 223, "alkali-metal", 7, 1, 7, 1, 0.7, null, 393, 46.9, "[Rn] 7s¹", "+1", "Solid", 300, 950, null],
  [88, "Ra", "Radium", 226, "alkaline-earth", 7, 2, 7, 2, 0.9, null, 509, 9.6, "[Rn] 7s²", "+2", "Solid", 973, 2010, 5.5],
  [89, "Ac", "Actinium", 227, "actinide", 7, 3, 10, 4, 1.1, 195, 499, 33.8, "[Rn] 6d¹ 7s²", "+3", "Solid", 1323, 3471, 10.07],
  [90, "Th", "Thorium", 232.04, "actinide", 7, null, 10, 5, 1.3, 180, 587, 58.6, "[Rn] 6d² 7s²", "+4", "Solid", 2023, 5061, 11.72],
  [91, "Pa", "Protactinium", 231.04, "actinide", 7, null, 10, 6, 1.5, 180, 568, 53, "[Rn] 5f² 6d¹ 7s²", "+4, +5", "Solid", 1841, 4300, 15.37],
  [92, "U", "Uranium", 238.03, "actinide", 7, null, 10, 7, 1.38, 175, 598, 50.9, "[Rn] 5f³ 6d¹ 7s²", "+4, +6", "Solid", 1405, 4404, 18.95],
  [93, "Np", "Neptunium", 237, "actinide", 7, null, 10, 8, 1.36, 175, 605, 45.9, "[Rn] 5f⁴ 6d¹ 7s²", "+3, +4, +5, +6", "Solid", 917, 4273, 20.45],
  [94, "Pu", "Plutonium", 244, "actinide", 7, null, 10, 9, 1.28, 175, 585, -48.3, "[Rn] 5f⁶ 7s²", "+3, +4, +5, +6", "Solid", 912, 3501, 19.84],
  [95, "Am", "Americium", 243, "actinide", 7, null, 10, 10, 1.3, 175, 578, 9.9, "[Rn] 5f⁷ 7s²", "+3, +4", "Solid", 1449, 2880, 13.69],
  [96, "Cm", "Curium", 247, "actinide", 7, null, 10, 11, 1.3, null, 581, 27.2, "[Rn] 5f⁷ 6d¹ 7s²", "+3", "Solid", 1613, 3383, 13.51],
  [97, "Bk", "Berkelium", 247, "actinide", 7, null, 10, 12, 1.3, null, 601, -165.2, "[Rn] 5f⁹ 7s²", "+3, +4", "Solid", 1259, 2900, 14.79],
  [98, "Cf", "Californium", 251, "actinide", 7, null, 10, 13, 1.3, null, 608, -97.3, "[Rn] 5f¹⁰ 7s²", "+3", "Solid", 1173, 1743, 15.1],
  [99, "Es", "Einsteinium", 252, "actinide", 7, null, 10, 14, 1.3, null, 619, -28.6, "[Rn] 5f¹¹ 7s²", "+3", "Solid", 1133, 1269, 8.84],
  [100, "Fm", "Fermium", 257, "actinide", 7, null, 10, 15, 1.3, null, 627, 34, "[Rn] 5f¹² 7s²", "+2, +3", "Solid", 1800, null, null],
  [101, "Md", "Mendelevium", 258, "actinide", 7, null, 10, 16, 1.3, null, 635, 93.9, "[Rn] 5f¹³ 7s²", "+2, +3", "Solid", 1100, null, null],
  [102, "No", "Nobelium", 259, "actinide", 7, null, 10, 17, 1.3, null, 642, -223.2, "[Rn] 5f¹⁴ 7s²", "+2, +3", "Solid", 1100, null, null],
  [103, "Lr", "Lawrencium", 266, "actinide", 7, null, 10, 18, 1.3, null, 470, -30, "[Rn] 5f¹⁴ 7s² 7p¹", "+3", "Solid", 1900, null, null],
  [104, "Rf", "Rutherfordium", 267, "transition-metal", 7, 4, 7, 4, null, null, 580, null, "[Rn] 5f¹⁴ 6d² 7s²", "+4", "Solid", null, null, null],
  [105, "Db", "Dubnium", 268, "transition-metal", 7, 5, 7, 5, null, null, 665, null, "[Rn] 5f¹⁴ 6d³ 7s²", "+5", "Solid", null, null, null],
  [106, "Sg", "Seaborgium", 269, "transition-metal", 7, 6, 7, 6, null, null, 757, null, "[Rn] 5f¹⁴ 6d⁴ 7s²", "+6", "Solid", null, null, null],
  [107, "Bh", "Bohrium", 270, "transition-metal", 7, 7, 7, 7, null, null, 740, null, "[Rn] 5f¹⁴ 6d⁵ 7s²", "+7", "Solid", null, null, null],
  [108, "Hs", "Hassium", 277, "transition-metal", 7, 8, 7, 8, null, null, 730, null, "[Rn] 5f¹⁴ 6d⁶ 7s²", "+8", "Solid", null, null, null],
  [109, "Mt", "Meitnerium", 278, "transition-metal", 7, 9, 7, 9, null, null, 800, null, "[Rn] 5f¹⁴ 6d⁷ 7s²", "+3", "Solid", null, null, null],
  [110, "Ds", "Darmstadtium", 281, "transition-metal", 7, 10, 7, 10, null, null, 960, null, "[Rn] 5f¹⁴ 6d⁸ 7s²", "+2, +4", "Solid", null, null, null],
  [111, "Rg", "Roentgenium", 282, "transition-metal", 7, 11, 7, 11, null, null, 1020, null, "[Rn] 5f¹⁴ 6d⁹ 7s²", "+3", "Solid", null, null, null],
  [112, "Cn", "Copernicium", 285, "transition-metal", 7, 12, 7, 12, null, null, 1155, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s²", "+2", "Liquid", null, null, null],
  [113, "Nh", "Nihonium", 286, "post-transition", 7, 13, 7, 13, null, null, 705, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹", "+1, +3", "Solid", null, null, null],
  [114, "Fl", "Flerovium", 289, "post-transition", 7, 14, 7, 14, null, null, 824, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²", "+2", "Solid", null, null, null],
  [115, "Mc", "Moscovium", 290, "post-transition", 7, 15, 7, 15, null, null, 538, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³", "+1, +3", "Solid", null, null, null],
  [116, "Lv", "Livermorium", 293, "post-transition", 7, 16, 7, 16, null, null, 724, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴", "+2", "Solid", null, null, null],
  [117, "Ts", "Tennessine", 294, "halogen", 7, 17, 7, 17, null, null, 743, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵", "-1, +1", "Solid", null, null, null],
  [118, "Og", "Oganesson", 294, "noble-gas", 7, 18, 7, 18, null, null, 860, null, "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶", "0, +2, +4", "Solid", null, null, null]
];
const ELEMENTS = RAW_ELEMENTS.map((r) => ({
  number: r[0],
  symbol: r[1],
  name: r[2],
  mass: r[3],
  category: r[4],
  period: r[5],
  group: r[6],
  row: r[7],
  col: r[8],
  electronegativity: r[9],
  atomicRadiusPm: r[10],
  ionizationEnergy: r[11],
  electronAffinity: r[12],
  config: r[13],
  oxidationStates: r[14],
  phase: r[15],
  meltK: r[16],
  boilK: r[17],
  density: r[18],
  isotopeNote: Number.isInteger(r[3]) ? `Neutrons based on most stable isotope (A = ${r[3]})` : `Neutrons based on rounded standard mass (A ≈ ${Math.round(r[3])})`
}));
const CATEGORY_CONFIG = {
  "alkali-metal": { label: "Alkali metals", color: "#a61c8f", pillClass: "border-[#c73cb0]/60 text-[#f08be0]" },
  "alkaline-earth": { label: "Alkaline earth metals", color: "#1d5ec4", pillClass: "border-[#4b8bf5]/60 text-[#8ab4ff]" },
  "transition-metal": { label: "Transition metals", color: "#b62040", pillClass: "border-[#e04868]/60 text-[#ff8fa6]" },
  "post-transition": { label: "Post-transition metals", color: "#52418a", pillClass: "border-[#7d68c4]/60 text-[#baa8ff]" },
  "nonmetal": { label: "Other nonmetals", color: "#1f7e4d", pillClass: "border-[#3cb878]/60 text-[#7be3ad]" },
  "metalloid": { label: "Metalloids", color: "#c46b1a", pillClass: "border-[#e89143]/60 text-[#ffc085]" },
  "halogen": { label: "Halogens", color: "#0b7c8a", pillClass: "border-[#2ab0c0]/60 text-[#7ce8f5]" },
  "noble-gas": { label: "Noble gases", color: "#23632e", pillClass: "border-[#459c54]/60 text-[#8ee09c]" },
  "lanthanide": { label: "Lanthanides", color: "#a87e0e", pillClass: "border-[#d4a82a]/60 text-[#ffdf7a]" },
  "actinide": { label: "Actinides", color: "#686250", pillClass: "border-[#999078]/60 text-[#d6cdb8]" }
};
const ORDERED_CATEGORIES = [
  "alkali-metal",
  "alkaline-earth",
  "transition-metal",
  "post-transition",
  "nonmetal",
  "metalloid",
  "halogen",
  "noble-gas",
  "lanthanide",
  "actinide"
];
const EXCEPTION_Z = /* @__PURE__ */ new Set([24, 29, 41, 42, 44, 45, 46, 47, 57, 58, 64, 78, 79, 89, 90, 91, 92, 93, 96, 103]);
const IE_EXCEPTIONS = {
  4: "IE₁(Be) > IE₁(B): full 2s² subshell resists removal.",
  5: "IE₁(B) < IE₁(Be): removing a lone 2p¹ e⁻ is easier.",
  7: "IE₁(N) > IE₁(O): half-filled 2p³ stability.",
  8: "IE₁(O) < IE₁(N): paired 2p⁴ electron repulsion eases removal.",
  12: "IE₁(Mg) > IE₁(Al): full 3s² subshell stability.",
  13: "IE₁(Al) < IE₁(Mg): lone 3p¹ electron is easier to remove.",
  15: "IE₁(P) > IE₁(S): half-filled 3p³ stability.",
  16: "IE₁(S) < IE₁(P): paired 3p⁴ repulsion lowers IE₁."
};
const SPECIFIC_JEE_NOTES = {
  1: [
    "Resembles both Group 1 (1s¹) and Group 17 (needs 1 e⁻ for He config).",
    "Smallest atomic radius among neutral s-block elements; forms H⁺ (never free) and H⁻ (ionic hydrides).",
    "High bond dissociation enthalpy of H–H (~436 kJ/mol); ortho & para spin isomers."
  ],
  2: [
    "Highest IE₁ of all elements (2372 kJ/mol) and positive electron gain enthalpy (+48 kJ/mol).",
    "1s² valence shell — placed in s-block by config, Group 18 by inert chemical behavior."
  ],
  3: [
    "Diagonal relationship with Mg (forms normal oxide Li₂O, covalent LiCl, decomposes Li₂CO₃/LiNO₃).",
    "Flame test: Crimson red; smallest alkali ion but largest hydrated radius → lowest ionic mobility in water.",
    "Strongest reducing agent in aqueous solution (high hydration enthalpy compensates high IE₁)."
  ],
  4: [
    "Diagonal relationship with Al (amphoteric BeO/Be(OH)₂, covalent BeCl₂ forms polymeric chains/dimers).",
    "Does NOT impart flame color (very high IE₁). Never forms [Be(H₂O)₆]²⁺; max covalency = 4."
  ],
  5: [
    "Diagonal relationship with Si (both form acidic oxides, covalent hydrides, hard refractory solids).",
    "BF₃ is a classic Lewis acid (electron-deficient sextet); B₂H₆ has two 3c–2e banana bonds.",
    "H₃BO₃ (boric acid) is a weak monobasic Lewis acid accepting OH⁻."
  ],
  6: [
    "Anomalous 2nd-period member: extreme catenation and strong pπ–pπ multiple bonding (C=C, C≡C).",
    "Allotropes: diamond (sp³, insulator), graphite (sp², conductor), fullerenes (C₆₀).",
    "CO is a neutral ligand & strong π-acceptor; CO₂ is acidic and linear (sp)."
  ],
  7: [
    "N≡N triple bond (945 kJ/mol) makes N₂ inert at room temp; max covalency = 4 (no d-orbitals).",
    "Forms pπ–pπ bonds easily (unlike P). NH₃ has higher BP than PH₃ due to H-bonding.",
    "HNO₃ is a strong oxidizing acid; Brown ring test detects NO₃⁻ via [Fe(H₂O)₅(NO)]²⁺."
  ],
  8: [
    "O₂ is paramagnetic (2 unpaired π* electrons in MO theory); O₃ (ozone) is bent, diamagnetic & powerful oxidant.",
    "H₂O has anomalously high BP & H-bonding compared to H₂S. Shows +2 only in OF₂."
  ],
  9: [
    "Most electronegative element (3.98); shows ONLY −1 oxidation state (no d-orbitals, cannot expand octet).",
    "EA(F) < EA(Cl) due to strong inter-electronic repulsion in compact 2p shell.",
    "F₂ is strongest oxidant (low F–F bond enthalpy + high hydration energy of F⁻). HF is liquid (H-bonding)."
  ],
  11: [
    "Flame test: Golden yellow. Stored in kerosene; reacts vigorously with water to release H₂.",
    "NaHCO₃ (baking soda), Na₂CO₃·10H₂O (washing soda), NaOH (Castner-Kellner) — key s-block compounds."
  ],
  12: [
    "Diagonal relationship with Li. Grignard reagent (RMgX) is a cornerstone nucleophile in organic synthesis.",
    "Present at the center of chlorophyll; MgSO₄·7H₂O is Epsom salt."
  ],
  13: [
    "Diagonal relationship with Be. Amphoteric oxide Al₂O₃ & hydroxide Al(OH)₃.",
    "AlCl₃ is covalent & dimerizes (Al₂Cl₆) with 3c–4e chloro bridges; acts as Friedel-Crafts Lewis acid."
  ],
  14: [
    "Forms silicones, silicates (SiO₄⁴⁻ tetrahedral unit), and giant covalent network SiO₂ (quartz).",
    "SiCl₄ hydrolyzes readily (vacant 3d orbitals), unlike CCl₄ which resists hydrolysis."
  ],
  15: [
    "White P₄ (reactive, tetrahedral, chemiluminescent) vs Red P (polymeric, stable) vs Black P.",
    "Oxoacids: H₃PO₂ (monobasic, reducing), H₃PO₃ (dibasic), H₃PO₄ (tribasic) — count P–OH groups!"
  ],
  16: [
    "EA(S) > EA(O) due to compact 2p repulsion in oxygen; S₈ adopts puckered crown ring.",
    "H₂SO₄ (Contact process, V₂O₅ catalyst) is dibasic, dehydrating & oxidizing agent. SO₂ acts as reducing/bleaching agent."
  ],
  17: [
    "HIGHEST Electron Affinity of all elements (348.6 kJ/mol); Cl > F > Br > I.",
    "Cl₂ + cold dil. NaOH → Cl⁻ + OCl⁻; hot conc. NaOH → Cl⁻ + ClO₃⁻ (disproportionation).",
    "Oxoacid acidity & oxidizing power: HOCl < HClO₂ < HClO₃ < HClO₄."
  ],
  19: [
    "Flame test: Lilac / violet. KO₂ (potassium superoxide) is paramagnetic (O₂⁻ has 1 unpaired e⁻)."
  ],
  20: [
    "Flame test: Brick red. Key compounds: CaO (quicklime), Ca(OH)₂, CaSO₄·½H₂O (Plaster of Paris)."
  ],
  24: [
    "Aufbau exception: [Ar] 3d⁵ 4s¹ (extra stability of half-filled 3d⁵ subshell).",
    "K₂Cr₂O₇ (orange) ⇌ CrO₄²⁻ (yellow) pH-dependent interconversion; Chromyl chloride test detects Cl⁻.",
    "Cr²⁺ is a strong reducing agent (t₂g³ configuration upon oxidation to Cr³⁺)."
  ],
  25: [
    "Shows highest oxidation state in 3d series (+7 in KMnO₄, deep purple due to LMCT).",
    "KMnO₄ eq. weight depends on medium: acidic (÷5 → Mn²⁺), neutral (÷3 → MnO₂), basic (÷1 → MnO₄²⁻)."
  ],
  26: [
    "K₄[Fe(CN)₆] (diamagnetic, d²sp³) vs K₃[Fe(CN)₆] (paramagnetic, 1 unpaired e⁻).",
    "Fe²⁺/Fe³⁺ redox couple and Prussian blue Fe₄[Fe(CN)₆]₃ test for N in Lassaigne's test."
  ],
  29: [
    "Aufbau exception: [Ar] 3d¹⁰ 4s¹ (fully filled 3d¹⁰ subshell).",
    "Cu²⁺(aq) is blue (d⁹, d–d transition) while Cu⁺(d¹⁰) is colorless and disproportionates in water.",
    "Key reagent in Fehling's/Benedict's tests (Cu₂O brick-red ppt) and Sandmeyer reactions."
  ],
  30: [
    "Not a typical transition element (full d¹⁰ in both Zn and Zn²⁺); colorless & diamagnetic compounds.",
    "Lower melting point & softer than neighboring d-block metals due to weak metallic bonding."
  ],
  35: [
    "Reddish-brown liquid at room temp. Br₂/CCl₄ test detects unsaturation (decolorization).",
    "Br₂ is far more regioselective than Cl₂ in free-radical alkane halogenation."
  ],
  40: [
    "Lanthanide contraction makes Zr (160 pm covalent) nearly identical in radius to Hf (159 pm)."
  ],
  47: [
    "Aufbau exception: [Kr] 4d¹⁰ 5s¹. Ag⁺ forms linear [Ag(NH₃)₂]⁺ in Tollens' reagent.",
    "AgCl (white, soluble in NH₃), AgBr (pale yellow), AgI (yellow, insoluble in NH₃)."
  ],
  53: [
    "Sublimes to violet vapor; forms deep-blue complex with starch. I⁻ forms linear I₃⁻ (sp³d, 3 lone pairs).",
    "Iodoform test (I₂/NaOH) yields yellow CHI₃ ppt with methyl ketones & CH₃CH(OH)– groups."
  ],
  54: [
    "Only noble gas forming extensive stable fluorides/oxides (XeF₂ linear, XeF₄ square planar, XeF₆ distorted octahedral).",
    "First noble-gas compound ever synthesized: Xe⁺[PtF₆]⁻ (Bartlett, similar IE₁ to O₂)."
  ],
  57: [
    "Aufbau exception: [Xe] 5d¹ 6s² (zero 4f electrons). Precedes 14 lanthanides showing lanthanide contraction."
  ],
  64: [
    "Aufbau exception: [Xe] 4f⁷ 5d¹ 6s² — half-filled 4f⁷ subshell stability!"
  ],
  72: [
    "Virtually identical radius & chemistry to Zr due to Lanthanide Contraction (poor 4f shielding)."
  ],
  78: [
    "Aufbau exception: [Xe] 4f¹⁴ 5d⁹ 6s¹. Classic hydrogenation catalyst; forms square-planar cis-platin."
  ],
  79: [
    "Aufbau exception: [Xe] 4f¹⁴ 5d¹⁰ 6s¹. Noble metal soluble only in aqua regia (3 HCl : 1 HNO₃ → H[AuCl₄])."
  ],
  80: [
    "Only liquid metal at room temp (relativistic stabilization of 6s² weakens Hg–Hg metallic bond).",
    "Hg₂²⁺ (mercurous) exists as a covalent [Hg–Hg]²⁺ dimer; Nessler's reagent (K₂HgI₄) detects NH₄⁺."
  ],
  81: [
    "Strong Inert Pair Effect: +1 oxidation state (Tl⁺) is much more stable than +3 (Tl³⁺)."
  ],
  82: [
    "Strong Inert Pair Effect: Pb²⁺ is more stable than Pb⁴⁺; PbO₂ is a powerful oxidizing agent.",
    "PbCrO₄ (chrome yellow) and PbSO₄ (white ppt) are standard salt-analysis tests."
  ],
  83: [
    "Strong Inert Pair Effect: Bi³⁺ is strongly favored over Bi⁵⁺ (BiF₅/sodium bismuthate are strong oxidants)."
  ]
};
function getBlock(z, group, category) {
  if (category === "lanthanide" || category === "actinide") return "f";
  if (z === 2 || group !== null && group <= 2) return "s";
  if (group !== null && group >= 13) return "p";
  return "d";
}
function getValency(group, category, z) {
  if (category === "noble-gas") return 0;
  if (group === 1) return 1;
  if (group === 2) return 2;
  if (group === 13) return 3;
  if (group === 14) return 4;
  if (group === 15) return 3;
  if (group === 16) return 2;
  if (group === 17) return 1;
  if (category === "lanthanide" || category === "actinide") return 3;
  if ([21, 39, 57, 89].includes(z)) return 3;
  if ([22, 40, 72].includes(z)) return 4;
  if ([23, 41, 73].includes(z)) return 5;
  return 2;
}
function fallbackJeeNotes(el, block, valency) {
  const notes = [];
  if (block === "s") {
    notes.push(`Group ${el.group} s-block metal: low IE₁, strong reducing tendency, forms predominantly ionic compounds.`);
    notes.push(`Common group valency = ${valency} (${el.oxidationStates}). Size increases down the group.`);
  } else if (block === "p") {
    notes.push(`Group ${el.group} p-block element: electronegativity & non-metallic character decrease down the group.`);
    if (el.period >= 6) notes.push("Period 6 element shows Inert Pair Effect — lower oxidation state (group − 2) is stabilized.");
    else notes.push(`Common valency = ${valency}; oxidation states span ${el.oxidationStates}.`);
  } else if (block === "d") {
    notes.push(`d-block transition element (${el.period === 4 ? "3d" : el.period === 5 ? "4d" : el.period === 6 ? "5d" : "6d"} series) with variable oxidation states: ${el.oxidationStates}.`);
    if (EXCEPTION_Z.has(el.number)) notes.push(`Aufbau exception (${el.config}) driven by half/fully-filled d-subshell exchange energy.`);
    notes.push("Forms colored hydrated ions, paramagnetic complexes, and acts as industrial catalysts.");
  } else {
    notes.push(`${el.category === "lanthanide" ? "4f Lanthanide" : "5f Actinide"}: poor f-electron shielding drives gradual radius shrinkage (contraction).`);
    notes.push(`Most stable oxidation state is +3 (additional states: ${el.oxidationStates}).`);
  }
  return notes;
}
const JEE_ELEMENTS = ELEMENTS.map((el) => {
  const block = getBlock(el.number, el.group, el.category);
  const valency = getValency(el.group, el.category, el.number);
  const oxList = el.oxidationStates.split(",").map((s) => s.trim()).filter(Boolean);
  const commonOx = el.category === "lanthanide" ? ["+3"] : oxList.slice(0, 2);
  return {
    z: el.number,
    symbol: el.symbol,
    name: el.name,
    mass: el.mass,
    group: el.group,
    period: el.period,
    block,
    category: el.category,
    categoryLabel: CATEGORY_CONFIG[el.category].label,
    shells: getShellCountsFromConfig(el.number),
    config: el.config,
    isException: EXCEPTION_Z.has(el.number),
    radiusPm: el.atomicRadiusPm,
    valency,
    enPauling: el.electronegativity,
    ie1KjMol: el.ionizationEnergy,
    eaKjMol: el.electronAffinity,
    oxidationStates: oxList,
    commonOxStates: commonOx,
    phase: el.phase,
    jeeNotes: SPECIFIC_JEE_NOTES[el.number] ?? fallbackJeeNotes(el, block, valency),
    ieExceptionNote: IE_EXCEPTIONS[el.number]
  };
});
const JEE_ELEMENTS_BY_Z = new Map(
  JEE_ELEMENTS.map((e) => [e.z, e])
);
function BohrPreview3D({
  shells,
  mode = "bohr",
  accentColor = "#38bdf8",
  size = 180,
  className = "",
  interactive = false
}) {
  const containerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let renderer = null;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    const w = container.clientWidth || size;
    const h = container.clientHeight || size;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(0, 0, mode === "cube" ? 4.2 : 6.2);
    scene.add(new AmbientLight(16777215, 1));
    const key = new DirectionalLight(16777215, 1.2);
    key.position.set(4, 5, 5);
    scene.add(key);
    const disposables = [];
    const track = (x) => {
      disposables.push(x);
      return x;
    };
    const root = new Group();
    scene.add(root);
    const color = new Color(accentColor);
    const electrons = [];
    if (mode === "cube") {
      const boxGeo = track(new BoxGeometry(1.75, 1.75, 1.75));
      const edgesGeo = track(new EdgesGeometry(boxGeo));
      const edgesMat = track(new LineBasicMaterial({ color: 16777215, transparent: true, opacity: 0.92 }));
      const wire = new LineSegments(edgesGeo, edgesMat);
      root.add(wire);
      const innerFaceMat = track(
        new MeshBasicMaterial({ color: 16777215, transparent: true, opacity: 0.08, side: DoubleSide })
      );
      root.add(new Mesh(boxGeo, innerFaceMat));
      const innerGeo = track(new OctahedronGeometry(0.62));
      const innerEdge = track(new EdgesGeometry(innerGeo));
      const innerMat = track(new LineBasicMaterial({ color: 16777215, transparent: true, opacity: 0.45 }));
      root.add(new LineSegments(innerEdge, innerMat));
      root.rotation.set(0.52, 0.72, 0);
    } else {
      const nucGeo = track(new SphereGeometry(0.32, 24, 24));
      const nucMat = track(new MeshStandardMaterial({ color: 16777215, emissive: color, emissiveIntensity: 0.35 }));
      root.add(new Mesh(nucGeo, nucMat));
      const count = shells.length;
      const maxR = 2.25;
      const minR = 0.68;
      const eGeo = track(new SphereGeometry(0.095, 14, 14));
      const eMat = track(new MeshBasicMaterial({ color: 16777215 }));
      const ringMat = track(new MeshBasicMaterial({ color: 9741240, transparent: true, opacity: 0.65 }));
      shells.forEach((nElec, idx) => {
        const r = count === 1 ? 1.35 : minR + idx / (count - 1) * (maxR - minR);
        const ringGeo = track(new TorusGeometry(r, 0.018, 8, 72));
        root.add(new Mesh(ringGeo, ringMat));
        for (let i = 0; i < nElec; i++) {
          const m = new Mesh(eGeo, eMat);
          const angle = i / nElec * Math.PI * 2;
          m.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
          root.add(m);
          electrons.push({
            mesh: m,
            r,
            angle,
            speed: 0.75 / (1 + idx * 0.25) * (idx % 2 === 0 ? 1 : -1)
          });
        }
      });
    }
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    const onDown = (e) => {
      if (!interactive) return;
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      root.rotation.y += (e.clientX - prevX) * 0.01;
      root.rotation.x += (e.clientY - prevY) * 0.01;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };
    const dom = renderer.domElement;
    if (interactive) {
      dom.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      if (mode === "cube") {
        root.rotation.y += dt * 0.72;
        root.rotation.x += dt * 0.28;
      } else {
        for (const e of electrons) {
          e.angle += e.speed * dt;
          e.mesh.position.set(Math.cos(e.angle) * e.r, Math.sin(e.angle) * e.r, 0);
        }
        if (!isDragging && interactive) {
          root.rotation.y = Math.sin(now * 4e-4) * 0.22;
        }
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);
    const ro = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      if (nw < 10 || nh < 10) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (interactive) {
        dom.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      }
      disposables.forEach((d) => {
        try {
          d.dispose();
        } catch {
        }
      });
      renderer?.dispose();
    };
  }, [shells, mode, accentColor, size, interactive]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: containerRef, className, style: { width: className ? void 0 : size, height: className ? void 0 : size } });
}
const TREND_OPTIONS = [
  { id: "category", label: "Category" },
  { id: "size", label: "Size (Radius)" },
  { id: "valency", label: "Valency" },
  { id: "en", label: "EN (Pauling)" },
  { id: "ie1", label: "IE₁" },
  { id: "ea", label: "EA" },
  { id: "block", label: "Block" }
];
const BLOCK_COLORS = {
  s: "#b62040",
  p: "#1f7e4d",
  d: "#1d5ec4",
  f: "#a87e0e"
};
const VALENCY_COLORS = {
  0: "#3a4152",
  1: "#0b7c8a",
  2: "#1d5ec4",
  3: "#1f7e4d",
  4: "#c46b1a",
  5: "#a61c8f"
};
const STORAGE_KEY = "jee_periodic_table_prefs_v1";
function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return { trend: "category", block: null, category: null };
}
function heatColor(val, min, max) {
  if (val === null) return "#272c38";
  const t = Math.min(1, Math.max(0, (val - min) / (max - min)));
  const hue = (1 - t) * 215;
  return `hsl(${Math.round(hue)}, 72%, ${Math.round(34 + t * 14)}%)`;
}
function getGridPos(el) {
  if (el.category === "lanthanide") return { row: 9, col: 4 + (el.z - 57) };
  if (el.category === "actinide") return { row: 10, col: 4 + (el.z - 89) };
  return { row: el.period, col: el.group ?? 1 };
}
function PeriodicGrid({ onOpenSheet }) {
  const initial = reactExports.useMemo(loadPrefs, []);
  const [trend, setTrend] = reactExports.useState(initial.trend);
  const [lockedBlock, setLockedBlock] = reactExports.useState(initial.block);
  const [hoveredBlock, setHoveredBlock] = reactExports.useState(null);
  const [lockedCategory, setLockedCategory] = reactExports.useState(initial.category);
  const [hoveredCategory, setHoveredCategory] = reactExports.useState(null);
  const [lockedGroup, setLockedGroup] = reactExports.useState(null);
  const [hoveredGroup, setHoveredGroup] = reactExports.useState(null);
  const [showIeExceptions, setShowIeExceptions] = reactExports.useState(false);
  const [hoveredEl, setHoveredEl] = reactExports.useState(null);
  const [selectedEl, setSelectedEl] = reactExports.useState(JEE_ELEMENTS[0]);
  reactExports.useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ trend, block: lockedBlock, category: lockedCategory })
      );
    } catch {
    }
  }, [trend, lockedBlock, lockedCategory]);
  const activeBlock = hoveredBlock ?? lockedBlock;
  const activeCategory = hoveredCategory ?? lockedCategory;
  const activeGroup = hoveredGroup ?? lockedGroup;
  const previewEl = hoveredEl ?? selectedEl;
  const isDimmed = (el) => {
    if (activeBlock && el.block !== activeBlock) return true;
    if (activeCategory && el.category !== activeCategory) return true;
    if (activeGroup !== null && el.group !== activeGroup) return true;
    if (trend === "ie1" && showIeExceptions && !el.ieExceptionNote) return true;
    return false;
  };
  const getTileBg = (el) => {
    switch (trend) {
      case "category":
        return CATEGORY_CONFIG[el.category].color;
      case "block":
        return BLOCK_COLORS[el.block];
      case "valency":
        return VALENCY_COLORS[Math.min(5, el.valency)] ?? "#52418a";
      case "size":
        return heatColor(el.radiusPm, 31, 298);
      case "en":
        return heatColor(el.enPauling, 0.7, 4);
      case "ie1":
        return heatColor(el.ie1KjMol, 375, 2375);
      case "ea":
        return heatColor(el.eaKjMol, -120, 350);
    }
  };
  const getTileBadge = (el) => {
    if (trend === "size") return el.radiusPm ? `${el.radiusPm}` : "—";
    if (trend === "valency") return `V:${el.valency}`;
    if (trend === "en") return el.enPauling !== null ? el.enPauling.toFixed(1) : "—";
    if (trend === "ie1") return el.ie1KjMol ? `${el.ie1KjMol}` : "—";
    if (trend === "ea") return el.eaKjMol !== null ? `${Math.round(el.eaKjMol)}` : "—";
    if (trend === "block") return el.block;
    return null;
  };
  const previewBg = CATEGORY_CONFIG[previewEl.category].color;
  const activeHeaderGroup = hoveredEl?.group ?? activeGroup;
  const activeHeaderPeriod = hoveredEl?.period ?? null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-[#10121a] border border-white/10 p-4 sm:p-5 text-slate-100 space-y-4 shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-1.5 bg-[#0a0c12] p-1 rounded-xl border border-white/10", children: TREND_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setTrend(opt.id),
          className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${trend === opt.id ? "bg-white text-[#0b0d12] shadow-sm" : "text-slate-300 hover:text-white hover:bg-white/10"}`,
          children: opt.label
        },
        opt.id
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-xs text-slate-300", children: [
        trend === "ie1" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => setShowIeExceptions((v) => !v),
            className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold cursor-pointer transition-all ${showIeExceptions ? "bg-amber-500/20 border-amber-400 text-amber-300" : "bg-white/5 border-white/15 text-slate-300 hover:border-amber-400/50"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }),
              "JEE Exceptions (Be>B, N>O, Mg>Al, P>S)"
            ]
          }
        ),
        (trend === "size" || trend === "en" || trend === "ie1" || trend === "ea") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-slate-400", children: trend === "size" ? "31 pm" : trend === "en" ? "0.7" : trend === "ie1" ? "375 kJ/mol" : "−120 kJ/mol" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-2.5 w-28 rounded-full border border-white/10",
              style: {
                background: "linear-gradient(90deg, hsl(215,72%,34%), hsl(150,72%,39%), hsl(80,72%,44%), hsl(0,72%,48%))"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-slate-400", children: trend === "size" ? "298 pm" : trend === "en" ? "4.0" : trend === "ie1" ? "2375 kJ/mol" : "350 kJ/mol" })
        ] }),
        (lockedBlock || lockedCategory || lockedGroup !== null) && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => {
              setLockedBlock(null);
              setLockedCategory(null);
              setLockedGroup(null);
            },
            className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold cursor-pointer",
            children: "Clear Filter"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid gap-[4px] min-w-[1000px] items-stretch",
        style: {
          gridTemplateColumns: "40px repeat(18, minmax(48px, 1fr))",
          gridTemplateRows: "28px repeat(7, 56px) 12px 56px 56px"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-center text-[10px] leading-tight text-slate-400 font-semibold pr-1 select-none", style: { gridRow: 1, gridColumn: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Grp →" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "↓ Per" })
          ] }),
          Array.from({ length: 18 }, (_, i) => i + 1).map((g) => {
            const lit = activeHeaderGroup === g;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                style: { gridRow: 1, gridColumn: g + 1 },
                onMouseEnter: () => setHoveredGroup(g),
                onMouseLeave: () => setHoveredGroup(null),
                onClick: () => setLockedGroup((cur) => cur === g ? null : g),
                className: `rounded text-xs font-bold flex items-center justify-center transition-colors cursor-pointer ${lit ? "text-white bg-white/15" : "text-slate-400 hover:text-white"}`,
                title: `Spotlight Group ${g}`,
                children: g
              },
              `g-${g}`
            );
          }),
          Array.from({ length: 7 }, (_, i) => i + 1).map((p) => {
            const lit = activeHeaderPeriod === p;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: { gridRow: p + 1, gridColumn: 1 },
                className: `rounded text-xs font-bold flex items-center justify-center transition-colors select-none ${lit ? "text-white bg-white/15" : "text-slate-400"}`,
                children: p
              },
              `p-${p}`
            );
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: { gridRow: 2, gridColumn: "14 / 19" },
              className: "flex items-center justify-center gap-2 select-none px-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-bold tracking-widest text-slate-400 uppercase mr-1", children: "Block" }),
                ["s", "p", "d", "f"].map((b) => {
                  const active = activeBlock === b;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      onMouseEnter: () => setHoveredBlock(b),
                      onMouseLeave: () => setHoveredBlock(null),
                      onClick: () => setLockedBlock((cur) => cur === b ? null : b),
                      className: `w-7 h-7 rounded-md font-serif italic font-bold text-sm transition-all cursor-pointer flex items-center justify-center ${active ? "bg-white text-[#0b0d12] scale-110 shadow-md" : "text-slate-300 bg-white/5 hover:bg-white/20"}`,
                      title: `Filter ${b}-block`,
                      children: b
                    },
                    b
                  );
                })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                gridRow: "2 / 5",
                gridColumn: "4 / 14",
                backgroundColor: previewBg
              },
              className: "rounded-lg mx-1 my-0.5 px-5 py-3 flex items-center justify-between gap-4 shadow-xl transition-colors duration-200 relative overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/25 pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col justify-between h-full min-w-[96px] py-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-white/90 leading-none", children: previewEl.z }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl font-semibold tracking-tight text-white leading-none my-auto", children: previewEl.symbol }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-white/90", children: previewEl.mass })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 hidden sm:flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  BohrPreview3D,
                  {
                    shells: previewEl.shells,
                    mode: "cube",
                    accentColor: "#ffffff",
                    size: 112
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex-1 min-w-0 flex flex-col justify-between h-full py-0.5 text-white", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-extrabold tracking-wider uppercase truncate", children: previewEl.name }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        onClick: () => onOpenSheet(previewEl),
                        className: "shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/30 hover:bg-black/50 text-white text-xs font-bold border border-white/25 transition-colors cursor-pointer",
                        children: [
                          "Open JEE Sheet ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1 text-xs mt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/75 uppercase tracking-wide text-[10px]", children: "Block / G,P" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                        previewEl.block,
                        " · ",
                        previewEl.group ?? "f",
                        ", ",
                        previewEl.period
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/75 uppercase tracking-wide text-[10px]", children: "Phase" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: previewEl.phase })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/75 uppercase tracking-wide text-[10px]", children: "Ox. States" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold font-mono truncate", children: previewEl.oxidationStates.join(", ") })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/75 uppercase tracking-wide text-[10px]", children: "Radius / Val." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold font-mono", children: [
                        previewEl.radiusPm ?? "—",
                        "pm · V=",
                        previewEl.valency
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 flex justify-between gap-2 pt-0.5 border-t border-white/15", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/75 uppercase tracking-wide text-[10px]", children: "Config" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold truncate", children: [
                        previewEl.config,
                        previewEl.isException ? " ★" : ""
                      ] })
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              style: { gridRow: 7, gridColumn: 4 },
              onMouseEnter: () => setHoveredCategory("lanthanide"),
              onMouseLeave: () => setHoveredCategory(null),
              onClick: () => setLockedCategory((c) => c === "lanthanide" ? null : "lanthanide"),
              className: "rounded-md bg-[#181b25] hover:bg-[#a87e0e]/40 text-amber-300 font-bold text-sm flex items-center justify-center cursor-pointer transition-colors",
              title: "Lanthanides (57–71)",
              children: "*"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              style: { gridRow: 8, gridColumn: 4 },
              onMouseEnter: () => setHoveredCategory("actinide"),
              onMouseLeave: () => setHoveredCategory(null),
              onClick: () => setLockedCategory((c) => c === "actinide" ? null : "actinide"),
              className: "rounded-md bg-[#181b25] hover:bg-[#686250]/60 text-stone-300 font-bold text-sm flex items-center justify-center cursor-pointer transition-colors",
              title: "Actinides (89–103)",
              children: "**"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { gridRow: 10, gridColumn: "1 / 4" }, className: "flex items-center justify-end pr-2 text-xs font-semibold text-slate-300 select-none", children: "* Lanthanides" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { gridRow: 11, gridColumn: "1 / 4" }, className: "flex items-center justify-end pr-2 text-xs font-semibold text-slate-300 select-none", children: "** Actinides" }),
          JEE_ELEMENTS.map((el) => {
            const { row, col } = getGridPos(el);
            const gridRow = row <= 7 ? row + 1 : row + 1;
            const dimmed = isDimmed(el);
            const isSel = selectedEl.z === el.z;
            const bg = getTileBg(el);
            const badge = getTileBadge(el);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                style: {
                  gridRow,
                  gridColumn: col + 1,
                  backgroundColor: bg
                },
                onMouseEnter: () => setHoveredEl(el),
                onMouseLeave: () => setHoveredEl(null),
                onClick: () => {
                  setSelectedEl(el);
                  onOpenSheet(el);
                },
                className: `rounded-[5px] px-1 py-0.5 flex flex-col justify-between items-start relative text-white transition-all duration-200 cursor-pointer select-none ${dimmed ? "opacity-20 grayscale-[65%] scale-[0.97]" : "opacity-100 hover:scale-[1.12] hover:z-30 hover:shadow-[0_6px_20px_rgba(0,0,0,0.65)]"} ${isSel && !dimmed ? "ring-2 ring-white/90 z-20" : ""}`,
                title: `${el.z} ${el.name} (${el.symbol}) — Click for JEE Sheet`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex items-center justify-between leading-none", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-white/90", children: el.z }),
                    badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono text-white/95 font-bold", children: badge })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-full text-center text-[17px] font-semibold leading-none pb-1.5 tracking-tight", children: el.symbol })
                ]
              },
              el.z
            );
          })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-white/10", children: ORDERED_CATEGORIES.map((catId) => {
      const cfg = CATEGORY_CONFIG[catId];
      const isActive = activeCategory === catId;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onMouseEnter: () => setHoveredCategory(catId),
          onMouseLeave: () => setHoveredCategory(null),
          onClick: () => setLockedCategory((cur) => cur === catId ? null : catId),
          className: `px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${cfg.pillClass} ${isActive ? "scale-105 text-white shadow-md" : "bg-transparent hover:bg-white/5"}`,
          style: isActive ? { backgroundColor: cfg.color, borderColor: cfg.color } : void 0,
          children: cfg.label
        },
        catId
      );
    }) })
  ] });
}
function ElementJeeSheet({ element, onBack, onNavigate }) {
  const cat = CATEGORY_CONFIG[element.category];
  const neutrons = Math.max(0, Math.round(element.mass) - element.z);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onBack();
      else if (e.key === "ArrowLeft" && element.z > 1) onNavigate(element.z - 1);
      else if (e.key === "ArrowRight" && element.z < 118) onNavigate(element.z + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [element.z, onBack, onNavigate]);
  const cardClass = "rounded-xl bg-[#151821] border border-white/10 p-5 sm:p-6 shadow-lg";
  const badgeClass = "inline-block px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#222836] text-slate-200 border border-white/10";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl bg-[#0b0d12] border border-white/10 p-5 sm:p-8 text-slate-100 animate-in fade-in duration-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: onBack,
          className: "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#181c26] hover:bg-[#232938] border border-white/10 text-sm font-semibold text-slate-100 transition-colors cursor-pointer",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            "Back to Table"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            disabled: element.z <= 1,
            onClick: () => onNavigate(element.z - 1),
            className: "w-10 h-10 rounded-full bg-white text-[#0b0d12] hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer",
            title: "Previous element (←)",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-slate-400 px-1", children: [
          element.z,
          " / 118"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            disabled: element.z >= 118,
            onClick: () => onNavigate(element.z + 1),
            className: "w-10 h-10 rounded-full bg-white text-[#0b0d12] hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer",
            title: "Next element (→)",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-4 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cardClass, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-sm font-bold tracking-[0.22em] uppercase text-slate-200 border-b border-white/10 pb-3 mb-5", children: element.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "w-32 h-32 rounded-xl border-2 flex flex-col items-center justify-center relative shrink-0",
                style: { borderColor: cat.color, backgroundColor: `${cat.color}18` },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2.5 left-3 text-sm font-semibold text-slate-300", children: element.z }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl font-semibold tracking-tight text-white", children: element.symbol })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm min-w-[100px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Group" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: element.group ?? "—" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Period" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: element.period })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Block" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: element.block })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-center mt-6 pt-5 border-t border-white/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-400", children: "Protons" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white mt-1", children: element.z })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-400", children: "Neutrons" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white mt-1", children: neutrons })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-400", children: "Electrons" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white mt-1", children: element.z })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardClass} space-y-4`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: badgeClass, children: "Oxidation States" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: element.oxidationStates.map((ox) => {
            const isCommon = element.commonOxStates.includes(ox);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `px-3.5 py-1.5 rounded-lg text-sm font-mono border ${isCommon ? "font-bold text-white border-white/40" : "text-slate-300 bg-white/5 border-white/10"}`,
                style: isCommon ? { backgroundColor: `${cat.color}55`, borderColor: cat.color } : void 0,
                children: ox
              },
              ox
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-slate-400 leading-relaxed", children: [
            "Highlighted states are most common / stable.",
            element.block === "p" && element.period >= 6 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-300", children: [
              " Inert pair effect strongly stabilizes the lower state (+",
              element.valency === 3 ? 1 : element.valency - 2,
              ")."
            ] }),
            element.category === "lanthanide" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-300", children: " +3 is the dominant stable state across Lanthanides." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-8 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardClass} grid grid-cols-1 md:grid-cols-12 gap-6 items-center`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-7 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: badgeClass, children: "Identity & Shell Structure" }),
              element.isException && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }),
                " Aufbau Exception"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 border-b border-white/10 pb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Atomic Mass" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-white", children: [
                  element.mass,
                  " u"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 border-b border-white/10 pb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", style: { color: "#f8fafc" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-2.5 h-2.5 rounded-sm mr-2 align-middle", style: { backgroundColor: cat.color } }),
                  element.categoryLabel
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 border-b border-white/10 pb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Phase (STP)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-white", children: element.phase })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 border-b border-white/10 pb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Electrons per shell" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-white", children: element.shells.join(", ") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400", children: "Electronic Config" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono font-bold ${element.isException ? "text-amber-300" : "text-white"}`, children: element.config })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-5 flex flex-col items-center justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 h-48 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              BohrPreview3D,
              {
                shells: element.shells,
                mode: "bohr",
                accentColor: cat.color,
                size: 192,
                interactive: true
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-slate-400 mt-1", children: "Drag to tilt · Simplified Bohr shell view" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardClass} space-y-4`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: badgeClass, children: "Periodic Properties Snapshot" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3", children: [
            { label: "Atomic Radius", value: element.radiusPm ? `${element.radiusPm} pm` : "N/A", note: "Covalent / calc." },
            { label: "Valency", value: String(element.valency), note: "Primary / group" },
            { label: "Pauling EN", value: element.enPauling !== null ? element.enPauling.toFixed(2) : "N/A", note: "F = 3.98 max" },
            { label: "1st IE (IE₁)", value: element.ie1KjMol ? `${element.ie1KjMol}` : "N/A", note: "kJ/mol" },
            { label: "Electron Affinity", value: element.eaKjMol !== null ? `${element.eaKjMol}` : "N/A", note: "kJ/mol (ΔE)" }
          ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-[#0e1118] border border-white/10 p-3.5 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-400", children: stat.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-white font-mono", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-500", children: stat.note })
          ] }, stat.label)) }),
          element.ieExceptionNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3.5 py-2.5 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "JEE IE₁ Anomaly:" }),
              " ",
              element.ieExceptionNote
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardClass} space-y-4`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: badgeClass, children: "NCERT / Board & JEE Must-Knows" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-sky-400" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 text-sm text-slate-200 leading-relaxed list-disc list-inside", children: element.jeeNotes.map((note, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: note }, idx)) })
        ] })
      ] })
    ] })
  ] });
}
function PeriodicTable3D(props) {
  const [activeElement, setActiveElement] = reactExports.useState(null);
  const handleNavigate = (z) => {
    const el = JEE_ELEMENTS_BY_Z.get(z);
    if (el) setActiveElement(el);
  };
  const handleReset = () => {
    setActiveElement(null);
    try {
      localStorage.removeItem("jee_periodic_table_prefs_v1");
    } catch {
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SimulatorWorkspace, { ...props, onReset: handleReset, fullWidthCanvas: true, children: activeElement ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    ElementJeeSheet,
    {
      element: activeElement,
      onBack: () => setActiveElement(null),
      onNavigate: handleNavigate
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodicGrid, { onOpenSheet: setActiveElement }) });
}
export {
  PeriodicTable3D as default
};
