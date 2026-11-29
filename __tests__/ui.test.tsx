import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { Button } from '../src/components/ui/Button';
import { Card } from '../src/components/ui/Card';
import { Badge } from '../src/components/ui/Badge';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Start Free Trial</Button>);
    expect(screen.getByRole('button', { name: 'Start Free Trial' })).toBeInTheDocument();
  });

  it('applies the requested variant class', () => {
    render(<Button variant="outline">Outline</Button>);
    const button = screen.getByRole('button', { name: 'Outline' });
    expect(button.className).toContain('border-border');
  });

  it('disables the button when loading', () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByRole('button', { name: /Loading/ })).toBeDisabled();
  });
});

describe('Card', () => {
  it('renders children inside a region', () => {
    render(<Card>Card body</Card>);
    expect(screen.getByText('Card body')).toBeInTheDocument();
  });

  it('applies the elevated variant', () => {
    render(<Card variant="elevated">Elevated</Card>);
    expect(screen.getByText('Elevated').className).toContain('shadow-md');
  });
});

describe('Badge', () => {
  it('renders the label', () => {
    render(<Badge>Intermediate</Badge>);
    expect(screen.getByText('Intermediate')).toBeInTheDocument();
  });

  it('uses the primary colour token', () => {
    render(<Badge variant="primary">New</Badge>);
    expect(screen.getByText('New').className).toContain('bg-primary');
  });
});
