"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import {
    registerSchema,
    RegisterSchemaType,
} from "../validations/RegisterSchema"

export function useRegisterForm() {
    return useForm<RegisterSchemaType>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            jobTitle: "",
            password: "",
            confirmPassword: "",
        },
    })
}