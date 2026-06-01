// Netlify Serverless Function for CricInfo dynamic database syncing.
// Utilizes Netlify Blobs for key-value persistence. Falls back gracefully if running locally.
const fs = require("fs");
const path = require("path");

// Temporary in-memory cache for local serverless fallback
let inMemoryDb = null;
const tempFilePath = path.join("/tmp", "cricinfo_local_fallback.json");

exports.handler = async (event, context) => {
  const method = event.httpMethod;
  
  // CORS Headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (method === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  try {
    // 1. Try to load using Netlify Blobs
    let store = null;
    let blobsAvailable = false;
    
    try {
      // Dynamic import check for Netlify Blobs
      const { getStore } = require("@netlify/blobs");
      store = getStore({
        name: "cricinfo-db",
        siteID: process.env.SITE_ID,
        token: process.env.NETLIFY_IMAGES_CDN_DOMAIN ? undefined : process.env.NETLIFY_API_TOKEN // fallback authentications
      });
      blobsAvailable = true;
    } catch (blobErr) {
      console.warn("Netlify Blobs not loaded/configured. Running in fallback mode.", blobErr.message);
    }

    // --- GET DATA REQUEST ---
    if (method === "GET") {
      let activeData = null;

      if (blobsAvailable && store) {
        try {
          activeData = await store.get("portal-records", { type: "json" });
        } catch (e) {
          console.warn("Failed to retrieve from Netlify Blobs store. Using local fallback.", e.message);
        }
      }

      // Fallback: Read from temp OS file (to persist between function reloads locally)
      if (!activeData) {
        if (fs.existsSync(tempFilePath)) {
          try {
            activeData = JSON.parse(fs.readFileSync(tempFilePath, "utf8"));
          } catch (e) {
            console.error("Failed to parse temp file database", e);
          }
        }
      }

      // Fallback: Return in-memory cache or empty success
      if (!activeData) {
        activeData = inMemoryDb || {};
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(activeData)
      };
    }

    // --- POST DATA REQUEST ---
    if (method === "POST") {
      const payload = JSON.parse(event.body);
      
      if (!payload || !payload.settings) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: "Invalid database schema payload." })
        };
      }

      let saveSuccess = false;

      // Try to save to Netlify Blobs
      if (blobsAvailable && store) {
        try {
          await store.setJSON("portal-records", payload);
          saveSuccess = true;
          console.log("Successfully persisted payload inside Netlify Blobs.");
        } catch (e) {
          console.warn("Failed to save to Netlify Blobs. Using local file fallback.", e.message);
        }
      }

      // Fallback: Save to temp local file
      try {
        fs.writeFileSync(tempFilePath, JSON.stringify(payload, null, 2), "utf8");
        inMemoryDb = payload;
        saveSuccess = true;
      } catch (fileErr) {
        console.error("Failed to write to temp file fallback", fileErr);
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ 
          success: saveSuccess, 
          message: blobsAvailable ? "Synced to Netlify Blobs." : "Synced to local serverless fallback." 
        })
      };
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: `Method ${method} not allowed.` })
    };

  } catch (error) {
    console.error("Serverless Database Function crashed:", error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
