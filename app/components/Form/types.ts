export interface FormProps<T = Record<string, unknown>> {
  children: React.ReactNode;
  onSubmit: (data: T) => void | Promise<void>;
  schema?: unknown;
  defaultValues?: T;
  className?: string;
  id?: string;
}
