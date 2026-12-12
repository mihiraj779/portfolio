import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineFundProjectionScreen,
  AiOutlineDownload,
  AiFillGithub,
  AiOutlineMail,
  AiOutlineCopy,
  AiOutlineSearch,
} from "react-icons/ai";
import { MdOutlineWorkHistory } from "react-icons/md";
import { GiAchievement } from "react-icons/gi";
import { CgFileDocument } from "react-icons/cg";
import { FaLinkedinIn } from "react-icons/fa";
import { EMAIL, downloadResume, copyEmail, emailMe } from "./contact";

const OPEN_EVENT = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export const isMac =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const commands = useMemo(
    () => [
      { group: "Navigate", label: "Home", icon: <AiOutlineHome />, run: () => navigate("/") },
      { group: "Navigate", label: "About & Skills", icon: <AiOutlineUser />, run: () => navigate("/about") },
      { group: "Navigate", label: "Work Experience", icon: <MdOutlineWorkHistory />, run: () => navigate("/experiance") },
      { group: "Navigate", label: "Projects", icon: <AiOutlineFundProjectionScreen />, run: () => navigate("/project") },
      { group: "Navigate", label: "Achievements", icon: <GiAchievement />, run: () => navigate("/achievements") },
      { group: "Navigate", label: "Resume", icon: <CgFileDocument />, run: () => navigate("/resume") },
      { group: "Actions", label: "Download resume (PDF)", icon: <AiOutlineDownload />, run: downloadResume },
      {
        group: "Actions",
        label: "Copy email address",
        icon: <AiOutlineCopy />,
        keepOpen: true,
        run: () =>
          copyEmail()
            .then(() => setToast(`Copied ${EMAIL}`))
            .catch(() => setToast(EMAIL)),
      },
      {
        group: "Actions",
        label: "Send an email",
        icon: <AiOutlineMail />,
        keepOpen: true,
        run: () =>
          emailMe()
            .then(() => setToast(`Opening your mail app · ${EMAIL} copied`))
            .catch(() => setToast(`Write to ${EMAIL}`)),
      },
      { group: "Links", label: "GitHub", icon: <AiFillGithub />, run: () => window.open("https://github.com/mihiraj779", "_blank", "noopener") },
      { group: "Links", label: "LinkedIn", icon: <FaLinkedinIn />, run: () => window.open("https://www.linkedin.com/in/mihirraj779/", "_blank", "noopener") },
    ],
    [navigate]
  );

  const filtered = commands.filter((c) =>
    `${c.group} ${c.label}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setToast("");
      setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const runCommand = (command) => {
    command.run();
    if (!command.keepOpen) setOpen(false);
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      runCommand(filtered[active]);
    }
  };

  let lastGroup = null;

  return (
    <div className="cmdk-overlay" onMouseDown={() => setOpen(false)}>
      <div
        className="cmdk-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="cmdk-search">
          <AiOutlineSearch />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Jump to a page, copy email, open links…"
            aria-label="Search commands"
          />
          <kbd>esc</kbd>
        </div>

        <ul className="cmdk-list" role="listbox">
          {filtered.length === 0 && <li className="cmdk-empty">No matches</li>}
          {filtered.map((command, i) => {
            const header = command.group !== lastGroup ? command.group : null;
            lastGroup = command.group;
            return (
              <React.Fragment key={command.label}>
                {header && <li className="cmdk-group">{header}</li>}
                <li
                  role="option"
                  aria-selected={i === active}
                  className={`cmdk-item ${i === active ? "cmdk-item-active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => runCommand(command)}
                >
                  <span className="cmdk-icon">{command.icon}</span>
                  {command.label}
                </li>
              </React.Fragment>
            );
          })}
        </ul>

        <div className="cmdk-footer">
          {toast ? (
            <span className="cmdk-toast">{toast}</span>
          ) : (
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>↵</kbd> to select
            </span>
          )}
          <span>
            <kbd>{isMac ? "⌘" : "Ctrl"}</kbd> <kbd>K</kbd>
          </span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
