import { d as useAppContext, j as jsxRuntimeExports, aI as TriangleAlert, l as Sparkles, aM as Atom, W as ArrowLeft, v as ChevronLeft, w as ChevronRight } from "./index--Tm2cokZ.js";
import { b as reactExports } from "./vendor-charts-B5yj8cA-.js";
import { g as getShellCountsFromConfig } from "./chemistryEngine-B3GxxMya.js";
import { A as ArrowRight } from "./arrow-right-BUgauLIS.js";
import { W as WebGLRenderer, S as Scene, P as PerspectiveCamera, A as AmbientLight, D as DirectionalLight, G as Group, k as Color, b as SphereGeometry, d as MeshStandardMaterial, c as Mesh, M as MeshBasicMaterial, T as TorusGeometry, V as Vector3, B as BufferGeometry, F as Float32BufferAttribute, L as LineBasicMaterial, l as LineSegments, m as CylinderGeometry } from "./three.module-BCPhYjFQ.js";
import { O as Orbit, G as Grid3x3, S as SimulatorWorkspace } from "./ToolsLabDashboard-BYDkVa2D.js";
import { F as FlaskConical } from "./OthersPage-DrZuKAYh.js";
import "./vendor-firebase-C_hAKoH5.js";
import "./QuestionsPage-CcpgvDhD.js";
import "./vendor-math-DSzbeUdl.js";
import "./zap-r3tpIcsS.js";
import "./trash-2-DeYloQFv.js";
import "./info-BhyW3RkB.js";
import "./ellipsis-vertical-CPKQcOmG.js";
import "./trophy-D1kJqVmV.js";
import "./clock-BKk4wB0N.js";
import "./circle-check-Borgi1zp.js";
import "./circle-x-ClvDYPTT.js";
import "./camera-Dzzxi_dL.js";
import "./star-DPh5xEPD.js";
import "./minimize-2-sKI_IQGL.js";
import "./waves-B3ksWjpE.js";
import "./badge-C_PxDUTA.js";
import "./refresh-cw-B1CYC6iL.js";
import "./folder-open-BzcyrU8p.js";
import "./download-BSDs5muN.js";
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
const TREND_OPTIONS = [
  { id: "category", label: "Families" },
  { id: "size", label: "Atomic Radius" },
  { id: "valency", label: "Valency" },
  { id: "en", label: "EN (Pauling)" },
  { id: "ie1", label: "IE₁" },
  { id: "ea", label: "EA" },
  { id: "block", label: "Block" }
];
const PT_CATEGORY_STYLES = {
  "nonmetal": {
    lightBg: "#eef6ff",
    lightText: "#1d5fc9",
    lightBorder: "#dbeafe",
    darkBg: "rgba(56, 189, 248, 0.14)",
    darkText: "#7dd3fc",
    darkBorder: "rgba(56, 189, 248, 0.28)",
    accent: "#2563eb"
  },
  "alkali-metal": {
    lightBg: "#e6faf8",
    lightText: "#0891b2",
    lightBorder: "#ccf4ef",
    darkBg: "rgba(34, 211, 238, 0.14)",
    darkText: "#67e8f9",
    darkBorder: "rgba(34, 211, 238, 0.28)",
    accent: "#06b6d4"
  },
  "alkaline-earth": {
    lightBg: "#fdecef",
    lightText: "#dc1f46",
    lightBorder: "#fbd5dd",
    darkBg: "rgba(251, 113, 133, 0.15)",
    darkText: "#fda4af",
    darkBorder: "rgba(251, 113, 133, 0.3)",
    accent: "#e11d48"
  },
  "transition-metal": {
    lightBg: "#f3efff",
    lightText: "#6d35d8",
    lightBorder: "#e6ddff",
    darkBg: "rgba(167, 139, 250, 0.15)",
    darkText: "#c4b5fd",
    darkBorder: "rgba(167, 139, 250, 0.3)",
    accent: "#7c3aed"
  },
  "post-transition": {
    lightBg: "#e8f8f0",
    lightText: "#0b6e44",
    lightBorder: "#d1f0df",
    darkBg: "rgba(52, 211, 153, 0.14)",
    darkText: "#6ee7b7",
    darkBorder: "rgba(52, 211, 153, 0.28)",
    accent: "#059669"
  },
  "metalloid": {
    lightBg: "#fdf6e3",
    lightText: "#a15a07",
    lightBorder: "#f8e8c1",
    darkBg: "rgba(251, 191, 36, 0.14)",
    darkText: "#fcd34d",
    darkBorder: "rgba(251, 191, 36, 0.28)",
    accent: "#d97706"
  },
  "halogen": {
    lightBg: "#e6f3ff",
    lightText: "#0c63b8",
    lightBorder: "#cfe6ff",
    darkBg: "rgba(59, 130, 246, 0.16)",
    darkText: "#93c5fd",
    darkBorder: "rgba(59, 130, 246, 0.32)",
    accent: "#0284c7"
  },
  "noble-gas": {
    lightBg: "#fdedf3",
    lightText: "#be185d",
    lightBorder: "#fad4e2",
    darkBg: "rgba(244, 114, 182, 0.15)",
    darkText: "#f9a8d4",
    darkBorder: "rgba(244, 114, 182, 0.3)",
    accent: "#db2777"
  },
  "lanthanide": {
    lightBg: "#e8f4fc",
    lightText: "#0c4f78",
    lightBorder: "#cfe7f7",
    darkBg: "rgba(96, 165, 250, 0.15)",
    darkText: "#93c5fd",
    darkBorder: "rgba(96, 165, 250, 0.3)",
    accent: "#0284c7"
  },
  "actinide": {
    lightBg: "#fff1e6",
    lightText: "#c2410c",
    lightBorder: "#ffdfc6",
    darkBg: "rgba(251, 146, 60, 0.15)",
    darkText: "#fdba74",
    darkBorder: "rgba(251, 146, 60, 0.3)",
    accent: "#ea580c"
  },
  "superheavy": {
    lightBg: "#f1f3f5",
    lightText: "#374151",
    lightBorder: "#e2e6ea",
    darkBg: "rgba(148, 163, 184, 0.14)",
    darkText: "#cbd5e1",
    darkBorder: "rgba(148, 163, 184, 0.28)",
    accent: "#64748b"
  }
};
function getElementVisualStyle(el) {
  if (el.z >= 109 && el.z <= 118) return PT_CATEGORY_STYLES.superheavy;
  return PT_CATEGORY_STYLES[el.category] ?? PT_CATEGORY_STYLES.nonmetal;
}
const FAMILY_FILTERS = [
  {
    id: "alkali",
    label: "Alkali Metals",
    shortNote: "Grp 1",
    accent: "#0891b2",
    lightBg: "#e6faf8",
    lightText: "#0e7490",
    darkBg: "rgba(34,211,238,0.16)",
    darkText: "#67e8f9",
    match: (el) => el.category === "alkali-metal"
  },
  {
    id: "alkaline",
    label: "Alkaline Earth",
    shortNote: "Grp 2",
    accent: "#dc1f46",
    lightBg: "#fdecef",
    lightText: "#be123c",
    darkBg: "rgba(251,113,133,0.16)",
    darkText: "#fda4af",
    match: (el) => el.category === "alkaline-earth"
  },
  {
    id: "transition",
    label: "Transition Metals",
    shortNote: "d-block",
    accent: "#6d35d8",
    lightBg: "#f3efff",
    lightText: "#5b21b6",
    darkBg: "rgba(167,139,250,0.16)",
    darkText: "#c4b5fd",
    match: (el) => el.category === "transition-metal"
  },
  {
    id: "boron",
    label: "Boron Family",
    shortNote: "Grp 13",
    accent: "#059669",
    lightBg: "#e8f8f0",
    lightText: "#047857",
    darkBg: "rgba(52,211,153,0.16)",
    darkText: "#6ee7b7",
    match: (el) => el.group === 13
  },
  {
    id: "carbon",
    label: "Carbon Family",
    shortNote: "Grp 14",
    accent: "#b45309",
    lightBg: "#fdf6e3",
    lightText: "#92400e",
    darkBg: "rgba(251,191,36,0.16)",
    darkText: "#fcd34d",
    match: (el) => el.group === 14
  },
  {
    id: "pnictogen",
    label: "Pnictogens",
    shortNote: "Grp 15 · N",
    accent: "#1d5fc9",
    lightBg: "#eef6ff",
    lightText: "#1e40af",
    darkBg: "rgba(96,165,250,0.16)",
    darkText: "#93c5fd",
    match: (el) => el.group === 15
  },
  {
    id: "chalcogen",
    label: "Chalcogens",
    shortNote: "Grp 16 · O",
    accent: "#0284c7",
    lightBg: "#e6f3ff",
    lightText: "#0369a1",
    darkBg: "rgba(56,189,248,0.16)",
    darkText: "#7dd3fc",
    match: (el) => el.group === 16
  },
  {
    id: "halogen",
    label: "Halogens",
    shortNote: "Grp 17",
    accent: "#0c63b8",
    lightBg: "#e0f2fe",
    lightText: "#075985",
    darkBg: "rgba(14,165,233,0.18)",
    darkText: "#7dd3fc",
    match: (el) => el.category === "halogen"
  },
  {
    id: "noble",
    label: "Noble Gases",
    shortNote: "Grp 18",
    accent: "#be185d",
    lightBg: "#fdedf3",
    lightText: "#9d174d",
    darkBg: "rgba(244,114,182,0.16)",
    darkText: "#f9a8d4",
    match: (el) => el.category === "noble-gas"
  },
  {
    id: "metalloid",
    label: "Metalloids",
    accent: "#a15a07",
    lightBg: "#fdf6e3",
    lightText: "#92400e",
    darkBg: "rgba(251,191,36,0.16)",
    darkText: "#fcd34d",
    match: (el) => el.category === "metalloid"
  },
  {
    id: "post-transition",
    label: "Post-Transition",
    accent: "#0b6e44",
    lightBg: "#e8f8f0",
    lightText: "#065f46",
    darkBg: "rgba(52,211,153,0.16)",
    darkText: "#6ee7b7",
    match: (el) => el.category === "post-transition"
  },
  {
    id: "nonmetal",
    label: "Nonmetals",
    accent: "#1d5fc9",
    lightBg: "#eef6ff",
    lightText: "#1d4ed8",
    darkBg: "rgba(56,189,248,0.16)",
    darkText: "#7dd3fc",
    match: (el) => el.category === "nonmetal"
  },
  {
    id: "lanthanide",
    label: "Lanthanides",
    shortNote: "4f",
    accent: "#0c4f78",
    lightBg: "#e8f4fc",
    lightText: "#0c4a6e",
    darkBg: "rgba(96,165,250,0.16)",
    darkText: "#93c5fd",
    match: (el) => el.category === "lanthanide"
  },
  {
    id: "actinide",
    label: "Actinides",
    shortNote: "5f",
    accent: "#c2410c",
    lightBg: "#fff1e6",
    lightText: "#9a3412",
    darkBg: "rgba(251,146,60,0.16)",
    darkText: "#fdba74",
    match: (el) => el.category === "actinide"
  }
];
const BLOCK_STYLES = {
  s: PT_CATEGORY_STYLES["alkaline-earth"],
  p: PT_CATEGORY_STYLES["post-transition"],
  d: PT_CATEGORY_STYLES["transition-metal"],
  f: PT_CATEGORY_STYLES["lanthanide"]
};
const VALENCY_STYLES = {
  0: PT_CATEGORY_STYLES["superheavy"],
  1: PT_CATEGORY_STYLES["alkali-metal"],
  2: PT_CATEGORY_STYLES["nonmetal"],
  3: PT_CATEGORY_STYLES["post-transition"],
  4: PT_CATEGORY_STYLES["metalloid"],
  5: PT_CATEGORY_STYLES["transition-metal"]
};
const STORAGE_KEY = "jee_periodic_table_prefs_v2";
function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return { trend: "category", block: null, family: null };
}
function heatStyle(val, min, max, isDark) {
  if (val === null) {
    return {
      bg: isDark ? "rgba(148,163,184,0.1)" : "#f1f3f5",
      text: isDark ? "#94a3b8" : "#64748b",
      border: isDark ? "rgba(148,163,184,0.2)" : "#e2e8f0"
    };
  }
  const t = Math.min(1, Math.max(0, (val - min) / (max - min)));
  const hue = Math.round((1 - t) * 215);
  return {
    bg: isDark ? `hsla(${hue}, 70%, 50%, 0.22)` : `hsl(${hue}, 82%, 93%)`,
    text: isDark ? `hsl(${hue}, 85%, 78%)` : `hsl(${hue}, 75%, 28%)`,
    border: isDark ? `hsla(${hue}, 70%, 60%, 0.35)` : `hsl(${hue}, 70%, 84%)`
  };
}
function getGridPos(el) {
  if (el.z === 57) return { row: 6, col: 3 };
  if (el.z === 89) return { row: 7, col: 3 };
  if (el.z >= 58 && el.z <= 71) return { row: 9, col: 4 + (el.z - 58) };
  if (el.z >= 90 && el.z <= 103) return { row: 10, col: 4 + (el.z - 90) };
  return { row: el.period, col: el.group ?? 1 };
}
function PeriodicGrid({ onOpenSheet }) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const initial = reactExports.useMemo(loadPrefs, []);
  const [trend, setTrend] = reactExports.useState(initial.trend);
  const [lockedBlock, setLockedBlock] = reactExports.useState(initial.block);
  const [hoveredBlock, setHoveredBlock] = reactExports.useState(null);
  const [lockedFamily, setLockedFamily] = reactExports.useState(initial.family);
  const [hoveredFamily, setHoveredFamily] = reactExports.useState(null);
  const [lockedGroup, setLockedGroup] = reactExports.useState(null);
  const [hoveredGroup, setHoveredGroup] = reactExports.useState(null);
  const [showIeExceptions, setShowIeExceptions] = reactExports.useState(false);
  const [hoveredEl, setHoveredEl] = reactExports.useState(null);
  const [selectedEl, setSelectedEl] = reactExports.useState(JEE_ELEMENTS[0]);
  reactExports.useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ trend, block: lockedBlock, family: lockedFamily })
      );
    } catch {
    }
  }, [trend, lockedBlock, lockedFamily]);
  const activeBlock = hoveredBlock ?? lockedBlock;
  const activeFamilyId = hoveredFamily ?? lockedFamily;
  const activeFamilyObj = reactExports.useMemo(
    () => FAMILY_FILTERS.find((f) => f.id === activeFamilyId) ?? null,
    [activeFamilyId]
  );
  const activeGroup = hoveredGroup ?? lockedGroup;
  const previewEl = hoveredEl ?? selectedEl;
  const isDimmed = (el) => {
    if (activeBlock && el.block !== activeBlock) return true;
    if (activeFamilyObj && !activeFamilyObj.match(el)) return true;
    if (activeGroup !== null && el.group !== activeGroup) return true;
    if (trend === "ie1" && showIeExceptions && !el.ieExceptionNote) return true;
    return false;
  };
  const getTileColors = (el) => {
    switch (trend) {
      case "category": {
        const st = getElementVisualStyle(el);
        return isDark ? { bg: st.darkBg, text: st.darkText, border: st.darkBorder } : { bg: st.lightBg, text: st.lightText, border: st.lightBorder };
      }
      case "block": {
        const st = BLOCK_STYLES[el.block];
        return isDark ? { bg: st.darkBg, text: st.darkText, border: st.darkBorder } : { bg: st.lightBg, text: st.lightText, border: st.lightBorder };
      }
      case "valency": {
        const st = VALENCY_STYLES[Math.min(5, el.valency)] ?? PT_CATEGORY_STYLES["transition-metal"];
        return isDark ? { bg: st.darkBg, text: st.darkText, border: st.darkBorder } : { bg: st.lightBg, text: st.lightText, border: st.lightBorder };
      }
      case "size":
        return heatStyle(el.radiusPm, 31, 298, isDark);
      case "en":
        return heatStyle(el.enPauling, 0.7, 4, isDark);
      case "ie1":
        return heatStyle(el.ie1KjMol, 375, 2375, isDark);
      case "ea":
        return heatStyle(el.eaKjMol, -120, 350, isDark);
    }
  };
  const getTileBadge = (el) => {
    if (trend === "size") return el.radiusPm ? `${el.radiusPm}` : "—";
    if (trend === "valency") return `V${el.valency}`;
    if (trend === "en") return el.enPauling !== null ? el.enPauling.toFixed(1) : "—";
    if (trend === "ie1") return el.ie1KjMol ? `${el.ie1KjMol}` : "—";
    if (trend === "ea") return el.eaKjMol !== null ? `${Math.round(el.eaKjMol)}` : "—";
    if (trend === "block") return el.block;
    return null;
  };
  const previewStyle = getElementVisualStyle(previewEl);
  const hasFilter = Boolean(lockedBlock || lockedFamily || lockedGroup !== null || showIeExceptions);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-3xl border p-4 sm:p-6 space-y-4 transition-colors duration-300 shadow-sm ${isDark ? "bg-[#0d1017] border-white/10 text-slate-100" : "bg-white border-slate-200/80 text-slate-900"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `flex flex-wrap items-center gap-1 p-1 rounded-2xl border ${isDark ? "bg-white/5 border-white/10" : "bg-slate-100/80 border-slate-200/70"}`,
              children: TREND_OPTIONS.map((opt) => {
                const active = trend === opt.id;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: () => setTrend(opt.id),
                    className: `px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${active ? isDark ? "bg-white text-slate-950 shadow-sm" : "bg-white text-slate-900 shadow-sm" : isDark ? "text-slate-300 hover:text-white hover:bg-white/10" : "text-slate-600 hover:text-slate-900 hover:bg-white/60"}`,
                    children: opt.label
                  },
                  opt.id
                );
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-1 px-2 py-1 rounded-xl border text-xs ${isDark ? "bg-white/5 border-white/10" : "bg-slate-50 border-slate-200"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold uppercase tracking-wider text-[10px] mr-1 ${isDark ? "text-slate-400" : "text-slate-500"}`, children: "Block" }),
                  ["s", "p", "d", "f"].map((b) => {
                    const active = activeBlock === b;
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        onMouseEnter: () => setHoveredBlock(b),
                        onMouseLeave: () => setHoveredBlock(null),
                        onClick: () => setLockedBlock((cur) => cur === b ? null : b),
                        className: `w-6 h-6 rounded-lg font-serif italic font-bold text-xs transition-all cursor-pointer ${active ? isDark ? "bg-white text-slate-950 shadow" : "bg-slate-900 text-white shadow" : isDark ? "text-slate-300 hover:bg-white/10" : "text-slate-600 hover:bg-slate-200/70"}`,
                        children: b
                      },
                      b
                    );
                  })
                ]
              }
            ),
            trend === "ie1" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setShowIeExceptions((v) => !v),
                className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${showIeExceptions ? "bg-amber-500/15 border-amber-500/50 text-amber-600 dark:text-amber-300" : isDark ? "bg-white/5 border-white/10 text-slate-300 hover:border-amber-400/50" : "bg-white border-slate-200 text-slate-700 hover:border-amber-400"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }),
                  "IE₁ Exceptions"
                ]
              }
            ),
            hasFilter && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => {
                  setLockedBlock(null);
                  setLockedFamily(null);
                  setLockedGroup(null);
                  setShowIeExceptions(false);
                },
                className: `px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${isDark ? "bg-white/10 hover:bg-white/20 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`,
                children: "Clear Filter"
              }
            )
          ] })
        ] }),
        (trend === "size" || trend === "en" || trend === "ie1" || trend === "ea") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`, children: trend === "size" ? "31 pm" : trend === "en" ? "0.7" : trend === "ie1" ? "375 kJ/mol" : "−120 kJ/mol" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-2 w-32 rounded-full",
              style: {
                background: isDark ? "linear-gradient(90deg, hsla(215,75%,55%,0.65), hsla(150,75%,50%,0.65), hsla(60,80%,55%,0.7), hsla(0,80%,60%,0.75))" : "linear-gradient(90deg, hsl(215,82%,80%), hsl(150,75%,78%), hsl(60,85%,76%), hsl(0,82%,78%))"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`, children: trend === "size" ? "298 pm" : trend === "en" ? "4.0" : trend === "ie1" ? "2375 kJ/mol" : "350 kJ/mol" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 pb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider mr-1 ${isDark ? "text-slate-400" : "text-slate-500"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
            " Families:"
          ] }),
          FAMILY_FILTERS.map((fam) => {
            const isActive = activeFamilyId === fam.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onMouseEnter: () => setHoveredFamily(fam.id),
                onMouseLeave: () => setHoveredFamily(null),
                onClick: () => setLockedFamily((cur) => cur === fam.id ? null : fam.id),
                className: `px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all duration-150 cursor-pointer flex items-center gap-1 ${isActive ? "scale-105 shadow-sm ring-1" : "hover:scale-[1.03]"}`,
                style: {
                  backgroundColor: isActive ? fam.accent : isDark ? fam.darkBg : fam.lightBg,
                  color: isActive ? "#ffffff" : isDark ? fam.darkText : fam.lightText,
                  borderColor: isActive ? fam.accent : isDark ? "rgba(255,255,255,0.08)" : "transparent"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: fam.label }),
                  fam.shortNote && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[9px] font-medium ${isActive ? "text-white/80" : "opacity-65"}`, children: fam.shortNote })
                ]
              },
              fam.id
            );
          })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto pb-2 -mx-1 px-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid gap-[5px] sm:gap-[6px] min-w-[1060px] items-stretch",
            style: {
              gridTemplateColumns: "repeat(18, minmax(54px, 1fr))",
              gridTemplateRows: "22px repeat(7, 68px) 16px 68px 68px"
            },
            children: [
              Array.from({ length: 18 }, (_, i) => i + 1).map((g) => {
                const lit = (hoveredEl?.group ?? activeGroup) === g;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    style: { gridRow: 1, gridColumn: g },
                    onMouseEnter: () => setHoveredGroup(g),
                    onMouseLeave: () => setHoveredGroup(null),
                    onClick: () => setLockedGroup((cur) => cur === g ? null : g),
                    className: `text-[10px] font-bold rounded-md transition-colors cursor-pointer ${lit ? isDark ? "bg-white/15 text-white" : "bg-slate-900 text-white" : isDark ? "text-slate-500 hover:text-slate-200" : "text-slate-400 hover:text-slate-800"}`,
                    title: `Filter Group ${g}`,
                    children: g
                  },
                  `grp-${g}`
                );
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    gridRow: "2 / 4",
                    gridColumn: "3 / 13",
                    backgroundColor: isDark ? previewStyle.darkBg : previewStyle.lightBg,
                    borderColor: isDark ? previewStyle.darkBorder : previewStyle.lightBorder
                  },
                  className: "rounded-2xl border px-4 py-3 mx-1 flex items-center justify-between gap-4 transition-all duration-200",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "w-16 h-16 rounded-2xl flex flex-col items-center justify-center shrink-0 relative border",
                          style: {
                            backgroundColor: isDark ? "rgba(0,0,0,0.28)" : "rgba(255,255,255,0.75)",
                            borderColor: isDark ? previewStyle.darkBorder : previewStyle.lightBorder,
                            color: isDark ? previewStyle.darkText : previewStyle.lightText
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1.5 left-2 text-[9px] font-bold opacity-80", children: previewEl.z }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold leading-none mt-1", children: previewEl.symbol }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono opacity-75 mt-0.5", children: previewEl.mass })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-base font-extrabold tracking-tight truncate",
                              style: { color: isDark ? previewStyle.darkText : previewStyle.lightText },
                              children: previewEl.name
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: `text-[10px] font-bold px-2 py-0.5 rounded-full ${isDark ? "bg-white/10 text-slate-200" : "bg-white/80 text-slate-700"}`,
                              children: previewEl.categoryLabel
                            }
                          ),
                          previewEl.isException && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300", children: "Aufbau ★" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `text-xs font-mono font-semibold truncate ${isDark ? "text-slate-200" : "text-slate-700"}`,
                            children: previewEl.config
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: `flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] ${isDark ? "text-slate-400" : "text-slate-600"}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                "Grp ",
                                previewEl.group ?? "f",
                                " · Per ",
                                previewEl.period,
                                " · ",
                                previewEl.block,
                                "-block"
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                "EN: ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: previewEl.enPauling ?? "—" })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                "IE₁: ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: previewEl.ie1KjMol ?? "—" })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                "Ox: ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: previewEl.commonOxStates.join(", ") })
                              ] })
                            ]
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        onClick: () => onOpenSheet(previewEl),
                        className: `shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-[1.03] active:scale-95 ${isDark ? "bg-white text-slate-950 hover:bg-slate-200" : "bg-slate-900 text-white hover:bg-slate-800"}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Atom, { className: "w-3.5 h-3.5" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "3D & JEE Info" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                        ]
                      }
                    )
                  ]
                }
              ),
              JEE_ELEMENTS.map((el) => {
                const { row, col } = getGridPos(el);
                const gridRow = row + 1;
                const dimmed = isDimmed(el);
                const isSel = selectedEl.z === el.z;
                const colors = getTileColors(el);
                const badge = getTileBadge(el);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    style: {
                      gridRow,
                      gridColumn: col,
                      backgroundColor: colors.bg,
                      color: colors.text,
                      borderColor: isSel && !dimmed ? colors.text : colors.border
                    },
                    onMouseEnter: () => setHoveredEl(el),
                    onMouseLeave: () => setHoveredEl(null),
                    onClick: () => {
                      setSelectedEl(el);
                      onOpenSheet(el);
                    },
                    className: `group rounded-[10px] border px-1.5 pt-1 pb-1.5 flex flex-col justify-between items-center relative transition-all duration-200 cursor-pointer select-none overflow-hidden ${dimmed ? "opacity-15 grayscale-[70%] scale-[0.95]" : "opacity-100 hover:scale-[1.12] hover:z-30 hover:shadow-lg"} ${isSel && !dimmed ? "ring-2 ring-offset-0 z-20" : ""}`,
                    title: `${el.z} ${el.name} (${el.symbol}) — Tap for 3D Model & JEE Info`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex items-center justify-between leading-none", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold opacity-85", children: el.z }),
                        badge ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8.5px] font-mono font-bold opacity-90", children: badge }) : el.isException ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-bold text-amber-500", title: "Aufbau exception", children: "★" }) : null
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[22px] sm:text-[23px] font-medium leading-none tracking-tight my-auto", children: el.symbol }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-full text-center text-[8.5px] font-semibold leading-tight truncate opacity-95", children: el.name })
                    ]
                  },
                  el.z
                );
              })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-wrap items-center justify-between gap-2 text-[11px] pt-2 border-t ${isDark ? "border-white/10 text-slate-400" : "border-slate-200/70 text-slate-500"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Hover or tap any ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "family chip" }),
            " above to highlight only that group and fade others."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Tap any element for its ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "interactive 3D model" }),
            ", electronic configuration & ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "JEE Main/Adv notes" }),
            "."
          ] })
        ] })
      ]
    }
  );
}
const LATTICE_META = {
  bcc: {
    kind: "bcc",
    name: "Body-Centered Cubic",
    shortCode: "BCC",
    atomsPerCell: "2",
    coordination: "8",
    packingEfficiency: "68.0%"
  },
  fcc: {
    kind: "fcc",
    name: "Face-Centered Cubic",
    shortCode: "FCC / CCP",
    atomsPerCell: "4",
    coordination: "12",
    packingEfficiency: "74.0%"
  },
  hcp: {
    kind: "hcp",
    name: "Hexagonal Close-Packed",
    shortCode: "HCP",
    atomsPerCell: "6",
    coordination: "12",
    packingEfficiency: "74.0%"
  },
  diamond: {
    kind: "diamond",
    name: "Diamond Cubic",
    shortCode: "DC",
    atomsPerCell: "8",
    coordination: "4",
    packingEfficiency: "34.0%"
  },
  "simple-cubic": {
    kind: "simple-cubic",
    name: "Simple Cubic",
    shortCode: "SC",
    atomsPerCell: "1",
    coordination: "6",
    packingEfficiency: "52.4%"
  },
  orthorhombic: {
    kind: "orthorhombic",
    name: "Orthorhombic",
    shortCode: "Ortho",
    atomsPerCell: "4–8",
    coordination: "Varies",
    packingEfficiency: "a ≠ b ≠ c, 90°"
  },
  tetragonal: {
    kind: "tetragonal",
    name: "Body-Centered Tetragonal",
    shortCode: "BCT",
    atomsPerCell: "2–4",
    coordination: "4 + 2",
    packingEfficiency: "a = b ≠ c, 90°"
  },
  rhombohedral: {
    kind: "rhombohedral",
    name: "Rhombohedral (Trigonal)",
    shortCode: "Rhom",
    atomsPerCell: "1–3",
    coordination: "3–6",
    packingEfficiency: "a = b = c, α ≠ 90°"
  },
  monoclinic: {
    kind: "monoclinic",
    name: "Monoclinic",
    shortCode: "Mono",
    atomsPerCell: "4",
    coordination: "Varies",
    packingEfficiency: "a ≠ b ≠ c, β ≠ 90°"
  },
  hexagonal: {
    kind: "hexagonal",
    name: "Simple Hexagonal",
    shortCode: "Hex",
    atomsPerCell: "2–4",
    coordination: "6–12",
    packingEfficiency: "a = b ≠ c, γ = 120°"
  }
};
const BCC_Z = /* @__PURE__ */ new Set([3, 11, 19, 23, 24, 26, 37, 41, 42, 55, 56, 63, 73, 74, 87, 88]);
const FCC_Z = /* @__PURE__ */ new Set([10, 13, 18, 20, 28, 29, 36, 38, 45, 46, 47, 54, 70, 77, 78, 79, 82, 86, 89, 90]);
const HCP_Z = /* @__PURE__ */ new Set([
  1,
  2,
  4,
  12,
  21,
  22,
  27,
  30,
  39,
  40,
  43,
  44,
  48,
  57,
  58,
  59,
  60,
  61,
  64,
  65,
  66,
  67,
  68,
  69,
  71,
  72,
  75,
  76,
  81,
  95,
  96,
  97,
  98,
  99,
  100,
  101,
  102,
  103,
  104,
  105,
  106,
  107,
  108
]);
const DIAMOND_Z = /* @__PURE__ */ new Set([6, 14, 32]);
const SIMPLE_CUBIC_Z = /* @__PURE__ */ new Set([84]);
const ORTHO_Z = /* @__PURE__ */ new Set([16, 17, 31, 35, 53, 85, 92, 93]);
const TETRA_Z = /* @__PURE__ */ new Set([49, 50, 91]);
const RHOM_Z = /* @__PURE__ */ new Set([5, 33, 51, 52, 62, 80, 83]);
const MONO_Z = /* @__PURE__ */ new Set([34, 94]);
const HEX_Z = /* @__PURE__ */ new Set([7, 8, 9, 15, 25]);
const SPECIAL_CRYSTAL_NOTES = {
  6: "Diamond allotrope: sp³ tetrahedral network (CN = 4); Graphite is layered hexagonal sp².",
  14: "Diamond cubic semiconductor lattice — each Si atom bonds tetrahedrally to 4 neighbors.",
  16: "α-Sulfur (rhombic/orthorhombic) is stable at room temp; forms S₈ puckered crown rings.",
  26: "α-Fe at STP is BCC; converts to γ-Fe (FCC) above 912 °C.",
  29: "Classic JEE FCC metal: √2·a = 4r, Z = 4, packing efficiency = 74%.",
  47: "Classic JEE FCC metal: Z = 4, coordination number = 12.",
  50: "White (β) Sn is BCT; grey (α) Sn adopts diamond cubic structure.",
  80: "Liquid at STP; solidifies into a rhombohedral lattice below −38.8 °C.",
  84: "Polonium (Po) is the only element with a Simple Cubic (SC) lattice at STP!"
};
function getElementCrystalInfo(el) {
  let kind = "fcc";
  if (SIMPLE_CUBIC_Z.has(el.z)) kind = "simple-cubic";
  else if (DIAMOND_Z.has(el.z)) kind = "diamond";
  else if (BCC_Z.has(el.z)) kind = "bcc";
  else if (FCC_Z.has(el.z)) kind = "fcc";
  else if (HCP_Z.has(el.z)) kind = "hcp";
  else if (ORTHO_Z.has(el.z)) kind = "orthorhombic";
  else if (TETRA_Z.has(el.z)) kind = "tetragonal";
  else if (RHOM_Z.has(el.z)) kind = "rhombohedral";
  else if (MONO_Z.has(el.z)) kind = "monoclinic";
  else if (HEX_Z.has(el.z)) kind = "hexagonal";
  else if (el.z >= 109) kind = el.z % 2 === 0 ? "bcc" : "fcc";
  const base = LATTICE_META[kind];
  const note = SPECIAL_CRYSTAL_NOTES[el.z] ?? (el.phase === "Gas" ? `Gas at STP; crystallizes into ${base.name} (${base.shortCode}) lattice when cooled to solid.` : `${el.name} adopts the ${base.name} (${base.shortCode}) crystal structure.`);
  return { ...base, note };
}
function getAtomicMassPair(z, exactMass) {
  if (z === 17) return { actual: `${exactMass} u`, rough: "35.5", note: "Standard JEE value" };
  if (z === 29) return { actual: `${exactMass} u`, rough: "63.5", note: "Often 63.5 or 64" };
  if (z === 35) return { actual: `${exactMass} u`, rough: "80", note: "Rounded from 79.9" };
  if (z === 1) return { actual: `${exactMass} u`, rough: "1" };
  const rounded = Math.round(exactMass);
  return { actual: `${exactMass} u`, rough: String(rounded) };
}
const SPECIFIC_VSEPR = {
  1: { example: "H₂", hybridization: "1s–1s σ", geometry: "Linear (Diatomic)", bondAngle: "180°", bp: 1, lp: 0, shapeKind: "linear", note: "Head-on 1s–1s axial overlap forms a strong single σ bond." },
  4: { example: "BeCl₂ (g)", hybridization: "sp", geometry: "Linear", bondAngle: "180°", bp: 2, lp: 0, shapeKind: "linear", note: "Electron-deficient linear sp molecule; zero dipole moment (μ = 0)." },
  5: { example: "BF₃", hybridization: "sp²", geometry: "Trigonal Planar", bondAngle: "120°", bp: 3, lp: 0, shapeKind: "trigonal-planar", note: "Vacant 2p orbital makes BF₃ a strong Lewis acid." },
  6: { example: "CH₄", hybridization: "sp³", geometry: "Tetrahedral", bondAngle: "109.5°", bp: 4, lp: 0, shapeKind: "tetrahedral", note: "Symmetric 4σ bonds (also sp² in C₂H₄ & sp in C₂H₂)." },
  7: { example: "NH₃", hybridization: "sp³", geometry: "Trigonal Pyramidal", bondAngle: "107°", bp: 3, lp: 1, shapeKind: "trigonal-pyramidal", note: "1 lone pair compresses angle from 109.5° → 107° (lp–bp > bp–bp)." },
  8: { example: "H₂O", hybridization: "sp³", geometry: "Bent (V-shape)", bondAngle: "104.5°", bp: 2, lp: 2, shapeKind: "bent", note: "2 lone pairs strongly compress bond angle to 104.5°." },
  9: { example: "HF", hybridization: "s–p σ", geometry: "Linear", bondAngle: "180°", bp: 1, lp: 3, shapeKind: "linear", note: "Highly polar σ bond; forms strong intermolecular H-bonds." },
  14: { example: "SiCl₄", hybridization: "sp³", geometry: "Tetrahedral", bondAngle: "109.5°", bp: 4, lp: 0, shapeKind: "tetrahedral", note: "Hydrolyzes rapidly via vacant 3d orbitals." },
  15: { example: "PCl₅", hybridization: "sp³d", geometry: "Trigonal Bipyramidal", bondAngle: "90° / 120°", bp: 5, lp: 0, shapeKind: "tbp", note: "Axial P–Cl bonds are longer & weaker than equatorial bonds." },
  16: { example: "SF₆", hybridization: "sp³d²", geometry: "Octahedral", bondAngle: "90°", bp: 6, lp: 0, shapeKind: "octahedral", note: "Hypervalent symmetric octahedral complex (μ = 0)." },
  17: { example: "ClF₃", hybridization: "sp³d", geometry: "T-Shaped", bondAngle: "≈ 87.5°", bp: 3, lp: 2, shapeKind: "t-shape", note: "2 lone pairs occupy equatorial positions to minimize repulsion." },
  54: { example: "XeF₄", hybridization: "sp³d²", geometry: "Square Planar", bondAngle: "90°", bp: 4, lp: 2, shapeKind: "square-planar", note: "2 lone pairs sit trans-opposite; planar & nonpolar (μ = 0)." }
};
function getElementVseprProfile(el) {
  if (SPECIFIC_VSEPR[el.z]) return SPECIFIC_VSEPR[el.z];
  if (el.category === "noble-gas") {
    return {
      example: `${el.symbol} (atom)`,
      hybridization: "Complete shell",
      geometry: "Monatomic Sphere",
      bondAngle: "—",
      bp: 0,
      lp: 4,
      shapeKind: "monatomic",
      note: "Filled valence shell makes it chemically inert under normal conditions."
    };
  }
  if (el.group === 1) {
    return {
      example: `${el.symbol}Cl / ${el.symbol}⁺`,
      hybridization: "Ionic (s¹)",
      geometry: "Spherical Cation / Ion Pair",
      bondAngle: "180°",
      bp: 1,
      lp: 0,
      shapeKind: "linear",
      note: `Readily loses outer s¹ electron to form stable ${el.symbol}⁺ ion.`
    };
  }
  if (el.group === 2) {
    return {
      example: `${el.symbol}Cl₂`,
      hybridization: "sp (vapor)",
      geometry: "Linear",
      bondAngle: "180°",
      bp: 2,
      lp: 0,
      shapeKind: "linear",
      note: `Group 2 divalent metal forming linear vapor halides & ionic solids.`
    };
  }
  if (el.group === 13) {
    return {
      example: `${el.symbol}Cl₃`,
      hybridization: "sp²",
      geometry: "Trigonal Planar",
      bondAngle: "120°",
      bp: 3,
      lp: 0,
      shapeKind: "trigonal-planar",
      note: `Electron-deficient sextet; acts as a Lewis acid or dimerizes.`
    };
  }
  if (el.group === 14) {
    return {
      example: `${el.symbol}H₄ / ${el.symbol}Cl₄`,
      hybridization: "sp³",
      geometry: "Tetrahedral",
      bondAngle: "109.5°",
      bp: 4,
      lp: 0,
      shapeKind: "tetrahedral",
      note: `Four equivalent σ bonds in a symmetric tetrahedral arrangement.`
    };
  }
  if (el.group === 15) {
    return {
      example: `${el.symbol}H₃ / ${el.symbol}Cl₃`,
      hybridization: "sp³",
      geometry: "Trigonal Pyramidal",
      bondAngle: "< 109.5°",
      bp: 3,
      lp: 1,
      shapeKind: "trigonal-pyramidal",
      note: `1 lone pair causes pyramidal distortion; lower state stabilizes down the group.`
    };
  }
  if (el.group === 16) {
    return {
      example: `${el.symbol}H₂`,
      hybridization: "sp³",
      geometry: "Bent (V-shape)",
      bondAngle: "≈ 92°–104.5°",
      bp: 2,
      lp: 2,
      shapeKind: "bent",
      note: `2 lone pairs on central atom; bond angle drops sharply down Group 16.`
    };
  }
  if (el.group === 17) {
    return {
      example: `H${el.symbol}`,
      hybridization: "s–p σ",
      geometry: "Linear",
      bondAngle: "180°",
      bp: 1,
      lp: 3,
      shapeKind: "linear",
      note: `Forms 1 covalent σ bond with 3 unshared lone pairs.`
    };
  }
  return {
    example: `[${el.symbol}L₆]ⁿ⁺`,
    hybridization: "d²sp³ / sp³d²",
    geometry: "Octahedral Complex",
    bondAngle: "90°",
    bp: 6,
    lp: 0,
    shapeKind: "octahedral",
    note: `Common 6-coordinate octahedral geometry for ${el.categoryLabel.toLowerCase()} complexes.`
  };
}
function addBond(group, a, b, radius, mat, track) {
  const dir = new Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 1e-3) return;
  const geo = track(new CylinderGeometry(radius, radius, len, 12));
  const mesh = new Mesh(geo, mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
  group.add(mesh);
}
function addUnitCellEdges(group, corners, edges, color, opacity, track) {
  const positions = [];
  for (const [i, j] of edges) {
    positions.push(corners[i].x, corners[i].y, corners[i].z);
    positions.push(corners[j].x, corners[j].y, corners[j].z);
  }
  const geo = track(new BufferGeometry());
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  const mat = track(new LineBasicMaterial({ color, transparent: true, opacity }));
  group.add(new LineSegments(geo, mat));
}
function makeBoxLattice(sx, sy, sz, skewX = 0, skewZ = 0) {
  const hx = sx / 2;
  const hy = sy / 2;
  const hz = sz / 2;
  const corners = [
    new Vector3(-hx, -hy, -hz),
    new Vector3(hx, -hy, -hz),
    new Vector3(hx, hy, -hz),
    new Vector3(-hx, hy, -hz),
    new Vector3(-hx + skewX, -hy, hz + skewZ),
    new Vector3(hx + skewX, -hy, hz + skewZ),
    new Vector3(hx + skewX, hy, hz + skewZ),
    new Vector3(-hx + skewX, hy, hz + skewZ)
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7]
  ];
  return { corners, edges };
}
function ElementModel3D({
  mode,
  shells,
  latticeKind,
  vsepr,
  accentColor = "#3b82f6",
  isDark = true,
  className = "w-full h-full"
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
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 224;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    const scene = new Scene();
    const camera = new PerspectiveCamera(38, w / h, 0.1, 100);
    const defaultZ = mode === "orbital3d" ? 6.2 : 5.4;
    camera.position.set(0, 0, defaultZ);
    scene.add(new AmbientLight(16777215, isDark ? 0.9 : 1.15));
    const key = new DirectionalLight(16777215, isDark ? 1.35 : 1.05);
    key.position.set(5, 6, 7);
    scene.add(key);
    const rim = new DirectionalLight(accentColor, isDark ? 0.85 : 0.45);
    rim.position.set(-5, -3, -4);
    scene.add(rim);
    const disposables = [];
    const track = (x) => {
      disposables.push(x);
      return x;
    };
    const root = new Group();
    scene.add(root);
    const color = new Color(accentColor);
    const edgeColor = isDark ? 13358561 : 4674921;
    const electrons = [];
    if (mode === "orbital3d") {
      const nucGeo = track(new SphereGeometry(0.36, 28, 28));
      const nucMat = track(
        new MeshStandardMaterial({
          color: isDark ? 16777215 : color,
          emissive: color,
          emissiveIntensity: isDark ? 0.65 : 0.3,
          roughness: 0.22
        })
      );
      root.add(new Mesh(nucGeo, nucMat));
      const haloGeo = track(new SphereGeometry(0.54, 20, 20));
      const haloMat = track(
        new MeshBasicMaterial({ color, transparent: true, opacity: isDark ? 0.22 : 0.14, depthWrite: false })
      );
      root.add(new Mesh(haloGeo, haloMat));
      const count = shells.length;
      const maxR = 2.2;
      const minR = 0.82;
      const eGeo = track(new SphereGeometry(0.095, 16, 16));
      const eMat = track(
        new MeshStandardMaterial({
          color: isDark ? 16777215 : color.clone().multiplyScalar(0.78),
          emissive: isDark ? color : color.clone().multiplyScalar(0.4),
          emissiveIntensity: isDark ? 0.8 : 0.25
        })
      );
      const ringMat = track(
        new MeshBasicMaterial({ color: isDark ? 13358561 : color.getHex(), transparent: true, opacity: 0.38 })
      );
      shells.forEach((nElec, idx) => {
        const r = count === 1 ? 1.45 : minR + idx / (count - 1) * (maxR - minR);
        const orbitGroup = new Group();
        orbitGroup.rotation.x = 0.55 + idx * 0.68 % Math.PI;
        orbitGroup.rotation.y = idx * 0.95 % Math.PI;
        orbitGroup.rotation.z = idx * 0.4 % Math.PI;
        orbitGroup.add(new Mesh(track(new TorusGeometry(r, 0.017, 10, 84)), ringMat));
        const maxVis = Math.min(nElec, 32);
        for (let i = 0; i < maxVis; i++) {
          const m = new Mesh(eGeo, eMat);
          const angle = i / maxVis * Math.PI * 2;
          m.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
          orbitGroup.add(m);
          electrons.push({
            mesh: m,
            r,
            angle,
            speed: 0.85 / (1 + idx * 0.22) * (idx % 2 === 0 ? 1 : -1)
          });
        }
        root.add(orbitGroup);
      });
    } else if (mode === "crystal") {
      const atomGeo = track(new SphereGeometry(0.22, 24, 24));
      const smallAtomGeo = track(new SphereGeometry(0.18, 22, 22));
      const mainMat = track(
        new MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: isDark ? 0.28 : 0.1,
          roughness: 0.25,
          metalness: 0.35
        })
      );
      const secondaryMat = track(
        new MeshStandardMaterial({
          color: isDark ? 16498468 : 14251782,
          emissive: 16096779,
          emissiveIntensity: isDark ? 0.35 : 0.12,
          roughness: 0.28,
          metalness: 0.3
        })
      );
      const bondMat = track(
        new MeshStandardMaterial({ color: edgeColor, transparent: true, opacity: 0.55, roughness: 0.4 })
      );
      const addAtom = (p, mat = mainMat, geo = atomGeo) => {
        const m = new Mesh(geo, mat);
        m.position.copy(p);
        root.add(m);
      };
      if (latticeKind === "hcp" || latticeKind === "hexagonal") {
        const r = 1.18;
        const hHalf = latticeKind === "hcp" ? 0.95 : 0.85;
        const topRing = [];
        const botRing = [];
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * Math.PI * 2;
          const t = new Vector3(Math.cos(a) * r, hHalf, Math.sin(a) * r);
          const b = new Vector3(Math.cos(a) * r, -hHalf, Math.sin(a) * r);
          topRing.push(t);
          botRing.push(b);
          addAtom(t);
          addAtom(b);
        }
        addAtom(new Vector3(0, hHalf, 0), secondaryMat, smallAtomGeo);
        addAtom(new Vector3(0, -hHalf, 0), secondaryMat, smallAtomGeo);
        const hexCorners = [...topRing, ...botRing];
        const hexEdges = [];
        for (let i = 0; i < 6; i++) {
          hexEdges.push([i, (i + 1) % 6]);
          hexEdges.push([i + 6, (i + 1) % 6 + 6]);
          hexEdges.push([i, i + 6]);
        }
        addUnitCellEdges(root, hexCorners, hexEdges, edgeColor, 0.58, track);
        if (latticeKind === "hcp") {
          for (let i = 0; i < 3; i++) {
            const a = i / 3 * Math.PI * 2 + Math.PI / 6;
            const p = new Vector3(Math.cos(a) * (r * 0.56), 0, Math.sin(a) * (r * 0.56));
            addAtom(p, secondaryMat, atomGeo);
            addBond(root, p, new Vector3(0, hHalf, 0), 0.025, bondMat, track);
            addBond(root, p, new Vector3(0, -hHalf, 0), 0.025, bondMat, track);
          }
        }
      } else {
        let sx = 1.9, sy = 1.9, sz = 1.9, skewX = 0, skewZ = 0;
        if (latticeKind === "orthorhombic") {
          sx = 2.25;
          sy = 1.45;
          sz = 1.75;
        } else if (latticeKind === "tetragonal") {
          sx = 1.65;
          sy = 2.35;
          sz = 1.65;
        } else if (latticeKind === "rhombohedral") {
          sx = 1.8;
          sy = 1.8;
          sz = 1.8;
          skewX = 0.45;
          skewZ = -0.15;
        } else if (latticeKind === "monoclinic") {
          sx = 2.05;
          sy = 1.65;
          sz = 1.7;
          skewX = 0.52;
        }
        const { corners, edges } = makeBoxLattice(sx, sy, sz, skewX, skewZ);
        addUnitCellEdges(root, corners, edges, edgeColor, 0.62, track);
        corners.forEach((c) => addAtom(c));
        const center = new Vector3(skewX / 2, 0, skewZ / 2);
        if (latticeKind === "bcc" || latticeKind === "tetragonal") {
          addAtom(center, secondaryMat, atomGeo);
          corners.forEach((c) => addBond(root, center, c, 0.026, bondMat, track));
        } else if (latticeKind === "fcc" || latticeKind === "diamond") {
          const faces = [
            corners[0].clone().add(corners[2]).multiplyScalar(0.5),
            corners[4].clone().add(corners[6]).multiplyScalar(0.5),
            corners[0].clone().add(corners[5]).multiplyScalar(0.5),
            corners[2].clone().add(corners[7]).multiplyScalar(0.5),
            corners[0].clone().add(corners[7]).multiplyScalar(0.5),
            corners[1].clone().add(corners[6]).multiplyScalar(0.5)
          ];
          faces.forEach((f) => addAtom(f, secondaryMat, smallAtomGeo));
          if (latticeKind === "diamond") {
            const tetOffsets = [
              new Vector3(-0.45, -0.45, -0.45),
              new Vector3(0.45, 0.45, -0.45),
              new Vector3(0.45, -0.45, 0.45),
              new Vector3(-0.45, 0.45, 0.45)
            ];
            tetOffsets.forEach((t) => {
              addAtom(t, secondaryMat, smallAtomGeo);
              corners.forEach((c) => {
                if (c.distanceTo(t) < 1.05) addBond(root, t, c, 0.032, bondMat, track);
              });
              faces.forEach((f) => {
                if (f.distanceTo(t) < 1.05) addBond(root, t, f, 0.032, bondMat, track);
              });
            });
          }
        } else if (latticeKind === "orthorhombic" || latticeKind === "monoclinic") {
          const topF = corners[2].clone().add(corners[7]).multiplyScalar(0.5);
          const botF = corners[0].clone().add(corners[5]).multiplyScalar(0.5);
          addAtom(topF, secondaryMat, smallAtomGeo);
          addAtom(botF, secondaryMat, smallAtomGeo);
        }
      }
      root.rotation.set(0.42, 0.65, 0);
    } else {
      const centerGeo = track(new SphereGeometry(0.42, 28, 28));
      const centerMat = track(
        new MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: isDark ? 0.35 : 0.12,
          roughness: 0.25,
          metalness: 0.2
        })
      );
      root.add(new Mesh(centerGeo, centerMat));
      const ligGeo = track(new SphereGeometry(0.24, 22, 22));
      const ligMat = track(
        new MeshStandardMaterial({
          color: isDark ? 14870768 : 3359061,
          roughness: 0.3,
          metalness: 0.18
        })
      );
      const bondMat = track(
        new MeshStandardMaterial({ color: isDark ? 9741240 : 6583435, roughness: 0.35 })
      );
      const lpMat = track(
        new MeshStandardMaterial({
          color: 16096779,
          emissive: 16096779,
          emissiveIntensity: 0.4,
          transparent: true,
          opacity: 0.48
        })
      );
      const d = 1.68;
      let bondVecs = [];
      let lpVecs = [];
      switch (vsepr.shapeKind) {
        case "linear":
          bondVecs = vsepr.bp === 1 ? [new Vector3(d, 0, 0)] : [new Vector3(-d, 0, 0), new Vector3(d, 0, 0)];
          break;
        case "trigonal-planar":
          bondVecs = [0, 1, 2].map((i) => {
            const a = i / 3 * Math.PI * 2 + Math.PI / 2;
            return new Vector3(Math.cos(a) * d, Math.sin(a) * d, 0);
          });
          break;
        case "tetrahedral":
          bondVecs = [
            new Vector3(1, 1, 1),
            new Vector3(-1, -1, 1),
            new Vector3(-1, 1, -1),
            new Vector3(1, -1, -1)
          ].map((v) => v.normalize().multiplyScalar(d));
          break;
        case "trigonal-pyramidal":
          bondVecs = [
            new Vector3(0.95, -0.45, 0.55),
            new Vector3(-0.95, -0.45, 0.55),
            new Vector3(0, -0.45, -1.08)
          ].map((v) => v.normalize().multiplyScalar(d));
          lpVecs = [new Vector3(0, 1.15, 0)];
          break;
        case "bent":
          bondVecs = [
            new Vector3(-0.8, -0.6, 0),
            new Vector3(0.8, -0.6, 0)
          ].map((v) => v.normalize().multiplyScalar(d));
          lpVecs = [new Vector3(0, 0.85, 0.65), new Vector3(0, 0.85, -0.65)];
          break;
        case "tbp":
          bondVecs = [
            new Vector3(0, d, 0),
            new Vector3(0, -d, 0),
            new Vector3(d, 0, 0),
            new Vector3(-d * 0.5, 0, d * 0.866),
            new Vector3(-d * 0.5, 0, -d * 0.866)
          ];
          break;
        case "t-shape":
          bondVecs = [
            new Vector3(0, d, 0),
            new Vector3(0, -d, 0),
            new Vector3(d, 0, 0)
          ];
          lpVecs = [new Vector3(-0.6, 0, 0.9), new Vector3(-0.6, 0, -0.9)];
          break;
        case "octahedral":
          bondVecs = [
            new Vector3(d, 0, 0),
            new Vector3(-d, 0, 0),
            new Vector3(0, d, 0),
            new Vector3(0, -d, 0),
            new Vector3(0, 0, d),
            new Vector3(0, 0, -d)
          ];
          break;
        case "square-planar":
          bondVecs = [
            new Vector3(d, 0, 0),
            new Vector3(-d, 0, 0),
            new Vector3(0, 0, d),
            new Vector3(0, 0, -d)
          ];
          lpVecs = [new Vector3(0, 1.15, 0), new Vector3(0, -1.15, 0)];
          break;
        case "monatomic":
          root.add(
            new Mesh(
              track(new SphereGeometry(1.15, 28, 28)),
              track(new MeshBasicMaterial({ color, transparent: true, opacity: 0.16, wireframe: true }))
            )
          );
          break;
      }
      bondVecs.forEach((p) => {
        addBond(root, new Vector3(0, 0, 0), p, 0.055, bondMat, track);
        const lig = new Mesh(ligGeo, ligMat);
        lig.position.copy(p);
        root.add(lig);
      });
      const lpGeo = track(new SphereGeometry(0.28, 18, 18));
      lpGeo.scale(0.85, 1.45, 0.85);
      lpVecs.forEach((p) => {
        const lobe = new Mesh(lpGeo, lpMat);
        lobe.position.copy(p);
        lobe.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), p.clone().normalize());
        root.add(lobe);
      });
      root.rotation.set(0.32, 0.55, 0);
    }
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetZoom = defaultZ;
    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      e.target?.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!isDragging) return;
      root.rotation.y += (e.clientX - prevX) * 0.012;
      root.rotation.x += (e.clientY - prevY) * 0.012;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };
    const onWheel = (e) => {
      e.preventDefault();
      targetZoom = Math.max(3.2, Math.min(9.5, targetZoom + e.deltaY * 4e-3));
    };
    const dom = renderer.domElement;
    dom.style.touchAction = "none";
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    dom.addEventListener("wheel", onWheel, { passive: false });
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      camera.position.z += (targetZoom - camera.position.z) * 0.12;
      if (mode === "orbital3d") {
        for (const e of electrons) {
          e.angle += e.speed * dt;
          e.mesh.position.set(Math.cos(e.angle) * e.r, Math.sin(e.angle) * e.r, 0);
        }
      }
      if (!isDragging) {
        root.rotation.y += dt * (mode === "orbital3d" ? 0.25 : 0.32);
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
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      dom.removeEventListener("wheel", onWheel);
      disposables.forEach((d) => {
        try {
          d.dispose();
        } catch {
        }
      });
      renderer?.dispose();
    };
  }, [mode, shells, latticeKind, vsepr, accentColor, isDark]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: containerRef, className });
}
function getFamilyBadge(el) {
  if (el.group === 1 && el.z > 1) return "Alkali Metal Family (Grp 1)";
  if (el.group === 2) return "Alkaline Earth Family (Grp 2)";
  if (el.group === 13) return "Boron Family / Icosagens (Grp 13)";
  if (el.group === 14) return "Carbon Family / Crystallogens (Grp 14)";
  if (el.group === 15) return "Pnictogens / Nitrogen Family (Grp 15)";
  if (el.group === 16) return "Chalcogens / Oxygen Family (Grp 16)";
  if (el.group === 17) return "Halogens (Grp 17)";
  if (el.group === 18) return "Noble Gases / Aerogens (Grp 18)";
  return el.categoryLabel;
}
function ElementJeeSheet({ element, onBack, onNavigate }) {
  const { theme } = useAppContext();
  const isDark = theme === "dark";
  const [modelMode, setModelMode] = reactExports.useState("orbital3d");
  const st = getElementVisualStyle(element);
  const massPair = getAtomicMassPair(element.z, element.mass);
  const crystal = getElementCrystalInfo(element);
  const vsepr = getElementVseprProfile(element);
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
  const cardClass = isDark ? "rounded-2xl bg-[#141822] border border-white/10 p-5 sm:p-6 shadow-lg" : "rounded-2xl bg-slate-50/80 border border-slate-200/80 p-5 sm:p-6 shadow-sm";
  const sectionLabel = isDark ? "inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 text-slate-200 border border-white/10" : "inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white text-slate-700 border border-slate-200 shadow-xs";
  const tileBg = isDark ? st.darkBg : st.lightBg;
  const tileText = isDark ? st.darkText : st.lightText;
  const tileBorder = isDark ? st.darkBorder : st.lightBorder;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative rounded-3xl border p-5 sm:p-8 animate-in fade-in duration-200 transition-colors ${isDark ? "bg-[#0d1017] border-white/10 text-slate-100" : "bg-white border-slate-200/80 text-slate-900"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: onBack,
              className: `inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${isDark ? "bg-white/5 hover:bg-white/10 border-white/10 text-slate-100" : "bg-slate-100 hover:bg-slate-200/80 border-slate-200 text-slate-800"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                "Back to Periodic Table"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                disabled: element.z <= 1,
                onClick: () => onNavigate(element.z - 1),
                className: `w-10 h-10 rounded-full disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer ${isDark ? "bg-white text-slate-950 hover:bg-slate-200" : "bg-slate-900 text-white hover:bg-slate-800"}`,
                title: "Previous element (←)",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-xs font-mono font-bold px-1.5 ${isDark ? "text-slate-400" : "text-slate-500"}`, children: [
              element.z,
              " / 118"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                disabled: element.z >= 118,
                onClick: () => onNavigate(element.z + 1),
                className: `w-10 h-10 rounded-full disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer ${isDark ? "bg-white text-slate-950 hover:bg-slate-200" : "bg-slate-900 text-white hover:bg-slate-800"}`,
                title: "Next element (→)",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-4 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cardClass, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 border-b pb-3 mb-5", style: { borderColor: isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-extrabold tracking-[0.16em] uppercase", children: element.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "text-[10px] font-bold px-2.5 py-0.5 rounded-full border",
                    style: { backgroundColor: tileBg, color: tileText, borderColor: tileBorder },
                    children: [
                      element.block,
                      "-block"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "w-32 h-32 rounded-2xl border-2 flex flex-col items-center justify-center relative shrink-0 shadow-sm",
                    style: { backgroundColor: tileBg, borderColor: tileBorder, color: tileText },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2.5 left-3 text-sm font-bold opacity-85", children: element.z }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl font-semibold tracking-tight leading-none", children: element.symbol }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-semibold mt-1 opacity-90", children: [
                        "A ≈ ",
                        massPair.rough
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm min-w-[96px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: "Group" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: element.group ?? "f" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: "Period" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: element.period })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: "Phase" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: element.phase })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2.5 mt-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-xl border p-3 ${isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200/80"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[10px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-500"}`, children: "Actual Mass" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-extrabold font-mono mt-0.5", children: massPair.actual })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border p-3", style: { backgroundColor: tileBg, borderColor: tileBorder }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-wider opacity-80", style: { color: tileText }, children: "Est. Mass No. (A)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-base font-extrabold font-mono mt-0.5", style: { color: tileText }, children: [
                    massPair.rough,
                    massPair.note && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] font-sans font-semibold ml-1 opacity-75", children: [
                      "(",
                      massPair.note,
                      ")"
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 text-center mt-4 pt-4 border-t", style: { borderColor: isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0" }, children: [
                { label: "Protons", val: element.z },
                { label: "Neutrons", val: neutrons },
                { label: "Electrons", val: element.z }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-xl py-2.5 ${isDark ? "bg-white/5" : "bg-white border border-slate-200/70"}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`, children: item.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-extrabold mt-0.5 tabular-nums", children: item.val })
              ] }, item.label)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardClass} space-y-4`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: sectionLabel, children: "Oxidation States" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: element.oxidationStates.map((ox) => {
                const isCommon = element.commonOxStates.includes(ox);
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `px-3.5 py-1.5 rounded-xl text-sm font-mono border transition-colors ${isCommon ? "font-bold shadow-xs" : isDark ? "text-slate-300 bg-white/5 border-white/10" : "text-slate-600 bg-white border-slate-200"}`,
                    style: isCommon ? { backgroundColor: tileBg, borderColor: tileText, color: tileText } : void 0,
                    children: ox
                  },
                  ox
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`, children: [
                "Highlighted states are most common / stable.",
                element.block === "p" && element.period >= 6 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-600 dark:text-amber-300 font-medium", children: [
                  " ",
                  "Inert pair effect stabilizes the lower state (+",
                  element.valency === 3 ? 1 : element.valency - 2,
                  ")."
                ] }),
                element.category === "lanthanide" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-600 dark:text-amber-300 font-medium", children: [
                  " ",
                  "+3 is the dominant stable oxidation state across Lanthanides."
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-8 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardClass} grid grid-cols-1 md:grid-cols-12 gap-6 items-start`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-6 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: sectionLabel, children: "Electronic Config & Family" }),
                  element.isException && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/40", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
                    " Aufbau Exception"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border px-3.5 py-3", style: { backgroundColor: tileBg, borderColor: tileBorder }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[10px] font-bold uppercase tracking-wider mb-1 ${isDark ? "text-slate-300" : "text-slate-600"}`, children: "Full Subshell Configuration" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base sm:text-lg font-mono font-bold break-words", style: { color: tileText }, children: element.config })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 border-b pb-2", style: { borderColor: isDark ? "rgba(255,255,255,0.08)" : "#e2e8f0" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: "Family" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-right", children: getFamilyBadge(element) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 border-b pb-2", style: { borderColor: isDark ? "rgba(255,255,255,0.08)" : "#e2e8f0" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: "Shells (K, L, M…)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: element.shells.join(", ") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 border-b pb-2", style: { borderColor: isDark ? "rgba(255,255,255,0.08)" : "#e2e8f0" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: "Crystal Lattice" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                      crystal.name,
                      " (",
                      crystal.shortCode,
                      ")"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: "VBT / VSEPR" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                      vsepr.example,
                      " · ",
                      vsepr.hybridization
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-6 flex flex-col items-center space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `relative w-full h-56 rounded-2xl border flex items-center justify-center overflow-hidden ${isDark ? "bg-[#0a0d14] border-white/10" : "bg-white border-slate-200/80 shadow-inner"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ElementModel3D,
                        {
                          mode: modelMode,
                          shells: element.shells,
                          latticeKind: crystal.kind,
                          vsepr,
                          accentColor: st.accent,
                          isDark,
                          className: "w-full h-full"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-medium pointer-events-none ${isDark ? "bg-black/55 text-slate-300" : "bg-white/90 text-slate-500 border border-slate-200/70"}`, children: "Drag to rotate · Scroll to zoom" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex items-center gap-1 p-1 rounded-xl border ${isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200"}`, children: [
                  { id: "orbital3d", label: "3D Atom", icon: Orbit },
                  { id: "crystal", label: `Crystal (${crystal.shortCode})`, icon: Grid3x3 },
                  { id: "vsepr", label: "VBT / VSEPR", icon: FlaskConical }
                ].map((m) => {
                  const Icon = m.icon;
                  const active = modelMode === m.id;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      onClick: () => setModelMode(m.id),
                      className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${active ? isDark ? "bg-white text-slate-950 shadow-sm" : "bg-slate-900 text-white shadow-sm" : isDark ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" }),
                        m.label
                      ]
                    },
                    m.id
                  );
                }) }),
                modelMode === "crystal" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `w-full rounded-xl border p-3 text-xs space-y-1 ${isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200/80"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-between gap-2 font-semibold", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: crystal.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: isDark ? "text-slate-400" : "text-slate-500", children: [
                      "Z = ",
                      crystal.atomsPerCell,
                      " · CN = ",
                      crystal.coordination,
                      " · ",
                      crystal.packingEfficiency
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: isDark ? "text-slate-400" : "text-slate-600", children: crystal.note })
                ] }),
                modelMode === "vsepr" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `w-full rounded-xl border p-3 text-xs space-y-1 ${isDark ? "bg-white/5 border-white/10" : "bg-white border-slate-200/80"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-between gap-2 font-semibold", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      vsepr.example,
                      " — ",
                      vsepr.geometry
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-600 dark:text-amber-300", children: [
                      vsepr.hybridization,
                      " · ",
                      vsepr.bondAngle
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: isDark ? "text-slate-400" : "text-slate-600", children: [
                    "BP = ",
                    vsepr.bp,
                    ", LP = ",
                    vsepr.lp,
                    " (orange lobes = lone pairs). ",
                    vsepr.note
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${cardClass} space-y-4`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: sectionLabel, children: "Class 11–12 Periodic Properties" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3", children: [
                { label: "Atomic Radius", value: element.radiusPm ? `${element.radiusPm} pm` : "N/A", note: "Covalent / calc." },
                { label: "Valency", value: String(element.valency), note: "Primary / group" },
                { label: "Pauling EN", value: element.enPauling !== null ? element.enPauling.toFixed(2) : "N/A", note: "F = 3.98 max" },
                { label: "1st IE (IE₁)", value: element.ie1KjMol ? `${element.ie1KjMol}` : "N/A", note: "kJ/mol" },
                { label: "Electron Affinity", value: element.eaKjMol !== null ? `${element.eaKjMol}` : "N/A", note: "kJ/mol (ΔE)" }
              ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `rounded-xl border p-3.5 space-y-1 ${isDark ? "bg-[#0e1118] border-white/10" : "bg-white border-slate-200/80"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[11px] font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`, children: stat.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-extrabold font-mono", children: stat.value }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[10px] ${isDark ? "text-slate-500" : "text-slate-400"}`, children: stat.note })
                  ]
                },
                stat.label
              )) }),
              element.ieExceptionNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-amber-700 dark:text-amber-300 bg-amber-500/12 border border-amber-500/35 rounded-xl px-3.5 py-2.5 flex items-center gap-2", children: [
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: sectionLabel, children: "JEE Main · Advanced & Class 11–12 Key Notes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-sky-500" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: `space-y-2.5 text-sm leading-relaxed list-disc list-inside ${isDark ? "text-slate-200" : "text-slate-700"}`, children: element.jeeNotes.map((note, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: note }, idx)) })
            ] })
          ] })
        ] })
      ]
    }
  );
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
      localStorage.removeItem("jee_periodic_table_prefs_v2");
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
