
import { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Send, Sparkles, User, Loader2, Trash2, Plus,
  MessageSquare, PanelLeft, Download, Search, Pencil,
  Check, X, Pin, PinOff, Folder, Copy, RotateCcw,
  Globe, Mic, MicOff, Volume2, VolumeX, Brain,
  ChevronRight, Square, Menu, MoreHorizontal,
  BookmarkPlus,
} from "lucide-react";

const API_BASE = "https://gignova-ai.onrender.com";
const CHAT_STORAGE_KEY = "gignova_chats_v1";
const FOLDER_STORAGE_KEY = "gignova_folders_v1";

const createChat = () => ({
  id: crypto.randomUUID(),
  title: "New Chat",
  messages: [],
  pinned: false,
  folder: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const getMessageText = (data) => {
  if (typeof data === "string") return data;
  return (
    data?.reply ||
    data?.response ||
    data?.message ||
    data?.answer ||
    data?.content ||
    ""
  );
};

const emptyMemory = () => ({
  user_profile: {},
  preferences: [],
  important_facts: [],
  projects: [],
  goals: [],
  coding_preferences: [],
});

const normalizeMemory = (data) => {
  const memory = data?.memory || data || {};

  return {
    user_profile: memory.user_profile || {},
    preferences: Array.isArray(memory.preferences) ? memory.preferences : [],
    important_facts: Array.isArray(memory.important_facts)
      ? memory.important_facts : [],
    projects: Array.isArray(memory.projects) ? memory.projects : [],
    goals: Array.isArray(memory.goals) ? memory.goals : [],
    coding_preferences: Array.isArray(memory.coding_preferences)
      ? memory.coding_preferences : [],
  };
};

export default function AIAssistant({ sendChatMessage }) {
  const [chats, setChats] = useState(() => {
    const stored = readStorage(CHAT_STORAGE_KEY, []);
    return Array.isArray(stored) && stored.length ? stored : [createChat()];
  });

  const [folders, setFolders] = useState(() =>
    readStorage(FOLDER_STORAGE_KEY, ["Projects", "Personal", "Study"])
  );

  const [activeChatId, setActiveChatId] = useState(() => {
    const stored = readStorage(CHAT_STORAGE_KEY, []);
    return stored?.[0]?.id || null;
  });

  const [input, setInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const [memoryEnabled, setMemoryEnabled] = useState(true);

  const [memoryModalOpen, setMemoryModalOpen] = useState(false);
  const [memoryData, setMemoryData] = useState(emptyMemory());
  const [memorySearch, setMemorySearch] = useState("");
  const [memoryCategory, setMemoryCategory] = useState("all");
  const [newMemory, setNewMemory] = useState("");
  const [editingMemory, setEditingMemory] = useState(null);
  const [editingText, setEditingText] = useState("");

  const [renamingChatId, setRenamingChatId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [folderMenuChatId, setFolderMenuChatId] = useState(null);
  const [newFolderName, setNewFolderName] = useState("");

  const [voiceInputActive, setVoiceInputActive] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const abortControllerRef = useRef(null);

  const recognitionRef = useRef(null);
  const activeChatIdRef = useRef(activeChatId);
  const loadingRef = useRef(false);

  // Voice-specific refs
  const recognitionActiveRef = useRef(false);
  const recognitionFinalTextRef = useRef("");
  const speechUtteranceRef = useRef(null);
  const speechEnabledRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    activeChatIdRef.current = activeChatId;
  }, [activeChatId]);

  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  useEffect(() => {
    speechEnabledRef.current = voiceOutputEnabled;

    if (!voiceOutputEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      speechUtteranceRef.current = null;
    }
  }, [voiceOutputEnabled]);

  useEffect(() => {
    return () => {
      mountedRef.current = false;

      try {
        recognitionRef.current?.abort();
      } catch {}

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) || chats[0];

  const messages = activeChat?.messages || [];

  // ---------------------------------------------------------
  // STORAGE
  // ---------------------------------------------------------

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chats));
    } catch {
      setError("Chat storage is full. Export or delete old chats.");
    }
  }, [chats]);

  useEffect(() => {
    try {
      localStorage.setItem(FOLDER_STORAGE_KEY, JSON.stringify(folders));
    } catch {
      setError("Unable to save folders.");
    }
  }, [folders]);

  useEffect(() => {
    if (!activeChatId && chats.length) {
      setActiveChatId(chats[0].id);
    }
  }, [activeChatId, chats]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  const updateChatById = useCallback((chatId, callback) => {
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === chatId
          ? {
              ...callback(chat),
              updatedAt: new Date().toISOString(),
            }
          : chat
      )
    );
  }, []);

  const updateActiveChat = useCallback(
    (callback) => updateChatById(activeChatIdRef.current, callback),
    [updateChatById]
  );

  // ---------------------------------------------------------
  // CHAT MANAGEMENT
  // ---------------------------------------------------------

  const createNewChat = () => {
    const chat = createChat();
    setChats((previous) => [chat, ...previous]);
    setActiveChatId(chat.id);
    activeChatIdRef.current = chat.id;
    setInput("");
    setError("");
  };

  const deleteChat = (chatId) => {
    const updated = chats.filter((chat) => chat.id !== chatId);

    if (!updated.length) {
      const newChat = createChat();
      setChats([newChat]);
      setActiveChatId(newChat.id);
      activeChatIdRef.current = newChat.id;
      return;
    }

    setChats(updated);

    if (activeChatId === chatId) {
      setActiveChatId(updated[0].id);
      activeChatIdRef.current = updated[0].id;
    }
  };

  const clearCurrentChat = () => {
    if (!activeChat) return;

    updateChatById(activeChat.id, (chat) => ({
      ...chat,
      messages: [],
      title: "New Chat",
    }));

    setError("");
  };

  const togglePin = (chatId) => {
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === chatId ? { ...chat, pinned: !chat.pinned } : chat
      )
    );
  };

  const startRename = (chat) => {
    setRenamingChatId(chat.id);
    setRenameValue(chat.title);
  };

  const saveRename = () => {
    if (!renameValue.trim()) {
      setRenamingChatId(null);
      return;
    }

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === renamingChatId
          ? { ...chat, title: renameValue.trim() }
          : chat
      )
    );

    setRenamingChatId(null);
    setRenameValue("");
  };

  const exportChat = (chat) => {
    const content = chat.messages
      .map(
        (message) =>
          `${message.role === "user" ? "You" : "GIGNOVA AI"}:\n${message.content}`
      )
      .join("\n\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${(chat.title || "GIGNOVA Chat").replace(/[\\/:*?"<>|]/g, "_")}.txt`;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      setError("Copy failed. Please copy manually.");
    }
  };

  const addFolder = () => {
    const name = newFolderName.trim();

    if (!name || folders.includes(name)) return;

    setFolders((previous) => [...previous, name]);
    setNewFolderName("");
  };

  const assignFolder = (chatId, folderName) => {
    setChats((previous) =>
      previous.map((chat) =>
        chat.id === chatId
          ? { ...chat, folder: folderName || null }
          : chat
      )
    );

    setFolderMenuChatId(null);
  };

  // ---------------------------------------------------------
  // MEMORY API
  // ---------------------------------------------------------

  const fetchMemory = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/memory`);

      if (!response.ok) throw new Error("Memory API failed");

      const data = await response.json();

      setMemoryData(normalizeMemory(data));

      if (typeof data.memory_enabled === "boolean") {
        setMemoryEnabled(data.memory_enabled);
      }
    } catch {
      setError("Memory load failed. Check backend connection.");
    }
  };

  const saveMemory = async (updatedMemory) => {
    try {
      const response = await fetch(`${API_BASE}/api/memory`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memory: updatedMemory,
          memory_enabled: memoryEnabled,
        }),
      });

      if (!response.ok) throw new Error("Memory save failed");

      const data = await response.json().catch(() => null);

      setMemoryData(normalizeMemory(data?.memory || updatedMemory));
      return true;
    } catch {
      setError("Unable to save memory. Check backend connection.");
      return false;
    }
  };

  const toggleMemory = async () => {
    const nextValue = !memoryEnabled;

    try {
      const response = await fetch(`${API_BASE}/api/memory/toggle`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: nextValue }),
      });

      if (!response.ok) throw new Error("Toggle failed");

      setMemoryEnabled(nextValue);
    } catch {
      setError("Memory toggle failed. Check backend connection.");
    }
  };

  const addMemory = async () => {
    const value = newMemory.trim();
    if (!value) return;

    const category =
      memoryCategory === "all" ? "important_facts" : memoryCategory;

    const updatedMemory = {
      ...memoryData,
      [category]: [
        ...(memoryData[category] || []),
        {
          id: crypto.randomUUID(),
          content: value,
          text: value,
          created_at: new Date().toISOString(),
        },
      ],
    };

    const saved = await saveMemory(updatedMemory);

    if (saved) setNewMemory("");
  };

  const deleteMemoryItem = async (category, index) => {
    const updatedMemory = {
      ...memoryData,
      [category]: (memoryData[category] || []).filter(
        (_, itemIndex) => itemIndex !== index
      ),
    };

    await saveMemory(updatedMemory);
  };

  const startMemoryEdit = (category, index, item) => {
    const text =
      typeof item === "string" ? item : item?.content || item?.text || "";

    setEditingMemory({ category, index });
    setEditingText(text);
  };

  const saveMemoryEdit = async () => {
    if (!editingMemory || !editingText.trim()) return;

    const { category, index } = editingMemory;

    const updatedMemory = {
      ...memoryData,
      [category]: (memoryData[category] || []).map((item, itemIndex) => {
        if (itemIndex !== index) return item;

        if (typeof item === "string") return editingText.trim();

        return {
          ...item,
          content: editingText.trim(),
          text: editingText.trim(),
        };
      }),
    };

    const saved = await saveMemory(updatedMemory);

    if (saved) {
      setEditingMemory(null);
      setEditingText("");
    }
  };

  const clearMemory = async () => {
    const confirmed = window.confirm(
      "Clear all saved memories? This cannot be undone."
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_BASE}/api/memory`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Memory clear failed");

      setMemoryData(emptyMemory());
      setError("");
    } catch {
      setError("Unable to clear memory.");
    }
  };

  // ---------------------------------------------------------
  // VOICE INPUT - FIXED
  // ---------------------------------------------------------

  const stopVoiceInput = () => {
    recognitionActiveRef.current = false;

    try {
      recognitionRef.current?.stop();
    } catch {}

    setVoiceInputActive(false);
  };

  const toggleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Voice input is not supported. Please use the latest Google Chrome browser."
      );
      return;
    }

    if (recognitionActiveRef.current) {
      stopVoiceInput();
      return;
    }

    setError("");

    // Remove any previous recognition session.
    try {
      recognitionRef.current?.abort();
    } catch {}

    // Keep a fresh transcript for each microphone session.
    recognitionFinalTextRef.current = "";

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;

    // IMPORTANT: Only final results are processed.
    // This prevents interim speech from being added repeatedly.
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      recognitionActiveRef.current = true;
      setVoiceInputActive(true);
      setError("");
    };

    recognition.onresult = (event) => {
      if (!event.results || event.results.length === 0) return;

      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];

        if (result.isFinal && result[0]?.transcript) {
          finalTranscript += result[0].transcript;
        }
      }

      finalTranscript = finalTranscript.trim();

      if (!finalTranscript) return;

      // Store only the final transcript.
      recognitionFinalTextRef.current = finalTranscript;

      // Add the recognized sentence exactly once.
      setInput((previous) => {
        const existing = previous.trim();

        if (!existing) return finalTranscript;

        return `${existing} ${finalTranscript}`;
      });
    };

    recognition.onerror = (event) => {
      recognitionActiveRef.current = false;
      setVoiceInputActive(false);

      const errorMessages = {
        "not-allowed":
          "Microphone permission denied. Allow microphone access in Chrome settings.",
        "service-not-allowed":
          "Speech recognition service is blocked by the browser.",
        "no-speech":
          "No speech detected. Please try speaking again.",
        network:
          "Speech recognition network error. Check your internet connection and try again.",
        "audio-capture":
          "Microphone not detected. Check your microphone connection.",
        aborted: "",
      };

      const message =
        errorMessages[event.error] ||
        "Voice recognition failed. Please try again.";

      if (message) setError(message);
    };

    recognition.onend = () => {
      recognitionActiveRef.current = false;
      setVoiceInputActive(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (err) {
      recognitionActiveRef.current = false;
      setVoiceInputActive(false);
      recognitionRef.current = null;

      setError(
        err.name === "InvalidStateError"
          ? "Microphone is already running. Please try again."
          : "Unable to start microphone. Check browser permissions."
      );
    }
  };

  // ---------------------------------------------------------
  // VOICE OUTPUT - IMPROVED
  // ---------------------------------------------------------

  const speakText = (text) => {
    if (!text || !text.trim()) return;

    if (!("speechSynthesis" in window)) {
      setError("Voice output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const cleanedText = text
      .replace(/```[\s\S]*?```/g, " Code block ")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[#*_~]/g, "")
      .replace(/<[^>]*>/g, "")
      .trim();

    if (!cleanedText) return;

    const utterance = new SpeechSynthesisUtterance(cleanedText);

    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setError("");
    };

    utterance.onerror = (event) => {
      if (event.error !== "canceled" && event.error !== "interrupted") {
        setError("Unable to play voice. Check your browser audio settings.");
      }
    };

    utterance.onend = () => {
      speechUtteranceRef.current = null;
    };

    speechUtteranceRef.current = utterance;

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      setError("Unable to start voice output.");
    }
  };

  const stopVoiceOutput = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    speechUtteranceRef.current = null;
  };

  // ---------------------------------------------------------
  // STREAMING RESPONSE (SSE)
  // ---------------------------------------------------------

  const readSSEStream = async (response, onText) => {
    if (!response.body) {
      throw new Error("Streaming response is not supported.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let completeText = "";

    const processEvent = (rawEvent) => {
      const lines = rawEvent.split("\n");

      const dataLines = lines
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trim());

      if (!dataLines.length) return;

      const dataString = dataLines.join("\n");

      if (dataString === "[DONE]") return;

      let payload;

      try {
        payload = JSON.parse(dataString);
      } catch {
        completeText += dataString;
        onText(completeText);
        return;
      }

      if (payload.error) throw new Error(payload.error);

      const type = payload.type || payload.event || "";

      if (
        type === "done" ||
        type === "complete" ||
        type === "metadata"
      ) return;

      let chunk =
        payload.content ??
        payload.delta ??
        payload.token ??
        payload.text ??
        payload.reply ??
        "";

      if (payload.choices?.[0]?.delta?.content) {
        chunk = payload.choices[0].delta.content;
      }

      if (typeof chunk === "string" && chunk) {
        completeText += chunk;
        onText(completeText);
      }
    };

    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split(/\r?\n\r?\n/);
      buffer = events.pop() || "";

      for (const event of events) {
        processEvent(event);
      }
    }

    buffer += decoder.decode();

    if (buffer.trim()) processEvent(buffer);

    return completeText;
  };

  // ---------------------------------------------------------
  // SEND MESSAGE
  // ---------------------------------------------------------

  const sendMessage = async (customMessage = null) => {
    const message = (customMessage ?? input).trim();

    if (!message || loadingRef.current) return;

    const targetChatId = activeChatIdRef.current;
    const targetChat =
      chats.find((chat) => chat.id === targetChatId) || activeChat;

    if (!targetChat) return;

    setInput("");
    setError("");
    setLoading(true);
    loadingRef.current = true;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
      createdAt: new Date().toISOString(),
    };

    const assistantMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
      sources: [],
    };

    const previousMessages = targetChat.messages || [];
    const updatedMessages = [...previousMessages, userMessage];

    updateChatById(targetChatId, (chat) => ({
      ...chat,
      messages: [...chat.messages, userMessage, assistantMessage],
      title:
        chat.messages.length === 0
          ? message.slice(0, 40)
          : chat.title,
    }));

    const updateAssistant = (content, sources = []) => {
      updateChatById(targetChatId, (chat) => ({
        ...chat,
        messages: chat.messages.map((item) =>
          item.id === assistantMessage.id
            ? { ...item, content, sources }
            : item
        ),
      }));
    };

    try {
      const controller = new AbortController();
      abortControllerRef.current = controller;

      let reply = "";
      let sources = [];

      if (typeof sendChatMessage === "function") {
        const result = await sendChatMessage(
          message,
          updatedMessages,
          {
            web_search: webSearchEnabled,
            memory_enabled: memoryEnabled,
            signal: controller.signal,
          }
        );

        reply = getMessageText(result);
        sources = result?.sources || [];

        updateAssistant(reply, sources);
      } else {
        const response = await fetch(`${API_BASE}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            message,
            history: updatedMessages,
            web_search: webSearchEnabled,
            memory_enabled: memoryEnabled,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);

          throw new Error(
            errorData?.error ||
            errorData?.message ||
            `Backend error: ${response.status}`
          );
        }

        const contentType = response.headers.get("content-type") || "";

        if (contentType.includes("text/event-stream")) {
          reply = await readSSEStream(response, (currentText) => {
            updateAssistant(currentText);
          });
        } else {
          const data = await response.json();
          reply = getMessageText(data);
          sources = data?.sources || [];
        }

        updateAssistant(reply, sources);
      }

      if (speechEnabledRef.current && reply) {
        speakText(reply);
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Something went wrong.");

        updateAssistant(
          "Sorry, I couldn't generate a response. Please check your backend connection and try again."
        );
      }
    } finally {
      setLoading(false);
      loadingRef.current = false;
      abortControllerRef.current = null;
    }
  };

  const stopGeneration = () => {
    abortControllerRef.current?.abort();
    setLoading(false);
    loadingRef.current = false;
  };

  const regenerateResponse = async () => {
    if (loadingRef.current || messages.length < 2) return;

    const lastUserMessage = [...messages]
      .reverse()
      .find((message) => message.role === "user");

    if (!lastUserMessage) return;

    const chatId = activeChatIdRef.current;

    updateChatById(chatId, (chat) => {
      const lastAssistantIndex = [...chat.messages]
        .map((item, index) => ({ item, index }))
        .reverse()
        .find(({ item }) => item.role === "assistant");

      if (!lastAssistantIndex) return chat;

      return {
        ...chat,
        messages: chat.messages.filter(
          (_, index) => index !== lastAssistantIndex.index
        ),
      };
    });

    await sendMessage(lastUserMessage.content);
  };

  // ---------------------------------------------------------
  // FILTERS
  // ---------------------------------------------------------

  const filteredChats = chats
    .filter((chat) =>
      chat.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

  const getMemoryItemText = (item) =>
    typeof item === "string" ? item : item?.content || item?.text || "";

  const memoryCategories = [
    { key: "preferences", label: "Preferences" },
    { key: "important_facts", label: "Important Facts" },
    { key: "projects", label: "Projects" },
    { key: "goals", label: "Goals" },
    { key: "coding_preferences", label: "Coding Preferences" },
  ];

  const visibleMemoryItems = memoryCategories
    .filter(
      (category) =>
        memoryCategory === "all" || memoryCategory === category.key
    )
    .flatMap((category) =>
      (memoryData[category.key] || []).map((item, index) => ({
        category: category.key,
        categoryLabel: category.label,
        item,
        index,
        text: getMemoryItemText(item),
      }))
    )
    .filter((item) =>
      item.text.toLowerCase().includes(memorySearch.toLowerCase())
    );

  // ---------------------------------------------------------
  // UI
  // ---------------------------------------------------------

  return (
    <div className="gignova-app">
      <style>{`
        * { box-sizing:border-box; }

        .gignova-app {
          display:flex;height:100vh;width:100%;overflow:hidden;
          background:#09090f;color:#f4f4f8;
          font-family:Inter,system-ui,-apple-system,sans-serif;
        }
        .gignova-sidebar {
          width:280px;min-width:280px;background:#101019;
          border-right:1px solid #272735;display:flex;flex-direction:column;
        }
        .gignova-sidebar-header {
          padding:18px;display:flex;align-items:center;
          justify-content:space-between;gap:10px;
        }
        .gignova-brand {
          display:flex;align-items:center;gap:10px;
          font-size:18px;font-weight:800;letter-spacing:-.5px;
        }
        .gignova-brand-icon {
          display:flex;align-items:center;justify-content:center;
          width:34px;height:34px;border-radius:11px;
          background:linear-gradient(135deg,#7c3aed,#4f46e5);
        }
        .gignova-new-chat {
          margin:0 12px 12px;padding:11px 13px;border:1px solid #39334d;
          border-radius:10px;background:#1c1928;color:#e9ddff;
          display:flex;align-items:center;gap:10px;cursor:pointer;font-weight:600;
        }
        .gignova-new-chat:hover { background:#29213d;border-color:#7c3aed; }
        .gignova-search { margin:0 12px 12px;position:relative; }
        .gignova-search input {
          width:100%;background:#171722;border:1px solid #292938;
          border-radius:9px;padding:10px 12px 10px 36px;color:#eee;outline:none;
        }
        .gignova-search-icon { position:absolute;left:11px;top:11px;color:#77778a; }
        .gignova-sidebar-section {
          padding:9px 14px;color:#88889c;font-size:11px;font-weight:700;
          letter-spacing:1px;text-transform:uppercase;display:flex;
          justify-content:space-between;align-items:center;
        }
        .gignova-chat-list { flex:1;overflow-y:auto;padding:0 8px 10px; }
        .gignova-chat-item {
          display:flex;align-items:center;gap:8px;padding:9px 10px;
          margin:2px 0;border-radius:9px;cursor:pointer;color:#c6c6d4;
          transition:.15s;position:relative;
        }
        .gignova-chat-item:hover { background:#1b1b29; }
        .gignova-chat-item.active {
          background:#28213a;color:#fff;border:1px solid #43335f;
        }
        .gignova-chat-title {
          flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;
          white-space:nowrap;font-size:13px;
        }
        .gignova-chat-actions { display:flex;gap:2px;opacity:0; }
        .gignova-chat-item:hover .gignova-chat-actions { opacity:1; }
        .gignova-icon-button {
          border:none;background:transparent;color:#88889a;cursor:pointer;
          padding:5px;border-radius:6px;display:inline-flex;
          align-items:center;justify-content:center;
        }
        .gignova-icon-button:hover { color:#fff;background:#343344; }
        .gignova-folder {
          padding:8px 12px;color:#b3b3c2;display:flex;
          align-items:center;gap:8px;font-size:12px;
        }
        .gignova-sidebar-bottom { border-top:1px solid #272735;padding:12px; }
        .gignova-memory-button {
          display:flex;align-items:center;gap:10px;width:100%;padding:11px;
          background:#171722;border:1px solid #292938;border-radius:10px;
          color:#d4c6ff;cursor:pointer;text-align:left;
        }
        .gignova-memory-button:hover { border-color:#7c3aed; }
        .gignova-main {
          flex:1;display:flex;flex-direction:column;min-width:0;
          background:radial-gradient(ellipse at top center,#171026 0%,#09090f 45%);
        }
        .gignova-topbar {
          height:60px;min-height:60px;border-bottom:1px solid #242432;
          display:flex;align-items:center;justify-content:space-between;
          padding:0 20px;gap:12px;background:#0b0b12cc;
        }
        .gignova-topbar-title {
          display:flex;align-items:center;gap:10px;font-size:14px;font-weight:700;
          min-width:0;overflow:hidden;
        }
        .gignova-topbar-title span {
          overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
        }
        .gignova-status {
          display:flex;align-items:center;gap:7px;font-size:11px;color:#9999ad;
        }
        .gignova-status-dot {
          width:7px;height:7px;background:#22c55e;border-radius:50%;
          box-shadow:0 0 10px #22c55e66;
        }
        .gignova-toolbar { display:flex;align-items:center;gap:7px; }
        .gignova-toolbar-button {
          border:1px solid #2b2b3a;background:#15151f;color:#b7b7c8;
          padding:7px 10px;border-radius:8px;cursor:pointer;
          display:flex;align-items:center;gap:6px;font-size:12px;
        }
        .gignova-toolbar-button:hover { color:#fff;border-color:#65518b; }
        .gignova-toolbar-button.enabled {
          color:#d9c7ff;background:#281b3c;border-color:#7c3aed;
        }
        .gignova-messages { flex:1;overflow-y:auto;padding:28px 20px; }
        .gignova-message-container {
          max-width:850px;width:100%;margin:0 auto 28px;
          display:flex;gap:13px;
        }
        .gignova-avatar {
          width:34px;height:34px;min-width:34px;border-radius:11px;
          display:flex;align-items:center;justify-content:center;
        }
        .gignova-avatar.ai { background:linear-gradient(135deg,#6d28d9,#4338ca);color:white; }
        .gignova-avatar.user { background:#252532;color:#c5c5d5; }
        .gignova-message-content {
          flex:1;min-width:0;line-height:1.75;font-size:14px;color:#e0e0e9;
          overflow-wrap:anywhere;
        }
        .gignova-message-role { font-size:12px;font-weight:800;color:#a5a5b9;margin:0 0 7px; }
        .gignova-message-content p { margin:7px 0 13px; }
        .gignova-message-content h1,.gignova-message-content h2,
        .gignova-message-content h3,.gignova-message-content h4 {
          color:#f5f2ff;margin:20px 0 10px;line-height:1.35;
        }
        .gignova-message-content h1 { font-size:23px; }
        .gignova-message-content h2 { font-size:20px; }
        .gignova-message-content h3 { font-size:17px; }
        .gignova-message-content ul,.gignova-message-content ol {
          padding-left:25px;margin:10px 0 16px;
        }
        .gignova-message-content li { margin:5px 0; }
        .gignova-message-content blockquote {
          border-left:3px solid #7c3aed;margin:12px 0;padding:5px 14px;
          color:#bcbcd0;background:#15121e;border-radius:0 8px 8px 0;
        }
        .gignova-message-content code {
          background:#242333;color:#d7c5ff;padding:2px 5px;border-radius:5px;
          font-family:Consolas,monospace;font-size:13px;
        }
        .gignova-code-block {
          background:#0d0d15;border:1px solid #2b2b3b;border-radius:10px;
          overflow:hidden;margin:12px 0;
        }
        .gignova-code-header {
          background:#181823;border-bottom:1px solid #292938;padding:7px 12px;
          color:#88889c;font-size:11px;display:flex;justify-content:space-between;
          align-items:center;
        }
        .gignova-code-block pre { padding:15px;margin:0;overflow-x:auto;line-height:1.6; }
        .gignova-code-block pre code { background:transparent;padding:0;color:#d8d8e8;white-space:pre; }
        .gignova-message-content table {
          width:100%;border-collapse:collapse;margin:15px 0;
          display:block;overflow-x:auto;
        }
        .gignova-message-content th,.gignova-message-content td {
          border:1px solid #343444;padding:9px 12px;text-align:left;
        }
        .gignova-message-content th { background:#1d1a2a;color:#e1d5ff; }
        .gignova-message-content a { color:#a78bfa; }
        .gignova-message-actions { display:flex;gap:4px;margin-top:9px;opacity:.65; }
        .gignova-message-actions:hover { opacity:1; }
        .gignova-sources {
          margin-top:12px;padding:12px;background:#14141e;
          border:1px solid #292938;border-radius:9px;
        }
        .gignova-sources-title { font-size:11px;font-weight:800;color:#a5a5b8;margin-bottom:7px; }
        .gignova-source-link {
          display:block;color:#a78bfa;font-size:12px;margin:5px 0;
          text-decoration:none;overflow-wrap:anywhere;
        }
        .gignova-source-link:hover { text-decoration:underline; }
        .gignova-welcome { max-width:720px;margin:8vh auto 0;text-align:center;padding:20px; }
        .gignova-welcome-logo {
          width:65px;height:65px;margin:0 auto 20px;border-radius:22px;
          display:flex;align-items:center;justify-content:center;
          background:linear-gradient(135deg,#7c3aed,#4338ca);
          box-shadow:0 0 50px #7c3aed30;
        }
        .gignova-welcome h1 {
          font-size:32px;letter-spacing:-1px;margin:0 0 10px;
          background:linear-gradient(90deg,#fff,#c4b5fd);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        }
        .gignova-welcome p { color:#89899e;font-size:14px;margin-bottom:28px; }
        .gignova-suggestions {
          display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
          gap:10px;text-align:left;
        }
        .gignova-suggestion {
          padding:15px;border:1px solid #292938;border-radius:12px;
          background:#14141e;cursor:pointer;color:#d0d0df;transition:.2s;
        }
        .gignova-suggestion:hover { border-color:#7c3aed;background:#1b1728; }
        .gignova-suggestion strong { display:block;font-size:13px;margin-bottom:5px;color:#e7ddff; }
        .gignova-suggestion span { font-size:12px;color:#88889b; }
        .gignova-input-area { padding:14px 20px 18px;background:linear-gradient(transparent,#09090f 25%); }
        .gignova-input-wrapper {
          max-width:850px;margin:0 auto;border:1px solid #343344;
          background:#15151f;border-radius:15px;padding:10px 12px;
          box-shadow:0 10px 35px #00000020;
        }
        .gignova-input-wrapper:focus-within { border-color:#6d28d9; }
        .gignova-input-wrapper textarea {
          width:100%;border:none;background:transparent;color:#f3f3fa;
          outline:none;resize:none;min-height:44px;max-height:180px;
          font-size:14px;line-height:1.6;padding:5px;font-family:inherit;
        }
        .gignova-input-wrapper textarea::placeholder { color:#77778b; }
        .gignova-input-controls {
          display:flex;justify-content:space-between;align-items:center;gap:8px;
        }
        .gignova-input-left,.gignova-input-right { display:flex;gap:6px;align-items:center; }
        .gignova-send-button,.gignova-stop-button {
          width:36px;height:36px;border-radius:10px;display:flex;
          align-items:center;justify-content:center;cursor:pointer;
        }
        .gignova-send-button { border:none;background:linear-gradient(135deg,#7c3aed,#4f46e5);color:white; }
        .gignova-send-button:disabled { opacity:.4;cursor:not-allowed; }
        .gignova-stop-button { border:1px solid #5c3541;background:#2a1720;color:#fda4af; }
        .gignova-footer-note { text-align:center;color:#666678;font-size:10px;margin-top:9px; }
        .gignova-error {
          max-width:850px;margin:0 auto 10px;padding:10px 13px;
          border:1px solid #7f1d1d;background:#2a1115;border-radius:8px;
          color:#fca5a5;font-size:12px;display:flex;justify-content:space-between;gap:10px;
        }
        .gignova-modal-overlay {
          position:fixed;inset:0;z-index:1000;background:#000000a8;
          backdrop-filter:blur(4px);display:flex;align-items:center;
          justify-content:center;padding:15px;
        }
        .gignova-modal {
          width:100%;max-width:700px;max-height:85vh;overflow-y:auto;
          border:1px solid #373346;background:#12121c;border-radius:16px;
          box-shadow:0 25px 80px #00000070;padding:20px;
        }
        .gignova-modal-header {
          display:flex;justify-content:space-between;align-items:center;
          margin-bottom:18px;gap:10px;
        }
        .gignova-modal-header h2 {
          font-size:18px;margin:0;display:flex;align-items:center;gap:10px;
        }
        .gignova-memory-toggle {
          display:flex;align-items:center;justify-content:space-between;
          padding:12px;background:#1a1926;border:1px solid #302b42;
          border-radius:10px;margin-bottom:15px;font-size:13px;
        }
        .gignova-memory-toggle input { accent-color:#7c3aed;width:17px;height:17px; }
        .gignova-memory-filter { display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap; }
        .gignova-memory-filter select,.gignova-memory-filter input,
        .gignova-memory-add input {
          background:#191923;border:1px solid #303040;color:#eee;
          border-radius:8px;padding:9px 11px;outline:none;min-width:0;
        }
        .gignova-memory-filter input { flex:1; }
        .gignova-memory-add { display:flex;gap:8px;margin:12px 0 15px; }
        .gignova-memory-add input { flex:1; }
        .gignova-small-primary {
          border:none;background:#6d28d9;color:white;border-radius:8px;
          padding:9px 12px;cursor:pointer;font-size:12px;font-weight:700;
          display:flex;align-items:center;gap:5px;
        }
        .gignova-small-primary:disabled { opacity:.4;cursor:not-allowed; }
        .gignova-memory-item {
          padding:12px;border:1px solid #292938;background:#171720;
          border-radius:10px;margin-bottom:8px;
        }
        .gignova-memory-item-top {
          display:flex;justify-content:space-between;gap:10px;align-items:flex-start;
        }
        .gignova-memory-category {
          color:#a78bfa;font-size:10px;font-weight:800;letter-spacing:.5px;
          text-transform:uppercase;margin-bottom:5px;
        }
        .gignova-memory-text { font-size:13px;color:#d4d4e0;overflow-wrap:anywhere; }
        .gignova-memory-actions { display:flex;gap:3px; }
        .gignova-memory-empty { color:#77778b;font-size:13px;padding:20px;text-align:center; }
        @media(max-width:800px) {
          .gignova-sidebar { width:240px;min-width:240px; }
          .gignova-toolbar-button span { display:none; }
          .gignova-message-container { gap:9px; }
          .gignova-welcome h1 { font-size:26px; }
        }
        @media(max-width:600px) {
          .gignova-sidebar {
            position:absolute;z-index:20;left:0;top:0;bottom:0;
            box-shadow:15px 0 50px #00000050;
          }
          .gignova-topbar { padding:0 10px; }
          .gignova-messages { padding:18px 10px; }
          .gignova-input-area { padding:10px; }
          .gignova-suggestions { grid-template-columns:1fr; }
          .gignova-welcome { margin-top:3vh; }
          .gignova-toolbar { gap:4px; }
          .gignova-toolbar-button { padding:7px; }
          .gignova-status { display:none; }
        }
      `}</style>

      {/* SIDEBAR */}
      {sidebarOpen && (
        <aside className="gignova-sidebar">
          <div className="gignova-sidebar-header">
            <div className="gignova-brand">
              <div className="gignova-brand-icon">
                <Sparkles size={19} />
              </div>
              <span>GIGNOVA AI</span>
            </div>

            <button
              className="gignova-icon-button"
              onClick={() => setSidebarOpen(false)}
              title="Close sidebar"
            >
              <PanelLeft size={18} />
            </button>
          </div>

          <button className="gignova-new-chat" onClick={createNewChat}>
            <Plus size={17} />
            New Chat
          </button>

          <div className="gignova-search">
            <Search size={15} className="gignova-search-icon" />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search conversations..."
            />
          </div>

          <div className="gignova-sidebar-section">
            <span>Folders</span>
            <Folder size={14} />
          </div>

          {folders.map((folder) => (
            <div className="gignova-folder" key={folder}>
              <Folder size={14} />
              <span>{folder}</span>
            </div>
          ))}

          <div style={{ padding: "5px 12px" }}>
            <div style={{ display: "flex", gap: 5 }}>
              <input
                value={newFolderName}
                onChange={(event) => setNewFolderName(event.target.value)}
                placeholder="New folder..."
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: "#171722",
                  border: "1px solid #292938",
                  borderRadius: 7,
                  color: "#ddd",
                  padding: 7,
                  fontSize: 11,
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") addFolder();
                }}
              />

              <button
                className="gignova-icon-button"
                onClick={addFolder}
                title="Add folder"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <div className="gignova-sidebar-section">
            <span>Chat History</span>
            <MessageSquare size={14} />
          </div>

          <div className="gignova-chat-list">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                className={`gignova-chat-item ${
                  chat.id === activeChatId ? "active" : ""
                }`}
                onClick={() => {
                  setActiveChatId(chat.id);
                  activeChatIdRef.current = chat.id;
                }}
              >
                {chat.pinned ? (
                  <Pin size={13} color="#a78bfa" />
                ) : (
                  <MessageSquare size={13} />
                )}

                {renamingChatId === chat.id ? (
                  <input
                    autoFocus
                    value={renameValue}
                    onChange={(event) => setRenameValue(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") saveRename();
                      if (event.key === "Escape") setRenamingChatId(null);
                    }}
                    onClick={(event) => event.stopPropagation()}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      background: "#15151f",
                      border: "1px solid #7c3aed",
                      borderRadius: 5,
                      color: "#fff",
                      padding: 4,
                    }}
                  />
                ) : (
                  <span className="gignova-chat-title">{chat.title}</span>
                )}

                <div className="gignova-chat-actions">
                  {renamingChatId === chat.id ? (
                    <>
                      <button
                        className="gignova-icon-button"
                        onClick={(event) => {
                          event.stopPropagation();
                          saveRename();
                        }}
                      >
                        <Check size={13} />
                      </button>

                      <button
                        className="gignova-icon-button"
                        onClick={(event) => {
                          event.stopPropagation();
                          setRenamingChatId(null);
                        }}
                      >
                        <X size={13} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="gignova-icon-button"
                        title={chat.pinned ? "Unpin chat" : "Pin chat"}
                        onClick={(event) => {
                          event.stopPropagation();
                          togglePin(chat.id);
                        }}
                      >
                        {chat.pinned ? <PinOff size={13} /> : <Pin size={13} />}
                      </button>

                      <button
                        className="gignova-icon-button"
                        title="Rename chat"
                        onClick={(event) => {
                          event.stopPropagation();
                          startRename(chat);
                        }}
                      >
                        <Pencil size={13} />
                      </button>

                      <button
                        className="gignova-icon-button"
                        title="Export chat"
                        onClick={(event) => {
                          event.stopPropagation();
                          exportChat(chat);
                        }}
                      >
                        <Download size={13} />
                      </button>

                      <button
                        className="gignova-icon-button"
                        title="Delete chat"
                        onClick={(event) => {
                          event.stopPropagation();
                          deleteChat(chat.id);
                        }}
                      >
                        <Trash2 size={13} />
                      </button>

                      <button
                        className="gignova-icon-button"
                        title="Move to folder"
                        onClick={(event) => {
                          event.stopPropagation();
                          setFolderMenuChatId(
                            folderMenuChatId === chat.id ? null : chat.id
                          );
                        }}
                      >
                        <MoreHorizontal size={13} />
                      </button>
                    </>
                  )}
                </div>

                {folderMenuChatId === chat.id && (
                  <div
                    style={{
                      position: "absolute",
                      right: 8,
                      top: "100%",
                      zIndex: 30,
                      background: "#1b1b29",
                      border: "1px solid #343344",
                      borderRadius: 8,
                      padding: 7,
                      minWidth: 140,
                    }}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      className="gignova-icon-button"
                      style={{ width: "100%", justifyContent: "flex-start" }}
                      onClick={() => assignFolder(chat.id, null)}
                    >
                      No folder
                    </button>

                    {folders.map((folder) => (
                      <button
                        key={folder}
                        className="gignova-icon-button"
                        style={{ width: "100%", justifyContent: "flex-start" }}
                        onClick={() => assignFolder(chat.id, folder)}
                      >
                        <Folder size={13} />
                        {folder}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {filteredChats.length === 0 && (
              <div className="gignova-memory-empty">
                No conversations found.
              </div>
            )}
          </div>

          <div className="gignova-sidebar-bottom">
            <button
              className="gignova-memory-button"
              onClick={() => {
                fetchMemory();
                setMemoryModalOpen(true);
              }}
            >
              <Brain size={18} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>
                  AI Memory 2.0
                </div>
                <div style={{ fontSize: 10, color: "#89899e", marginTop: 3 }}>
                  Manage saved information
                </div>
              </div>
              <ChevronRight size={15} />
            </button>
          </div>
        </aside>
      )}

      {/* MAIN CHAT */}
      <main className="gignova-main">
        <header className="gignova-topbar">
          <div className="gignova-topbar-title">
            {!sidebarOpen && (
              <button
                className="gignova-icon-button"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={20} />
              </button>
            )}

            <Sparkles size={17} color="#a78bfa" />
            <span>{activeChat?.title || "GIGNOVA AI"}</span>
          </div>

          <div className="gignova-toolbar">
            <div className="gignova-status">
              <span className="gignova-status-dot" />
              AI Online
            </div>

            <button
              className={`gignova-toolbar-button ${
                webSearchEnabled ? "enabled" : ""
              }`}
              onClick={() => setWebSearchEnabled((previous) => !previous)}
              title="Toggle web search"
            >
              <Globe size={15} />
              <span>Web Search</span>
            </button>

            <button
              className="gignova-toolbar-button"
              onClick={clearCurrentChat}
              title="Clear current chat"
            >
              <Trash2 size={15} />
              <span>Clear</span>
            </button>

            <button
              className="gignova-toolbar-button"
              onClick={() => activeChat && exportChat(activeChat)}
              title="Export conversation"
            >
              <Download size={15} />
              <span>Export</span>
            </button>
          </div>
        </header>

        <div className="gignova-messages">
          {messages.length === 0 ? (
            <div className="gignova-welcome">
              <div className="gignova-welcome-logo">
                <Sparkles size={30} />
              </div>

              <h1>Welcome to GIGNOVA AI</h1>

              <p>
                Your intelligent AI assistant. Ask anything, build projects,
                learn new things, and explore ideas.
              </p>

              <div className="gignova-suggestions">
                <button
                  className="gignova-suggestion"
                  onClick={() =>
                    sendMessage("Explain a complex topic in simple terms.")
                  }
                >
                  <strong>📚 Learn Something</strong>
                  <span>Explain any topic step by step.</span>
                </button>

                <button
                  className="gignova-suggestion"
                  onClick={() =>
                    sendMessage(
                      "Help me build a full-stack project using Flask and React."
                    )
                  }
                >
                  <strong>💻 Build a Project</strong>
                  <span>Get coding help and project ideas.</span>
                </button>

                <button
                  className="gignova-suggestion"
                  onClick={() =>
                    sendMessage("Give me a detailed plan to improve my skills.")
                  }
                >
                  <strong>🚀 Improve Skills</strong>
                  <span>Create a learning roadmap.</span>
                </button>

                <button
                  className="gignova-suggestion"
                  onClick={() =>
                    sendMessage("What are the latest developments in AI?")
                  }
                >
                  <strong>🌐 Explore AI</strong>
                  <span>Explore AI topics and developments.</span>
                </button>
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                className="gignova-message-container"
                key={message.id || index}
              >
                <div
                  className={`gignova-avatar ${
                    message.role === "user" ? "user" : "ai"
                  }`}
                >
                  {message.role === "user" ? (
                    <User size={17} />
                  ) : (
                    <Sparkles size={17} />
                  )}
                </div>

                <div className="gignova-message-content">
                  <div className="gignova-message-role">
                    {message.role === "user" ? "You" : "GIGNOVA AI"}
                  </div>

                  {message.content ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        pre({ children }) {
                          return (
                            <div className="gignova-code-block">
                              <div className="gignova-code-header">
                                <span>Code</span>
                                <button
                                  className="gignova-icon-button"
                                  title="Copy code"
                                  onClick={() =>
                                    copyText(
                                      String(children).replace(/^\s+|\s+$/g, "")
                                    )
                                  }
                                >
                                  <Copy size={13} />
                                </button>
                              </div>
                              <pre>{children}</pre>
                            </div>
                          );
                        },
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  ) : (
                    <div style={{ color: "#88889b" }}>
                      <Loader2
                        size={17}
                        style={{ animation: "gignova-spin 1s linear infinite" }}
                      />
                      <span style={{ marginLeft: 8 }}>Thinking...</span>
                    </div>
                  )}

                  {message.sources?.length > 0 && (
                    <div className="gignova-sources">
                      <div className="gignova-sources-title">
                        <Globe size={13} style={{ marginRight: 5 }} />
                        Sources
                      </div>

                      {message.sources.map((source, sourceIndex) => {
                        const url =
                          typeof source === "string"
                            ? source
                            : source.url || source.link;

                        const title =
                          typeof source === "string"
                            ? source
                            : source.title || source.name || url;

                        if (!url) return null;

                        return (
                          <a
                            key={sourceIndex}
                            className="gignova-source-link"
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {title}
                          </a>
                        );
                      })}
                    </div>
                  )}

                  {message.role === "assistant" && message.content && (
                    <div className="gignova-message-actions">
                      <button
                        className="gignova-icon-button"
                        title="Copy response"
                        onClick={() => copyText(message.content)}
                      >
                        <Copy size={14} />
                      </button>

                      <button
                        className="gignova-icon-button"
                        title="Read aloud"
                        onClick={() => speakText(message.content)}
                      >
                        <Volume2 size={14} />
                      </button>

                      <button
                        className="gignova-icon-button"
                        title="Regenerate response"
                        onClick={regenerateResponse}
                      >
                        <RotateCcw size={14} />
                      </button>

                      <button
                        className="gignova-icon-button"
                        title="Save to memory"
                        onClick={() => {
                          setNewMemory(message.content);
                          fetchMemory();
                          setMemoryModalOpen(true);
                        }}
                      >
                        <BookmarkPlus size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT */}
        <div className="gignova-input-area">
          {error && (
            <div className="gignova-error">
              <span>{error}</span>
              <button
                className="gignova-icon-button"
                onClick={() => setError("")}
              >
                <X size={14} />
              </button>
            </div>
          )}

          <div className="gignova-input-wrapper">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Message GIGNOVA AI..."
              rows={2}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
            />

            <div className="gignova-input-controls">
              <div className="gignova-input-left">
                <button
                  className={`gignova-toolbar-button ${
                    webSearchEnabled ? "enabled" : ""
                  }`}
                  onClick={() => setWebSearchEnabled((previous) => !previous)}
                  title="Toggle web search"
                >
                  <Globe size={15} />
                </button>

                <button
                  className={`gignova-toolbar-button ${
                    voiceInputActive ? "enabled" : ""
                  }`}
                  onClick={toggleVoiceInput}
                  title={voiceInputActive ? "Stop microphone" : "Start voice input"}
                >
                  {voiceInputActive ? (
                    <MicOff size={15} />
                  ) : (
                    <Mic size={15} />
                  )}
                </button>

                <button
                  className={`gignova-toolbar-button ${
                    voiceOutputEnabled ? "enabled" : ""
                  }`}
                  onClick={() => {
                    setVoiceOutputEnabled((previous) => !previous);
                  }}
                  title="Toggle voice output"
                >
                  {voiceOutputEnabled ? (
                    <Volume2 size={15} />
                  ) : (
                    <VolumeX size={15} />
                  )}
                </button>

                <button
                  className={`gignova-toolbar-button ${
                    memoryEnabled ? "enabled" : ""
                  }`}
                  onClick={toggleMemory}
                  title="Toggle AI memory"
                >
                  <Brain size={15} />
                </button>
              </div>

              <div className="gignova-input-right">
                {loading ? (
                  <button
                    className="gignova-stop-button"
                    onClick={stopGeneration}
                    title="Stop generating"
                  >
                    <Square size={14} fill="currentColor" />
                  </button>
                ) : (
                  <button
                    className="gignova-send-button"
                    onClick={() => sendMessage()}
                    disabled={!input.trim()}
                    title="Send message"
                  >
                    <Send size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="gignova-footer-note">
            GIGNOVA AI can make mistakes. Verify important information.
          </div>
        </div>
      </main>

      {/* MEMORY MODAL */}
      {memoryModalOpen && (
        <div
          className="gignova-modal-overlay"
          onClick={() => setMemoryModalOpen(false)}
        >
          <div
            className="gignova-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="gignova-modal-header">
              <h2>
                <Brain size={21} color="#a78bfa" />
                AI Memory 2.0
              </h2>

              <button
                className="gignova-icon-button"
                onClick={() => setMemoryModalOpen(false)}
              >
                <X size={19} />
              </button>
            </div>

            <div className="gignova-memory-toggle">
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  Memory Enabled
                </div>
                <div style={{ color: "#88889b", fontSize: 11 }}>
                  GIGNOVA AI can use saved information in future chats.
                </div>
              </div>

              <input
                type="checkbox"
                checked={memoryEnabled}
                onChange={toggleMemory}
              />
            </div>

            <div className="gignova-memory-filter">
              <select
                value={memoryCategory}
                onChange={(event) => setMemoryCategory(event.target.value)}
              >
                <option value="all">All Categories</option>
                {memoryCategories.map((category) => (
                  <option key={category.key} value={category.key}>
                    {category.label}
                  </option>
                ))}
              </select>

              <input
                value={memorySearch}
                onChange={(event) => setMemorySearch(event.target.value)}
                placeholder="Search memories..."
              />
            </div>

            <div className="gignova-memory-add">
              <input
                value={newMemory}
                onChange={(event) => setNewMemory(event.target.value)}
                placeholder="Add a new memory..."
                onKeyDown={(event) => {
                  if (event.key === "Enter") addMemory();
                }}
              />

              <button
                className="gignova-small-primary"
                onClick={addMemory}
                disabled={!newMemory.trim()}
              >
                <Plus size={14} />
                Add
              </button>
            </div>

            {Object.keys(memoryData.user_profile || {}).length > 0 && (
              <div className="gignova-memory-item">
                <div className="gignova-memory-category">User Profile</div>

                {Object.entries(memoryData.user_profile).map(([key, value]) => (
                  <div
                    key={key}
                    className="gignova-memory-text"
                    style={{ marginBottom: 5 }}
                  >
                    <strong>{key}:</strong> {String(value)}
                  </div>
                ))}
              </div>
            )}

            {visibleMemoryItems.map((memory) => (
              <div
                className="gignova-memory-item"
                key={`${memory.category}-${memory.index}`}
              >
                <div className="gignova-memory-item-top">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="gignova-memory-category">
                      {memory.categoryLabel}
                    </div>

                    {editingMemory?.category === memory.category &&
                    editingMemory?.index === memory.index ? (
                      <textarea
                        value={editingText}
                        onChange={(event) => setEditingText(event.target.value)}
                        style={{
                          width: "100%",
                          minHeight: 70,
                          background: "#101019",
                          border: "1px solid #7c3aed",
                          borderRadius: 7,
                          color: "#eee",
                          padding: 9,
                          resize: "vertical",
                        }}
                      />
                    ) : (
                      <div className="gignova-memory-text">{memory.text}</div>
                    )}
                  </div>

                  <div className="gignova-memory-actions">
                    {editingMemory?.category === memory.category &&
                    editingMemory?.index === memory.index ? (
                      <>
                        <button
                          className="gignova-icon-button"
                          title="Save memory"
                          onClick={saveMemoryEdit}
                        >
                          <Check size={15} color="#4ade80" />
                        </button>

                        <button
                          className="gignova-icon-button"
                          title="Cancel"
                          onClick={() => setEditingMemory(null)}
                        >
                          <X size={15} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="gignova-icon-button"
                          title="Edit memory"
                          onClick={() =>
                            startMemoryEdit(
                              memory.category,
                              memory.index,
                              memory.item
                            )
                          }
                        >
                          <Pencil size={14} />
                        </button>

                        <button
                          className="gignova-icon-button"
                          title="Delete memory"
                          onClick={() =>
                            deleteMemoryItem(memory.category, memory.index)
                          }
                        >
                          <Trash2 size={14} color="#f87171" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {visibleMemoryItems.length === 0 && (
              <div className="gignova-memory-empty">
                No memories found. Add a new memory above.
              </div>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
                marginTop: 16,
                paddingTop: 12,
                borderTop: "1px solid #292938",
              }}
            >
              <button
                className="gignova-toolbar-button"
                onClick={clearMemory}
                style={{ color: "#f87171" }}
              >
                <Trash2 size={14} />
                <span>Clear All Memories</span>
              </button>

              <button
                className="gignova-small-primary"
                onClick={() => setMemoryModalOpen(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
