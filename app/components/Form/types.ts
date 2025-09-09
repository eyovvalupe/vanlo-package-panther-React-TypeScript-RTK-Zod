// Form component props
export interface FormProps {
  children: React.ReactNode;
  onSubmit: (data: any) => void | Promise<void>;
  schema?: unknown;
  defaultValues?: Record<string, unknown>;
  className?: string;
  id?: string;
}
