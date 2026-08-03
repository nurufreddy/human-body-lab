import "./styles.css";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const bodyParts = [
  {
    id: "brain",
    name: "Brain",
    system: "Nervous System",
    color: "#7c5ed6",
    icon: "Br",
    model: "/models/organs/brain.glb",
    modelSize: 1.18,
    position: [0, 2.65, 0.08],
    camera: [0, 2.62, 2.9],
    target: [0, 2.58, 0],
    hotspots: [
      { id: "frontal", label: "Frontal Lobe", detail: "Planning and movement", position: [-0.7, 0.65, 0.8], color: "#ee7c6a" },
      { id: "parietal", label: "Parietal Lobe", detail: "Sensory integration", position: [0.15, 1.1, 0.65], color: "#f2a33b" },
      { id: "temporal", label: "Temporal Lobe", detail: "Memory and hearing", position: [0.75, -0.1, 0.82], color: "#6393d8" },
      { id: "cerebellum", label: "Cerebellum", detail: "Balance and coordination", position: [0.72, -0.9, 0.55], color: "#d89bc4" },
    ],
    summary:
      "The brain is the control center. It receives information from the senses, makes decisions, stores memories, and sends instructions to the body.",
    location: "Inside the skull, protected by bone and fluid.",
    function: "Controls thinking, movement, senses, emotions, and body regulation.",
    points: [
      "The cerebrum handles thinking, memory, movement, and sensation.",
      "The cerebellum helps with balance and coordination.",
      "The brain stem controls automatic jobs like breathing and heartbeat.",
    ],
    prompt: "Ask students: why does the brain need protection more than many other organs?",
    quiz: {
      question: "Which part helps coordinate balance and smooth movement?",
      options: ["Cerebellum", "Stomach", "Kidney"],
      answer: "Cerebellum",
    },
  },
  {
    id: "eyeball",
    name: "Eye",
    system: "Visual System",
    color: "#3f7edb",
    icon: "Ey",
    model: "/models/organs/eyeball.glb",
    modelSize: 1.02,
    position: [0.28, 2.42, 0.36],
    camera: [0.22, 2.42, 2.65],
    target: [0.16, 2.38, 0.18],
    hotspots: [
      { id: "cornea", label: "Cornea", detail: "Clear focusing surface", position: [-0.94, 0.05, 1.47], color: "#6393d8" },
      { id: "iris", label: "Iris", detail: "Controls light entry", position: [-1.22, -0.53, 1.15], color: "#f2a33b" },
      { id: "optic", label: "Optic Nerve", detail: "Carries visual signals", position: [1.61, -0.18, 0.54], color: "#d89bc4" },
    ],
    summary:
      "The eye detects light and sends visual information to the brain. Its parts focus light so the brain can form an image.",
    location: "In the eye sockets at the front of the skull.",
    function: "Receives light, focuses images, and supports vision.",
    points: [
      "The cornea and lens help focus incoming light.",
      "The retina detects light and starts nerve signals.",
      "The optic nerve carries visual signals to the brain.",
    ],
    prompt: "Ask students why the pupil gets bigger in a dark room.",
    quiz: {
      question: "Which nerve carries visual signals to the brain?",
      options: ["Optic nerve", "Spinal cord", "Bronchus"],
      answer: "Optic nerve",
    },
  },
  {
    id: "heart",
    name: "Heart",
    system: "Cardiovascular System",
    color: "#e04f5f",
    icon: "Ht",
    model: "/models/organs/heart.glb",
    modelSize: 1.22,
    position: [-0.18, 1.28, 0.18],
    camera: [-0.05, 1.28, 2.55],
    target: [-0.12, 1.22, 0],
    hotspots: [
      { id: "aorta", label: "Aorta", detail: "Main artery", position: [-0.35, 1.65, 0.55], color: "#ee7c6a" },
      { id: "left-atrium", label: "Left Atrium", detail: "Receives oxygenated blood", position: [0.82, 0.65, 0.5], color: "#f2a33b" },
      { id: "right-atrium", label: "Right Atrium", detail: "Receives venous blood", position: [-0.9, 0.35, 0.55], color: "#6393d8" },
      { id: "left-ventricle", label: "Left Ventricle", detail: "Pumps to the body", position: [0.7, -0.75, 0.65], color: "#f2a33b" },
      { id: "right-ventricle", label: "Right Ventricle", detail: "Pumps to the lungs", position: [-0.65, -0.68, 0.66], color: "#ee7c6a" },
      { id: "mitral", label: "Mitral Valve", detail: "Prevents backflow", position: [0.18, -1.35, 0.48], color: "#d89bc4" },
    ],
    summary:
      "The heart is a strong muscular pump. It pushes blood through vessels so oxygen and nutrients can reach cells throughout the body.",
    location: "In the chest, behind the sternum and slightly to the left.",
    function: "Pumps blood to the lungs and the rest of the body.",
    points: [
      "The right side sends blood to the lungs for oxygen.",
      "The left side sends oxygen-rich blood to the body.",
      "Valves keep blood moving in the correct direction.",
    ],
    prompt: "Ask students to compare the heart to a pump and name what moves through it.",
    quiz: {
      question: "What is the main job of the heart?",
      options: ["Pump blood", "Digest food", "Filter urine"],
      answer: "Pump blood",
    },
  },
  {
    id: "lungs",
    name: "Lungs",
    system: "Respiratory System",
    color: "#0f9f9a",
    icon: "Lu",
    model: "/models/organs/lungs.glb",
    modelSize: 1.36,
    position: [0.2, 1.32, 0.06],
    camera: [0.08, 1.28, 2.85],
    target: [0.1, 1.18, 0],
    hotspots: [
      { id: "trachea", label: "Trachea", detail: "Carries air to the lungs", position: [0, 1.6, 0.2], color: "#6393d8" },
      { id: "right-lung", label: "Right Lung", detail: "Three lobes", position: [-1.2, 0.1, 0.7], color: "#ee7c6a" },
      { id: "left-lung", label: "Left Lung", detail: "Two lobes, room for the heart", position: [1.2, 0.1, 0.7], color: "#f2a33b" },
      { id: "bronchus", label: "Bronchus", detail: "Branching airway", position: [-0.03, 0.3, 0.35], color: "#d89bc4" },
      { id: "base", label: "Lung Base", detail: "Rests on the diaphragm", position: [-1.14, -1.2, 1], color: "#7fa88a" },
    ],
    summary:
      "The lungs bring oxygen into the body and remove carbon dioxide. Tiny air sacs called alveoli make gas exchange possible.",
    location: "In the chest, on both sides of the heart.",
    function: "Exchange oxygen and carbon dioxide during breathing.",
    points: [
      "Air travels down the trachea into branching bronchi.",
      "Alveoli pass oxygen into blood and carbon dioxide out.",
      "The diaphragm helps pull air into the lungs.",
    ],
    prompt: "Ask students to inhale slowly and explain which body parts are helping.",
    quiz: {
      question: "Where does oxygen move into the blood?",
      options: ["Alveoli", "Skull", "Large intestine"],
      answer: "Alveoli",
    },
  },
  {
    id: "pancreas",
    name: "Pancreas",
    system: "Digestive and Endocrine System",
    color: "#d17035",
    icon: "Pa",
    model: "/models/organs/pancreas.glb",
    modelSize: 0.95,
    position: [0.18, 0.66, 0.16],
    camera: [0.16, 0.66, 2.6],
    target: [0.16, 0.6, 0],
    hotspots: [
      { id: "head", label: "Head", detail: "Cradled by the duodenum", position: [-1.32, -0.36, 0.55], color: "#ee7c6a" },
      { id: "body", label: "Body", detail: "Crosses the spine", position: [0.05, 0.25, 0.45], color: "#f2a33b" },
      { id: "tail", label: "Tail", detail: "Reaches the spleen", position: [1.55, 0.3, 0.35], color: "#6393d8" },
      { id: "duct", label: "Pancreatic Duct", detail: "Drains enzymes to the gut", position: [-0.61, 0.39, 0.5], color: "#d89bc4" },
    ],
    summary:
      "The pancreas helps digestion and blood sugar control. It makes enzymes for food breakdown and hormones such as insulin.",
    location: "Behind the stomach in the upper abdomen.",
    function: "Makes digestive enzymes and hormones that regulate blood sugar.",
    points: [
      "Digestive enzymes travel into the small intestine.",
      "Insulin helps cells use glucose from the blood.",
      "The pancreas works with both the digestive and endocrine systems.",
    ],
    prompt: "Ask students why one organ can belong to two body systems.",
    quiz: {
      question: "Which hormone from the pancreas helps regulate blood sugar?",
      options: ["Insulin", "Bile", "Carbon dioxide"],
      answer: "Insulin",
    },
  },
  {
    id: "digestive",
    name: "Intestine",
    system: "Digestive System",
    color: "#d69419",
    icon: "Di",
    model: "/models/organs/intestine.glb",
    modelSize: 1.08,
    position: [0, 0.42, 0.12],
    camera: [0, 0.42, 2.95],
    target: [0, 0.3, 0],
    hotspots: [
      { id: "duodenum", label: "Duodenum", detail: "First small-intestine segment", position: [0.6, 0.8, 0.75], color: "#f2a33b" },
      { id: "jejunum", label: "Jejunum", detail: "Major absorption region", position: [-0.45, 0.1, 0.82], color: "#ee7c6a" },
      { id: "colon", label: "Colon", detail: "Reclaims water", position: [0.75, -0.55, 0.72], color: "#6393d8" },
    ],
    summary:
      "The digestive tract breaks food into smaller parts, absorbs nutrients, and moves waste out of the body.",
    location: "From the mouth through the stomach and intestines.",
    function: "Breaks down food and absorbs nutrients.",
    points: [
      "The stomach mixes food with acid and enzymes.",
      "The small intestine absorbs most nutrients.",
      "The large intestine absorbs water and forms waste.",
    ],
    prompt: "Ask students: why does food need to be broken into tiny pieces?",
    quiz: {
      question: "Which organ absorbs most nutrients?",
      options: ["Small intestine", "Heart", "Lung"],
      answer: "Small intestine",
    },
  },
  {
    id: "liver",
    name: "Liver",
    system: "Digestive and Metabolic System",
    color: "#b86b4b",
    icon: "Li",
    model: "/models/organs/liver.glb",
    modelSize: 1.02,
    position: [0.35, 0.82, 0.14],
    camera: [0.28, 0.82, 2.65],
    target: [0.28, 0.74, 0],
    hotspots: [
      { id: "right-lobe", label: "Right Lobe", detail: "Largest hepatic lobe", position: [-0.75, 0.35, 0.75], color: "#ee7c6a" },
      { id: "left-lobe", label: "Left Lobe", detail: "Crosses the midline", position: [0.85, 0.25, 0.75], color: "#f2a33b" },
      { id: "portal", label: "Portal Vein", detail: "Nutrient-rich inflow", position: [0.1, -0.3, 0.82], color: "#6393d8" },
    ],
    summary:
      "The liver processes nutrients, stores energy, makes bile, and helps clean harmful substances from the blood.",
    location: "Upper right abdomen, below the ribs.",
    function: "Processes nutrients, makes bile, and supports detoxification.",
    points: [
      "Bile helps break down fats during digestion.",
      "The liver stores energy as glycogen.",
      "It helps manage many chemicals in the blood.",
    ],
    prompt: "Ask students why the liver receives blood from the digestive organs.",
    quiz: {
      question: "What fluid does the liver make to help digest fats?",
      options: ["Bile", "Saliva", "Tears"],
      answer: "Bile",
    },
  },
  {
    id: "kidneys",
    name: "Kidneys",
    system: "Urinary System",
    color: "#2563eb",
    icon: "Ki",
    model: "/models/organs/kidneys.glb",
    modelSize: 0.98,
    position: [0, 0.26, -0.06],
    camera: [0, 0.28, 2.65],
    target: [0, 0.2, 0],
    hotspots: [
      { id: "cortex", label: "Renal Cortex", detail: "Outer filtering layer", position: [-0.9, 0.55, 0.7], color: "#ee7c6a" },
      { id: "medulla", label: "Renal Medulla", detail: "Concentrates urine", position: [0.85, 0.2, 0.7], color: "#f2a33b" },
      { id: "ureter", label: "Ureter", detail: "Carries urine", position: [0.4, -1.1, 0.5], color: "#6393d8" },
    ],
    summary:
      "The kidneys filter blood, balance water and salts, and make urine to remove waste from the body.",
    location: "Back of the abdomen, one on each side of the spine.",
    function: "Filters blood and forms urine.",
    points: [
      "Tiny filters called nephrons clean the blood.",
      "Useful water and minerals are returned to the body.",
      "Urine travels from the kidneys to the bladder.",
    ],
    prompt: "Ask students to explain why drinking water affects urine.",
    quiz: {
      question: "What do kidneys filter?",
      options: ["Blood", "Air", "Light"],
      answer: "Blood",
    },
  },
  {
    id: "skin",
    name: "Skin",
    system: "Integumentary System",
    color: "#b96f84",
    icon: "Sk",
    model: "/models/organs/skin.glb",
    modelSize: 1.06,
    position: [0.56, 1.08, 0.2],
    camera: [0.42, 1.06, 2.72],
    target: [0.34, 1.0, 0],
    hotspots: [
      { id: "epidermis", label: "Epidermis", detail: "Outer protective layer", position: [-0.05, 0.88, 1.4], color: "#ee7c6a" },
      { id: "dermis", label: "Dermis", detail: "Nerves, vessels and glands", position: [0.29, 0.05, 1.4], color: "#f2a33b" },
      { id: "hypodermis", label: "Hypodermis", detail: "Fat and insulation", position: [-0.39, -1.15, 1.4], color: "#6393d8" },
      { id: "follicle", label: "Hair Follicle", detail: "Anchors each hair", position: [0.89, -0.44, 1.4], color: "#d89bc4" },
    ],
    summary:
      "The skin protects the body, senses the environment, helps control temperature, and prevents water loss.",
    location: "Covers the outside surface of the body.",
    function: "Protects, senses, regulates temperature, and supports immunity.",
    points: [
      "The epidermis is the outer protective layer.",
      "The dermis contains blood vessels, nerves, glands, and follicles.",
      "Sweat helps cool the body during heat or exercise.",
    ],
    prompt: "Ask students why skin is considered an organ, not just a covering.",
    quiz: {
      question: "Which skin layer is the outer protective layer?",
      options: ["Epidermis", "Aorta", "Cerebellum"],
      answer: "Epidermis",
    },
  },
];

