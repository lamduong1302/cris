import React from 'react';
import { ColorPalette, GDDSection } from './types';

export const PALETTE: ColorPalette[] = [
  { name: 'Midnight Blue', hex: '#0B1026', description: 'Deep night sky background', type: 'cold' },
  { name: 'Ice Cyan', hex: '#A5F2F3', description: 'Glowing magical ice', type: 'cold' },
  { name: 'Light Cyan', hex: '#E0FFFF', description: 'Surface snow', type: 'cold' },
  { name: 'Gold', hex: '#FFD700', description: 'Lumina Core', type: 'warm' },
  { name: 'Dark Orange', hex: '#FF8C00', description: 'Light warmth rim', type: 'warm' },
  { name: 'Lemon Chiffon', hex: '#FFFACD', description: 'Fairy dust trail', type: 'warm' },
];

export const SHADER_SPECS = {
  ice: [
    { label: 'Transparency', value: '0.8 (Semi-transparent)' },
    { label: 'Smoothness', value: '0.9 (High Gloss)' },
    { label: 'Refraction (IOR)', value: '1.31 (Ice-like distortion)' },
    { label: 'Subsurface Scattering', value: 'Cyan tint (Internal glow)' },
  ],
  snow: [
    { label: 'Technique', value: 'Sparkle Noise Map' },
    { label: 'Effect', value: 'View-dependent glitter' },
  ]
};

export const NARRATIVE_SECTIONS: GDDSection[] = [
  {
    id: 'backstory',
    title: '1.1 Backstory: The Forgotten Shelf',
    content: `The world exists on "The Forgotten Shelf", a place where old Christmas decorations go when a child stops believing. 
    "The Freeze" is a cataclysmic event born from the child's growing indifference, turning sadness into an eternal blizzard that encased the world in glass.
    
    Lumina is not a toy. She is the "Last Spark" that fell from an old matchstick box, destined to fade unless she finds the source of belief.`,
    tags: ['Lore', 'Setting']
  },
  {
    id: 'acts',
    title: '1.2 Narrative Arcs (The 4 Acts)',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Act 1: Awakening.</strong> Lumina wakes in a matchbox. Learns to move and light the first candle.</li>
        <li><strong>Act 2: The Lonely Journey.</strong> Traversing the Moldy Gingerbread City and Broken Train. Collecting "Memory Shards".</li>
        <li><strong>Act 3: The Sacrifice.</strong> Confronting The Frost Shadow. Using HP (Life Force) to burn through the gale wall (HP -> 1%).</li>
        <li><strong>Act 4: Restoration.</strong> Touching the Star. Perspective shift to First-Person (The Adult opening the box).</li>
      </ul>
    ),
    tags: ['Plot', 'Progression']
  }
];

export const C_SHARP_CODE = `public class LuminaLight : MonoBehaviour {
    public Light pointLight; // Character light source
    public float maxIntensity = 5.0f;
    public float currentWarmth = 100f;

    void Update() {
        // 1. Decay over time
        currentWarmth -= Time.deltaTime;

        // 2. Sync visual intensity with Stats
        pointLight.intensity = (currentWarmth / 100f) * maxIntensity;
        pointLight.range = (currentWarmth / 100f) * 10f; 

        // 3. Death Condition
        if (currentWarmth <= 0) {
            GameManager.TriggerGameOver("The light has faded...");
        }

        // 4. Melting Logic
        Collider[] iceObjects = Physics.OverlapSphere(transform.position, pointLight.range);
        foreach (var obj in iceObjects) {
            IceBlock ice = obj.GetComponent<IceBlock>();
            if (ice != null) {
                ice.Melt(Time.deltaTime * pointLight.intensity);
            }
        }
    }
}`;