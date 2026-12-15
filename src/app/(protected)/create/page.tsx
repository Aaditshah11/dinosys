"use client";

import { GitForkIcon, GitBranchIcon, LockKeyholeIcon } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FormValues = {
  projectName: string;
  repositoryUrl: string;
  githubToken: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  projectName: "",
  repositoryUrl: "",
  githubToken: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.projectName.trim()) {
    errors.projectName = "Project name is required.";
  }

  if (!values.repositoryUrl.trim()) {
    errors.repositoryUrl = "GitHub repository URL is required.";
  } else {
    try {
      const url = new URL(values.repositoryUrl);

      if (!["http:", "https:"].includes(url.protocol)) {
        errors.repositoryUrl = "Enter a valid HTTP or HTTPS repository URL.";
      }
    } catch {
      errors.repositoryUrl = "Enter a valid repository URL.";
    }
  }

  return errors;
}

export default function CreatePage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setIsSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    setIsSubmitted(true);
  };

  return (
    <main className="flex min-h-[calc(100svh-6.5rem)] items-center justify-center bg-stone-50 px-4 py-8 sm:px-6 lg:px-10">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm lg:grid-cols-[2fr_3fr]">
        <div className="hidden min-h-[560px] items-center justify-center border-r border-stone-200 bg-stone-100/70 p-8 lg:flex">
          <div className="flex max-w-md flex-col items-center text-center">
            <div className="relative mb-8">
              <div className="absolute inset-0 rounded-full bg-blue-100 blur-2xl" />
              <div className="relative flex size-32 items-center justify-center rounded-3xl border border-blue-100 bg-white shadow-sm">
                <GitForkIcon className="size-16 text-stone-900" />
              </div>
              <div className="absolute -right-5 -bottom-3 flex size-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-600 text-white shadow-sm">
                <GitBranchIcon className="size-6" />
              </div>
            </div>

            <h2 className="text-xl font-semibold text-stone-900">
              Connect your code
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-stone-600">
              Link a GitHub repository to start organizing your project in
              Dinosys.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
                Link your GitHub Repository
              </h1>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Enter the URL of your repository to link it to Dinosys.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <label
                  htmlFor="project-name"
                  className="mb-2 block text-sm font-medium text-stone-800"
                >
                  Project Name <span className="text-red-600">*</span>
                </label>
                <Input
                  id="project-name"
                  name="projectName"
                  value={values.projectName}
                  onChange={(event) =>
                    updateField("projectName", event.target.value)
                  }
                  placeholder="My project"
                  autoComplete="organization"
                  aria-invalid={Boolean(errors.projectName)}
                  aria-describedby={
                    errors.projectName ? "project-name-error" : undefined
                  }
                  className="h-10 rounded-lg border-stone-300 bg-white px-3"
                />
                {errors.projectName && (
                  <p
                    id="project-name-error"
                    role="alert"
                    className="mt-1.5 text-sm text-red-600"
                  >
                    {errors.projectName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="repository-url"
                  className="mb-2 block text-sm font-medium text-stone-800"
                >
                  GitHub Repository URL <span className="text-red-600">*</span>
                </label>
                <Input
                  id="repository-url"
                  name="repositoryUrl"
                  type="url"
                  value={values.repositoryUrl}
                  onChange={(event) =>
                    updateField("repositoryUrl", event.target.value)
                  }
                  placeholder="https://github.com/username/repository"
                  autoComplete="url"
                  aria-invalid={Boolean(errors.repositoryUrl)}
                  aria-describedby={
                    errors.repositoryUrl ? "repository-url-error" : undefined
                  }
                  className="h-10 rounded-lg border-stone-300 bg-white px-3"
                />
                {errors.repositoryUrl && (
                  <p
                    id="repository-url-error"
                    role="alert"
                    className="mt-1.5 text-sm text-red-600"
                  >
                    {errors.repositoryUrl}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="github-token"
                  className="mb-2 block text-sm font-medium text-stone-800"
                >
                  GitHub Token{" "}
                  <span className="font-normal text-stone-500">(optional)</span>
                </label>
                <Input
                  id="github-token"
                  name="githubToken"
                  type="password"
                  value={values.githubToken}
                  onChange={(event) =>
                    updateField("githubToken", event.target.value)
                  }
                  placeholder="Enter a personal access token"
                  autoComplete="off"
                  className="h-10 rounded-lg border-stone-300 bg-white px-3"
                />
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-stone-500">
                  <LockKeyholeIcon className="size-3.5" />
                  Your token will not be displayed or logged.
                </p>
              </div>

              <Button
                type="submit"
                className="h-10 w-full rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Create Project
              </Button>

              {isSubmitted && (
                <p
                  role="status"
                  className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700"
                >
                  Project details are ready to be submitted.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