const organPresentation = {
  heart: {
    asset: "heart",
    kicker: "The Heart",
    tagline: "The tireless pump",
    specimen: "Cor",
    facts: [
      ["Size", "About the size of your fist"],
      ["Weight", "250-350 g"],
      ["Daily", "Beats about 100,000 times"],
      ["Location", "Behind the sternum, slightly left"],
      ["Blood supply", "Left and right coronary arteries"],
      ["Function", "Circulates oxygenated blood"],
    ],
    didYouKnow: "It beats roughly 2.5 billion times in an average lifetime, and starts before you are born.",
  },
  brain: {
    asset: "brain",
    kicker: "The Brain",
    tagline: "The body's command studio",
    specimen: "Cerebrum",
    facts: [
      ["Weight", "About 1.3-1.4 kg in adults"],
      ["Energy", "Uses about 20% of body energy"],
      ["Signals", "Billions of neurons communicate constantly"],
      ["Location", "Protected inside the skull"],
      ["Protection", "Cushioned by cerebrospinal fluid"],
      ["Function", "Controls thought, movement, and regulation"],
    ],
    didYouKnow: "The brain keeps working while you sleep, sorting memories and controlling body rhythms.",
  },
  lungs: {
    asset: "lungs",
    kicker: "The Lungs",
    tagline: "The breathing exchange",
    specimen: "Pulmo",
    facts: [
      ["Pair", "Two lungs fill most of the chest"],
      ["Breaths", "About 20,000 breaths per day"],
      ["Surface", "Alveoli create a huge exchange area"],
      ["Location", "Inside the rib cage"],
      ["Main tube", "Air enters through the trachea"],
      ["Function", "Exchange oxygen and carbon dioxide"],
    ],
    didYouKnow: "The left lung is slightly smaller to make room for the heart.",
  },
  liver: {
    asset: "liver",
    kicker: "The Liver",
    tagline: "The chemical workshop",
    specimen: "Hepar",
    facts: [
      ["Weight", "About 1.4-1.6 kg in adults"],
      ["Lobes", "Two main lobes"],
      ["Bile", "Makes bile for fat digestion"],
      ["Location", "Upper right abdomen"],
      ["Storage", "Stores glycogen, vitamins, and minerals"],
      ["Function", "Processes nutrients and detoxifies blood"],
    ],
    didYouKnow: "The liver can regrow part of its tissue after injury or surgery.",
  },
  kidneys: {
    asset: "kidneys",
    kicker: "The Kidneys",
    tagline: "The body's filters",
    specimen: "Ren",
    facts: [
      ["Pair", "One on each side of the spine"],
      ["Filters", "Millions of nephrons filter blood"],
      ["Fluid", "Balances water and salts"],
      ["Location", "Back of the abdomen"],
      ["Output", "Sends urine to the bladder"],
      ["Function", "Removes waste from blood"],
    ],
    didYouKnow: "Kidneys filter roughly 150 liters of blood plasma each day.",
  },
  eyeball: {
    asset: "eyeball",
    kicker: "The Eye",
    tagline: "The light collector",
    specimen: "Oculus",
    facts: [
      ["Shape", "Nearly spherical"],
      ["Focus", "Cornea and lens bend light"],
      ["Sensor", "Retina detects light"],
      ["Location", "Inside the orbit"],
      ["Signal", "Optic nerve carries visual information"],
      ["Function", "Supports sight and depth perception"],
    ],
    didYouKnow: "The pupil changes size automatically to control how much light enters.",
  },
  digestive: {
    asset: "intestine",
    kicker: "The Intestine",
    tagline: "The nutrient pathway",
    specimen: "Intestinum",
    facts: [
      ["Length", "Several meters when stretched out"],
      ["Small intestine", "Absorbs most nutrients"],
      ["Large intestine", "Absorbs water"],
      ["Location", "Coiled inside the abdomen"],
      ["Motion", "Moves food by peristalsis"],
      ["Function", "Digests food and absorbs nutrients"],
    ],
    didYouKnow: "The folded inner surface gives the intestine much more area for absorption.",
  },
  pancreas: {
    asset: "pancreas",
    kicker: "The Pancreas",
    tagline: "The enzyme and insulin maker",
    specimen: "Pancreas",
    facts: [
      ["Shape", "Long and tapered"],
      ["Hormone", "Makes insulin"],
      ["Enzymes", "Helps digest fats, proteins, and carbs"],
      ["Location", "Behind the stomach"],
      ["Duct", "Releases enzymes into the small intestine"],
      ["Function", "Supports digestion and blood sugar control"],
    ],
    didYouKnow: "The pancreas belongs to both the digestive and endocrine systems.",
  },
  skin: {
    asset: "skin",
    kicker: "The Skin",
    tagline: "The living barrier",
    specimen: "Cutis",
    facts: [
      ["Largest", "The body's largest organ"],
      ["Layers", "Epidermis, dermis, and deeper tissue"],
      ["Senses", "Detects pressure, pain, heat, and cold"],
      ["Location", "Covers the outside of the body"],
      ["Cooling", "Sweat helps regulate temperature"],
      ["Function", "Protects and senses the environment"],
    ],
    didYouKnow: "Skin renews its outer cells continuously throughout life.",
  },
};

