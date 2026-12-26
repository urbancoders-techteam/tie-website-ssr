/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as yup from "yup";
import { toast } from "react-toastify";
import axios from "axios";
import {
  LuArrowRight,
  LuCheck,
  LuClock,
  LuHeadset,
  LuLoaderCircle,
  LuMail,
  LuMapPin,
  LuMessageSquareText,
  LuPhone,
  LuShieldCheck,
  LuSparkles,
  LuUser,
  LuX,
} from "react-icons/lu";
import { baseUrl } from "@/utils/config";
import styles from "./RegistrationModal.module.css";

type FieldName = "name" | "phone" | "city" | "email" | "message";

const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

/** Keeps only what a field may contain while the user types or pastes. */
function sanitize(name: FieldName, value: string) {
  if (name === "phone") return value.replace(/\D/g, "").slice(0, 10);
  if (name === "name" || name === "city")
    return value.replace(/[^A-Za-z .'-]/g, "").replace(/\s{2,}/g, " ");
  if (name === "email") return value.replace(/\s/g, "");
  return value;
}

const FIELDS: {
  name: Exclude<FieldName, "message">;
  label: string;
  type: string;
  icon: typeof LuUser;
  autoComplete: string;
  inputMode?: "numeric" | "email" | "text";
}[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    icon: LuUser,
    autoComplete: "name",
  },
  {
    name: "phone",
    label: "Mobile number",
    type: "tel",
    icon: LuPhone,
    autoComplete: "tel-national",
    inputMode: "numeric",
  },
  {
    name: "city",
    label: "City",
    type: "text",
    icon: LuMapPin,
    autoComplete: "address-level2",
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    icon: LuMail,
    autoComplete: "email",
    inputMode: "email",
  },
];

const TOPICS = [
  "MBBS Abroad",
  "Study Abroad",
  "Fees & Scholarships",
  "Education Loan",
  "Visa Help",
];

const STEPS = [
  { title: "Share your details", text: "Takes under a minute" },
  { title: "Get a call back", text: "From a dedicated counsellor" },
  { title: "Receive your plan", text: "Shortlist, fees & next steps" },
];

/** Last path segment only, e.g. `/mbbs/abroad/georgia` → `georgia` */
function getPathEndpoint(): string {
  if (typeof window === "undefined") return "";
  const parts = window.location.pathname.split("/").filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1]! : "";
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  redirectPath?: string;
  /** Called after API + email flow succeeds (before redirect). Use to disable repeat popups. */
  onSubmitSuccess?: () => void;
}

