import React from "react";

interface AuthTitleProps {
    title: string
    description?: string
}

export function AuthTitle({ title, description }: AuthTitleProps) {
    return (
        <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold">{title}</h1>
            {description && (
                <p className="text-sm text-muted-foreground">
                    {description}
                </p>
            )}
        </div>
    )
}