bodyParts.forEach((part) => {
  Object.assign(part, organPresentation[part.id]);
});

function readStoredList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

const state = {
  selected: bodyParts.find((part) => part.id === "heart") ?? bodyParts[0],
  labels: true,
  motion: true,
  fullBody: false,
  mode: "explore",
  search: "",
  isolate: false,
  crossSection: false,
  layers: false,
  animation: false,
  savedIds: new Set(readStoredList("anatomy.saved")),
  notes: readStoredList("anatomy.notes"),
  pointer: new THREE.Vector2(),
  hovered: null,
  activeHotspot: null,
};

const partById = Object.fromEntries(bodyParts.map((part) => [part.id, part]));
const libraryOrder = ["heart", "brain", "lungs", "liver", "kidneys", "eyeball", "digestive", "pancreas", "skin"];
const canvas = document.querySelector("#body-canvas");
const viewerStage = document.querySelector(".viewer-stage");
const markerLayer = document.querySelector("#marker-layer");
const hotspotLayer = document.querySelector("#hotspot-layer");
const partList = document.querySelector("#part-list");
const focusLabel = document.querySelector("#focus-label");
const lessonSystem = document.querySelector("#lesson-system");
const lessonTitle = document.querySelector("#lesson-title");
const lessonSummary = document.querySelector("#lesson-summary");
const lessonTagline = document.querySelector("#lesson-tagline");
const lessonThumb = document.querySelector("#lesson-thumb");
const factList = document.querySelector("#fact-list");
const lessonPoints = document.querySelector("#lesson-points");
const lessonLocation = document.querySelector("#lesson-location");
const lessonFunction = document.querySelector("#lesson-function");
const teacherPrompt = document.querySelector("#teacher-prompt");
const didYouKnow = document.querySelector("#did-you-know");
const labelsToggle = document.querySelector("#labels-toggle");
const motionToggle = document.querySelector("#motion-toggle");
const modeButtons = document.querySelectorAll(".mode-tabs button[data-mode]");
const searchInput = document.querySelector("#organ-search");
const saveCurrentButton = document.querySelector("#save-current");
const viewAllButton = document.querySelector("#view-all-organs");
const toolButtons = document.querySelectorAll(".tool-button[data-tool]");
const viewLessonButton = document.querySelector("#view-lesson");
const animatePartButton = document.querySelector("#animate-part");
const quizDialog = document.querySelector("#quiz-dialog");
const quizTitle = document.querySelector("#quiz-title");
const quizQuestion = document.querySelector("#quiz-question");
const quizOptions = document.querySelector("#quiz-options");
const quizResult = document.querySelector("#quiz-result");
const contentDialog = document.querySelector("#content-dialog");
const contentKicker = document.querySelector("#content-kicker");
const contentTitle = document.querySelector("#content-title");
const contentBody = document.querySelector("#content-body");
const notesDialog = document.querySelector("#notes-dialog");
const noteInput = document.querySelector("#note-input");
const notesList = document.querySelector("#notes-list");
const resourceMicroTitle = document.querySelector("#resource-micro-title");
const resourceMicroImage = document.querySelector("#resource-micro-image");
const resourceCompareTitle = document.querySelector("#resource-compare-title");
const resourceCompareImage = document.querySelector("#resource-compare-image");
const resourceFunctionTitle = document.querySelector("#resource-function-title");
const resourceFunctionImage = document.querySelector("#resource-function-image");
const resourceLocationTitle = document.querySelector("#resource-location-title");
const resourceLocationImage = document.querySelector("#resource-location-image");

const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 0.7, 7.3);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.localClippingEnabled = true;

const raycaster = new THREE.Raycaster();
const target = new THREE.Vector3(0, 0.65, 0);
const desiredCamera = new THREE.Vector3(0, 0.7, 7.3);
const desiredTarget = new THREE.Vector3(0, 0.65, 0);
const crossSectionPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
const clickableMeshes = [];
const partObjects = new Map();
const markerButtons = new Map();
const hotspotLabels = new Map();
let floorMesh = null;
let humanModel = null;
const humanShellMaterials = [];
const humanOutlineMaterials = [];
const modelCache = new Map();
const modelLayer = new THREE.Group();
let activePartModel = null;
const gltfLoader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("/draco/");
gltfLoader.setDRACOLoader(dracoLoader);
gltfLoader.setMeshoptDecoder(MeshoptDecoder);
let modelRequestId = 0;
const modelDrag = {
  active: false,
  moved: false,
  pointerId: null,
  x: 0,
  y: 0,
};
const HOTSPOT_HIT_RADIUS = 34;
const HOTSPOT_FIT_SIZE = 3.8;
const HOTSPOT_SURFACE_LIFT = 0.02;
const HOTSPOT_DIRECTION_CONES = [0.94, 0.82, 0.6, -1.1];
const MOBILE_MARKER_OFFSETS = {
  brain: [-12, -18],
  eyeball: [44, -10],
  heart: [-42, -12],
  lungs: [38, -10],
  skin: [76, 2],
  liver: [82, 11],
  pancreas: [-136, -28],
  digestive: [-98, -15],
  kidneys: [27, -34],
};
const DESKTOP_MARKER_OFFSETS = {
  brain: [-20, -12],
  eyeball: [54, 10],
  heart: [-34, 0],
  lungs: [38, 0],
  liver: [58, -24],
  pancreas: [-42, 10],
  digestive: [-42, 18],
  kidneys: [38, 28],
  skin: [120, 105],
};
const MOBILE_VIEW_QUERY = window.matchMedia("(max-width: 860px)");

const bodyMaterial = new THREE.MeshPhysicalMaterial({
  color: "#d9ecf8",
  transparent: true,
  opacity: 0.28,
  roughness: 0.35,
  transmission: 0.18,
  thickness: 0.5,
  side: THREE.DoubleSide,
  depthWrite: false,
});

const skeletonMaterial = new THREE.MeshStandardMaterial({
  color: "#e9eef3",
  roughness: 0.62,
  metalness: 0.02,
});

const organMaterials = new Map();

function organMaterial(part, opacity = 0.88) {
  const key = `${part.id}-${opacity}`;
  if (!organMaterials.has(key)) {
    organMaterials.set(
      key,
      new THREE.MeshStandardMaterial({
        color: part.color,
        roughness: 0.5,
        metalness: 0.02,
        transparent: opacity < 1,
        opacity,
      }),
    );
  }
  return organMaterials.get(key);
}

function makeMesh(geometry, material, part, name) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.userData.partId = part.id;
  mesh.userData.name = name;
  clickableMeshes.push(mesh);
  return mesh;
}

function loadRealHumanShell() {
  gltfLoader.load(
    "/models/cesium-man.glb",
    (gltf) => {
      const human = gltf.scene;
      human.name = "transparent real human model";
      const outlineMeshes = [];

      human.traverse((child) => {
        if (!child.isMesh) return;
        const originalMaterial = Array.isArray(child.material) ? child.material[0] : child.material;
        const shellMaterial = originalMaterial?.clone?.() ?? new THREE.MeshStandardMaterial();
        shellMaterial.color = new THREE.Color("#d9eef8");
        shellMaterial.transparent = true;
        shellMaterial.opacity = 0.4;
        shellMaterial.roughness = 0.44;
        shellMaterial.metalness = 0;
        shellMaterial.side = THREE.DoubleSide;
        shellMaterial.depthWrite = false;
        if (shellMaterial.map) shellMaterial.map.colorSpace = THREE.SRGBColorSpace;
        shellMaterial.needsUpdate = true;
        child.material = shellMaterial;
        humanShellMaterials.push(shellMaterial);
        child.frustumCulled = false;
        child.renderOrder = 0;

        const outlineMaterial = new THREE.MeshBasicMaterial({
          color: "#175f86",
          transparent: true,
          opacity: 0.12,
          wireframe: true,
          depthWrite: false,
        });
        humanOutlineMaterials.push(outlineMaterial);
        const outline = new THREE.Mesh(
          child.geometry,
          outlineMaterial,
        );
        outline.position.copy(child.position);
        outline.rotation.copy(child.rotation);
        outline.scale.copy(child.scale);
        outline.frustumCulled = false;
        outline.renderOrder = 2;
        outlineMeshes.push({ parent: child.parent, outline });
      });

      outlineMeshes.forEach(({ parent, outline }) => parent?.add(outline));

      const box = new THREE.Box3().setFromObject(human);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const targetHeight = 4.5;
      const scale = targetHeight / Math.max(size.y, 0.001);
      human.scale.setScalar(scale);
      human.position.set(-center.x * scale, 0.58 - center.y * scale, -center.z * scale - 0.08);
      human.rotation.y = Math.PI;

      humanModel = human;
      scene.add(human);
      updateHumanVisibility(canvas.clientWidth || window.innerWidth);
    },
    undefined,
    () => {
      addBodyShell();
    },
  );
}

function prepareRealPartModel(gltf, part) {
  const root = gltf.scene;
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const pivot = new THREE.Group();
  pivot.name = `${part.id} real organ model`;
  const scale = (part.modelSize ?? 0.7) / Math.max(size.x, size.y, size.z, 0.001);
  root.scale.setScalar(scale);
  root.position.copy(center.multiplyScalar(-scale));
  pivot.add(root);
  pivot.position.set(part.position[0], part.position[1], part.position[2] + 0.34);
  pivot.rotation.set(0.08, -0.25, 0);
  pivot.userData.partId = part.id;
  pivot.userData.startRotation = [0.08, -0.25, 0];

  root.traverse((child) => {
    if (!child.isMesh) return;
    child.userData.partId = part.id;
    child.frustumCulled = false;
    clickableMeshes.push(child);

    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => {
      material.transparent = false;
      material.opacity = 1;
      material.depthWrite = true;
      material.depthTest = true;
      material.side = THREE.FrontSide;
      if (material.map) material.map.colorSpace = THREE.SRGBColorSpace;
      if (material.isMeshStandardMaterial || material.isMeshPhysicalMaterial) {
        material.roughness = THREE.MathUtils.clamp(material.roughness ?? 0.5, 0.38, 0.68);
        material.metalness = 0;
      }
      material.needsUpdate = true;
    });
  });

  return pivot;
}

