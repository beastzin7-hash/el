import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/status", (_req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>ZyroX — Online</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #0d0d1a;
      color: #fff;
      font-family: 'Segoe UI', sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    .card {
      background: #13132a;
      border: 1px solid #2a2a55;
      border-radius: 16px;
      padding: 48px 56px;
      text-align: center;
      max-width: 420px;
      width: 90%;
      box-shadow: 0 0 60px rgba(88,101,242,0.15);
    }
    .dot {
      width: 14px; height: 14px;
      background: #57f287;
      border-radius: 50%;
      display: inline-block;
      margin-right: 8px;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%,100% { box-shadow: 0 0 0 0 rgba(87,242,135,0.4); }
      50%      { box-shadow: 0 0 0 8px rgba(87,242,135,0); }
    }
    .status {
      font-size: 14px;
      color: #57f287;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 24px;
    }
    h1 {
      font-size: 2.4rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg,#5865f2,#9b59b6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .subtitle { color: #888; font-size: 0.95rem; margin-bottom: 32px; }
    .badge {
      display: inline-block;
      background: #1e1e40;
      border: 1px solid #2a2a55;
      border-radius: 8px;
      padding: 8px 20px;
      font-size: 0.85rem;
      color: #aaa;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="status"><span class="dot"></span>All systems operational</div>
    <h1>ZyroX</h1>
    <p class="subtitle">Discord Bot — Running on Replit</p>
    <div class="badge">🤖 Bot is online and responding</div>
  </div>
</body>
</html>`);
});

export default router;
