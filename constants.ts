import { PortfolioData } from './types';

export const DATA: PortfolioData = {
  hero: {
    name: "GIOVANNI ANGILERI",
    role: "Architecture Student",
    manifesto: "Bridging Technical Precision and Architectural Vision.",
    // Placeholder image. In a real project, place 'me.jpg' in the public folder.
    portraitUrl: "https://picsum.photos/id/1005/800/1200", 
  },
  project: {
    title: "URBAN HYBRID",
    subtitle: "THE LIVING VOID",
    description: [
      "The 'Urban Hybrid' project explores the interstitial spaces within the dense fabric of Milan.",
      "By activating the void, we create a new dialogue between the historic infrastructure and contemporary living requirements.",
      "The structure acts as a permeable membrane, filtering light, air, and social interaction."
    ],
    images: [
      {
        id: "img1",
        type: "render",
        url: "https://picsum.photos/id/122/1600/900",
        caption: "Exterior Perspective: The approach from the northern district."
      },
      {
        id: "img2",
        type: "plan",
        url: "https://picsum.photos/id/1015/1600/900",
        caption: "Ground Floor Plan: Circulation and public integration."
      },
      {
        id: "img3",
        type: "detail",
        url: "https://picsum.photos/id/201/1600/900",
        caption: "Technical Section: Thermal mass and ventilation strategy."
      },
      {
        id: "img4",
        type: "render",
        url: "https://picsum.photos/id/48/1600/900",
        caption: "Interior Atrium: Natural light study."
      }
    ]
  },
  skills: {
    software: {
      category: "Software",
      items: ["AutoCAD (Expert)", "Rhino + D5 (Advanced)", "Revit (Academic)", "Adobe Suite"]
    },
    coding: {
      category: "Digital Logic",
      items: ["HTML/CSS", "React (Basic)", "Grasshopper"]
    },
    education: {
      institution: "Politecnico di Milano",
      degree: "B.Sc. Architecture",
      years: "2021 — Present"
    }
  },
  contact: {
    email: "giovanni.angileri@mail.polimi.it",
    linkedin: "https://linkedin.com/in/placeholder",
    instagram: "https://instagram.com/placeholder"
  }
};