/**
 * NEXORA Experiences Database
 * Contains mock data for futuristic events.
 */

const EXPERIENCES = [
  {
    id: 1,
    title: "Neon Nights-Live Tour",
    category: "Music",
    date: "August 28, 2026",
    location: "Neo-Tokyo Arena",
    price: "₹999",
    image: "assets/neon_nights.png",
    description: "Immerse yourself in a high-octane synthwave electronic music concert featuring reactive lasers, stunning holographic visualizers, and legendary cyberpunk artists performing live.",
    availableSeats: 45,
    rating: 4.9
  },
  {
    id: 2,
    title: "FutureStack-AI Summit",
    category: "Technology",
    date: "September 12, 2026",
    location: "Hexagon convention Hub",
    price: "₹1499",
    image: "assets/futurestack.png",
    description: "The premier developer event for edge computing and neural-network systems. Join expert speakers, explore interactive coding labs, and see the next generation of AI in action.",
    availableSeats: 120,
    rating: 4.8
  },
  {
    id: 3,
    title: "Design After Dark Gallery",
    category: "Design",
    date: "September 18, 2026",
    location: "Chroma Gallery",
    price: "₹799",
    image: "assets/design_after_dark.png",
    description: "Step into a moody modern design gallery featuring illuminated sculpture pieces, generative artwork displays, and panel discussions on UX design in a futuristic world.",
    availableSeats: 30,
    rating: 4.7
  },
  {
    id: 4,
    title: "Velocity Grand Prix Simulation",
    category: "Sports",
    date: "October 02, 2026",
    location: "Apex Sim Center",
    price: "₹1299",
    image: "assets/futurestack.png",
    description: "Experience the adrenaline of high-speed racing. Compete on full-motion telemetry simulator rigs mimicking virtual street circuits from around the globe.",
    availableSeats: 15,
    rating: 4.6
  },
  {
    id: 5,
    title: "MindSpace Zen Hologram",
    category: "Wellness",
    date: "October 08, 2026",
    location: "Aura Sanctuary",
    price: "₹599",
    image: "assets/soundsphere.png",
    description: "Re-center your energy in a multi-sensory meditation chamber. Features ambient soundscapes, low-frequency acoustic vibrations, and glowing light patterns.",
    availableSeats: 25,
    rating: 4.9
  },
  {
    id: 6,
    title: "SoundSphere Atmos Experience",
    category: "Music",
    date: "October 22, 2026",
    location: "Pulse Dome",
    price: "₹1199",
    image: "assets/soundsphere.png",
    description: "A spatial sound showcase pushing the boundaries of acoustics. Auditory tracks are rendered in real-time, swirling around the dome in an intense sonic experience.",
    availableSeats: 40,
    rating: 4.7
  },
  {
    id: 7,
    title: "Pixel District NFT Vernissage",
    category: "Art",
    date: "November 05, 2026",
    location: "Decentralized Space",
    price: "₹699",
    image: "assets/design_after_dark.png",
    description: "A showcase of tokenized digital artwork. Meet the designers, explore visual canvases on large OLED arrays, and trade digital collectibles.",
    availableSeats: 60,
    rating: 4.5
  },
  {
    id: 8,
    title: "Afterglow Neon Interactive",
    category: "Art",
    date: "November 19, 2026",
    location: "Underground Vault",
    price: "₹899",
    image: "assets/neon_nights.png",
    description: "An interactive light park where your movements trigger generative neon visuals. Wander through neon tunnels and manipulate physical light streams.",
    availableSeats: 35,
    rating: 4.8
  }
];

// Export for ES6 module use or expose globally if using standard scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EXPERIENCES };
}
