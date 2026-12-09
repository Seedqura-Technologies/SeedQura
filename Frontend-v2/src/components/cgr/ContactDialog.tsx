"use client";

import { cn } from "cn";
import { XIcon } from "lucide-react";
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

const { contact } = cgrPage;

/** Most mail clients choke on very long mailto URLs. */
const MESSAGE_MAX = 1200;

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
      className={cn("cursor-pointer", className)}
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
  const [sentHref, setSentHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    // Keep an unsent draft; clear once it has gone out (after the exit fade).
    if (!next && sentHref) {
      window.setTimeout(() => {
        setMessage("");
        setName("");
        setSentHref(null);
        setCopied(false);
      }, 220);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) return;
    const href = contactMailto(topic, message, name);
    setSentHref(href);
    window.location.assign(href);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the address stays visible and selectable.
    }
  };

  const sent = sentHref !== null;

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-[6px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] w-[min(100%-2rem,26.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/[0.09] bg-[#0b0b0b] p-6 font-sans text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] outline-none duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-98 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-98 sm:p-7">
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
                  href={sentHref}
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
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={contact.messagePlaceholder}
                className={cn(fieldClass, "resize-none py-3 leading-relaxed")}
              />
              <label htmlFor="contact-name" className="sr-only">
                {contact.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={contact.namePlaceholder}
                className={cn(fieldClass, "mt-2.5 h-11")}
              />
              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="min-w-0 truncate text-[0.75rem] text-white/28">
                  {contact.email}
                </p>
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className={primaryButtonClass}
                >
                  {contact.submit}
                </button>
              </div>
            </form>
          )}

          <Dialog.Close
            className="absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/85 focus-visible:outline-2 focus-visible:outline-white/60"
            aria-label={contact.close}
          >
            <XIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
