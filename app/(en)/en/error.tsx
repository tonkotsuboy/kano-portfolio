"use client";

import { ErrorPage } from "../../features/pages/ErrorPage/ErrorPage";

import type { ComponentProps } from "react";

type ErrorRouteProps = Omit<ComponentProps<typeof ErrorPage>, "lang">;

export default function ErrorRoute({ error, reset }: ErrorRouteProps) {
  return <ErrorPage error={error} lang="en" reset={reset} />;
}
