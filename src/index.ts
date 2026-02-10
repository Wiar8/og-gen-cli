import { chromium, Browser, Page } from 'playwright';
import { mkdir } from 'fs/promises';
import { join } from 'path';
import { OGOptions, OG_DIMENSIONS, HEALTH_CHECK_TIMEOUT, ANIMATION_DELAY } from './types.js';

export async function checkServer(url: string): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), HEALTH_CHECK_TIMEOUT);
  
  try {
    const response = await fetch(url, { 
      signal: controller.signal,
      method: 'GET'
    });
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }
    return true;
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error(`Connection timeout. Is your server running on ${url}?`);
    }
    throw new Error(`Cannot connect to ${url}. Is your server running?`);
  }
}

async function takeScreenshot(url: string, outputPath: string): Promise<void> {
  console.log(`📸 Taking screenshot of ${url}...`);
  
  const browser: Browser = await chromium.launch();
  
  try {
    const page: Page = await browser.newPage();
    
    await page.setViewportSize({
      width: OG_DIMENSIONS.width,
      height: OG_DIMENSIONS.height
    });
    
    await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: OG_DIMENSIONS.timeout
    });
    
    // Wait a bit more for any animations to finish
    await page.waitForTimeout(ANIMATION_DELAY);
    
    await page.screenshot({
      path: outputPath,
      type: 'png'
    });
    
    console.log(`✓ Screenshot saved to ${outputPath}`);
  } finally {
    await browser.close();
  }
}

export async function generateOGImage({ port, route, outputDir }: OGOptions): Promise<void> {
  const baseUrl = `http://localhost:${port}`;
  const targetUrl = `${baseUrl}${route}`;
  const outputPath = join(outputDir, 'og-image.png');
  
  console.log('🔍 Checking server...');
  await checkServer(baseUrl);
  console.log(`✓ Server detected at ${baseUrl}`);
  
  // Ensure output directory exists
  await mkdir(outputDir, { recursive: true });
  
  // Take screenshot
  await takeScreenshot(targetUrl, outputPath);
  
  console.log('\n✅ Open Graph image generated successfully!');
  console.log(`   Size: ${OG_DIMENSIONS.width}x${OG_DIMENSIONS.height}px`);
  console.log(`   Location: ${outputPath}`);
  console.log(`   Source: ${targetUrl}`);
}
