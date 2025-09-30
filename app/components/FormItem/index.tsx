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

  try {
    const context = useFormContext<T>();
    formMethods = context.formMethods;

    if (name) {
      const fieldError = formMethods.formState.errors[name];
      contextError = fieldError?.message as string | undefined;
    }
  } catch {
    formMethods = null;
  }

  const error = manualError || contextError;

  const enhancedChildren = React.Children.map(children, (child) => {
    if (isValidElement(child) && formMethods && name) {
      if (child.type && (typeof child.type === 'function' || typeof child.type === 'object')) {
        const registrationProps = formMethods.register(name);
        const currentValue = formMethods.watch(name);

        return cloneElement(child, {
          ...(child.props || {}),
          ...registrationProps,
          checked: currentValue,
          value: currentValue,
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
