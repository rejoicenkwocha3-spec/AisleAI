import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
export const metadata = { title: "sign-in" };
export default function Page() { return <Suspense><AuthForm mode="sign-in" /></Suspense>; }
