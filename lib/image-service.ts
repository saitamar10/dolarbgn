// ========================================
// DOLARBUGUN - AI Görsel Üretim Servisi
// DALL-E / Replicate / Fallback Entegrasyonu
// ========================================

import fs from 'fs';
import path from 'path';

// Görsel üretim için prompt şablonları
const IMAGE_PROMPTS: Record<string, string> = {
  doviz: 'High-quality financial news illustration, US dollar bills, Turkish lira, currency exchange, forex market, 16:9 aspect ratio, HD, realistic, professional, modern design, no text overlay',
  altin: 'High-quality financial news illustration, gold bars, gold coins, precious metals market, luxury, 16:9 aspect ratio, HD, realistic, professional, modern design, no text overlay',
  borsa: 'High-quality financial news illustration, stock market charts, trading floor, BIST Istanbul stock exchange, green and red graphs, 16:9 aspect ratio, HD, realistic, professional, modern design, no text overlay',
  kripto: 'High-quality financial news illustration, Bitcoin, cryptocurrency, blockchain, digital currency, futuristic, 16:9 aspect ratio, HD, realistic, professional, modern design, no text overlay',
  ekonomi: 'High-quality financial news illustration, central bank, economy, inflation charts, interest rates, 16:9 aspect ratio, HD, realistic, professional, modern design, no text overlay',
  default: 'High-quality financial news illustration, dollar, gold, markets, economy, 16:9 aspect ratio, HD, realistic, sharp, modern, no text overlay',
};

// Fallback görseller (kategori bazlı)
const FALLBACK_IMAGES: Record<string, string> = {
  doviz: '/images/fallback/doviz.jpg',
  altin: '/images/fallback/altin.jpg',
  borsa: '/images/fallback/borsa.jpg',
  kripto: '/images/fallback/kripto.jpg',
  ekonomi: '/images/fallback/ekonomi.jpg',
  default: '/images/fallback/default.jpg',
};

// Uploads klasörü
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads', 'news', 'featured');

/**
 * Uploads klasörünü oluştur
 */
function ensureUploadsDir(): void {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

/**
 * Görsel dosya adı oluştur
 */
function generateImageFilename(slug: string): string {
  const timestamp = Date.now();
  return `${slug}-${timestamp}.jpg`;
}

/**
 * DALL-E API ile görsel üret
 */
async function generateWithDallE(prompt: string, filename: string): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.log('DALL-E API anahtarı bulunamadı');
    return null;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: '1792x1024', // 16:9 benzeri
        quality: 'standard',
        response_format: 'url',
      }),
    });

    if (!response.ok) {
      throw new Error(`DALL-E API hatası: ${response.status}`);
    }

    const data = await response.json();
    const imageUrl = data.data?.[0]?.url;

    if (!imageUrl) {
      throw new Error('Görsel URL alınamadı');
    }

    // Görseli indir ve kaydet
    const imageResponse = await fetch(imageUrl);
    const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());

    ensureUploadsDir();
    const filePath = path.join(UPLOADS_DIR, filename);
    fs.writeFileSync(filePath, imageBuffer);

    return `/uploads/news/featured/${filename}`;
  } catch (error) {
    console.error('DALL-E görsel üretim hatası:', error);
    return null;
  }
}

/**
 * Replicate API ile görsel üret (Stable Diffusion)
 */
async function generateWithReplicate(prompt: string, filename: string): Promise<string | null> {
  const apiKey = process.env.REPLICATE_API_KEY;

  if (!apiKey) {
    console.log('Replicate API anahtarı bulunamadı');
    return null;
  }

  try {
    // Prediction başlat
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${apiKey}`,
      },
      body: JSON.stringify({
        version: 'ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4', // SDXL
        input: {
          prompt: prompt,
          width: 1344,
          height: 768,
          num_outputs: 1,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Replicate API hatası: ${response.status}`);
    }

    const prediction = await response.json();

    // Sonucu bekle (polling)
    let result = prediction;
    let attempts = 0;
    const maxAttempts = 30;

    while (result.status !== 'succeeded' && result.status !== 'failed' && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const pollResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { 'Authorization': `Token ${apiKey}` },
      });
      result = await pollResponse.json();
      attempts++;
    }

    if (result.status !== 'succeeded' || !result.output?.[0]) {
      throw new Error('Görsel üretilemedi');
    }

    // Görseli indir ve kaydet
    const imageResponse = await fetch(result.output[0]);
    const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());

    ensureUploadsDir();
    const filePath = path.join(UPLOADS_DIR, filename);
    fs.writeFileSync(filePath, imageBuffer);

    return `/uploads/news/featured/${filename}`;
  } catch (error) {
    console.error('Replicate görsel üretim hatası:', error);
    return null;
  }
}

/**
 * Placeholder görsel oluştur (Gradient + Text)
 */
function generatePlaceholderImage(category: string, filename: string): string {
  // SVG tabanlı placeholder
  const colors: Record<string, [string, string]> = {
    doviz: ['#1e40af', '#3b82f6'],
    altin: ['#b45309', '#f59e0b'],
    borsa: ['#065f46', '#10b981'],
    kripto: ['#7c3aed', '#a78bfa'],
    ekonomi: ['#1e3a5f', '#3b82f6'],
    default: ['#1e40af', '#6366f1'],
  };

  const [color1, color2] = colors[category] || colors.default;

  const svg = `
    <svg width="1200" height="675" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${color2};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad)"/>
      <text x="50%" y="45%" font-family="Arial, sans-serif" font-size="48" fill="white" fill-opacity="0.3" text-anchor="middle">DolarBugün</text>
      <text x="50%" y="58%" font-family="Arial, sans-serif" font-size="32" fill="white" fill-opacity="0.2" text-anchor="middle">${category.toUpperCase()}</text>
    </svg>
  `;

  ensureUploadsDir();
  const svgFilename = filename.replace('.jpg', '.svg');
  const filePath = path.join(UPLOADS_DIR, svgFilename);
  fs.writeFileSync(filePath, svg);

  return `/uploads/news/featured/${svgFilename}`;
}

/**
 * ANA FONKSİYON: Haber için görsel üret
 * Sırasıyla dener: DALL-E → Replicate → Placeholder
 */
export async function generateNewsImage(
  slug: string,
  category: string = 'default',
  customPrompt?: string
): Promise<string> {
  const filename = generateImageFilename(slug);
  const prompt = customPrompt || IMAGE_PROMPTS[category] || IMAGE_PROMPTS.default;

  console.log(`Görsel üretiliyor: ${slug} (${category})`);

  // 1. DALL-E dene
  const dalleImage = await generateWithDallE(prompt, filename);
  if (dalleImage) {
    console.log('DALL-E ile görsel üretildi');
    return dalleImage;
  }

  // 2. Replicate dene
  const replicateImage = await generateWithReplicate(prompt, filename);
  if (replicateImage) {
    console.log('Replicate ile görsel üretildi');
    return replicateImage;
  }

  // 3. Placeholder kullan
  console.log('Fallback: Placeholder görsel oluşturuluyor');
  return generatePlaceholderImage(category, filename);
}

/**
 * Fallback görsel döndür
 */
export function getFallbackImage(category: string = 'default'): string {
  return FALLBACK_IMAGES[category] || FALLBACK_IMAGES.default;
}

/**
 * Görsel var mı kontrol et
 */
export function imageExists(imagePath: string): boolean {
  if (!imagePath) return false;
  const fullPath = path.join(process.cwd(), 'public', imagePath);
  return fs.existsSync(fullPath);
}
