import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import multer from "multer";
import archiver from "archiver";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Setup multer for file uploads
  const upload = multer({ dest: "uploads/" });

  // Ensure mock_audio directory exists
  const mockAudioDir = path.join(process.cwd(), "public", "mock_audio");
  if (!fs.existsSync(mockAudioDir)) {
    fs.mkdirSync(mockAudioDir, { recursive: true });
    // Create dummy files if they don't exist
    const dummyFiles = ["lead.wav", "harmony_low.wav", "harmony_high.wav", "mix.wav"];
    dummyFiles.forEach(file => {
      const filePath = path.join(mockAudioDir, file);
      if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, "Mock audio content for " + file);
      }
    });
  }

  // API Routes
  app.post("/api/generate-harmonies", upload.single("vocal_track"), (req, res) => {
    const { style } = req.body;
    console.log(`Generating harmonies for style: ${style}`);
    
    // Simulate processing delay
    setTimeout(() => {
      res.json({
        success: true,
        message: "Armonías generadas con éxito",
        files: {
          lead: "/api/download/lead",
          harmony_low: style === "trio" ? "/api/download/harmony-low" : null,
          harmony_high: "/api/download/harmony-high",
          mix: "/api/download/mix"
        }
      });
    }, 5000);
  });

  app.get("/api/download/:type", (req, res) => {
    const { type } = req.params;
    let fileName = "";
    
    switch (type) {
      case "lead": fileName = "lead.wav"; break;
      case "harmony-low": fileName = "harmony_low.wav"; break;
      case "harmony-high": fileName = "harmony_high.wav"; break;
      case "mix": fileName = "mix.wav"; break;
      default: return res.status(404).send("Archivo no encontrado");
    }

    const filePath = path.join(mockAudioDir, fileName);
    res.download(filePath, fileName);
  });

  app.get("/api/download-all", async (req, res) => {
    const style = req.query.style as string;
    const archive = archiver("zip", { zlib: { level: 9 } });
    
    res.attachment("harmonix_stems.zip");
    archive.pipe(res);

    archive.file(path.join(mockAudioDir, "lead.wav"), { name: "lead.wav" });
    archive.file(path.join(mockAudioDir, "harmony_high.wav"), { name: "harmony_high.wav" });
    if (style === "trio") {
      archive.file(path.join(mockAudioDir, "harmony_low.wav"), { name: "harmony_low.wav" });
    }
    archive.file(path.join(mockAudioDir, "mix.wav"), { name: "mix.wav" });

    await archive.finalize();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
