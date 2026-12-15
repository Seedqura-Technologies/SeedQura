"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { cgrPage, type ContactTopic } from "@/content/cgr-page";
import { postJson } from "@/lib/api";

const { contact } = cgrPage;

const MESSAGE_MAX = 1200;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Maps Lab dialog topics → Backend /api/contact subjects. */
const topicSubject: Record<ContactTopic, string> = {
  general: "General Inquiry",
  collaborate: "Partnership",
  careers: "Careers",
};

export function contactMailto(topic: ContactTopic, message = "", name = "") {
  const params = [`subject=${encodeURIComponent(contact.topics[topic].subject)}`];
  const body = [message.trim(), name.trim() && `— ${name.trim()}`]
    .filter(Boolean)
    .join("\n\n");
  if (body) {
    params.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`);
  }
  return `mailto:${contact.email}?${params.join("&")}`;
}

type ContactContextValue = { open: (topic?: ContactTopic) => void };

/** Outside a provider, triggers fall back to a plain mailto. */
const ContactContext = createContext<ContactContextValue>({
  open: (topic = "general") => window.location.assign(contactMailto(topic)),
});

export function useContact() {
  return useContext(ContactContext);
}

export function ContactTrigger({
  topic = "general",
  className,
  children,
}: {
  topic?: ContactTopic;
  className?: string;
  children: ReactNode;
}) {
  const { open } = useContact();
  return (
    <button
      type="button"
      onClick={() => open(topic)}
      aria-haspopup="dialog"
      className={className ? `cursor-pointer ${className}` : "cursor-pointer"}
    >
      {children}
    </button>
  );
}

/** Mount once per Lab page. `#contact` in the URL opens the dialog. */
export function ContactProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState<ContactTopic>("general");
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback((next: ContactTopic = "general") => {
    setTopic(next);
    setIsOpen(true);
  }, []);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash !== "#contact") return;
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
      open("general");
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [open]);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactDialog topic={topic} open={isOpen} onOpenChange={setIsOpen} />
    </ContactContext.Provider>
  );
}

const fieldClass =
  "block w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 text-[0.9rem] text-white outline-none transition-colors placeholder:text-white/28 hover:border-white/[0.14] focus:border-white/30 focus:bg-white/[0.045]";

const primaryButtonClass =
  "inline-flex h-9 shrink-0 cursor-pointer items-center rounded-full bg-white px-5 text-[0.84rem] font-medium leading-none text-black transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-white/35";

function ContactDialog({
  topic,
  open,
  onOpenChange,
}: {
  topic: ContactTopic;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const canSubmit =
    name.trim().length >= 2 &&
    emailRegex.test(email.trim()) &&
    message.trim().length >= 10 &&
    !sending;

  const resetForm = () => {
    setMessage("");
    setName("");
    setEmail("");
    setSent(false);
    setSending(false);
    setError("");
    setCopied(false);
  };

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next && sent) {
      window.setTimeout(resetForm, 220);
    } else if (!next) {
      setError("");
      setSending(false);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    setError("");
    setSending(true);
    try {
      await postJson<{ ok?: boolean }>("/api/contact", {
        name: name.trim(),
        email: email.trim(),
        subject: topicSubject[topic],
        message: message.trim(),
      });
      setSent(true);
    } catch {
      setError(contact.sendError);
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the address stays visible and selectable.
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="cgr-dialog-overlay fixed inset-0 z-[70] bg-black/70 backdrop-blur-[6px]" />
        <Dialog.Content className="cgr-dialog-content fixed left-1/2 top-1/2 z-[71] w-[min(100%-2rem,26.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/[0.09] bg-[#0b0b0b] p-6 font-sans text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] outline-none sm:p-7">
          <Dialog.Title className="pr-8 text-[1.05rem] font-medium tracking-[-0.02em] text-white">
            {sent ? contact.sentTitle : contact.topics[topic].title}
          </Dialog.Title>
          <Dialog.Description className="mt-1.5 pr-6 text-[0.84rem] leading-relaxed text-white/45">
            {sent ? contact.sentLede : contact.lede}
          </Dialog.Description>

          {sent ? (
            <>
              <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-white/[0.09] bg-white/[0.03] py-2.5 pl-3.5 pr-2">
                <a
                  href={contactMailto(topic)}
                  className="min-w-0 truncate text-[0.88rem] text-white/80 transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[0.75rem] text-white/45 transition-colors hover:bg-white/[0.06] hover:text-white/85"
                >
                  {copied ? contact.copied : contact.copy}
                </button>
              </div>
              <div className="mt-6 flex justify-end">
                <Dialog.Close className={primaryButtonClass}>
                  {contact.done}
                </Dialog.Close>
              </div>
            </>
          ) : (
            <form onSubmit={submit} className="mt-6">
              <label htmlFor="contact-message" className="sr-only">
                {contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                maxLength={MESSAGE_MAX}
                minLength={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={contact.messagePlaceholder}
                className={`${fieldClass} resize-none py-3 leading-relaxed`}
              />
              <label htmlFor="contact-name" className="sr-only">
                {contact.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                maxLength={80}
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={contact.namePlaceholder}
                className={`${fieldClass} mt-2.5 h-11`}
              />
              <label htmlFor="contact-email" className="sr-only">
                {contact.emailLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={contact.emailPlaceholder}
                className={`${fieldClass} mt-2.5 h-11`}
              />
              {error ? (
                <p className="mt-3 text-[0.78rem] leading-relaxed text-red-300/90">
                  {error}{" "}
                  <a
                    href={contactMailto(topic, message, name)}
                    className="underline underline-offset-2 hover:text-white"
                  >
                    {contact.email}
                  </a>
                </p>
              ) : null}
              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="min-w-0 truncate text-[0.75rem] text-white/28">
                  {contact.email}
                </p>
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={primaryButtonClass}
                >
                  {sending ? contact.sending : contact.submit}
                </button>
              </div>
            </form>
          )}

          <Dialog.Close
            className="absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/85 focus-visible:outline-2 focus-visible:outline-white/60"
            aria-label={contact.close}
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
