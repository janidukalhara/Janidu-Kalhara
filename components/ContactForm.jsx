"use client";
import { useRef, useState } from "react";
import { UserRound, AtSign, PenLine } from "lucide-react";
import { useSubmit } from "@formspree/react";
import FoldSend from "./effects/FoldSend";
import AnimatedContent from "./effects/AnimatedContent";

export default function ContactForm() {
  const form = useRef(null);
  const submit = useSubmit("mpqbjbpq");
  const [state, set] = useState("ready");
  const deliver = async () => {
    const data = new FormData(form.current);
    set("pending");
    const result = await submit(data);
    if (result.kind !== "success") throw new Error("Delivery failed");
  };
  const pending = state === "pending";
  return (
    <form
      className="message-form"
      ref={form}
      onSubmit={(e) => e.preventDefault()}
      onInput={() => {
        if (!pending) set("ready");
      }}
    >
      <AnimatedContent className="fields">
        <label>
          <UserRound />
          Your name
          <input
            name="name"
            autoComplete="name"
            placeholder="Name"
            required
            readOnly={pending}
          />
        </label>
        <label>
          <AtSign />
          Your email
          <input
            type="email"
            autoComplete="email"
            name="email"
            placeholder="you@example.com"
            required
            readOnly={pending}
          />
        </label>
        <label>
          <PenLine />
          Message
          <textarea
            rows={4}
            name="message"
            placeholder="What’s on your mind?"
            required
            readOnly={pending}
          />
        </label>
        <div className="send-row">
          <FoldSend
            onSend={deliver}
            onSuccess={() => {
              form.current.reset();
              set("sent");
            }}
            onError={() => set("failed")}
          />
          {state === "sent" && (
            <p role="status">Thanks! I’ll reply by email.</p>
          )}
          {state === "failed" && (
            <p role="alert">
              Couldn’t send. Try again or contact me on LinkedIn.
            </p>
          )}
        </div>
      </AnimatedContent>
    </form>
  );
}
