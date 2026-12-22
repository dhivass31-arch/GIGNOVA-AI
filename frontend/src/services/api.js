
import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:5000/api";

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================================
// AI CHAT - NORMAL RESPONSE
// ==========================================

export const sendChatMessage = async (
  message,
  history = [],
  webSearch = false
) => {
  try {
    const response = await API.post("/chat", {
      message,
      history,
      web_search: webSearch,
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      "Failed to send chat message."
    );
  }
};

// ==========================================
// AI CHAT - REAL-TIME STREAMING
// Compatible with AIAssistant.jsx
// ==========================================

export const streamChatMessage = async (
  message,
  history = [],
  webSearch = false,
  callbacks = {}
) => {
  const {
    signal,
    onMetadata,
    onChunk,
  } = callbacks || {};

  let response;

  try {
    response = await fetch(`${API_BASE_URL}/chat/stream`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },

      body: JSON.stringify({
        message,
        history,
        web_search: webSearch,
      }),

      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new Error(
      error.message || "Unable to connect to AI backend."
    );
  }

  // ==========================================
  // HTTP ERROR HANDLING
  // ==========================================

  if (!response.ok) {
    let errorMessage = "Streaming request failed.";

    try {
      const errorData = await response.json();

      errorMessage =
        errorData.error ||
        errorData.message ||
        errorMessage;
    } catch {
      try {
        errorMessage = await response.text();
      } catch {
        // Keep default error
      }
    }

    throw new Error(errorMessage);
  }

  // ==========================================
  // STREAM SUPPORT CHECK
  // ==========================================

  if (!response.body) {
    throw new Error(
      "Streaming is not supported by this browser."
    );
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";
  let completeText = "";
  let metadata = {};

  // ==========================================
  // SSE EVENT PROCESSOR
  // ==========================================

  const processEvent = (eventText) => {
    const lines = eventText.split(/\r?\n/);

    for (const line of lines) {
      if (!line.startsWith("data:")) {
        continue;
      }

      const rawData = line.slice(5).trim();

      if (!rawData || rawData === "[DONE]") {
        continue;
      }

      let payload;

      try {
        payload = JSON.parse(rawData);
      } catch {
        continue;
      }

      // ==========================================
      // METADATA
      // ==========================================

      if (payload.type === "metadata") {
        metadata = {
          ...metadata,
          ...payload,
        };

        onMetadata?.(payload);
      }

      // ==========================================
      // AI CONTENT CHUNKS
      // ==========================================

      else if (payload.type === "content") {
        const chunk = payload.content || "";

        completeText += chunk;

        onChunk?.(chunk, completeText);
      }

      // ==========================================
      // STREAM ERROR
      // ==========================================

      else if (payload.type === "error") {
        throw new Error(
          payload.error ||
          payload.message ||
          "AI stream error."
        );
      }

      // ==========================================
      // STREAM COMPLETED
      // ==========================================

      else if (payload.type === "done") {
        return true;
      }
    }

    return false;
  };

  // ==========================================
  // READ STREAM
  // ==========================================

  try {
    while (true) {
      const { value, done } = await reader.read();

      if (done) {
        break;
      }

      buffer += decoder.decode(value, {
        stream: true,
      });

      const events = buffer.split(/\r?\n\r?\n/);

      buffer = events.pop() || "";

      for (const eventText of events) {
        const completed = processEvent(eventText);

        if (completed) {
          return {
            success: true,
            reply: completeText,
            web_search_used:
              metadata.web_search_used || false,
            sources: metadata.sources || [],
            metadata,
          };
        }
      }
    }

    // ==========================================
    // PROCESS FINAL BUFFER
    // ==========================================

    buffer += decoder.decode();

    if (buffer.trim()) {
      processEvent(buffer);
    }

    return {
      success: true,
      reply: completeText,
      web_search_used:
        metadata.web_search_used || false,
      sources: metadata.sources || [],
      metadata,
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new Error(
      error.message || "AI streaming failed."
    );
  } finally {
    reader.releaseLock();
  }
};

// ==========================================
// WEB SEARCH
// ==========================================

export const searchWeb = async (query) => {
  try {
    const response = await API.post("/search", {
      query,
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error ||
      error.message ||
      "Web search failed."
    );
  }
};

// ==========================================
// JOB SCANNER
// ==========================================

export const scanJob = async (description) => {
  try {
    const response = await API.post("/scan-job", {
      description,
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error ||
      error.message ||
      "Job scanning failed."
    );
  }
};

// ==========================================
// CLIENT ANALYZER
// ==========================================

export const analyzeClient = async (clientData) => {
  try {
    const response = await API.post(
      "/analyze-client",
      clientData
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error ||
      error.message ||
      "Client analysis failed."
    );
  }
};

// ==========================================
// PRICING
// ==========================================

export const getPricing = async (pricingData) => {
  try {
    const response = await API.post(
      "/pricing",
      pricingData
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error ||
      error.message ||
      "Pricing request failed."
    );
  }
};

// ==========================================
// PROPOSAL GENERATOR
// ==========================================

export const generateProposal = async (
  proposalDetails
) => {
  try {
    const response = await API.post(
      "/proposal",
      proposalDetails
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error ||
      error.message ||
      "Proposal generation failed."
    );
  }
};

// ==========================================
// BACKEND HEALTH
// ==========================================

export const checkBackend = async () => {
  try {
    const response = await API.get("/health");

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error ||
      error.message ||
      "Backend health check failed."
    );
  }
};

// ==========================================
// DEFAULT API EXPORT
// ==========================================

export default API;