async function loadRealPartModel(part) {
  if (!part.model) return null;
  if (modelCache.has(part.id)) return modelCache.get(part.id);

  const gltf = await gltfLoader.loadAsync(part.model);
  const model = prepareRealPartModel(gltf, part);
  modelCache.set(part.id, model);
  return model;
}

function hotspotTarget(part, hotspot) {
  const source = hotspot.position ?? hotspot.offset ?? [0, 0, 0];
  const scale = (part.modelSize ?? HOTSPOT_FIT_SIZE) / HOTSPOT_FIT_SIZE;
  return new THREE.Vector3(...source).multiplyScalar(scale);
}

function collectModelMeshes(model) {
  const meshes = [];
  model.traverse((child) => {
    if (child.isMesh) meshes.push(child);
  });
  return meshes;
}

function snapHotspotsToSurface(part, model, meshes) {
  const hotspots = part.hotspots ?? [];
  const targets = hotspots.map((hotspot) => hotspotTarget(part, hotspot));
  const directions = targets.map((target) => {
    const direction = target.clone();
    return direction.lengthSq() > 1e-8 ? direction.normalize() : new THREE.Vector3(0, 0, 1);
  });
  const tiers = hotspots.map(() => HOTSPOT_DIRECTION_CONES.map(() => null));

  if (!meshes.length) return targets;

  model.updateWorldMatrix(true, true);
  const toModel = new THREE.Matrix4().copy(model.matrixWorld).invert();
  const localMatrix = new THREE.Matrix4();
  const vertex = new THREE.Vector3();

  for (const mesh of meshes) {
    const position = mesh.geometry.getAttribute("position");
    if (!position) continue;
    localMatrix.multiplyMatrices(toModel, mesh.matrixWorld);

    for (let index = 0; index < position.count; index += 1) {
      vertex.fromBufferAttribute(position, index).applyMatrix4(localMatrix);
      const radius = vertex.length();

      for (let hotspotIndex = 0; hotspotIndex < targets.length; hotspotIndex += 1) {
        const distance = vertex.distanceToSquared(targets[hotspotIndex]);
        const cosine = radius > 1e-5 ? vertex.dot(directions[hotspotIndex]) / radius : 1;

        for (let tierIndex = 0; tierIndex < HOTSPOT_DIRECTION_CONES.length; tierIndex += 1) {
          if (cosine < HOTSPOT_DIRECTION_CONES[tierIndex]) continue;
          const best = tiers[hotspotIndex][tierIndex];
          if (best && best.distance <= distance) continue;

          if (best) {
            best.distance = distance;
            best.mesh = mesh;
            best.index = index;
            best.point.copy(vertex);
          } else {
            tiers[hotspotIndex][tierIndex] = {
              distance,
              mesh,
              index,
              point: vertex.clone(),
            };
          }
        }
      }
    }
  }

  const normal = new THREE.Vector3();
  const normalMatrix = new THREE.Matrix3();
  const lift = HOTSPOT_SURFACE_LIFT * ((part.modelSize ?? HOTSPOT_FIT_SIZE) / HOTSPOT_FIT_SIZE);

  return targets.map((target, hotspotIndex) => {
    const chosen = tiers[hotspotIndex].find(Boolean);
    if (!chosen) return target;

    const normals = chosen.mesh.geometry.getAttribute("normal");
    if (normals) {
      localMatrix.multiplyMatrices(toModel, chosen.mesh.matrixWorld);
      normalMatrix.getNormalMatrix(localMatrix);
      normal.fromBufferAttribute(normals, chosen.index).applyMatrix3(normalMatrix).normalize();
    } else {
      normal.copy(chosen.point).normalize();
    }
    if (normal.dot(chosen.point) < 0) normal.negate();
    return chosen.point.clone().addScaledVector(normal, lift);
  });
}

function prepareHotspotAnchors(part, model) {
  const meshes = collectModelMeshes(model);
  model.userData.hotspotAnchors = snapHotspotsToSurface(part, model, meshes).map((anchor) => anchor.toArray());
}

function forEachMaterial(object, callback) {
  object?.traverse?.((child) => {
    if (!child.isMesh || !child.material) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach(callback);
  });
}

function rememberMaterial(material) {
  if (material.userData.labOriginal) return;
  material.userData.labOriginal = {
    transparent: material.transparent,
    opacity: material.opacity,
    wireframe: material.wireframe ?? false,
    clippingPlanes: material.clippingPlanes ?? null,
  };
}

function applyActiveModelToolState() {
  viewerStage.classList.toggle("is-isolated", state.isolate);
  viewerStage.classList.toggle("is-comparing", state.fullBody);
  if (floorMesh) floorMesh.visible = !state.isolate || state.fullBody;
  toolButtons.forEach((button) => {
    const tool = button.dataset.tool;
    const active =
      (tool === "rotate" && state.motion) ||
      (tool === "isolate" && state.isolate) ||
      (tool === "cross-section" && state.crossSection) ||
      (tool === "layers" && state.layers) ||
      (tool === "compare" && state.fullBody);
    button.classList.toggle("active", active);
  });
  animatePartButton?.classList.toggle("active", state.animation);

  if (!activePartModel) return;
  crossSectionPlane.constant = activePartModel.position.x;

  forEachMaterial(activePartModel, (material) => {
    rememberMaterial(material);
    const original = material.userData.labOriginal;
    material.transparent = state.layers ? true : original.transparent;
    material.opacity = state.layers ? 0.64 : original.opacity;
    if ("wireframe" in material) material.wireframe = state.layers;
    material.clippingPlanes = state.crossSection ? [crossSectionPlane] : original.clippingPlanes;
    material.needsUpdate = true;
  });
}

function clearRealModel() {
  activePartModel = null;
  modelLayer.clear();
  clearHotspotLabels();
}

function showFallbackPart(id) {
  partObjects.forEach((object, partId) => {
    object.visible = (state.fullBody && partId !== "skin") || (!state.fullBody && partId === id);
    object.traverse?.((child) => {
      if (!child.isMesh || !child.material) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        if (!material.userData.fallbackOriginal) {
          material.userData.fallbackOriginal = {
            transparent: material.transparent,
            opacity: material.opacity,
          };
        }
        if (!state.fullBody) {
          material.transparent = material.userData.fallbackOriginal.transparent;
          material.opacity = material.userData.fallbackOriginal.opacity;
          material.needsUpdate = true;
          return;
        }
        material.transparent = true;
        material.opacity = partId === state.selected.id ? 0.94 : 0.45;
        material.needsUpdate = true;
      });
    });
  });
}

async function showRealOrFallbackPart(part) {
  const requestId = ++modelRequestId;
  clearRealModel();
  showFallbackPart(part.id);

  try {
    const model = await loadRealPartModel(part);
    if (requestId !== modelRequestId || state.fullBody) return;
    if (model) {
      showFallbackPart(null);
      const [x, y, z] = model.userData.startRotation ?? [0.08, -0.25, 0];
      model.rotation.set(x, y, z);
      model.scale.setScalar(1);
      modelLayer.add(model);
      activePartModel = model;
      prepareHotspotAnchors(part, model);
      applyActiveModelToolState();
      focusLabel.textContent = part.specimen ?? part.name;
      renderHotspotLabels(part);
    }
  } catch (error) {
    console.error(`Failed to load ${part.name} GLB model`, error);
    showFallbackPart(part.id);
    focusLabel.textContent = `${part.name} fallback model`;
  }
}

function clearHotspotLabels() {
  hotspotLayer.innerHTML = "";
  hotspotLabels.clear();
}

function renderHotspotLabels(part) {
  clearHotspotLabels();
  if (!part.hotspots?.length) return;

  part.hotspots.forEach((hotspot, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "anatomy-hotspot";
    button.style.setProperty("--hotspot-color", hotspot.color ?? part.color);
    button.setAttribute("aria-label", `${hotspot.label}: ${hotspot.detail}`);
    button.innerHTML = `
      <span class="hotspot-dot" aria-hidden="true"></span>
      <span class="hotspot-card">
        <span class="hotspot-title">${hotspot.label}</span>
        <span class="hotspot-detail">${hotspot.detail}</span>
      </span>
    `;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      selectHotspot(index);
    });
    hotspotLayer.append(button);
    hotspotLabels.set(index, button);
  });

  updateHotspotSelection();
}

function setAutoRotate(enabled) {
  motionToggle.checked = enabled;
  state.motion = enabled;
  document.querySelector("#auto-rotate-toggle")?.setAttribute("aria-pressed", String(enabled));
  document.querySelector(".auto-rotate .switch")?.classList.toggle("on", enabled);
  applyActiveModelToolState();
}

function selectHotspot(index) {
  const part = state.selected;
  const hotspot = part.hotspots?.[index];
  const button = hotspotLabels.get(index);
  if (!hotspot || !button) return;

  setAutoRotate(false);
  if (state.activeHotspot === index) {
    state.activeHotspot = null;
    updateHotspotSelection();
    focusLabel.textContent = part.specimen ?? part.name;
    return;
  }
  state.activeHotspot = index;
  lockHotspotCardPosition(button);
  updateHotspotSelection();
  focusLabel.textContent = `${part.name}: ${hotspot.label}`;
}

