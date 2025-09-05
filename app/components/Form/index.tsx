import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ZodSchema } from 'zod';
import { FormContext } from './FormContext';
import type { FormProps } from './types';
import './Form.scss';

function Form({
  children,
  onSubmit,
  schema,
  defaultValues,
  className,
  id,
}: FormProps) {
  const formMethods = useForm({
    resolver: schema ? zodResolver(schema as ZodSchema) : undefined,
    defaultValues: defaultValues || {},
    mode: 'onSubmit',
  });

  const handleSubmit = formMethods.handleSubmit(onSubmit);

  const contextValue = {
    formMethods,
  };

  return (
    <FormContext.Provider value={contextValue}>
      <form 
        onSubmit={handleSubmit} 
        className={`${className || ''}`}
        id={id}
        noValidate
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

export default Form;
