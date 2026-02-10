"use client";

import { useForm } from "react-hook-form";
import { Phone, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormSelect } from "./form-select";
import { PhoneInput } from "@/components/ui/phone-input";
import { useTestCall } from "../hooks/useAgentsMutations";
import { TestCallData } from "@/types/agent";
import { testCallSchema } from "@/validators/agent";
import { toast } from "sonner";
import { handleApiError } from "@/lib/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError } from "@/components/ui/field";

interface TestCallProps {
    agentId?: string;
}

export function TestCall({ agentId }: TestCallProps) {
    const { mutateAsync: startTestCall, isPending: isTesting } = useTestCall();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors }
    } = useForm<TestCallData>({
        resolver: zodResolver(testCallSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            gender: "male",
            phoneNumber: "",
        },
    });

    const phoneNumber = watch("phoneNumber");
    const gender = watch("gender");

    const onSubmit = async (data: TestCallData) => {
        if (!agentId) {
            toast.error("You must save the agent before you can make a test call.");
            return;
        }

        await startTestCall({ agentId, data });
    };

    return (
        <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Phone className="h-5 w-5" />
                            Test Call
                        </CardTitle>
                        <CardDescription>Make a test call to preview your agent.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <Field>
                                    <Input
                                        placeholder="First Name"
                                        {...register("firstName")}
                                        className={errors.firstName ? "border-destructive" : ""}
                                    />
                                    <FieldError errors={[errors.firstName]} />
                                </Field>
                                <Field>
                                    <Input
                                        placeholder="Last Name"
                                        {...register("lastName")}
                                        className={errors.lastName ? "border-destructive" : ""}
                                    />
                                    <FieldError errors={[errors.lastName]} />
                                </Field>
                            </div>
                            <Field>
                                <FormSelect
                                    onValueChange={(val) => setValue("gender", val as "male" | "female", { shouldValidate: true })}
                                    value={gender}
                                    placeholder="Select gender"
                                    options={[
                                        { id: 'male', val: 'Male', value: 'male' },
                                        { id: 'female', val: 'Female', value: 'female' }
                                    ]}
                                    getOptionId={o => o.id}
                                    getOptionValue={o => o.value}
                                    renderLabel={o => o.val}
                                />
                                <FieldError errors={[errors.gender]} />
                            </Field>
                            <Field>
                                <PhoneInput
                                    defaultCountry="EG"
                                    placeholder="Enter phone number"
                                    value={phoneNumber}
                                    onChange={(val) => setValue("phoneNumber", val ?? "", { shouldValidate: true })}
                                    className={errors.phoneNumber ? "[&>input]:border-destructive" : ""}
                                />
                                <FieldError errors={[errors.phoneNumber]} />
                            </Field>
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isTesting}
                            >
                                {isTesting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Starting Call...
                                    </>
                                ) : (
                                    <>
                                        <Phone className="mr-2 h-4 w-4" />
                                        Start Test Call
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

