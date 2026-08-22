require("dotenv").config();

const express = require("express");
const path = require("path");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const propertyRoutes = require("./routes/propertyRoutes");
const developerRoutes = require("./routes/developerRoutes");
const contactRoutes = require("./routes/contactRoutes");
const vipRoutes = require("./routes/vipRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";
let mongoServer;

app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(cors({
  origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(",").map(v => v.trim()) : true,
  methods: ["GET", "POST", "OPTIONS"],
  credentials: false
}));
app.use(compression());
app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: true, limit: "50kb" }));
app.use(morgan(isProduction ? "combined" : "dev"));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." }
});
app.use("/api", apiLimiter);

app.use(express.static(path.join(__dirname, "public"), {
  maxAge: isProduction ? "1d" : 0
}));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Apex Haven Realty API" });
});

app.use("/api/properties", propertyRoutes);
app.use("/api/developers", developerRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/vip-register", vipRoutes);

app.get("/", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.use((_req, res) => {
  res.status(404).json({ error: "Resource not found" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? "Internal server error" : err.message
  });
});

async function start() {
  try {
    let mongoUri = process.env.MONGODB_URI;
    
    // Use MongoDB Memory Server in development if using local MongoDB
    if (!isProduction && mongoUri.startsWith("mongodb://127.0.0.1")) {
      mongoServer = await MongoMemoryServer.create({
        binary: {
          downloadDir: "C:\\mongodb-binaries",
        }
      });
      mongoUri = mongoServer.getUri();
    }
    
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Apex Haven Realty running on http://localhost:${PORT}`));
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    if (mongoServer) await mongoServer.stop();
    process.exit(1);
  }
}

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefully...");
  if (mongoServer) await mongoServer.stop();
  process.exit(0);
});

process.on("SIGINT", async () => {
  console.log("SIGINT received, shutting down gracefully...");
  if (mongoServer) await mongoServer.stop();
  process.exit(0);
});

start();