function lockHotspotCardPosition(button) {
  const canvasRect = canvas.getBoundingClientRect();
  const x = Number.parseFloat(button.style.left) || canvasRect.width / 2;
  const y = Number.parseFloat(button.style.top) || canvasRect.height / 2;
  button.classList.toggle("align-left", x > canvasRect.width * 0.66);
  button.classList.toggle("align-above", y > canvasRect.height * 0.72);
}

function updateHotspotSelection() {
  hotspotLabels.forEach((button, index) => {
    button.classList.toggle("active", index === state.activeHotspot);
  });
}

function updateHumanVisibility(width) {
  const mobile = width < 600;
  const focused = !state.fullBody;
  humanShellMaterials.forEach((material) => {
    material.opacity = focused ? 0 : (mobile ? 0.68 : 0.4);
  });
  humanOutlineMaterials.forEach((material) => {
    material.opacity = focused ? 0 : (mobile ? 0.2 : 0.12);
  });
}

function addBodyShell() {
  const group = new THREE.Group();
  group.name = "transparent body shell";

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.72, 1.8, 18, 36), bodyMaterial);
  torso.position.y = 0.95;
  torso.scale.set(0.9, 1, 0.46);
  group.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 48, 32), bodyMaterial);
  head.position.y = 2.42;
  head.scale.set(0.86, 1.05, 0.82);
  group.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.32, 28), bodyMaterial);
  neck.position.y = 1.9;
  group.add(neck);

  const limbMaterial = bodyMaterial;
  const armGeometry = new THREE.CapsuleGeometry(0.13, 1.42, 12, 24);
  const leftArm = new THREE.Mesh(armGeometry, limbMaterial);
  leftArm.position.set(-0.86, 0.94, 0);
  leftArm.rotation.z = -0.12;
  group.add(leftArm);

  const rightArm = leftArm.clone();
  rightArm.position.x = 0.86;
  rightArm.rotation.z = 0.12;
  group.add(rightArm);

  const legGeometry = new THREE.CapsuleGeometry(0.17, 1.58, 12, 28);
  const leftLeg = new THREE.Mesh(legGeometry, limbMaterial);
  leftLeg.position.set(-0.24, -0.76, 0);
  group.add(leftLeg);

  const rightLeg = leftLeg.clone();
  rightLeg.position.x = 0.24;
  group.add(rightLeg);

  scene.add(group);
}

