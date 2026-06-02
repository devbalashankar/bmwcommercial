export interface Vertex {
  x: number;
  y: number;
  z: number;
  part?: string;
}

export interface Edge {
  from: number;
  to: number;
  type?: 'body' | 'grille' | 'window' | 'accent' | 'wheel-spoke';
}

// BMW M4 Coupe side-profile silhouette vertices (low slung, muscular fenders)
const baseVertices: Vertex[] = [
  // --- LEFT SIDE OUTLINE (0 to 22) ---
  { x: -0.45, y: -0.4,  z:  1.9, part: 'front-lip' },      // 0: Front left bumper bottom splitter
  { x: -0.45, y: -0.15, z:  1.92, part: 'grille-left' },   // 1: Front left headlamp corner
  { x: -0.44, y: -0.05, z:  1.6, part: 'hood-left' },      // 2: Hood crease front left
  { x: -0.42, y:  0.05, z:  0.9, part: 'hood-left' },      // 3: Windshield base left
  { x: -0.38, y:  0.42, z:  0.3, part: 'roof-left' },      // 4: A-pillar top left
  { x: -0.38, y:  0.43, z: -0.5, part: 'roof-left' },      // 5: C-pillar top left
  { x: -0.43, y:  0.15, z: -1.3, part: 'rear-glass-left' },// 6: Rear wind shield bottom left
  { x: -0.44, y:  0.18, z: -1.75, part: 'spoiler-left' },  // 7: Rear M4 spoiler lip left
  { x: -0.45, y: -0.05, z: -1.82, part: 'tail-lamp-left' },// 8: Rear bumper crease left
  { x: -0.45, y: -0.4,  z: -1.75, part: 'diffuser-left' }, // 9: Left rear diffuser bottom
  
  // Wheel arches left
  { x: -0.46, y: -0.4,  z:  1.55, part: 'arch-fl-front' }, // 10: Front wheel arch left front
  { x: -0.46, y: -0.4,  z:  0.95, part: 'arch-fl-rear' },  // 11: Front wheel arch left rear
  { x: -0.46, y: -0.4,  z: -0.85, part: 'arch-rl-front' }, // 12: Rear wheel arch left front
  { x: -0.46, y: -0.4,  z: -1.45, part: 'arch-rl-rear' },  // 13: Rear wheel arch left rear
  
  // Side creases left
  { x: -0.44, y:  0.08, z:  0.3, part: 'door-line-left' }, // 14: Door handle beltline
  { x: -0.45, y: -0.15, z:  0.8, part: 'fender-vent-left' },// 15: M-fender badge/vent
  { x: -0.45, y: -0.35, z:  0.3, part: 'skirt-left' },      // 16: Side skirt mid
  
  // Hofmeister kink left window
  { x: -0.40, y:  0.10, z:  0.8, part: 'window-base' },    // 17: Front door window base
  { x: -0.40, y:  0.11, z: -0.7, part: 'window-kink' },    // 18: Rear Hofmeister kink corner left
  
  // M-mirror left
  { x: -0.48, y:  0.18, z:  0.85, part: 'mirror-left' },   // 19: Mirror outer corner
  { x: -0.43, y:  0.14, z:  0.85, part: 'mirror-left' },   // 20: Mirror base
  
  // Aggressive front intakes left
  { x: -0.45, y: -0.3,  z:  1.9, part: 'intake-left' },    // 21: Bumper vent inner
  
  
  // --- RIGHT SIDE OUTLINE (22 to 43) ---
  { x:  0.45, y: -0.4,  z:  1.9, part: 'front-lip' },      // 22: Front right bumper bottom splitter
  { x:  0.45, y: -0.15, z:  1.92, part: 'grille-right' },  // 23: Front right headlamp corner
  { x:  0.44, y: -0.05, z:  1.6, part: 'hood-right' },     // 24: Hood crease front right
  { x:  0.42, y:  0.05, z:  0.9, part: 'hood-right' },     // 25: Windshield base right
  { x:  0.38, y:  0.42, z:  0.3, part: 'roof-right' },     // 26: A-pillar top right
  { x:  0.38, y:  0.43, z: -0.5, part: 'roof-right' },     // 27: C-pillar top right
  { x:  0.43, y:  0.15, z: -1.3, part: 'rear-glass-right' },// 28: Rear wind shield bottom right
  { x:  0.44, y:  0.18, z: -1.75, part: 'spoiler-right' }, // 29: Rear M4 spoiler lip right
  { x:  0.45, y: -0.05, z: -1.82, part: 'tail-lamp-right' },// 30: Rear bumper crease right
  { x:  0.45, y: -0.4,  z: -1.75, part: 'diffuser-right' },// 31: Right rear diffuser bottom
  
  // Wheel arches right
  { x:  0.46, y: -0.4,  z:  1.55, part: 'arch-fr-front' }, // 32: Front wheel arch right front
  { x:  0.46, y: -0.4,  z:  0.95, part: 'arch-fr-rear' },  // 33: Front wheel arch right rear
  { x:  0.46, y: -0.4,  z: -0.85, part: 'arch-rr-front' }, // 34: Rear wheel arch right front
  { x:  0.46, y: -0.4,  z: -1.45, part: 'arch-rr-rear' },  // 35: Rear wheel arch right rear
  
  // Side creases right
  { x:  0.44, y:  0.08, z:  0.3, part: 'door-line-right' },// 36: Door handle beltline
  { x:  0.45, y: -0.15, z:  0.8, part: 'fender-vent-right' },// 37: M-fender badge/vent
  { x:  0.45, y: -0.35, z:  0.3, part: 'skirt-right' },     // 38: Side skirt mid
  
  // Hofmeister kink right window
  { x:  0.40, y:  0.10, z:  0.8, part: 'window-base' },    // 39: Front door window base
  { x:  0.40, y:  0.11, z: -0.7, part: 'window-kink' },    // 40: Rear Hofmeister kink corner right
  
  // M-mirror right
  { x:  0.48, y:  0.18, z:  0.85, part: 'mirror-right' },  // 41: Mirror outer corner
  { x:  0.43, y:  0.14, z:  0.85, part: 'mirror-right' },  // 42: Mirror base
  
  // Aggressive front intakes right
  { x:  0.45, y: -0.3,  z:  1.9, part: 'intake-right' }    // 43: Bumper vent inner
];

