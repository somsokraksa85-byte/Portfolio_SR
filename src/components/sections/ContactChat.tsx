"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Helper, { HelperFace } from "./Helper";
import TopicIcon, { type TopicName } from "./TopicIcon";

const TOPICS: { label: string; icon: TopicName; color: string }[] = [
  { label: "A job", icon: "job", color: "bg-amber-100 dark:bg-[#4a3a14]" },
  { label: "A website", icon: "website", color: "bg-teal-100 dark:bg-[#12443f]" },
  { label: "A mobile app", icon: "app", color: "bg-indigo-100 dark:bg-[#2b3266]" },
  { label: "Something else", icon: "other", color: "bg-pink-100 dark:bg-[#532a3c]" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-400";

type Props = { email: string; name: string };

/** Three scripted questions that write an email. Nothing is sent from here. */
export default function ContactChat({ email, name }: Props) {
  const [topic, setTopic] = useState("");
  const [visitor, setVisitor] = useState("");
  const [message, setMessage] = useState("");

  const body = `Hi ${name},\r\n\r\n${message}\r\n\r\n${visitor}`;
  const mailto = `mailto:${email}?subject=${encodeURIComponent(`${topic} - from ${visitor}`)}&body=${encodeURIComponent(body)}`;

  function restart() {
    setTopic("");
    setVisitor("");
    setMessage("");
  }

  return (
    <div className="flex flex-col lg:min-h-[460px]">
      <div role="log" aria-label="Contact questions" className="space-y-4">
        <div className="flex items-start gap-5 sm:gap-7">
          <div className="w-32 shrink-0 sm:w-48">
            <Helper happy={message !== ""} reading={topic !== "" && !message} />
          </div>
          <p className="relative mt-2 rounded-[1.75rem] bg-white px-5 py-4 text-lg font-semibold leading-snug shadow-[0_8px_24px_rgba(24,24,27,0.08)] sm:mt-5 sm:px-7 sm:py-6 sm:text-2xl dark:bg-zinc-800">
            <span aria-hidden className="absolute -left-2 top-9 size-5 rotate-45 rounded-sm bg-white dark:bg-zinc-800" />
            Hi! I&apos;m {name}&apos;s little helper. What do you need?
          </p>
        </div>
        {topic && (
          <>
            <Yours>{topic}</Yours>
            <Mine>Yay! What is your name?</Mine>
          </>
        )}
        {visitor && (
          <>
            <Yours>{visitor}</Yours>
            <Mine>Nice to meet you, {visitor}. Tell me more about it.</Mine>
          </>
        )}
        {message && (
          <>
            <Yours>{message}</Yours>
            <Mine>Thank you! Your email is ready. Open it and press send.</Mine>
          </>
        )}
      </div>

      <div className={topic ? "mt-6 sm:pl-[4.5rem]" : "mt-7"}>
        {!topic ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {TOPICS.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => setTopic(t.label)}
                className={`topic flex cursor-pointer flex-col items-center gap-3 rounded-[2rem] px-3 py-5 text-lg font-bold leading-tight tracking-tight transition-transform duration-300 hover:-translate-y-1.5 active:scale-95 motion-reduce:transform-none sm:flex-row sm:gap-4 sm:px-6 sm:py-7 sm:text-left sm:text-xl ${t.color} ${focusRing}`}
              >
                <span className="topic-icon w-16 shrink-0">
                  <TopicIcon name={t.icon} />
                </span>
                {t.label}
              </button>
            ))}
          </div>
        ) : !visitor ? (
          <Answer key="name" label="Your name" maxLength={60} autoComplete="name" onAnswer={setVisitor} />
        ) : !message ? (
          <Answer key="message" label="Your message" maxLength={1200} multiline onAnswer={setMessage} />
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={mailto}
              ref={(el) => el?.focus({ preventScroll: true })}
              className={`rounded-full bg-teal-700 px-7 py-4 font-semibold text-white transition-colors hover:bg-zinc-900 dark:hover:bg-teal-600 ${focusRing}`}
            >
              Open my email
            </a>
            <button
              type="button"
              onClick={restart}
              className={`cursor-pointer rounded-full px-5 py-4 font-semibold text-zinc-700 transition-colors hover:text-teal-700 ${focusRing} dark:text-zinc-300 dark:hover:text-teal-300`}
            >
              Start again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Mine({ children }: { children: ReactNode }) {
  return (
    <div className="chat-in flex origin-bottom-left items-end gap-3 sm:gap-4">
      <span className="w-11 shrink-0 sm:w-14">
        <HelperFace />
      </span>
      <p className="max-w-[34ch] rounded-3xl rounded-bl-md bg-white px-5 py-3.5 text-lg leading-7 shadow-[0_6px_20px_rgba(24,24,27,0.08)] wrap-anywhere dark:bg-zinc-800">
        {children}
      </p>
    </div>
  );
}

function Yours({ children }: { children: ReactNode }) {
  return (
    <p className="chat-in ml-auto w-fit max-w-[min(34ch,85%)] origin-bottom-right whitespace-pre-line rounded-3xl rounded-br-md bg-teal-700 px-5 py-3.5 text-lg leading-7 text-white wrap-anywhere">
      {children}
    </p>
  );
}

type AnswerProps = {
  label: string;
  maxLength: number;
  autoComplete?: string;
  multiline?: boolean;
  onAnswer: (value: string) => void;
};

function Answer({ label, maxLength, autoComplete, multiline, onAnswer }: AnswerProps) {
  const [value, setValue] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (value.trim()) onAnswer(value.trim());
  }

  const field = {
    "aria-label": label,
    placeholder: label,
    maxLength,
    autoComplete,
    autoFocus: true,
    value,
    className:
      "min-w-0 flex-1 resize-none bg-transparent py-2.5 text-lg leading-7 outline-none placeholder:text-zinc-500 dark:placeholder:text-zinc-400",
  };

  return (
    <form
      onSubmit={submit}
      className="flex items-end gap-3 rounded-[2rem] border-2 border-zinc-900/20 bg-white py-1.5 pl-6 pr-1.5 transition-colors focus-within:border-teal-700 dark:border-white/25 dark:bg-zinc-800 dark:focus-within:border-teal-400"
    >
      {multiline ? (
        <textarea {...field} rows={3} onChange={(e) => setValue(e.target.value)} />
      ) : (
        <input {...field} onChange={(e) => setValue(e.target.value)} />
      )}
      <button
        type="submit"
        aria-label="Next"
        disabled={!value.trim()}
        className={`grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-teal-700 text-white transition-colors hover:bg-zinc-900 disabled:cursor-default disabled:bg-zinc-300 disabled:text-zinc-600 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-400 ${focusRing}`}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>
    </form>
  );
}
