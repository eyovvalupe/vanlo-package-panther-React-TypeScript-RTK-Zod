import React, { cloneElement, isValidElement } from 'react';
import type { FieldValues, Path } from 'react-hook-form';
import Label from '../Label';
import { useFormContext } from '../Form/useFormContext';
import './FormItem.scss';

export interface FormItemProps<T extends FieldValues = FieldValues> {
  children: React.ReactNode;
  label?: string;
  required?: boolean;
  name?: Path<T>;
  htmlFor?: string;
  className?: string;
  // Manual error override (when not using form context)
  error?: string;
}

const FormItem = <T extends FieldValues = FieldValues>({
  children,
  label,
  required,
  name,
  htmlFor,
  className,
  error: manualError,
}: FormItemProps<T>) => {
  let formMethods;
  let contextError;

  // Try to get form context, but don't require it
  try {
    const context = useFormContext<T>();
    formMethods = context.formMethods;

    // Get error from form state if name is provided
    if (name) {
      const fieldError = formMethods.formState.errors[name];
      contextError = fieldError?.message as string | undefined;
    }
  } catch {
    // No form context available, use manual props
    formMethods = null;
  }

  // Use context error if available, otherwise use manual error
  const error = manualError || contextError;

  // Clone children and inject form registration if form context is available
  const enhancedChildren = React.Children.map(children, (child) => {
    if (isValidElement(child) && formMethods && name) {
      // Check if child is an input-like component that can be registered
      // Handle both regular components and forwardRef components
      if (child.type && (typeof child.type === 'function' || typeof child.type === 'object')) {
        const registrationProps = formMethods.register(name);
        const currentValue = formMethods.watch(name);

        return cloneElement(child, {
          ...(child.props || {}), // Child props first
          ...registrationProps, // Form registration overrides
          checked: currentValue, // For checkbox components
          value: currentValue, // For other input components
          error,
          id: htmlFor || name,
        } as Record<string, unknown>);
      }
    }
    return child;
  });

  return (
    <div className={`form-item ${className || ''}`}>
      {label && (
        <Label required={required} error={error} htmlFor={htmlFor || name}>
          {label}
        </Label>
      )}
      <div className="form-item-control">{enhancedChildren}</div>
      {error && (
        <span className="error-message" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default FormItem;
