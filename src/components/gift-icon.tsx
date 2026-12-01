import { component$ } from "@builder.io/qwik";

export const GiftIcon = component$<{ size?: number }>(({ size = 17 }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="shrink-0"
  >
    <rect x="3" y="9" width="18" height="12" rx="1.5" />
    <path d="M2 9h20M12 9v12M12 9C8 9 5 7.7 5 5.5A2.5 2.5 0 0 1 7.5 3C10 3 12 9 12 9Zm0 0s2-6 4.5-6A2.5 2.5 0 0 1 19 5.5C19 7.7 16 9 12 9Z" />
  </svg>
));
