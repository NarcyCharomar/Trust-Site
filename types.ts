import { LucideIcon } from 'lucide-react';

export interface ServiceFeature {
  title: string;
  description: string;
  benefits: string[];
  icon: LucideIcon;
  id: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export enum ContactType {
  SALES = 'SALES',
  SUPPORT = 'SUPPORT',
  GENERAL = 'GENERAL'
}
