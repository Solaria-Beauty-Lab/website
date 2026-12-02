import { component$, useSignal, useVisibleTask$ } from "@builder.io/qwik";
import { siteConfig } from "~/lib/site";
import ImgAdventCalendarPreview from "~/media/images/advent-calendar-preview.webp?jsx";

const welcomeStorageKey = "solaria-advent-welcome-2026";
const ribbonCopies = [0, 1];
const ribbonItems = [0, 1, 2];

const CandyCane = component$(() => (
  <svg
    aria-hidden="true"
    class="christmas-candy-cane"
    viewBox="0 0 28 32"
    fill="none"
  >
    <path
      d="M8 28V10a7 7 0 0 1 14 0v3"
      stroke="currentColor"
      stroke-width="9"
      stroke-linecap="round"
    />
    <path
      d="M8 28V10a7 7 0 0 1 14 0v3"
      stroke="#fffaf0"
      stroke-width="7"
      stroke-linecap="round"
    />
    <path
      d="M8 28V10a7 7 0 0 1 14 0v3"
      stroke="#ab2130"
      stroke-width="7"
      stroke-dasharray="5 7"
    />
  </svg>
));

export const ChristmasExperience = component$(() => {
  const dialog = useSignal<HTMLDialogElement>();

  // The dialog depends on browser session storage and must open after hydration.
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    () => {
      try {
        if (sessionStorage.getItem(welcomeStorageKey)) return;
      } catch {
        // The welcome remains usable when storage is disabled.
      }
      dialog.value?.showModal();
    },
    { strategy: "document-ready" },
  );

  return (
    <>
      <div
        class="christmas-ribbon"
        role="img"
        aria-label="Buon Natale da Solaria Beauty Lab"
      >
        <div class="christmas-ribbon-track" aria-hidden="true">
          {ribbonCopies.map((copy) => (
            <div class="christmas-ribbon-group" key={copy}>
              {ribbonItems.map((item) => (
                <span class="christmas-ribbon-item" key={item}>
                  <CandyCane />
                  <span>Buon Natale</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        class="christmas-dialog"
        aria-labelledby="christmas-welcome-title"
        aria-describedby="christmas-welcome-description"
        onClose$={() => {
          try {
            sessionStorage.setItem(welcomeStorageKey, "seen");
          } catch {
            // Closing the dialog must work without storage access.
          }
        }}
      >
        <div class="christmas-dialog-inner">
          <button
            type="button"
            class="christmas-dialog-close"
            aria-label="Chiudi il messaggio natalizio"
            onClick$={() => dialog.value?.close()}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
          <div class="christmas-dialog-calendar">
            <ImgAdventCalendarPreview
              alt="Anteprima del calendario dell’Avvento Solaria con 24 caselle"
              class="christmas-dialog-preview"
              loading="eager"
            />
          </div>
          <div class="christmas-dialog-content">
            <p class="eyebrow !text-gold-300">Un dicembre speciale</p>
            <h2 id="christmas-welcome-title" class="font-display">
              Benvenuta nel{" "}
              <span class="christmas-dialog-title-accent">Natale</span> Solaria
            </h2>
            <p
              id="christmas-welcome-description"
              class="christmas-dialog-description"
            >
              Il nostro calendario dell’Avvento ti aspetta: scopri ogni giorno
              una nuova sorpresa.
            </p>
            <div class="christmas-dialog-actions">
              <a
                href={siteConfig.adventCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="christmas-dialog-cta"
                onClick$={() => dialog.value?.close()}
              >
                Apri il calendario <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p class="christmas-dialog-note">
              Il calendario si apre in una nuova scheda.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
});
