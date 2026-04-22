import { z } from "zod"

export const registerSchema = z
    .object({
        name: z
            .string()
            .min(3, "Name must be at least 3 characters")
            .max(50, "Name is too long"),
        email: z.string().email("Invalid email address"),
        jobTitle: z.string().optional(),
        password: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Password must include an uppercase letter")
            .regex(/[a-z]/, "Password must include a lowercase letter")
            .regex(/\d/, "Password must include a number")
            .regex(/[^A-Za-z0-9]/, "Password must include a special character"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    })

export type RegisterSchemaType = z.infer<typeof registerSchema>