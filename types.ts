import { ReactNode } from 'react';

export enum Tab {
  DASHBOARD = 'DASHBOARD',
  NARRATIVE = 'NARRATIVE',
  ART_STUDIO = 'ART_STUDIO',
  TECH_SPECS = 'TECH_SPECS',
}

export interface GDDSection {
  id: string;
  title: string;
  content: string | ReactNode;
  tags?: string[];
}

export interface ColorPalette {
  name: string;
  hex: string;
  description: string;
  type: 'warm' | 'cold';
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}