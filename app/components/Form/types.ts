import type { SubmitHandler, FieldValues } from 'react-hook-form';

// Form component props
export interface FormProps {
  children: React.ReactNode;
  onSubmit: SubmitHandler<FieldValues>;
  schema?: unknown;
  defaultValues?: Record<string, unknown>;
  className?: string;
  id?: string;
}
