import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Accordion, Button, Input, SegmentedControl, StatusPill, Text } from '@/design-system/primitives';

describe('primitives', () => {
  it('Button loading: aria-busy e clique bloqueado por CSS', () => {
    render(<Button loading>Go</Button>);
    expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute('aria-busy', 'true');
  });
  it('Input error: aria-invalid + describedby', () => {
    render(<Input label="Email" error="Bad" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.getAttribute('aria-describedby')).toBeTruthy();
    expect(screen.getByText('Bad')).toBeInTheDocument();
  });
  it('Accordion: um aberto por vez', () => {
    render(<Accordion items={[{ q: 'A?', a: 'a' }, { q: 'B?', a: 'b' }]} />);
    const [a, b] = screen.getAllByRole('button');
    expect(a).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(b!);
    expect(b).toHaveAttribute('aria-expanded', 'true');
    expect(a).toHaveAttribute('aria-expanded', 'false');
  });
  it('SegmentedControl: setas mudam a aba', () => {
    const onChange = vi.fn();
    render(<SegmentedControl items={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]} value="a" onChange={onChange} label="t" />);
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledWith('b');
  });
  it('StatusPill: estado tem texto (nunca só cor)', () => {
    render(<StatusPill state="erro" label="Falhou" />);
    expect(screen.getByText('Falhou')).toBeInTheDocument();
  });
  it('Text: adiciona title quando há clamp', () => {
    render(<Text limit="cardBody">Lorem ipsum</Text>);
    expect(screen.getByText('Lorem ipsum')).toHaveAttribute('title', 'Lorem ipsum');
  });
});
