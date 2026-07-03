"use client";

import { forwardRef } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";

const DEMO_SITE_KEY = "1x00000000000000000000BB";

export interface TurnstileInvisibleProps {
  onSuccess?: (token: string) => void;
  onError?: (error?: unknown) => void;
  onExpire?: () => void;
  onTimeout?: () => void;
  onBeforeInteractive?: () => void;
  onAfterInteractive?: () => void;
}

export const TurnstileInvisible = forwardRef<TurnstileInstance, TurnstileInvisibleProps>(
  ({ onSuccess, onError, onExpire, onTimeout, onBeforeInteractive, onAfterInteractive }, ref) => {
    const useDemo = process.env.NEXT_PUBLIC_USE_TURNSTILE_DEMO === "true";
    const siteKey = useDemo ? DEMO_SITE_KEY : process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

    if (!siteKey) {
      console.warn("Turnstile site key is missing.");
    }

    return (
      <Turnstile
        ref={ref}
        siteKey={siteKey}
        options={{
          size: "flexible",
          appearance: "interaction-only",
        }}
        onSuccess={onSuccess}
        onError={onError}
        onExpire={onExpire}
        onTimeout={onTimeout}
        onBeforeInteractive={onBeforeInteractive}
        onAfterInteractive={onAfterInteractive}
      />
    );
  },
);

TurnstileInvisible.displayName = "TurnstileInvisible";
