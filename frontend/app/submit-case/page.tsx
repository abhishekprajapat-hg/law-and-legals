import Link from "next/link";
import { getButtonClasses } from "@/components/ui/Button";
import { SubmitCaseForm } from "@/features/cases/SubmitCaseForm";

export default function SubmitCasePage() {
  return (
    <main className="min-h-screen bg-black px-4 py-8 text-white sm:px-6 md:px-10 md:py-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 pb-7 sm:flex-row sm:items-center sm:justify-between sm:pb-8">
        <div>
          <p className="font-[family:var(--font-display)] text-3xl text-white sm:text-4xl">CounselFlow</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-zinc-500">Public Intake Portal</p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
          <Link className={getButtonClasses("outline", "justify-center")} href="/">
            Back home
          </Link>
          <Link className={getButtonClasses("primary", "justify-center")} href="/login">
            Login
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-7xl">
        <SubmitCaseForm />
      </div>
    </main>
  );
}