function addSkeleton() {
  const part = partById.skeleton;
  if (!part) return;
  const group = new THREE.Group();
  group.name = "skeleton";

  const spine = makeMesh(new THREE.CylinderGeometry(0.035, 0.04, 2.45, 16), skeletonMaterial, part, "Spine");
  spine.position.set(0, 0.8, -0.05);
  group.add(spine);

  for (let i = 0; i < 8; i += 1) {
    const rib = makeMesh(new THREE.TorusGeometry(0.48 - i * 0.018, 0.012, 8, 60, Math.PI * 1.15), skeletonMaterial, part, "Rib cage");
    rib.position.set(0, 1.42 - i * 0.095, 0);
    rib.rotation.x = Math.PI / 2;
    rib.scale.z = 0.38;
    group.add(rib);
  }

  const pelvis = makeMesh(new THREE.TorusGeometry(0.42, 0.026, 10, 64), skeletonMaterial, part, "Pelvis");
  pelvis.position.set(0, -0.08, -0.02);
  pelvis.rotation.x = Math.PI / 2;
  pelvis.scale.z = 0.54;
  group.add(pelvis);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addBrain() {
  const part = partById.brain;
  const group = new THREE.Group();
  group.name = "brain";
  const material = organMaterial(part, 0.92);

  const left = makeMesh(new THREE.SphereGeometry(0.23, 40, 28), material, part, "Left hemisphere");
  left.position.set(-0.12, 2.54, 0.08);
  left.scale.set(1.18, 0.82, 0.86);
  group.add(left);

  const right = left.clone();
  right.userData = { ...left.userData };
  right.position.x = 0.12;
  clickableMeshes.push(right);
  group.add(right);

  const cerebellum = makeMesh(new THREE.SphereGeometry(0.14, 28, 18), material, part, "Cerebellum");
  cerebellum.position.set(0.02, 2.32, -0.02);
  cerebellum.scale.set(1.2, 0.62, 0.74);
  group.add(cerebellum);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addHeart() {
  const part = partById.heart;
  const group = new THREE.Group();
  group.name = "heart";
  const material = organMaterial(part, 0.95);

  const heart = makeMesh(new THREE.SphereGeometry(0.18, 36, 28), material, part, "Heart muscle");
  heart.position.set(-0.16, 1.2, 0.16);
  heart.scale.set(0.9, 1.16, 0.82);
  heart.rotation.z = -0.28;
  group.add(heart);

  const vesselMat = new THREE.MeshStandardMaterial({ color: "#315dba", roughness: 0.5 });
  const vessel = makeMesh(new THREE.CylinderGeometry(0.035, 0.045, 0.42, 18), vesselMat, part, "Major vessels");
  vessel.position.set(-0.13, 1.42, 0.13);
  vessel.rotation.z = -0.22;
  group.add(vessel);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addLungs() {
  const part = partById.lungs;
  const group = new THREE.Group();
  group.name = "lungs";
  const material = organMaterial(part, 0.55);

  const left = makeMesh(new THREE.SphereGeometry(0.27, 36, 24), material, part, "Left lung");
  left.position.set(0.32, 1.24, 0.06);
  left.scale.set(0.72, 1.36, 0.42);
  group.add(left);

  const right = left.clone();
  right.userData = { ...left.userData, name: "Right lung" };
  right.position.x = -0.32;
  clickableMeshes.push(right);
  group.add(right);

  const trachea = makeMesh(new THREE.CylinderGeometry(0.035, 0.04, 0.72, 16), organMaterial(part, 0.84), part, "Trachea");
  trachea.position.set(0, 1.62, 0.07);
  group.add(trachea);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addDigestive() {
  const part = partById.digestive;
  const group = new THREE.Group();
  group.name = "digestive tract";
  const material = organMaterial(part, 0.9);

  const stomach = makeMesh(new THREE.SphereGeometry(0.19, 32, 22), material, part, "Stomach");
  stomach.position.set(0.18, 0.78, 0.12);
  stomach.scale.set(1.08, 0.78, 0.72);
  stomach.rotation.z = -0.45;
  group.add(stomach);

  const tubeMaterial = organMaterial(part, 0.72);
  const intestine = new THREE.Group();
  for (let i = 0; i < 5; i += 1) {
    const loop = makeMesh(new THREE.TorusGeometry(0.18 + i * 0.018, 0.028, 10, 48), tubeMaterial, part, "Intestine loops");
    loop.position.set((i % 2 ? 0.06 : -0.06), 0.34 - i * 0.055, 0.12);
    loop.rotation.x = Math.PI / 2;
    loop.scale.set(1.25, 0.76, 1);
    intestine.add(loop);
  }
  group.add(intestine);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addLiver() {
  const part = partById.liver;
  const group = new THREE.Group();
  group.name = "liver";
  const liver = makeMesh(new THREE.SphereGeometry(0.23, 36, 22), organMaterial(part, 0.92), part, "Liver");
  liver.position.set(0.26, 0.87, 0.14);
  liver.scale.set(1.45, 0.62, 0.72);
  liver.rotation.z = -0.08;
  group.add(liver);
  partObjects.set(part.id, group);
  scene.add(group);
}

function addKidneys() {
  const part = partById.kidneys;
  const group = new THREE.Group();
  group.name = "kidneys";
  const material = organMaterial(part, 0.92);

  const kidneyGeo = new THREE.SphereGeometry(0.13, 30, 20);
  const left = makeMesh(kidneyGeo, material, part, "Left kidney");
  left.position.set(-0.33, 0.28, -0.06);
  left.scale.set(0.75, 1.25, 0.5);
  left.rotation.z = 0.18;
  group.add(left);

  const right = left.clone();
  right.userData = { ...left.userData, name: "Right kidney" };
  right.position.x = 0.33;
  right.rotation.z = -0.18;
  clickableMeshes.push(right);
  group.add(right);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addEyeFallback() {
  const part = partById.eyeball;
  const group = new THREE.Group();
  group.name = "eye";
  const eye = makeMesh(new THREE.SphereGeometry(0.09, 28, 20), organMaterial(part, 0.9), part, "Eye");
  eye.position.set(0.16, 2.42, 0.34);
  eye.scale.set(1, 0.72, 1);
  group.add(eye);

  const pupil = makeMesh(new THREE.SphereGeometry(0.025, 18, 12), new THREE.MeshStandardMaterial({ color: "#24324a" }), part, "Pupil");
  pupil.position.set(0.16, 2.42, 0.43);
  group.add(pupil);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addPancreasFallback() {
  const part = partById.pancreas;
  const group = new THREE.Group();
  group.name = "pancreas";
  const pancreas = makeMesh(new THREE.CapsuleGeometry(0.055, 0.42, 12, 24), organMaterial(part, 0.9), part, "Pancreas");
  pancreas.position.set(0.12, 0.68, 0.19);
  pancreas.rotation.z = Math.PI / 2.7;
  pancreas.scale.set(1.25, 0.72, 0.72);
  group.add(pancreas);
  partObjects.set(part.id, group);
  scene.add(group);
}

function addSkinFallback() {
  const part = partById.skin;
  const group = new THREE.Group();
  group.name = "skin surface sample";
  const skin = makeMesh(new THREE.CapsuleGeometry(0.74, 1.84, 18, 36), organMaterial(part, 0.18), part, "Skin surface");
  skin.position.set(0, 0.96, 0.2);
  skin.scale.set(0.94, 1.02, 0.12);
  group.add(skin);
  partObjects.set(part.id, group);
  scene.add(group);
}

function addMuscles() {
  const part = partById.muscles;
  if (!part) return;
  const group = new THREE.Group();
  group.name = "muscles";
  const material = organMaterial(part, 0.26);

  const chest = makeMesh(new THREE.SphereGeometry(0.46, 32, 22), material, part, "Chest muscles");
  chest.position.set(0, 1.18, 0.22);
  chest.scale.set(1.15, 0.82, 0.22);
  group.add(chest);

  const abdomen = makeMesh(new THREE.SphereGeometry(0.32, 32, 22), material, part, "Abdominal muscles");
  abdomen.position.set(0, 0.58, 0.22);
  abdomen.scale.set(1.02, 1.18, 0.22);
  group.add(abdomen);

  partObjects.set(part.id, group);
  scene.add(group);
}

function addLighting() {
  scene.add(new THREE.HemisphereLight("#f6fbff", "#d4e2ec", 2.2));

  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(3.4, 5.2, 4.4);
  scene.add(key);

  const fill = new THREE.DirectionalLight("#b8dcff", 1.5);
  fill.position.set(-3, 2.4, 3);
  scene.add(fill);
}

function addFloor() {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.3, 72),
    new THREE.MeshBasicMaterial({
      color: "#a9c8de",
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    }),
  );
  ring.position.y = -1.65;
  ring.rotation.x = -Math.PI / 2;
  floorMesh = ring;
  scene.add(ring);
}

function buildScene() {
  addLighting();
  addFloor();
  scene.add(modelLayer);
  loadRealHumanShell();
  addBrain();
  addHeart();
  addLungs();
  addDigestive();
  addLiver();
  addKidneys();
  addEyeFallback();
  addPancreasFallback();
  addSkinFallback();
}

function renderPartList() {
  partList.innerHTML = "";
  const parts = libraryOrder.map((id) => partById[id]).filter(Boolean).filter((part) => partMatchesSearch(part, state.search));

  if (!parts.length) {
    const empty = document.createElement("div");
    empty.className = "part-list-empty";
    empty.textContent = "No organ matches that search yet. Try a body system, organ name, or hotspot.";
    partList.append(empty);
    return;
  }

  parts.forEach((part) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = [
      "part-button",
      part.id === state.selected.id ? "active" : "",
      state.savedIds.has(part.id) ? "saved" : "",
    ].filter(Boolean).join(" ");
    button.style.setProperty("--part-color", part.color);
    button.dataset.partId = part.id;
    button.innerHTML = `
      <img class="part-thumb" src="/anatomy/${part.asset}/thumb.webp" alt="${part.name} thumbnail" />
      <span><b>${part.name}</b><small>${part.system}</small></span>
      <span class="favorite-dot" aria-hidden="true">${state.savedIds.has(part.id) ? "Saved" : ""}</span>
    `;
    button.addEventListener("click", () => {
      selectPart(part.id);
      focusViewerOnMobile();
    });
    partList.append(button);
  });
}

function renderMarkers() {
  markerLayer.innerHTML = "";
  markerButtons.clear();
  bodyParts.forEach((part) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "body-marker";
    button.textContent = part.name;
    button.style.setProperty("--marker-color", part.color);
    button.dataset.partId = part.id;
    button.addEventListener("click", () => selectPart(part.id));
    markerLayer.append(button);
    markerButtons.set(part.id, button);
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function partMatchesSearch(part, query) {
  const text = query.trim().toLowerCase();
  if (!text) return true;
  const searchable = [
    part.name,
    part.system,
    part.summary,
    part.location,
    part.function,
    part.tagline,
    ...(part.points ?? []),
    ...(part.facts ?? []).flat(),
    ...(part.hotspots ?? []).flatMap((hotspot) => [hotspot.label, hotspot.detail]),
  ].join(" ").toLowerCase();
  return searchable.includes(text);
}

function persistSaved() {
  localStorage.setItem("anatomy.saved", JSON.stringify([...state.savedIds]));
}

function updateSaveState() {
  const saved = state.savedIds.has(state.selected.id);
  saveCurrentButton?.setAttribute("aria-pressed", String(saved));
  saveCurrentButton?.setAttribute("aria-label", saved ? `Unsave ${state.selected.name}` : `Save ${state.selected.name}`);
  renderPartList();
}

function toggleSavedCurrent() {
  if (state.savedIds.has(state.selected.id)) state.savedIds.delete(state.selected.id);
  else state.savedIds.add(state.selected.id);
  persistSaved();
  updateSaveState();
}

function persistNotes() {
  localStorage.setItem("anatomy.notes", JSON.stringify(state.notes));
}

function setMode(mode) {
  state.mode = mode;
  modeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
}

function focusViewerOnMobile() {
  if (!MOBILE_VIEW_QUERY.matches) return;
  requestAnimationFrame(() => {
    viewerStage.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function updateLesson() {
  const part = state.selected;
  document.documentElement.style.setProperty("--selected-color", part.color);
  lessonSystem.textContent = part.kicker ?? part.system;
  lessonTitle.textContent = part.name;
  lessonTagline.textContent = part.tagline ?? part.system;
  lessonSummary.textContent = part.summary;
  lessonLocation.textContent = part.location;
  lessonFunction.textContent = part.function;
  teacherPrompt.textContent = part.prompt;
  didYouKnow.textContent = part.didYouKnow ?? "Every organ has structure details that reveal how it works.";
  lessonThumb.src = `/anatomy/${part.asset}/organ.webp`;
  lessonThumb.alt = `${part.name} anatomical illustration`;
  lessonPoints.innerHTML = part.points.map((point) => `<li>${point}</li>`).join("");
  factList.innerHTML = (part.facts ?? []).map(([label, value]) => `
    <div>
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
  resourceMicroTitle.textContent = `${part.name} tissue view`;
  resourceMicroImage.src = `/anatomy/${part.asset}/microscopic.webp`;
  resourceMicroImage.alt = `${part.name} microscopic tissue view`;
  resourceCompareTitle.textContent = `${part.name} comparison`;
  resourceCompareImage.src = `/anatomy/${part.asset}/compare.webp`;
  resourceCompareImage.alt = `${part.name} anatomical comparison`;
  resourceFunctionTitle.textContent = part.function;
  resourceFunctionImage.src = `/anatomy/${part.asset}/organ.webp`;
  resourceFunctionImage.alt = `${part.name} function illustration`;
  resourceLocationTitle.textContent = part.system.replace(" System", "");
  resourceLocationImage.src = `/anatomy/${part.asset}/location.webp`;
  resourceLocationImage.alt = `${part.name} location in the body`;
  focusLabel.textContent = part.specimen ?? part.name;
  clearHotspotLabels();

  document.querySelectorAll(".part-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.partId === part.id);
  });
  markerButtons.forEach((button, id) => {
    button.classList.toggle("active", id === part.id);
    button.classList.toggle("hidden-label", !state.labels);
  });
  updateSaveState();

  const showingRealModel =
    !state.fullBody &&
    activePartModel?.userData.partId === part.id &&
    activePartModel.parent === modelLayer;
  showFallbackPart(showingRealModel || state.fullBody ? null : part.id);
  updateHumanVisibility(canvas.clientWidth || window.innerWidth);
}

function openContentDialog(kicker, title, bodyHtml) {
  contentKicker.textContent = kicker;
  contentTitle.textContent = title;
  contentBody.innerHTML = bodyHtml;
  contentBody.querySelectorAll("[data-select-organ]").forEach((button) => {
    button.addEventListener("click", () => {
      contentDialog.close();
      selectPart(button.dataset.selectOrgan);
      focusViewerOnMobile();
    });
  });
  contentBody.querySelectorAll("[data-open-quiz]").forEach((button) => {
    button.addEventListener("click", () => {
      contentDialog.close();
      openQuiz();
    });
  });
  contentBody.querySelectorAll("[data-start-animation]").forEach((button) => {
    button.addEventListener("click", () => {
      contentDialog.close();
      toggleAnimation(true);
      focusViewerOnMobile();
    });
  });
  contentDialog.showModal();
}

function organCard(part) {
  return `
    <button class="dialog-card" type="button" data-select-organ="${part.id}" style="--part-color: ${part.color}">
      <img src="/anatomy/${part.asset}/thumb.webp" alt="${part.name} thumbnail" />
      <strong>${escapeHtml(part.name)}</strong>
      <small>${escapeHtml(part.system)}</small>
      <span>${escapeHtml(part.function)}</span>
    </button>
  `;
}

function openLibraryDialog() {
  const savedParts = bodyParts.filter((part) => state.savedIds.has(part.id));
  const savedHtml = savedParts.length
    ? `<div class="lesson-step"><strong>Saved for class</strong><div class="organ-grid">${savedParts.map(organCard).join("")}</div></div>`
    : "";

  openContentDialog(
    "Organ Library",
    "All 3D Organs",
    `
      ${savedHtml}
      <div class="organ-grid">
        ${libraryOrder.map((id) => partById[id]).filter(Boolean).map(organCard).join("")}
      </div>
    `,
  );
}

function openSystemsDialog(systemFilter = "") {
  const groups = bodyParts.reduce((map, part) => {
    const system = part.system;
    if (systemFilter && system !== systemFilter) return map;
    if (!map.has(system)) map.set(system, []);
    map.get(system).push(part);
    return map;
  }, new Map());

  const bodyHtml = [...groups.entries()].map(([system, parts]) => `
    <section class="lesson-step">
      <h3>${escapeHtml(system)}</h3>
      <p>${escapeHtml(parts.map((part) => part.name).join(", "))}</p>
      <div class="system-grid">
        ${parts.map(organCard).join("")}
      </div>
    </section>
  `).join("");

  openContentDialog("Body Systems", systemFilter || "Systems Map", bodyHtml);
}

function openLessonDialog(part = state.selected) {
  const hotspots = (part.hotspots ?? []).map((hotspot) => `
    <li style="--hotspot-color: ${hotspot.color}">
      <span><strong>${escapeHtml(hotspot.label)}</strong> ${escapeHtml(hotspot.detail)}</span>
    </li>
  `).join("");

  openContentDialog(
    "Guided Lesson",
    `${part.name}: ${part.tagline}`,
    `
      <div class="lesson-detail">
        <div>
          <p>${escapeHtml(part.summary)}</p>
          <div class="lesson-step">
            <strong>Learning objective</strong>
            <p>Identify where the ${escapeHtml(part.name.toLowerCase())} sits, name its key parts, and explain its main job in the body.</p>
          </div>
          <div class="lesson-step">
            <strong>Classroom sequence</strong>
            <ul>
              <li>Start with the 3D model and ask students what shapes they notice.</li>
              <li>Click each hotspot and connect the structure to the job it performs.</li>
              <li>Use the quiz to check one key idea before moving to another organ.</li>
            </ul>
          </div>
          <div class="dialog-actions">
            <button type="button" data-start-animation>Animate model</button>
            <button type="button" data-open-quiz>Start quiz</button>
          </div>
        </div>
        <div>
          <img src="/anatomy/${part.asset}/location.webp" alt="${part.name} location in the body" />
          <div class="lesson-step">
            <strong>Hotspots</strong>
            <ul class="hotspot-list">${hotspots}</ul>
          </div>
        </div>
      </div>
    `,
  );
}

function openResourceDialog(type) {
  const part = state.selected;
  const resources = {
    micro: {
      kicker: "Microscopic View",
      title: `${part.name} tissue view`,
      image: "microscopic",
      text: `${part.name} tissue gives students a closer view of how tiny structures support the organ's larger job.`,
    },
    compare: {
      kicker: "Compare Organs",
      title: `${part.name} comparison`,
      image: "compare",
      text: `Use this comparison to ask students what is similar, what is different, and how structure supports function.`,
    },
    function: {
      kicker: "Function Animation",
      title: part.function,
      image: "organ",
      text: `Animation mode is enabled in the 3D viewer so students can watch the model rotate while discussing its function.`,
    },
    location: {
      kicker: "Where It Works",
      title: part.system.replace(" System", ""),
      image: "location",
      text: `${part.name} belongs to the ${part.system.toLowerCase()} and works with nearby organs to keep the body stable.`,
    },
  };

  if (type === "function") toggleAnimation(true);
  const resource = resources[type];
  openContentDialog(
    resource.kicker,
    resource.title,
    `
      <img src="/anatomy/${part.asset}/${resource.image}.webp" alt="${part.name} ${resource.kicker.toLowerCase()}" />
      <p>${escapeHtml(resource.text)}</p>
      <div class="dialog-actions">
        <button type="button" data-select-organ="${part.id}">Return to 3D model</button>
        ${type === "location" ? `<button type="button" data-system="${escapeHtml(part.system)}">Open system</button>` : ""}
      </div>
    `,
  );

  contentBody.querySelector("[data-system]")?.addEventListener("click", (event) => {
    contentDialog.close();
    setMode("systems");
    openSystemsDialog(event.currentTarget.dataset.system);
  });
}

function renderNotes() {
  const notes = state.notes.filter((note) => note.partId === state.selected.id);
  notesList.innerHTML = notes.length
    ? notes.map((note) => `
        <article class="note-item">
          <strong>${escapeHtml(state.selected.name)} · ${escapeHtml(note.date)}</strong>
          <p>${escapeHtml(note.text)}</p>
        </article>
      `).join("")
    : `<article class="note-item"><strong>${escapeHtml(state.selected.name)}</strong><p>No notes yet for this organ.</p></article>`;
}

function openNotesDialog() {
  noteInput.value = "";
  renderNotes();
  notesDialog.showModal();
}

function saveCurrentNote() {
  const text = noteInput.value.trim();
  if (!text) return;
  state.notes.unshift({
    partId: state.selected.id,
    text,
    date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
  });
  state.notes = state.notes.slice(0, 50);
  persistNotes();
  noteInput.value = "";
  renderNotes();
}

function selectPart(id) {
  const part = partById[id];
  if (!part) return;
  setMode("explore");
  state.fullBody = false;
  state.selected = part;
  state.activeHotspot = null;
  state.animation = false;
  clearRealModel();
  focusCameraOnPart(part);
  updateLesson();
  void showRealOrFallbackPart(part);
  applyActiveModelToolState();
}

function resetView() {
  const part = state.selected ?? partById.heart;
  setMode("explore");
  state.fullBody = false;
  state.activeHotspot = null;
  state.isolate = false;
  state.crossSection = false;
  state.layers = false;
  state.animation = false;
  focusCameraOnPart(part);
  if (activePartModel) {
    const [x, y, z] = activePartModel.userData.startRotation ?? [0.08, -0.25, 0];
    activePartModel.rotation.set(x, y, z);
    activePartModel.scale.setScalar(1);
  }
  updateLesson();
  if (activePartModel) renderHotspotLabels(part);
  applyActiveModelToolState();
}

function showFullBody() {
  setMode("explore");
  state.fullBody = true;
  state.activeHotspot = null;
  state.isolate = false;
  state.crossSection = false;
  state.layers = false;
  state.animation = false;
  clearRealModel();
  showFallbackPart(null);
  desiredCamera.set(0, 0.62, canvas.clientWidth < 600 ? 9.4 : 7.3);
  desiredTarget.set(0, 0.65, 0);
  updateLesson();
  focusLabel.textContent = `${state.selected.name} in the full body`;
  updateHumanVisibility(canvas.clientWidth || window.innerWidth);
  applyActiveModelToolState();
  focusViewerOnMobile();
}

function focusCameraOnPart(part) {
  const baseCamera = new THREE.Vector3(...part.camera);
  const baseTarget = new THREE.Vector3(...part.target);
  const viewportWidth = canvas.clientWidth || window.innerWidth;
  const distanceScale = viewportWidth < 380 ? 1.55 : viewportWidth < 600 ? 1.38 : viewportWidth < 860 ? 1.18 : 1;
  desiredTarget.copy(baseTarget);
  desiredCamera.copy(baseTarget).add(baseCamera.sub(baseTarget).multiplyScalar(distanceScale));
}

function zoomCamera(direction) {
  const fromTarget = desiredCamera.clone().sub(desiredTarget);
  const distance = fromTarget.length();
  if (distance < 0.001) return;
  const nextDistance = THREE.MathUtils.clamp(distance + direction * 0.36, 1.65, state.fullBody ? 9.8 : 5.2);
  desiredCamera.copy(desiredTarget).add(fromTarget.normalize().multiplyScalar(nextDistance));
}

function toggleAnimation(force) {
  if (state.fullBody) selectPart(state.selected.id);
  state.animation = typeof force === "boolean" ? force : !state.animation;
  if (state.animation) setAutoRotate(true);
  applyActiveModelToolState();
  focusLabel.textContent = state.animation
    ? `${state.selected.name}: function animation`
    : (state.selected.specimen ?? state.selected.name);
}

function handleTool(tool) {
  if (tool === "rotate") {
    setAutoRotate(!state.motion);
    return;
  }
  if (tool === "zoom") {
    zoomCamera(-1);
    return;
  }
  if (tool === "isolate") {
    if (state.fullBody) {
      selectPart(state.selected.id);
      state.isolate = true;
    } else {
      state.isolate = !state.isolate;
    }
    focusLabel.textContent = state.isolate ? `${state.selected.name}: isolated specimen` : (state.selected.specimen ?? state.selected.name);
    applyActiveModelToolState();
    return;
  }
  if (tool === "cross-section") {
    if (state.fullBody) selectPart(state.selected.id);
    state.crossSection = !state.crossSection;
    focusLabel.textContent = state.crossSection ? `${state.selected.name}: cross-section view` : (state.selected.specimen ?? state.selected.name);
    applyActiveModelToolState();
    return;
  }
  if (tool === "layers") {
    if (state.fullBody) selectPart(state.selected.id);
    state.layers = !state.layers;
    focusLabel.textContent = state.layers ? `${state.selected.name}: layer view` : (state.selected.specimen ?? state.selected.name);
    applyActiveModelToolState();
    return;
  }
  if (tool === "compare") {
    showFullBody();
  }
}

function openQuiz() {
  const quiz = state.selected.quiz;
  quizTitle.textContent = state.selected.name;
  quizQuestion.textContent = quiz.question;
  quizResult.textContent = "";
  quizOptions.innerHTML = "";
  quiz.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => {
      const correct = option === quiz.answer;
      button.classList.add(correct ? "correct" : "incorrect");
      quizResult.textContent = correct ? "Correct. Nice work." : `Not quite. The answer is ${quiz.answer}.`;
      quizResult.style.color = correct ? "#167349" : "#aa3040";
    });
    quizOptions.append(button);
  });
  quizDialog.showModal();
}

function updateMarkers() {
  const rect = canvas.getBoundingClientRect();
  scene.updateMatrixWorld(true);
  bodyParts.forEach((part) => {
    const marker = markerButtons.get(part.id);
    const vector = new THREE.Vector3(...part.position);
    vector.applyMatrix4(scene.matrixWorld);
    vector.project(camera);
    const markerOffset = rect.width < 600
      ? (MOBILE_MARKER_OFFSETS[part.id] ?? [0, 0])
      : (DESKTOP_MARKER_OFFSETS[part.id] ?? [0, 0]);
    const x = THREE.MathUtils.clamp((vector.x * 0.5 + 0.5) * rect.width + markerOffset[0], 30, rect.width - 30);
    const y = THREE.MathUtils.clamp((-vector.y * 0.5 + 0.5) * rect.height + markerOffset[1], 28, rect.height - 28);
    const visible = vector.z < 1 && state.fullBody;
    marker.style.left = `${x}px`;
    marker.style.top = `${y}px`;
    marker.style.display = visible ? "inline-flex" : "none";
  });
}

function updateHotspotLabels() {
  if (state.fullBody || !state.labels || !state.selected.hotspots?.length) {
    hotspotLabels.forEach((label) => {
      label.style.display = "none";
    });
    return;
  }

  const rect = canvas.getBoundingClientRect();
  state.selected.hotspots.forEach((hotspot, index) => {
    const label = hotspotLabels.get(index);
    if (!label) return;

    const anchor = activePartModel?.userData.hotspotAnchors?.[index];
    const vector = anchor ? new THREE.Vector3(...anchor) : hotspotTarget(state.selected, hotspot);
    let facing = 1;

    if (activePartModel && activePartModel.parent === modelLayer) {
      const worldCenter = activePartModel.localToWorld(new THREE.Vector3(0, 0, 0));
      activePartModel.localToWorld(vector);
      const outward = vector.clone().sub(worldCenter);
      const toCamera = camera.position.clone().sub(vector);
      if (outward.lengthSq() > 1e-6 && toCamera.lengthSq() > 1e-6) {
        facing = outward.normalize().dot(toCamera.normalize());
      }
    } else {
      vector.multiplyScalar(0.42);
      vector.add(new THREE.Vector3(...state.selected.position));
    }

    vector.project(camera);
    const x = (vector.x * 0.5 + 0.5) * rect.width;
    const y = (-vector.y * 0.5 + 0.5) * rect.height;
    const visible = vector.z > -1 && vector.z < 1 && facing > -0.12;
    label.style.left = `${x}px`;
    label.style.top = `${y}px`;
    label.style.display = visible ? "inline-flex" : "none";
    if (index !== state.activeHotspot) {
      label.classList.toggle("align-left", x > rect.width * 0.66);
      label.classList.toggle("align-above", y > rect.height * 0.72);
    }
  });
}

function resize() {
  const width = canvas.clientWidth || 1;
  const height = canvas.clientHeight || 1;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
  updateHumanVisibility(width);

  if (state.fullBody) {
    desiredCamera.set(0, 0.62, width < 600 ? 9.4 : 7.3);
    desiredTarget.set(0, 0.65, 0);
  }
}

function onPointerMove(event) {
  const rect = canvas.getBoundingClientRect();
  state.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  state.pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

  if (!modelDrag.active || !activePartModel) return;

  const dx = event.clientX - modelDrag.x;
  const dy = event.clientY - modelDrag.y;
  if (Math.abs(dx) + Math.abs(dy) > 2) modelDrag.moved = true;
  activePartModel.rotation.y += dx * 0.008;
  activePartModel.rotation.x = THREE.MathUtils.clamp(
    activePartModel.rotation.x + dy * 0.006,
    -0.85,
    0.85,
  );
  modelDrag.x = event.clientX;
  modelDrag.y = event.clientY;
  updateHotspotLabels();
}

function onPointerDown(event) {
  onPointerMove(event);
  if (state.fullBody || !activePartModel) return;
  if (event.target.closest?.("button, .anatomy-hotspot, .body-marker")) return;

  modelDrag.active = true;
  modelDrag.moved = false;
  modelDrag.pointerId = event.pointerId;
  modelDrag.x = event.clientX;
  modelDrag.y = event.clientY;
  viewerStage.setPointerCapture(event.pointerId);
  canvas.classList.add("is-rotating");
}

function onPointerUp(event) {
  if (!modelDrag.active) return;
  if (
    modelDrag.pointerId !== null &&
    event.pointerId === modelDrag.pointerId &&
    viewerStage.hasPointerCapture(event.pointerId)
  ) {
    viewerStage.releasePointerCapture(event.pointerId);
  }
  modelDrag.active = false;
  modelDrag.pointerId = null;
  canvas.classList.remove("is-rotating");
}

function hotspotIndexNearPointer(event) {
  if (state.fullBody || !state.labels || !state.selected.hotspots?.length) return null;

  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  let nearest = null;
  let nearestDistance = Infinity;

  hotspotLabels.forEach((button, index) => {
    if (button.style.display === "none") return;
    const buttonX = Number.parseFloat(button.style.left);
    const buttonY = Number.parseFloat(button.style.top);
    if (!Number.isFinite(buttonX) || !Number.isFinite(buttonY)) return;

    const distance = Math.hypot(buttonX - x, buttonY - y);
    if (distance < nearestDistance) {
      nearest = index;
      nearestDistance = distance;
    }
  });

  return nearestDistance <= HOTSPOT_HIT_RADIUS ? nearest : null;
}

function isPickable(object) {
  let current = object;
  while (current) {
    if (!current.visible) return false;
    if (current === scene) return true;
    current = current.parent;
  }
  return false;
}

function onCanvasClick(event) {
  if (modelDrag.moved) {
    modelDrag.moved = false;
    return;
  }
  onPointerMove(event);
  const hotspotIndex = hotspotIndexNearPointer(event);
  if (hotspotIndex !== null) {
    selectHotspot(hotspotIndex);
    return;
  }

  raycaster.setFromCamera(state.pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes.filter(isPickable), false);
  const hit = hits.find((item) => item.object.userData.partId);
  if (hit) selectPart(hit.object.userData.partId);
}

function animate() {
  requestAnimationFrame(animate);
  resize();

  const lerpSpeed = state.motion ? 0.055 : 1;
  camera.position.lerp(desiredCamera, lerpSpeed);
  target.lerp(desiredTarget, lerpSpeed);
  camera.lookAt(target);

  if (state.motion) {
    const time = performance.now() * 0.001;
    scene.rotation.y = state.fullBody ? Math.sin(time * 0.25) * 0.045 : 0;
    if (!state.fullBody && activePartModel && !modelDrag.active) {
      activePartModel.rotation.y += 0.0015;
    }
    if (!state.fullBody && activePartModel) {
      const pulse = state.animation ? 1 + Math.sin(time * 4.2) * 0.035 : 1;
      activePartModel.scale.setScalar(pulse);
    }
    const heart = partObjects.get("heart");
    if (heart) {
      const pulse = 1 + Math.sin(time * 4.5) * 0.035;
      heart.scale.setScalar(pulse);
    }
  } else {
    scene.rotation.y = 0;
    if (activePartModel && !state.animation) activePartModel.scale.setScalar(1);
  }

  updateMarkers();
  updateHotspotLabels();
  renderer.render(scene, camera);
}

function bindEvents() {
  viewerStage.addEventListener("pointerdown", onPointerDown);
  viewerStage.addEventListener("pointermove", onPointerMove);
  viewerStage.addEventListener("pointerup", onPointerUp);
  viewerStage.addEventListener("pointercancel", onPointerUp);
  viewerStage.addEventListener("wheel", (event) => {
    event.preventDefault();
    zoomCamera(event.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  canvas.addEventListener("click", onCanvasClick);
  document.querySelector("#home-view")?.addEventListener("click", resetView);
  document.querySelector("#reset-view")?.addEventListener("click", () => selectPart("heart"));
  document.querySelector("#show-full-body")?.addEventListener("click", showFullBody);
  viewLessonButton?.addEventListener("click", () => openLessonDialog());
  animatePartButton?.addEventListener("click", () => {
    toggleAnimation();
    focusViewerOnMobile();
  });
  document.querySelector("#start-quiz")?.addEventListener("click", openQuiz);
  document.querySelector("#quiz-mode")?.addEventListener("click", openQuiz);
  document.querySelector("#close-quiz")?.addEventListener("click", () => quizDialog.close());
  document.querySelector("#close-content")?.addEventListener("click", () => contentDialog.close());
  document.querySelector("#close-notes")?.addEventListener("click", () => notesDialog.close());
  contentDialog.addEventListener("close", () => setMode("explore"));
  notesDialog.addEventListener("close", () => setMode("explore"));
  document.querySelector("#save-note")?.addEventListener("click", saveCurrentNote);
  saveCurrentButton?.addEventListener("click", toggleSavedCurrent);
  viewAllButton?.addEventListener("click", () => {
    setMode("library");
    openLibraryDialog();
  });
  document.querySelector("#resource-micro")?.addEventListener("click", () => openResourceDialog("micro"));
  document.querySelector("#resource-compare")?.addEventListener("click", () => openResourceDialog("compare"));
  document.querySelector("#resource-function")?.addEventListener("click", () => openResourceDialog("function"));
  document.querySelector("#resource-location")?.addEventListener("click", () => openResourceDialog("location"));

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.dataset.mode;
      setMode(mode);
      if (mode === "explore") {
        document.querySelector(".viewer-stage").scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (mode === "systems") {
        openSystemsDialog();
      } else if (mode === "lessons") {
        openLessonDialog();
      } else if (mode === "library") {
        openLibraryDialog();
      } else if (mode === "notes") {
        openNotesDialog();
      }
    });
  });

  toolButtons.forEach((button) => {
    button.addEventListener("click", () => handleTool(button.dataset.tool));
  });

  searchInput?.addEventListener("input", () => {
    state.search = searchInput.value;
    renderPartList();
  });

  labelsToggle.addEventListener("change", () => {
    state.labels = labelsToggle.checked;
    if (state.fullBody) {
      updateLesson();
      return;
    }

    markerButtons.forEach((button) => {
      button.classList.toggle("hidden-label", !state.labels);
    });
    if (activePartModel) {
      if (state.labels) renderHotspotLabels(state.selected);
      else {
        state.activeHotspot = null;
        clearHotspotLabels();
      }
    }
  });

  motionToggle.addEventListener("change", () => {
    setAutoRotate(motionToggle.checked);
  });

  document.querySelector("#auto-rotate-toggle")?.addEventListener("click", () => {
    setAutoRotate(!state.motion);
  });

}

buildScene();
renderPartList();
renderMarkers();
bindEvents();
selectPart("heart");
animate();
