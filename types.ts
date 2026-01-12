import React from 'react';

export interface NavItem {
  id: string;
  label: string;
}

export interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}
