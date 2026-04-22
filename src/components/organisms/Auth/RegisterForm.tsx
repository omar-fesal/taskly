"use client"

import { useState } from "react"
import { useWatch } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { PasswordRules } from "@/components/molecules/PasswordRules/PasswordRules"

import { useRegisterForm } from "@/app/(auth)/Register/hooks/UseRegister"
import { registerService } from "@/app/(auth)/Register/services/RegisterServices"

export function RegisterForm() {
    const form = useRegisterForm()
    const [isLoading, setIsLoading] = useState(false)

    const password = useWatch({
        control: form.control,
        name: "password",
    }) || ""

    const onSubmit = async (values: any) => {
        try {
            setIsLoading(true)
            await registerService(values)
            console.log("submitted", values)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="font-sans font-bold text-[11px] text-[#4F5F7B]">NAME</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter your full name" {...field} />
                            </FormControl>
                            <p className="text-xs text-slate-400">
                                3-50 characters, letters only.
                            </p>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>EMAIL</FormLabel>
                            <FormControl>
                                <Input placeholder="yourname@company.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="jobTitle"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>JOB TITLE (OPTIONAL)</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Project Manager" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>PASSWORD</FormLabel>
                                <FormControl>
                                    <Input
                                        type="password"
                                        placeholder="Minimum 8 characters"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>CONFIRM PASSWORD</FormLabel>
                                <FormControl>
                                    <Input
                                        type="password"
                                        placeholder="Repeat your password"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <PasswordRules password={password} />

                <Button
                    type="submit"
                    className="w-full bg-[#0B5ED7] hover:bg-[#0A54C1]"
                    disabled={isLoading}
                >
                    {isLoading ? "Creating..." : "Create Account"}
                </Button>
            </form>
        </Form>
    )
}