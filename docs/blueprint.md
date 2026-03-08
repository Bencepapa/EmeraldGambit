# **App Name**: Emerald Gambit

## Core Features:

- New Leprechaun & Trait Generation: Each run, generate a new leprechaun with unique random buffs and debuffs based on collected meta-traits.
- Interactive Event System: Present three branching event types per node for strategic path selection, resolving the chosen event with thematic text and effects.
- Dynamic Dice & Aura Management: Players select and roll symbolic dice during Risk events and Boss encounters. Unselected dice become persistent 'Aura' effects in limited, FIFO slots.
- Corruption Tracking & Run Management: Visually display the leprechaun's 'Corruption' meter, acting as run-specific health, ending the run if it reaches maximum.
- Boss Encounter Mechanics: Engage in multi-phase, decision-based boss encounters at the end of each run, requiring strategic dice usage and management of Corruption.
- Global Progression & Unlocks: Persist accumulated gold and meta-milestones using Firestore, enabling the purchase of new dice types, event cards, and permanent traits to influence future runs.

## Style Guidelines:

- The visual scheme embraces a balanced dark theme. The primary color is a rich emerald green, hexadecimal value #19B357, evoking St. Patrick's mysticism and fortune.
- The background color is a deeply desaturated green, #1C2620, providing a muted yet thematic canvas that allows other elements to stand out.
- An accent color of vibrant goldenrod, #E2AC1A, is used for highlights and interactive elements, representing the coveted gold and luck.
- The primary typeface for both headlines and body text is 'Poppins' (sans-serif), chosen for its precise, contemporary, and geometric appeal, ensuring readability and a modern aesthetic within the game's UI.
- Game iconography should reflect the St. Patrick's theme with simple, cartoonish, and clear illustrations for dice faces (gold, clover, corruption, wild) and event cards, as detailed in the image generation prompt.
- A clear, intuitive layout is paramount: core game info (leprechaun, buffs, corruption) at the top, active event and dice mechanics in the center, selectable event cards at the bottom, and aura dice visually presented on the side.
- Implement subtle and quick animations for dice rolls, event card reveals, and UI transitions to provide satisfying feedback without hindering the fast-paced nature of a roguelite run.