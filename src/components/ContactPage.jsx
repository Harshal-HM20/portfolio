import React, { useEffect, useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import { DarkTheme } from "./Themes";

import LogoComponent from "../subComponents/LogoComponent";
import SocialIcons from "../subComponents/SocialIcons";
import PowerButton from "../subComponents/PowerButton";
import BackButton from "../subComponents/BackButton";
import ParticleComponent from "../subComponents/ParticleComponent";
import BigTitle from "../subComponents/BigTitlte";
import { profile } from "../data/profile";

// Set VITE_FORMSPREE_ID (see README) to receive messages straight in your inbox.
// Without it the form opens the visitor's email app with the message filled in.
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;

const Box = styled.div`
  background:
    radial-gradient(circle at 12% 18%, rgba(123, 77, 255, 0.35), transparent 40%),
    radial-gradient(circle at 88% 85%, rgba(255, 122, 26, 0.22), transparent 42%),
    ${(props) => props.theme.body};
  box-sizing: border-box;
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8rem 5vw 4rem;

  @media (max-width: 899px) {
    padding: 7rem 1.2rem calc(6rem + var(--safe-bottom));
    align-items: flex-start;
  }
`;

const Layout = styled.div`
  position: relative;
  z-index: 3;
  width: min(1000px, 100%);
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 2.5rem;
  color: ${(props) => props.theme.text};

  @media (max-width: 899px) {
    grid-template-columns: 1fr;
  }
`;

const Info = styled.div`
  font-family: "Ubuntu Mono", monospace;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;

  h2 {
    font-family: "Karla", sans-serif;
    font-size: calc(1.4rem + 1vw);
    background: linear-gradient(90deg, #ffc83d, #ff7a1a 55%, #ff4d8d);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  p {
    line-height: 1.6;
    opacity: 0.9;
  }
  a {
    color: #1fd1b0;
    text-decoration: none;
    word-break: break-all;
  }
  a:hover {
    color: #ff7a1a;
  }
`;

const Form = styled.form`
  border: 2px solid transparent;
  border-image: linear-gradient(135deg, #ff7a1a, #7b4dff 55%, #1fd1b0) 1;
  background: rgba(11, 8, 32, 0.7);
  box-shadow: 0 0 40px rgba(123, 77, 255, 0.25);
  backdrop-filter: blur(6px);
  padding: 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-family: "Ubuntu Mono", monospace;

  label {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.9rem;
    color: #ffc83d;
  }
  input,
  textarea {
    font: inherit;
    font-size: 1rem;
    color: ${(props) => props.theme.text};
    background: rgba(252, 246, 244, 0.08);
    border: 1px solid rgba(252, 246, 244, 0.3);
    border-radius: 8px;
    padding: 0.7rem 0.8rem;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  textarea {
    min-height: 8rem;
    resize: vertical;
    scroll-margin-block: 6rem;

    @media (max-width: 599px) {
      min-height: 6rem;
    }
  }
  input {
    scroll-margin-block: 6rem;
  }
  input:focus,
  textarea:focus {
    border-color: #ff7a1a;
    box-shadow: 0 0 0 3px rgba(255, 122, 26, 0.3);
  }
  .hp {
    position: absolute;
    left: -9999px;
    height: 0;
    overflow: hidden;
  }
`;

const Send = styled.button`
  align-self: flex-start;
  padding: 0.7rem 1.8rem;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  color: #1a1033;
  background: linear-gradient(90deg, #ff7a1a, #ff4d8d);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(255, 122, 26, 0.45);
  }
  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`;

const Status = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: ${(props) => (props.error ? "#ff8fa8" : "#1fd1b0")};
`;

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const ContactPage = () => {
  const [values, setValues] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState({ kind: "idle", text: "" });

  // While a field is focused (on-screen keyboard open) hide the fixed bottom icon bar
  // and scroll the field into the middle of the visible area.
  useEffect(() => () => document.documentElement.classList.remove("typing"), []);
  const onFocus = (e) => {
    document.documentElement.classList.add("typing");
    const el = e.target;
    setTimeout(() => el.scrollIntoView({ block: "center", behavior: "smooth" }), 350);
  };
  const onBlur = () => document.documentElement.classList.remove("typing");

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.company) return; // honeypot: bots fill this hidden field
    if (!values.name.trim() || !emailOk(values.email) || values.message.trim().length < 5) {
      setStatus({ kind: "error", text: "Please enter your name, a valid email and a short message." });
      return;
    }

    if (FORM_ID) {
      setStatus({ kind: "sending", text: "Sending..." });
      try {
        const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            message: values.message,
            _subject: `Portfolio message from ${values.name}`,
          }),
        });
        if (!res.ok) throw new Error("bad response");
        setValues({ name: "", email: "", message: "", company: "" });
        setStatus({ kind: "sent", text: "Thanks! Your message is on its way. I'll reply soon." });
      } catch {
        setStatus({
          kind: "error",
          text: `Couldn't send that. Please email me directly at ${profile.email}.`,
        });
      }
    } else {
      const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "sent", text: "Your email app should open with the message ready to send." });
    }
  };

  return (
    <ThemeProvider theme={DarkTheme}>
      <Box>
        <LogoComponent theme="dark" />
        <SocialIcons theme="dark" />
        <PowerButton />
        <BackButton />
        <ParticleComponent theme="dark" />

        <Layout>
          <Info>
            <h2>Let's talk.</h2>
            <p>
              Have a project, a role or a question? Send a message and I'll get
              back to you.
            </p>
            <p>
              Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              {" · "}
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </p>
            <p>Based in Nagpur, India.</p>
          </Info>

          <Form onSubmit={onSubmit} onFocus={onFocus} onBlur={onBlur} noValidate>
            <label>
              Your name
              <input name="name" value={values.name} onChange={onChange} autoComplete="name" enterKeyHint="next" required />
            </label>
            <label>
              Your email
              <input name="email" type="email" inputMode="email" value={values.email} onChange={onChange} autoComplete="email" enterKeyHint="next" required />
            </label>
            <label>
              Message
              <textarea name="message" value={values.message} onChange={onChange} required />
            </label>
            <label className="hp" aria-hidden="true">
              Company
              <input name="company" value={values.company} onChange={onChange} tabIndex={-1} autoComplete="off" />
            </label>
            <Send type="submit" disabled={status.kind === "sending"}>
              {status.kind === "sending" ? "Sending..." : "Send message"}
            </Send>
            <Status error={status.kind === "error"} role="status" aria-live="polite">
              {status.text}
            </Status>
          </Form>
        </Layout>

        <BigTitle text="CONTACT" top="10%" left="5%" />
      </Box>
    </ThemeProvider>
  );
};

export default ContactPage;