const RegistrationModal = ({
  open,
  onClose,
  redirectPath = "/thankyou",
  onSubmitSuccess,
}: ModalProps) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const validationSchema = yup.object({
    name: yup
      .string()
      .trim()
      .required("Name is required")
      .min(2, "Name is too short")
      .matches(NAME_RE, "Use letters only"),
    email: yup
      .string()
      .trim()
      .required("Email is required")
      .matches(EMAIL_RE, "Enter a valid email address"),
    phone: yup
      .string()
      .required("Mobile number is required")
      .matches(/^\d{10}$/, "Enter all 10 digits")
      .matches(/^[6-9]/, "Must start with 6, 7, 8 or 9"),
    city: yup
      .string()
      .trim()
      .required("City is required")
      .min(2, "City name is too short")
      .matches(NAME_RE, "Use letters only"),
    message: yup
      .string()
      .trim()
      .required("Message is required")
      .min(5, "Tell us a little more"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      city: "",
      message: "",
    },
    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const source = window.location.href;
        const time = new Date().toLocaleString();
        const res = await axios.post(`${baseUrl}student/schedule-meeting`, {
          ...values,
          from_name: "TIE",
          source,
          time,
        });

        if (res.data.success) {
          try {
            const neodoveUrl = process.env.NEXT_PUBLIC_NEODOVE_LEADS_URL;
            if (!neodoveUrl) {
              console.warn("NEXT_PUBLIC_NEODOVE_LEADS_URL is not set");
            } else {
              await axios.post(
                neodoveUrl,
                {
                  name: values.name,
                  mobile: parseInt(values.phone, 10),
                  email: values.email,
                  detail1: values.message,
                  detail2: `${source} | ${time}`,
                  location: getPathEndpoint(),
                },
                { headers: { "Content-Type": "application/json" } },
              );
            }
          } catch (neodoveErr) {
            console.error("Neodove lead sync failed", neodoveErr);
          }

          toast.success("Successfully created Unlock Your Dreams");
          onSubmitSuccess?.();
          formik.resetForm();
          setTimeout(() => {
            onClose();
            router.push(redirectPath);
          }, 100);
        } else {
          toast.error("Failed to schedule meeting");
          formik.resetForm();
        }
      } catch (err: any) {
        toast.error(err?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const uid = useId();
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);
  const values = formik.values as Record<FieldName, string>;
  const errors = formik.errors as Partial<Record<FieldName, string>>;
  const touched = formik.touched as Partial<Record<FieldName, boolean>>;
  const filled = (Object.keys(values) as FieldName[]).filter(
    (key) => values[key].trim() && !errors[key],
  ).length;
  const progress = filled / 5;

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const body = document.body;

    // Lock scroll without jumping to top (plain overflow:hidden often resets scroll)
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.overflow = "hidden";
    body.style.width = "100%";

    const focusName = () => {
      const input = document.querySelector<HTMLInputElement>(
        `[data-reg-form] input[name="name"]`,
      );
      input?.focus({ preventScroll: true });
    };
    requestAnimationFrame(focusName);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.overflow = "";
      body.style.width = "";
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  if (!open) return null;

  const fieldState = (name: FieldName) =>
    touched[name] && errors[name]
      ? "error"
      : values[name].trim() && !errors[name]
        ? "valid"
        : undefined;

  const pickTopic = (topic: string) => {
    const current = values.message.trim();
    const next = current.includes(topic)
      ? current
      : current
        ? `${current}, ${topic}`
        : `I need guidance on ${topic}`;
    void formik.setFieldValue("message", next);
  };

  const modalContent = (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${uid}-title`}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <span aria-hidden className={styles.border} />

        <button
          type="button"
          onClick={onClose}
          className={styles.close}
          aria-label="Close"
        >
          <LuX />
        </button>

        {/* Brand / promise panel */}
        <aside className={styles.side}>
          <span aria-hidden className={styles.glowA} />
          <span aria-hidden className={styles.glowB} />

          <p className={styles.badge}>
            <span aria-hidden className={styles.live} />
            Free 1-on-1 counselling
          </p>

          <div aria-hidden className={styles.visual}>
            <span className={styles.ring} />
            <span className={styles.ring} data-r="2" />
            <span className={styles.headset}>
              <LuHeadset />
            </span>
            <span className={styles.wave} />
            <span className={styles.bubble} data-b="1">
              Best country for my budget?
            </span>
            <span className={styles.bubble} data-b="2">
              <LuSparkles /> Let&apos;s build your plan
            </span>
          </div>

          <h2 id={`${uid}-title`} className={styles.sideTitle}>
            Talk to an expert <span>counsellor</span>
          </h2>
          <p className={styles.sideCopy}>
            Get honest answers on universities, fees, scholarships and
            admissions, tailored to your profile.
          </p>

          <ol className={styles.steps}>
            {STEPS.map((step, i) => (
              <li key={step.title} style={{ "--i": i } as CSSProperties}>
                <span aria-hidden className={styles.stepNum}>
                  {i + 1}
                </span>
                <span>
                  <strong>{step.title}</strong>
                  <small>{step.text}</small>
                </span>
              </li>
            ))}
          </ol>

          <p className={styles.trust}>
            <LuShieldCheck aria-hidden /> No spam. No obligation. 100% free.
          </p>
        </aside>

        {/* Form panel */}
        <div className={styles.main}>
          <div className={styles.mainHead}>
            <div>
              <p className={styles.eyebrow}>Book your session</p>
              <p className={styles.mainTitle}>Let&apos;s get you started</p>
            </div>
            <div
              className={styles.meter}
              style={{ "--p": progress } as CSSProperties}
              role="img"
              aria-label={`${filled} of 5 fields complete`}
            >
              <svg viewBox="0 0 44 44" aria-hidden>
                <circle cx="22" cy="22" r="19" />
                <circle cx="22" cy="22" r="19" pathLength={1} />
              </svg>
              <span>
                {filled === 5 ? <LuCheck aria-hidden /> : `${filled}/5`}
              </span>
            </div>
          </div>

          <form
            data-reg-form
            onSubmit={formik.handleSubmit}
            className={styles.form}
            noValidate
          >
            <div className={styles.grid}>
              {FIELDS.map((field, i) => {
                const Icon = field.icon;
                const state = fieldState(field.name);
                const id = `${uid}-${field.name}`;
                return (
                  <div
                    key={field.name}
                    className={styles.field}
                    data-state={state}
                    style={{ "--i": i } as CSSProperties}
                  >
                    <div className={styles.control}>
                      <span aria-hidden className={styles.fieldIcon}>
                        <Icon />
                      </span>
                      {field.name === "phone" && (
                        <span aria-hidden className={styles.prefix}>
                          +91
                        </span>
                      )}
                      <input
                        id={id}
                        type={field.type}
                        placeholder=" "
                        autoComplete={field.autoComplete}
                        inputMode={field.inputMode}
                        pattern={field.name === "phone" ? "[0-9]*" : undefined}
                        maxLength={field.name === "phone" ? 10 : undefined}
                        aria-invalid={state === "error" || undefined}
                        aria-describedby={
                          state === "error" ? `${id}-error` : undefined
                        }
                        {...formik.getFieldProps(field.name)}
                        onChange={(event) =>
                          void formik.setFieldValue(
                            field.name,
                            sanitize(field.name, event.target.value),
                          )
                        }
                        data-prefixed={field.name === "phone" || undefined}
                      />
                      <label htmlFor={id}>{field.label}</label>
                      <span aria-hidden className={styles.tick}>
                        <LuCheck />
                      </span>
                      <span aria-hidden className={styles.focusLine} />
                    </div>
                    {state === "error" && (
                      <p id={`${id}-error`} className={styles.error}>
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              className={`${styles.field} ${styles.area}`}
              data-state={fieldState("message")}
              style={{ "--i": 4 } as CSSProperties}
            >
              <div className={styles.control}>
                <span aria-hidden className={styles.fieldIcon}>
                  <LuMessageSquareText />
                </span>
                <textarea
                  id={`${uid}-message`}
                  placeholder=" "
                  rows={3}
                  aria-invalid={fieldState("message") === "error" || undefined}
                  aria-describedby={
                    fieldState("message") === "error"
                      ? `${uid}-message-error`
                      : undefined
                  }
                  {...formik.getFieldProps("message")}
                />
                <label htmlFor={`${uid}-message`}>How can we help you?</label>
                <span aria-hidden className={styles.tick}>
                  <LuCheck />
                </span>
                <span aria-hidden className={styles.focusLine} />
              </div>
              {fieldState("message") === "error" && (
                <p id={`${uid}-message-error`} className={styles.error}>
                  {errors.message}
                </p>
              )}
            </div>

            <div className={styles.topics} aria-label="Quick topics">
              {TOPICS.map((topic) => {
                const active = values.message.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    className={styles.topic}
                    aria-pressed={active}
                    onClick={() => pickTopic(topic)}
                  >
                    {active ? <LuCheck aria-hidden /> : "+"} {topic}
                  </button>
                );
              })}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={styles.submit}
              data-ready={filled === 5 || undefined}
            >
              <span className={styles.submitLabel}>
                {loading ? "Submitting..." : "Get My Free Callback"}
              </span>
              <span aria-hidden className={styles.submitIcon}>
                {loading ? (
                  <LuLoaderCircle className={styles.spin} />
                ) : (
                  <LuArrowRight />
                )}
              </span>
            </button>

            <p className={styles.note}>
              <LuClock aria-hidden /> A counsellor usually reaches out within
              working hours.
            </p>
          </form>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(modalContent, document.body)
    : modalContent;
};

export default RegistrationModal;