const baseEdges: Edge[] = [
  // --- LEFT SIDE EDGES ---
  { from: 0, to: 1, type: 'body' },
  { from: 1, to: 2, type: 'body' },
  { from: 2, to: 3, type: 'body' },
  { from: 3, to: 4, type: 'window' }, // A-pillar
  { from: 4, to: 5, type: 'body' },   // Carbon roofline
  { from: 5, to: 6, type: 'window' }, // Rear windshield
  { from: 6, to: 7, type: 'body' },   // Spoiler slope
  { from: 7, to: 8, type: 'body' },   // Rear bumper
  { from: 8, to: 9, type: 'body' },   // Diffuser top
  
  // Connect arches to sills
  { from: 0, to: 10, type: 'body' },  // Bumper to arch
  { from: 11, to: 16, type: 'body' }, // Front arch to skirt
  { from: 16, to: 12, type: 'body' }, // Skirt to rear arch
  { from: 13, to: 9, type: 'body' },  // Rear arch to diffuser
  
  // Side glass / Beltline
  { from: 3, to: 14, type: 'body' },
  { from: 14, to: 6, type: 'body' },
  { from: 14, to: 17, type: 'window' },
  { from: 17, to: 18, type: 'window' },
  { from: 18, to: 5, type: 'window' }, // Hofmeister kink loop back to C-pillar
  
  // Character lines / vents
  { from: 15, to: 14, type: 'accent' },
  { from: 15, to: 16, type: 'accent' },
  
  // Mirrors
  { from: 20, to: 19, type: 'body' },
  { from: 19, to: 3, type: 'body' },
  
  // Front intake scoop left
  { from: 1, to: 21, type: 'grille' },
  { from: 21, to: 0, type: 'grille' },


  // --- RIGHT SIDE EDGES ---
  { from: 22, to: 23, type: 'body' },
  { from: 23, to: 24, type: 'body' },
  { from: 24, to: 25, type: 'body' },
  { from: 25, to: 26, type: 'window' }, // A-pillar
  { from: 26, to: 27, type: 'body' },   // Carbon roofline
  { from: 27, to: 28, type: 'window' }, // Rear windshield
  { from: 28, to: 29, type: 'body' },   // Spoiler slope
  { from: 29, to: 30, type: 'body' },   // Rear bumper
  { from: 30, to: 31, type: 'body' },   // Diffuser top
  
  // Connect arches to sills
  { from: 22, to: 32, type: 'body' },  // Bumper to arch
  { from: 33, to: 38, type: 'body' },  // Front arch to skirt
  { from: 38, to: 34, type: 'body' },  // Skirt to rear arch
  { from: 35, to: 31, type: 'body' },  // Rear arch to diffuser
  
  // Side glass / Beltline
  { from: 25, to: 36, type: 'body' },
  { from: 36, to: 28, type: 'body' },
  { from: 36, to: 39, type: 'window' },
  { from: 39, to: 40, type: 'window' },
  { from: 40, to: 27, type: 'window' }, // Hofmeister kink loop back to C-pillar
  
  // Character lines / vents
  { from: 37, to: 36, type: 'accent' },
  { from: 37, to: 38, type: 'accent' },
  
  // Mirrors
  { from: 42, to: 41, type: 'body' },
  { from: 41, to: 25, type: 'body' },
  
  // Front intake scoop right
  { from: 23, to: 43, type: 'grille' },
  { from: 43, to: 22, type: 'grille' },


  // --- CROSS CONNECTIONS FOR 3D DEPTH ---
  { from: 0, to: 22, type: 'body' }, // Front splitters
  { from: 1, to: 23, type: 'grille' }, // Nose/kidneys
  { from: 3, to: 25, type: 'window' }, // Windshield base
  { from: 4, to: 26, type: 'body' }, // Windshield top
  { from: 5, to: 27, type: 'body' }, // C-pillar top
  { from: 6, to: 28, type: 'window' }, // Rear glass bottom
  { from: 7, to: 29, type: 'body' }, // Spoiler lip
  { from: 9, to: 31, type: 'body' }  // Lower diffuser
];

// M4 Wheel Positions: lower slung base
export interface WheelData {
  centerX: number;
  centerY: number;
  centerZ: number;
  radius: number;
  isLeft: boolean;
}

export const wheels: WheelData[] = [
  { centerX: -0.46, centerY: -0.4, centerZ:  1.25, radius: 0.28, isLeft: true },  // Front Left
  { centerX:  0.46, centerY: -0.4, centerZ:  1.25, radius: 0.28, isLeft: false }, // Front Right
  { centerX: -0.46, centerY: -0.4, centerZ: -1.15, radius: 0.28, isLeft: true },  // Rear Left
  { centerX:  0.46, centerY: -0.4, centerZ: -1.15, radius: 0.28, isLeft: false }  // Rear Right
];

export const carModel = {
  vertices: baseVertices,
  edges: baseEdges
};
