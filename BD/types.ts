import React from 'react';

export interface Comment {
  author: string;
  role: string;
  text: string;
}

export interface StatItem {
  label: string;
  value: string;
  icon?: React.ReactNode;
  highlight?: boolean;
}