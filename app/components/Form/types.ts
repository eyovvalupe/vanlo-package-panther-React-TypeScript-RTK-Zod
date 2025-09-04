import type { SubmitHandler } from 'react-hook-form';

// Form component props
export interface FormProps {
  children: React.ReactNode;
  onSubmit: SubmitHandler<Record<string, unknown>>;
  schema?: unknown;
  defaultValues?: Record<string, unknown>;
  className?: string;
  id?: string;
}
