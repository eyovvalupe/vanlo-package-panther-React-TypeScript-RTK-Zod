import React, { forwardRef, useImperativeHandle } from 'react';
import { useForm, type UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ZodSchema } from 'zod';
import { FormContext } from './FormContext';
import type { FormProps } from './types';
import './Form.scss';

const Form = forwardRef<UseFormReturn, FormProps>(
  ({ children, onSubmit, schema, defaultValues, className, id }, ref) => {
    const formMethods = useForm({
      resolver: schema ? zodResolver(schema as ZodSchema) : undefined,
      defaultValues: defaultValues || {},
      mode: 'onSubmit',
    });

    const handleSubmit = formMethods.handleSubmit(onSubmit);

    // Expose methods to parent via ref
    useImperativeHandle(ref, () => ({
      ...formMethods,
    }));

    return (
      <FormContext.Provider value={{ formMethods }}>
        <form onSubmit={handleSubmit} className={className || ''} id={id} noValidate>
          {children}
        </form>
      </FormContext.Provider>
    );
  }
);

export default Form;
