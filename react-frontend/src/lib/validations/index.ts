import { z } from 'zod'

// Login validation
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

// Signup validation
export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name is too long'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
})

// Seller register validation
export const sellerRegisterSchema = z.object({
  name: z.string().min(2, 'Company name must be at least 2 characters').max(100, 'Company name is too long'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  licenceFile: z.instanceof(File, { message: 'Please upload a licence file' })
    .refine((file) => file.size <= 5 * 1024 * 1024, 'File size must be less than 5MB')
    .refine(
      (file) => ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'].includes(file.type),
      'File must be an image or PDF'
    ),
})

// Add part validation
export const addPartSchema = z.object({
  pimage: z.instanceof(File, { message: 'Part image is required' })
    .refine((file) => file.size <= 10 * 1024 * 1024, 'Image size must be less than 10MB')
    .refine(
      (file) => ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(file.type),
      'File must be an image'
    ),
  pname: z.string().min(2, 'Part name must be at least 2 characters').max(100, 'Part name is too long'),
  pmodel: z.string().min(1, 'Part model is required').max(50, 'Part model is too long'),
  pcat: z.enum(['Mechanical Parts', 'Oils and Fluids', 'Accessories and Equipments', 'Tools', 'Car Detailing'], {
    errorMap: () => ({ message: 'Please select a valid category' }),
  }),
  pdes: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description is too long'),
  pyear: z.string().regex(/^\d{4}$/, 'Year must be a valid 4-digit year'),
  pprice: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Price must be a valid number with up to 2 decimal places'),
  pquan: z.string().regex(/^\d+$/, 'Quantity must be a positive number'),
  cbrand: z.string().min(1, 'Car brand is required').max(50, 'Car brand is too long'),
  cname: z.string().min(1, 'Car name is required').max(50, 'Car name is too long'),
  ctype: z.string().min(1, 'Car type is required').max(50, 'Car type is too long'),
  cconsum: z.string().min(1, 'Car consumption is required').max(20, 'Car consumption is too long'),
  cyear: z.string().regex(/^\d{4}$/, 'Car year must be a valid 4-digit year'),
})

// Type exports
export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type SellerRegisterFormData = z.infer<typeof sellerRegisterSchema>
export type AddPartFormData = z.infer<typeof addPartSchema>



