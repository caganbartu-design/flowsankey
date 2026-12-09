import React, { useState } from 'react';

export interface NumericInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'value' | 'onChange' | 'inputMode'
  > {
  value: number;
  onValueChange: (nextValue: number) => void;
  allowDecimal?: boolean;
  max?: number;
}

function formatCanonical(value: number, allowDecimal: boolean): string {
  if (!Number.isFinite(value) || value < 0) return '0';
  return allowDecimal ? String(value) : String(Math.floor(value));
}

function sanitizeDraft(raw: string, allowDecimal: boolean): string {
  if (raw === '') return '';

  if (!allowDecimal) {
    const digits = raw.replace(/\D/g, '');
    if (digits === '') return '';
    return digits.replace(/^0+(?=\d)/, '');
  }

  let result = '';
  let hasSeparator = false;

  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    if (ch >= '0' && ch <= '9') {
      result += ch;
    } else if ((ch === '.' || ch === ',') && !hasSeparator) {
      hasSeparator = true;
      result += ch;
    }
  }

  if (result === '') return '';
  return result.replace(/^0+(?=\d)/, '');
}

function parseDraft(draft: string, allowDecimal: boolean, max?: number): number {
  if (draft === '' || draft === '.' || draft === ',') {
    return 0;
  }

  const normalized = draft.replace(',', '.');
  const parsed = Number(normalized);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return 0;
  }

  const nonNegative = allowDecimal ? parsed : Math.floor(parsed);
  if (max !== undefined) {
    const safeMax = Math.max(0, allowDecimal ? max : Math.floor(max));
    return Math.min(nonNegative, safeMax);
  }
  return nonNegative;
}

export const NumericInput = React.forwardRef<HTMLInputElement, NumericInputProps>(
  (
    {
      value,
      onValueChange,
      allowDecimal = false,
      max,
      onFocus,
      onBlur,
      onKeyDown,
      className,
      ...rest
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [draft, setDraft] = useState<string>(() => formatCanonical(value, allowDecimal));

    const displayedValue = isFocused ? draft : formatCanonical(value, allowDecimal);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      setDraft(formatCanonical(value, allowDecimal));
      onFocus?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const sanitized = sanitizeDraft(e.target.value, allowDecimal);
      setDraft(sanitized);
      const nextNumeric = parseDraft(sanitized, allowDecimal, max);
      if (nextNumeric !== value) {
        onValueChange(nextNumeric);
      }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      const committed = parseDraft(draft, allowDecimal, max);
      setIsFocused(false);
      setDraft(formatCanonical(committed, allowDecimal));
      if (committed !== value) {
        onValueChange(committed);
      }
      onBlur?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Escape') {
        e.currentTarget.blur();
      }
      onKeyDown?.(e);
    };

    return (
      <input
        {...rest}
        ref={ref}
        type="text"
        inputMode={allowDecimal ? 'decimal' : 'numeric'}
        autoComplete="off"
        spellCheck={false}
        value={displayedValue}
        onFocus={handleFocus}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={className}
      />
    );
  }
);

NumericInput.displayName = 'NumericInput';
