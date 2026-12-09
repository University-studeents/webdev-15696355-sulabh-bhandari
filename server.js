"use strict";

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const HOST = "127.0.0.1";
const ROOT = __dirname;
const MAX_BODY_BYTES = 8192;
const PUBLIC_DIRECTORIES = new Set(["assets", "css", "images", "js"]);
const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};
const VALID_TOPICS = new Set(["", "Health and care", "Mental wellbeing", "Social connection", "Practical support", "Accessibility"]);

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function sendJson(response, statusCode, body) {
  const content = Buffer.from(JSON.stringify(body));
  response.writeHead(statusCode, {
    "Cache-Control": "no-store",
    "Content-Length": content.length,
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(content);
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let rejected = false;

    request.on("data", (chunk) => {
      if (rejected) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        rejected = true;
        reject(new HttpError(413, "Request is too large."));
        request.resume();
        return;
      }
      chunks.push(chunk);
    });

    request.on("end", () => {
      if (rejected) return;
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch (error) {
        if (error instanceof SyntaxError) reject(new HttpError(400, "Request body must be valid JSON."));
        else reject(error);
      }
    });

    request.on("error", (error) => {
      if (!rejected) reject(error);
    });
  });
}

function isText(value, maxLength, required = true) {
  return typeof value === "string" &&
    (required ? value.trim().length > 0 : true) &&
    value.length <= maxLength;
}

function isEmail(value) {
  return isText(value, 254) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateBooking(data) {
  if (!isObject(data) ||
      !isText(data.name, 100) ||
      !isEmail(data.email) ||
      !isText(data.event, 150) ||
      (data.access !== undefined && !isText(data.access, 1200, false)) ||
      data.consent !== true) {
    return "Enter a name, valid email and event, and confirm the fictional booking.";
  }
  return null;
}

function validateContact(data) {
  if (!isObject(data) ||
      !isText(data.name, 100) ||
      !isEmail(data.email) ||
      !isText(data.message, 3000) ||
      (data.topic !== undefined && !VALID_TOPICS.has(data.topic))) {
    return "Enter a name, valid email and message, and choose a valid topic.";
  }
  return null;
}

function validateFeedback(data) {
  if (!isObject(data) ||
      !Number.isInteger(data.rating) ||
      data.rating < 1 ||
      data.rating > 5 ||
      !isText(data.comment, 1500)) {
    return "Choose a rating from 1 to 5 and enter a short comment.";
  }
  return null;
}

const API_ROUTES = {
  "/api/booking": {
    validate: validateBooking,
    message: "The local API validated this demo booking. No real place was reserved and the submission was not saved."
  },
  "/api/contact": {
    validate: validateContact,
    message: "The local API validated this demo enquiry. It was not forwarded or saved."
  },
  "/api/feedback": {
    validate: validateFeedback,
    message: "The local API validated this demo feedback. It was not forwarded or saved."
  }
};

function handleApiRequest(request, response, pathname) {
  const route = API_ROUTES[pathname];
  if (!route) {
    sendJson(response, 404, { error: "API endpoint not found." });
    return;
  }
  if (request.method !== "POST") {
    sendJson(response, 405, { error: "Use POST for this endpoint." });
    return;
  }
  if ((request.headers["content-type"] || "").split(";")[0].trim().toLowerCase() !== "application/json") {
    request.resume();
    sendJson(response, 415, { error: "Send the form as JSON." });
    return;
  }

  readJsonBody(request).then((data) => {
    const validationError = route.validate(data);
    if (validationError) {
      sendJson(response, 400, { error: validationError });
      return;
    }
    sendJson(response, 200, { message: route.message });
  }).catch((error) => {
    const statusCode = error instanceof HttpError ? error.statusCode : 500;
    if (statusCode === 500) console.error("Local API request failed:", error.message);
    sendJson(response, statusCode, {
      error: statusCode === 500 ? "The local API could not process the request." : error.message
    });
  });
}

function resolvePublicFile(pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch (error) {
    if (error instanceof URIError) throw new HttpError(400, "Invalid URL path.");
    throw error;
  }

  const relativePath = path.normalize(decodedPath.replace(/^[/\\]+/, "") || "index.html");
  const filePath = path.resolve(ROOT, relativePath);
  const relativeToRoot = path.relative(ROOT, filePath);
  if (relativeToRoot.startsWith("..") || path.isAbsolute(relativeToRoot)) {
    throw new HttpError(403, "Path is not available.");
  }

  const firstPathSegment = relativeToRoot.split(path.sep)[0].toLowerCase();
  if (relativeToRoot.toLowerCase() !== "index.html" && !PUBLIC_DIRECTORIES.has(firstPathSegment)) {
    throw new HttpError(404, "File not found.");
  }
  if (!MIME_TYPES[path.extname(filePath).toLowerCase()]) {
    throw new HttpError(404, "File not found.");
  }
  return filePath;
}

function servePublicFile(request, response, pathname) {
  let filePath;
  try {
    filePath = resolvePublicFile(pathname);
  } catch (error) {
    const statusCode = error instanceof HttpError ? error.statusCode : 500;
    if (statusCode === 500) console.error("Static file path failed:", error.message);
    sendJson(response, statusCode, { error: statusCode === 500 ? "Could not serve this file." : error.message });
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      const statusCode = error.code === "ENOENT" ? 404 : 500;
      if (statusCode === 500) console.error("Static file read failed:", error.message);
      sendJson(response, statusCode, { error: statusCode === 500 ? "Could not serve this file." : "File not found." });
      return;
    }
    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Length": content.length,
      "Content-Type": MIME_TYPES[path.extname(filePath).toLowerCase()],
      "X-Content-Type-Options": "nosniff"
    });
    response.end(request.method === "HEAD" ? undefined : content);
  });
}

function createServer() {
  return http.createServer((request, response) => {
    let pathname;
    try {
      pathname = new URL(request.url, `http://${HOST}`).pathname;
    } catch (error) {
      if (error instanceof TypeError) {
        sendJson(response, 400, { error: "Invalid request URL." });
        return;
      }
      throw error;
    }

    if (pathname.startsWith("/api/")) {
      handleApiRequest(request, response, pathname);
      return;
    }
    if (pathname === "/favicon.ico") {
      response.writeHead(204);
      response.end();
      return;
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      sendJson(response, 405, { error: "Use GET to load website files." });
      return;
    }
    servePublicFile(request, response, pathname);
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 8000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("PORT must be an integer between 1 and 65535.");
    process.exitCode = 1;
  } else {
    const server = createServer();
    server.on("error", (error) => {
      console.error(`Could not start the local server: ${error.message}`);
      process.exitCode = 1;
    });
    server.listen(port, HOST, () => {
      console.log(`Community Wellbeing Hub running at http://${HOST}:${port}`);
      console.log("Form submissions are validated locally and immediately discarded; use fictional data only.");
    });
  }
}

module.exports = { createServer };
