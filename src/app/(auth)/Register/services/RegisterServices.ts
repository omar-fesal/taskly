export async function registerService(data: {
    name: string
    email: string
    jobTitle?: string
    password: string
}) {
    console.log("Register payload:", data)

    return {
        success: true,
        message: "Account created successfully",
    }
}