import { z } from 'zod';

// Common validation schemas
export const emailSchema = z.string().min(1, 'Email is required').email('Please enter a valid email address');

export const passwordSchema = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters long');

export const confirmPasswordSchema = z
  .string()
  .min(1, 'Confirm password is required')
  .min(8, 'Confirm password must be at least 8 characters long');

export const strongPasswordSchema = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters long')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

export const nameSchema = z
  .string()
  .min(1, 'Name is required')
  .min(2, 'Name must be at least 2 characters long')
  .max(50, 'Name must be less than 50 characters');

export const phoneSchema = z.string().min(3, 'Phone number is required');
// .regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number');

// Form schemas
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signupSchema = z.object({
  fullName: nameSchema,
  email: emailSchema,
  password: strongPasswordSchema,
});

export const signupDetailSchema = z.object({
  address: z.string().min(1, 'Address is required'),
  apartment: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipcode: z
    .string()
    .min(1, 'Zipcode is required')
    .regex(/^\d{5}(-\d{4})?$/, 'Please enter a valid zipcode'),
  phoneNumber: phoneSchema,
  useReturnAddress: z.boolean().optional(),
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z
  .object({
    password: strongPasswordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Password and confirm password should match',
    path: ['confirmPassword'], // This will show the error on the confirmPassword field
  });

export const updatePersonalInfoSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  timezone: z.string().min(1, 'Timezone is required'),
});

export const stripeSchema = z.object({
  name: nameSchema,
  country: z.string().min(1, 'Country is required'),
  zipcode: z.string().min(1, 'Zipcode is required'),
});

// Type exports
export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
export type SignupDetailFormData = z.infer<typeof signupDetailSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type UpdatePersonalInfoFormData = z.infer<typeof updatePersonalInfoSchema>;
