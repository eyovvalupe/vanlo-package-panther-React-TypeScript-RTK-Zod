import { createContext } from 'react';
import type { UseFormReturn, FieldValues } from 'react-hook-form';

// Form context to share form methods with FormItem components
interface FormContextValue {
  formMethods: UseFormReturn<FieldValues>;
}

export const FormContext = createContext<FormContextValue | null>(null);
