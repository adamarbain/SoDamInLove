'use client';

import { useInvitation } from '../../hooks/useInvitation';

export default function ContactPopup() {
  const { contacts, copy } = useInvitation();

  return (
    <div className="mb-6">
      <h2 id="modal-title" className="mb-4 text-center text-2xl font-[Cormorant_Garamond] text-[var(--navy)]">
        {copy.popup.contactTitle}
      </h2>

      <div className="space-y-3">
        {contacts.map((contact, index) => (
          <div
            key={index}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-[var(--ice)] p-4 shadow-sm"
          >
            <div className="min-w-0">
              <p className="font-medium text-[var(--navy)]">
                {index + 1}. {contact.name}
              </p>
              <p className="text-xs text-[var(--royal)]">
                {contact.side}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {/* Phone icon */}
              <a
                href={`tel:${contact.phone}`}
                aria-label={`${copy.popup.phoneAction}: ${contact.name} (${contact.phone})`}
                title={copy.popup.phoneAction}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--navy)] text-[var(--pearl)] transition-colors hover:bg-[var(--royal)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.45-9.372-7.5-15.75m-9.378 3.786a8.95 8.95 0 0110.809 0M3.375 7.5h16.5"
                  />
                </svg>
                <span className="sr-only">{contact.phone}</span>
              </a>

              {/* WhatsApp icon */}
              <a
                href={`https://wa.me/${contact.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.popup.whatsappAction}: ${contact.name}`}
                title={copy.popup.whatsappAction}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25d366] text-white transition-colors hover:bg-[#1da851]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.174-.173.208-.423.288-.72.14-.297-.149-1.255-.483-2.36-1.477-.768-.689-1.244-1.442-1.383-1.65-.139-.208-.01-.39.188-.588.198-.197.54-.55.912-.847.372-.297.67-.519.912-.77.242-.252.4-.423.59-.631.19-.208.32-.372.449-.52.129-.148.22-.252.32-.353.1-.101.15-.176.15-.25s-.05-.223-.15-.324c-.1-.101-.252-.253-.472-.434-.22-.181-.54-.399-.912-.631-.372-.232-.824-.549-1.383-1.019-.559-.47-1.014-1.06-1.344-1.74-.33-.68-.23-1.56.26-2.05.49-.49 1.37-.59 2.05-.26.68.33 1.27.785 1.74 1.344.47.56.85 1.27 1.019 1.83.169.56.11 1.11-.039 1.669-.15.559-.49 1.344-1.019 1.814-.53.47-1.214.82-1.784 1.019-.57.199-1.11.15-1.669-.039-.559-.199-1.344-.629-1.814-1.158-.47-.53-.82-1.214-1.019-1.784-.199-.57-.15-1.11.04-1.669.198-.559.629-1.344 1.158-1.814.53-.47 1.214-.82 1.784-1.019.57-.199 1.11-.15 1.669.04.559.198 1.344.629 1.814 1.158.47.53.82 1.214 1.019 1.784.199.57.15 1.11-.04 1.669-.149.297-.423.627-.742.883-.319.256-.69.418-1.11.567-.42.149-.883.218-1.383.218-.5 0-1.014-.069-1.514-.218-.5-.149-1.014-.423-1.514-.77-.5-.347-.943-.82-1.293-1.349-.35-.53-.568-1.158-.717-1.687-.149-.53-.1-1.064.149-1.564.249-.5.69-1.014 1.293-1.349.603-.335 1.293-.519 1.983-.519.69 0 1.383.218 1.983.667.6.449 1.064 1.083 1.313 1.687.25.603.319 1.293.17 1.983-.149.69-.519 1.313-1.019 1.813-.5.5-1.158.867-1.848 1.117-.69.249-1.414.318-2.104.169-.69-.149-1.313-.499-1.848-1.014-.535-.515-.883-1.187-1.032-1.877-.149-.69-.083-1.383.169-2.053.25-.67.69-1.244 1.293-1.687.603-.449 1.313-.742 2.053-.883.74-.149 1.483-.083 2.17.169.687.25 1.293.667 1.74 1.244.449.577.717 1.267.796 1.983.083.717-.083 1.433-.433 2.083-.35.65-.883 1.183-1.533 1.533-.65.35-1.383.519-2.104.519-.72 0-1.414-.218-2.053-.667-.64-.449-1.158-1.118-1.483-1.813-.325-.695-.418-1.458-.269-2.17.149-.712.519-1.362 1.019-1.882.5-.52 1.158-.918 1.882-1.188.725-.27 1.483-.353 2.208-.25.725.1 1.414.367 2.014.796.6.43 1.083 1.014 1.414 1.687.33.673.483 1.414.483 2.158 0 .744-.169 1.483-.499 2.17-.33.687-.883 1.293-1.533 1.742-.65.45-1.414.767-2.208.949-.795.182-1.613.182-2.4-.05z"
                  />
                </svg>
                <span className="sr-only">{copy.popup.whatsappAction}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
