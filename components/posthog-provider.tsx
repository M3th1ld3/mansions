"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

type PostHogProviderProps = {
  apiHost?: string;
  apiKey?: string;
};

export function PostHogProvider({ apiHost, apiKey }: PostHogProviderProps) {
  useEffect(() => {
    if (!apiKey || posthog.__loaded) {
      return;
    }

    posthog.init(apiKey, {
      api_host: apiHost,
      person_profiles: "identified_only",
    });
  }, [apiHost, apiKey]);

  return null;
}