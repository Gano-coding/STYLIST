import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { getStylistReply, quickReplies } from "../utils/stylistAgent";
import pandaAvatar from "../assets/panda-avatar.png";

function getSpeechRecognitionCtor() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export default function StylistChat({ open, onClose }) {
  const { t, lang } = useApp();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const recognitionRef = useRef(null);
  const listRef = useRef(null);

  const SpeechRecognitionCtor = getSpeechRecognitionCtor();
  const speechSupported = !!SpeechRecognitionCtor;
  const synthSupported = typeof window !== "undefined" && !!window.speechSynthesis;

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "bot", text: t("stylist_greeting") }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speak = (text) => {
    if (!voiceOn || !synthSupported) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "zh" ? "zh-CN" : "en-US";
    window.speechSynthesis.speak(utter);
  };

  const sendMessage = async (text) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, { role: "bot", text: "", streaming: true }]);
    setInput("");
    setThinking(false);
    try {
      const reply = await getStylistReply(trimmed, lang, messages, {
        onDelta: (partial) => {
          setMessages((prev) => {
            const next = [...prev];
            const idx = next.findLastIndex((msg) => msg.streaming);
            if (idx >= 0) next[idx] = { ...next[idx], text: partial };
            return next;
          });
        }
      });
      setMessages((prev) => {
        const next = [...prev];
        const idx = next.findLastIndex((msg) => msg.streaming);
        if (idx >= 0) next[idx] = { role: "bot", text: reply };
        return next;
      });
      speak(reply);
    } catch (error) {
      setMessages((prev) => prev.filter((msg) => !msg.streaming));
      const errText =
        error.code === "openrouter_unconfigured" || error.status === 503
          ? t("chat_ai_unconfigured")
          : t("chat_ai_error");
      setMessages((prev) => [...prev, { role: "bot", text: errText }]);
    }
  };

  const handleMic = () => {
    if (!speechSupported) return;
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = lang === "zh" ? "zh-CN" : "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      sendMessage(transcript);
    };
    recognitionRef.current = recognition;
    recognition.start();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/40 px-4 py-6"
      onClick={onClose}
    >
      <div
        className="riso-card w-full max-w-md bg-card-white rounded-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-soft bg-riso-yellow/30">
          <div className="flex items-center gap-2">
            <img src={pandaAvatar} alt={t("stylist_name")} className="w-9 h-9 rounded-full object-cover" />
            <div>
              <p className="font-youyuan font-semibold text-sm text-text-primary">{t("stylist_name")}</p>
              <p className="text-xs text-text-secondary">{t("stylist_title")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {synthSupported && (
              <button
                type="button"
                onClick={() => setVoiceOn((v) => !v)}
                title={voiceOn ? t("voice_reply_on") : t("voice_reply_off")}
                className="w-8 h-8 rounded-full flex items-center justify-center border border-border-soft hover:border-brand transition-colors"
              >
                {voiceOn ? "🔊" : "🔈"}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t("close")}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-border-soft hover:border-brand transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`msg-enter max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                msg.role === "user"
                  ? "self-end bg-brand text-white"
                  : "self-start bg-bg-base text-text-primary border border-border-soft"
              }`}
            >
              {msg.text}
              {msg.streaming && (
                <span className="inline-block w-0.5 h-4 ml-0.5 bg-brand animate-pulse align-text-bottom" aria-hidden="true" />
              )}
            </div>
          ))}
          {thinking && (
            <div
              role="status"
              aria-label={t("stylist_thinking")}
              className="msg-enter self-start bg-bg-base border border-border-soft text-text-secondary text-sm px-3 py-2 rounded-xl flex items-center gap-2"
            >
              <span className="ink-dots" aria-hidden="true"><span /><span /><span /></span>
              {t("stylist_thinking")}
            </div>
          )}
        </div>

        <div className="px-4 py-2 flex gap-2 overflow-x-auto">
          {(quickReplies[lang] || quickReplies.zh).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              className="btn-press flex-shrink-0 text-xs px-3 py-1 rounded-full border border-border-soft text-text-secondary hover:border-brand hover:text-brand transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="px-4 py-3 border-t border-border-soft flex items-center gap-2">
          <button
            type="button"
            onClick={handleMic}
            disabled={!speechSupported}
            title={speechSupported ? t("mic_listening") : t("mic_unsupported")}
            className={`btn-press w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center text-white transition-colors ${
              listening ? "bg-riso-pink animate-pulse" : "bg-brand hover:bg-brand-hover"
            } ${!speechSupported ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            🎙
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder={t("chat_placeholder")}
            className="flex-1 border border-border-soft rounded-full px-4 py-2 text-sm focus:outline-none focus:border-brand"
          />
          <button
            type="button"
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            className="btn-press bg-brand hover:bg-brand-hover text-white rounded-full px-4 py-2 text-sm flex-shrink-0"
          >
            {t("chat_send")}
          </button>
        </div>
      </div>
    </div>
  );
}
