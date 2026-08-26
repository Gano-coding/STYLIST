import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import {
  getStylistReply,
  quickReplies,
  photoAskReplies,
  photoTaggedReply,
  photoNoTagReplies,
  isSkipTag,
  parseTagReply
} from "../utils/stylistAgent";
import { DuduSpeaker } from "../utils/voice";
import { compressImage } from "../utils/image";
import { saveLookbookItem, updateLookbookItem } from "../utils/lookbookGenerator";
import SimilarTaSection from "./SimilarTaSection";
import pandaAvatar from "../assets/panda-avatar.webp";

function getSpeechRecognitionCtor() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

/**
 * 嘟嘟对话窗。
 * variant="modal"：悬浮弹窗（首页）；variant="embedded"：页内嵌入（穿搭库）。
 * 发图即存入穿搭库，随后嘟嘟会问风格标签，用户下一条文字回复自动转为标签。
 * 语音模式（点麦克风进入）：聆听 → 思考 → 开口 → 自动继续聆听的连续对话，
 * 嘟嘟说话时点麦克风或头像可打断并立刻接话，交互对齐豆包语音通话。
 */
export default function StylistChat({ open, onClose, variant = "modal", onSaveItem, onUpdateItem }) {
  const { t, lang } = useApp();
  const embedded = variant === "embedded";
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [interim, setInterim] = useState("");
  const [voiceOn, setVoiceOn] = useState(true);
  const [showSimilar, setShowSimilar] = useState(false);
  const [similarOpened, setSimilarOpened] = useState(false);
  const recognitionRef = useRef(null);
  const recognitionActiveRef = useRef(false);
  const listRef = useRef(null);
  const fileInputRef = useRef(null);
  const pendingTagIdRef = useRef(null);
  // 回调里要读最新值，全部走 ref 镜像
  const voiceModeRef = useRef(false);
  const speakingRef = useRef(false);
  const thinkingRef = useRef(false);
  const voiceOnRef = useRef(true);
  const sendMessageRef = useRef(null);
  const speakerRef = useRef(null);

  const SpeechRecognitionCtor = getSpeechRecognitionCtor();
  const speechSupported = !!SpeechRecognitionCtor;

  const setThinkingState = (v) => {
    thinkingRef.current = v;
    setThinking(v);
  };

  const setVoiceOnState = (v) => {
    voiceOnRef.current = v;
    setVoiceOn(v);
  };

  /** 嘟嘟说完一拍后再开麦，节奏更像真人对话 */
  const relistenSoon = () => {
    setTimeout(() => {
      if (voiceModeRef.current && !speakerRef.current?.speaking && !thinkingRef.current) {
        startListening();
      }
    }, 120);
  };

  if (!speakerRef.current) {
    speakerRef.current = new DuduSpeaker({
      onSpeakingChange: (v) => {
        speakingRef.current = v;
        setSpeaking(v);
        if (!v) relistenSoon();
      }
    });
  }

  useEffect(() => {
    if ((open || embedded) && messages.length === 0) {
      setMessages([{ role: "bot", text: t("stylist_greeting") }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, embedded]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, thinking, interim]);

  /** 退出语音模式：先关标志位再停声音，避免回调又把麦克风打开 */
  const exitVoiceMode = () => {
    voiceModeRef.current = false;
    setVoiceMode(false);
    setInterim("");
    try { recognitionRef.current?.abort(); } catch { /* 忽略 */ }
    speakerRef.current?.stop();
  };

  useEffect(() => {
    if (!open && !embedded) exitVoiceMode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, embedded]);

  useEffect(() => {
    return () => {
      voiceModeRef.current = false;
      try { recognitionRef.current?.abort(); } catch { /* 忽略 */ }
      speakerRef.current?.stop();
    };
  }, []);

  const startListening = () => {
    if (!speechSupported) return;
    // 已有一路识别在跑就别重开，避免 abort→onend→重开的自激循环
    if (recognitionActiveRef.current) return;
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = lang === "zh" ? "zh-CN" : "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else interimText += result[0].transcript;
      }
      setInterim(interimText);
      if (finalText.trim()) {
        setInterim("");
        sendMessageRef.current?.(finalText);
      }
    };
    recognition.onend = () => {
      recognitionActiveRef.current = false;
      setListening(false);
      setInterim("");
      // 一轮静音结束：语音模式下继续听，保持豆包式不间断对话
      if (voiceModeRef.current && !speakingRef.current && !thinkingRef.current) {
        startListening();
      }
    };
    recognition.onerror = (event) => {
      if (["not-allowed", "service-not-allowed", "audio-capture"].includes(event.error)) {
        exitVoiceMode();
      }
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
      recognitionActiveRef.current = true;
    } catch { /* 忽略 */ }
  };

  /** 发消息时停掉识别：避免嘟嘟的声音被自己的麦克风回收（自激） */
  const haltRecognition = () => {
    try { recognitionRef.current?.abort(); } catch { /* 忽略 */ }
    setListening(false);
    setInterim("");
  };

  const enterVoiceMode = () => {
    voiceModeRef.current = true;
    setVoiceMode(true);
    setVoiceOnState(true);
    speakerRef.current.stop();
    startListening();
  };

  const pushBot = (text) => {
    setMessages((prev) => [...prev, { role: "bot", text }]);
    if (voiceOnRef.current) speakerRef.current.speak(text, lang);
  };

  /** 上一条是图片、等待标签时，把这条文字回复当标签处理 */
  const handleTagAnswer = async (text) => {
    const itemId = pendingTagIdRef.current;
    pendingTagIdRef.current = null;
    setThinkingState(true);
    if (isSkipTag(text)) {
      setThinkingState(false);
      pushBot(photoNoTagReplies[lang] || photoNoTagReplies.zh);
      return;
    }
    const tags = parseTagReply(text);
    if (tags.length === 0) {
      setThinkingState(false);
      pushBot(photoNoTagReplies[lang] || photoNoTagReplies.zh);
      return;
    }
    const updated = await updateLookbookItem(itemId, { tags });
    if (updated) onUpdateItem?.(updated);
    setThinkingState(false);
    pushBot(photoTaggedReply(tags, lang));
  };

  const sendMessage = async (text) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    haltRecognition();
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    if (pendingTagIdRef.current) {
      await handleTagAnswer(trimmed);
      return;
    }
    setThinkingState(true);
    const reply = await getStylistReply(trimmed, lang, messages);
    setThinkingState(false);
    pushBot(reply);
  };
  sendMessageRef.current = sendMessage;

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    let dataUrl;
    try {
      dataUrl = await compressImage(file);
    } catch {
      return;
    }
    setMessages((prev) => [...prev, { role: "user", image: dataUrl }]);
    setThinkingState(true);
    const item = {
      id: `dudu_${Date.now().toString(36)}`,
      image: dataUrl,
      link: null,
      tags: [],
      createdAt: Date.now()
    };
    await saveLookbookItem(item);
    onSaveItem?.(item);
    pendingTagIdRef.current = item.id;
    setThinkingState(false);
    pushBot(photoAskReplies[lang] || photoAskReplies.zh);
  };

  /** 麦克风：说话中=打断并接话；否则开关语音通话 */
  const handleMic = () => {
    if (!speechSupported) return;
    if (speakingRef.current) {
      if (voiceModeRef.current) speakerRef.current.stop(); // 停下后回调自动恢复聆听
      else enterVoiceMode();
      return;
    }
    if (voiceModeRef.current) exitVoiceMode();
    else enterVoiceMode();
  };

  /** 点头像：打断嘟嘟（语音模式下会自动重新聆听） */
  const handleAvatarTap = () => {
    if (speakingRef.current) speakerRef.current.stop();
  };

  const toggleVoiceOn = () => {
    const next = !voiceOnRef.current;
    setVoiceOnState(next);
    if (!next) speakerRef.current.stop();
  };

  if (!open && !embedded) return null;

  const statusText = speaking
    ? t("dudu_speaking")
    : listening
      ? t("stylist_listening")
      : thinking
        ? t("stylist_thinking")
        : t("stylist_title");

  const chatBody = (
    <>
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-soft bg-riso-yellow/30">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAvatarTap}
            disabled={!speaking}
            title={speaking ? t("tap_to_interrupt") : undefined}
            className={`rounded-full flex-shrink-0 ${speaking ? "avatar-speaking cursor-pointer" : "cursor-default"}`}
          >
            <img src={pandaAvatar} alt={t("stylist_name")} className="w-9 h-9 rounded-full object-cover" />
          </button>
          <div>
            <p className="font-youyuan font-semibold text-sm text-text-primary">{t("stylist_name")}</p>
            <p className="text-xs text-text-secondary flex items-center gap-1.5" aria-live="polite">
              {speaking && (
                <span className="voice-bars" aria-hidden="true"><span /><span /><span /></span>
              )}
              {statusText}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleVoiceOn}
            title={voiceOn ? t("voice_reply_on") : t("voice_reply_off")}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-border-soft hover:border-brand transition-colors"
          >
            {voiceOn ? "🔊" : "🔈"}
          </button>
          {!embedded && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t("close")}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-border-soft hover:border-brand transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 下拉菜单：看看和你最相似的TA在穿什么 */}
      <div className="border-b border-border-soft">
        <button
          type="button"
          onClick={() => {
            setShowSimilar((v) => !v);
            setSimilarOpened(true);
          }}
          aria-expanded={showSimilar}
          className="btn-press w-full flex items-center justify-between px-4 py-2 text-xs text-text-secondary hover:text-brand transition-colors"
        >
          <span>{t("similar_ta_title")}</span>
          <svg
            viewBox="0 0 12 12"
            className={`w-3 h-3 transition-transform duration-200 ${showSimilar ? "rotate-180" : ""}`}
            aria-hidden="true"
          >
            <path d="M2 4 L6 8 L10 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {similarOpened && (
          <div className={`max-h-80 overflow-y-auto px-3 pb-3 ${showSimilar ? "" : "hidden"}`}>
            {/* 首次展开才挂载（数据按需加载），收起仅隐藏以保留 Tab 状态 */}
            <SimilarTaSection compact />
          </div>
        )}
      </div>

      <div
        ref={listRef}
        className={`overflow-y-auto px-4 py-3 flex flex-col gap-3 ${embedded ? "h-72" : "flex-1"}`}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`msg-enter max-w-[80%] rounded-xl text-sm ${
              msg.role === "user"
                ? "self-end bg-brand text-white"
                : "self-start bg-bg-base text-text-primary border border-border-soft"
            } ${msg.image ? "p-1.5" : "px-3 py-2"}`}
          >
            {msg.image ? <img src={msg.image} alt="" className="max-h-44 rounded-lg object-cover" /> : msg.text}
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

      {/* 语音通话状态条：实时字幕 / 提示 */}
      {voiceMode && (
        <div className="px-4 pb-1 flex items-center gap-2 text-xs text-text-secondary" aria-live="polite">
          <span
            className={`w-2 h-2 flex-shrink-0 rounded-full ${
              speaking ? "bg-riso-blue" : listening ? "bg-riso-pink animate-pulse" : "bg-text-secondary/40"
            }`}
          />
          <span className="truncate">
            {interim || (speaking ? t("tap_to_interrupt") : listening ? t("mic_listening") : t("stylist_thinking"))}
          </span>
        </div>
      )}

      <div className="px-4 py-3 border-t border-border-soft flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png"
          className="hidden"
          onChange={handlePhotoChange}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title={t("chat_send_photo")}
          aria-label={t("chat_send_photo")}
          className="btn-press w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center text-white bg-accent hover:bg-accent/90 transition-colors"
        >
          📷
        </button>
        <button
          type="button"
          onClick={handleMic}
          disabled={!speechSupported}
          title={!speechSupported ? t("mic_unsupported") : speaking ? t("tap_to_interrupt") : voiceMode ? t("voice_call_end") : t("voice_call_start")}
          aria-label={!speechSupported ? t("mic_unsupported") : speaking ? t("tap_to_interrupt") : voiceMode ? t("voice_call_end") : t("voice_call_start")}
          className={`btn-press w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center text-white transition-colors ${
            voiceMode ? "mic-live bg-riso-pink" : "bg-brand hover:bg-brand-hover"
          } ${!speechSupported ? "opacity-40 cursor-not-allowed" : ""}`}
        >
          {voiceMode ? "📞" : "🎙"}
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
    </>
  );

  if (embedded) {
    return <div className="bg-card-white flex flex-col">{chatBody}</div>;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/40 px-4 py-6"
      onClick={onClose}
    >
      <div
        className="riso-card w-full max-w-md bg-card-white rounded-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {chatBody}
      </div>
    </div>
  );
}
