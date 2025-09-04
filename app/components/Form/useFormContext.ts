import { useContext } from 'react';
import type { UseFormReturn, FieldValues } from 'react-hook-form';
import { FormContext } from './FormContext';

// Hook to access form context
export const useFormContext = <T extends FieldValues = FieldValues>() => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a Form component');
  }
  return context as { formMethods: UseFormReturn<T> };
};
