
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { seedDatabase } from "@/lib/firebase/services";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SeedPage() {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSeed = async () => {
        setIsLoading(true);
        const result = await seedDatabase();
        setIsLoading(false);
        if (result.success) {
            toast({
                title: "Success",
                description: result.message,
            });
        } else {
            toast({
                title: "Error",
                description: result.message,
                variant: "destructive",
            });
        }
    };

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 items-center justify-center">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle>Seed Database</CardTitle>
                        <CardDescription>
                            Click the button below to populate your Firestore database with initial data. 
                            This is only needed once.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleSeed} disabled={isLoading} className="w-full">
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Seeding...
                                </>
                            ) : (
                                "Seed Database"
                            )}
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
