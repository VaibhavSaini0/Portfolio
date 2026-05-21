"use client";
import { useState } from "react";
import { Mail, Send, CheckCircle, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../shared/Icons";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import emailjs from "@emailjs/browser";
export function Contact() {
  useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setStatus("submitting");

      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        "YOUR_PUBLIC_KEY",
      );

      setStatus("success");

      setForm({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch (error) {
      console.error(error);
      setStatus("idle");
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("vaibhavsaini77786@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Section id="contact">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: "5rem",
          alignItems: "center",
        }}
      >
        <div className="reveal-left">
          <SectionLabel text="contact" />
          <SectionTitle>Let's build something together</SectionTitle>
          <p
            style={{
              color: "var(--text2)",
              marginBottom: "2rem",
              lineHeight: 1.85,
              fontSize: "1.05rem",
            }}
          >
            I'm currently looking for full-time SDE roles and 6-month
            internships starting Jan 2026. Whether you have a position open, a
            project idea, or just want to talk system architecture — I'm always
            open to a conversation.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: "rgba(139,92,246,.1)",
                  border: "1px solid rgba(139,92,246,.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent)",
                }}
              >
                <Mail size={20} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    fontSize: ".7rem",
                    color: "var(--text3)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: ".2rem",
                  }}
                >
                  Email
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: ".75rem",
                  }}
                >
                  <a
                    href="mailto:vaibhavsaini77786@gmail.com"
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      textDecoration: "none",
                    }}
                  >
                    vaibhavsaini77786@gmail.com
                  </a>
                  <button
                    onClick={copyEmail}
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: 6,
                      width: 28,
                      height: 28,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text3)",
                      cursor: "pointer",
                      transition: "all .2s",
                    }}
                  >
                    {copied ? (
                      <Check size={14} style={{ color: "#10b981" }} />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: "rgba(6,182,212,.1)",
                  border: "1px solid rgba(6,182,212,.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--cyan)",
                }}
              >
                <LinkedinIcon size={20} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    fontSize: ".7rem",
                    color: "var(--text3)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: ".2rem",
                  }}
                >
                  LinkedIn
                </div>
                <a
                  href="https://linkedin.com/in/vaibhav-saini"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    textDecoration: "none",
                  }}
                >
                  linkedin.com/in/vaibhav-saini
                </a>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            {[
              {
                icon: GithubIcon,
                href: "https://github.com/vaibhav-saini",
                color: "var(--text)",
              },
              { icon: TwitterIcon, href: "#", color: "#1da1f2" },
            ].map(({ icon: Icon, href, color }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text2)",
                  transition: "all .3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = color;
                  e.currentTarget.style.borderColor = color + "66";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text2)";
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "none";
                }}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="reveal-right">
          <form
            onSubmit={handleSubmit}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "2.5rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: 3,
                background: "linear-gradient(90deg,var(--accent),var(--cyan))",
              }}
            />
            <div
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "var(--text)",
                marginBottom: "1.5rem",
              }}
            >
              Send a message
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: ".5rem",
                }}
              >
                <label
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    fontSize: ".7rem",
                    color: "var(--text3)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={{
                    background: "var(--bg3)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    padding: "1rem",
                    color: "var(--text)",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".95rem",
                    outline: "none",
                    transition: "border-color .2s",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "var(--accent)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "var(--border)")
                  }
                  placeholder="John Doe"
                />
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: ".5rem",
                }}
              >
                <label
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    fontSize: ".7rem",
                    color: "var(--text3)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={{
                    background: "var(--bg3)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    padding: "1rem",
                    color: "var(--text)",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".95rem",
                    outline: "none",
                    transition: "border-color .2s",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "var(--accent)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "var(--border)")
                  }
                  placeholder="john@example.com"
                />
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: ".5rem",
                }}
              >
                <label
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    fontSize: ".7rem",
                    color: "var(--text3)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  Message
                </label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  rows={4}
                  style={{
                    background: "var(--bg3)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    padding: "1rem",
                    color: "var(--text)",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".95rem",
                    outline: "none",
                    transition: "border-color .2s",
                    resize: "none",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "var(--accent)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "var(--border)")
                  }
                  placeholder="Hi Vaibhav, I'd like to talk about..."
                />
              </div>
              <button
                type="submit"
                disabled={status !== "idle"}
                style={{
                  background: status === "success" ? "#10b981" : "var(--text)",
                  color: "var(--bg)",
                  border: "none",
                  borderRadius: 8,
                  padding: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: ".5rem",
                  fontFamily: "'Syne',sans-serif",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  cursor: status === "idle" ? "pointer" : "default",
                  transition: "all .3s",
                  marginTop: ".5rem",
                }}
              >
                {status === "idle" && (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
                {status === "submitting" && "Sending..."}
                {status === "success" && (
                  <>
                    <CheckCircle size={16} /> Sent Successfully
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
