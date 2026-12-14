import express from 'express';
import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';

const app = express();
app.use(express.json());
app.get('/', (req, res) => res.redirect('/entrance.html'));
app.use(express.static('public')); // 自動提供 public 資料夾裡的網頁

if (!process.env.GEMINI_API_KEY) {
  console.error('❌ 找不到 GEMINI_API_KEY，請確認專案根目錄的 .env 檔案。');
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { apiVersion: 'v1beta' },
});

app.post('/api/chat', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: '請先輸入訊息。' });
    }
    const interaction = await ai.interactions.create({
      model: 'gemini-3.1-flash-lite-image',
      input: prompt.trim(),
      response_format: { type: 'image', mime_type: 'image/png' },
    });
    const image = interaction.output_image?.data;
    if (!image) {
      throw new Error('Gemini 沒有回傳圖片，請調整描述後再試一次。');
    }
    res.json({
      reply: interaction.output_text || '',
      image,
      mimeType: 'image/png',
    });
  } catch (error) {
    console.error(error);
    const status = Number.isInteger(error?.status) ? error.status : 502;
    res.status(status).json({
      error: error?.message || 'Gemini API 呼叫失敗，請查看伺服器終端機錯誤訊息。',
    });
  }
});

app.listen(3000, () => {
  console.log('✅ 伺服器已啟動！請用瀏覽器打開：http://localhost:3000');
});
