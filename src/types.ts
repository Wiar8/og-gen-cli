export interface OGOptions {
  port: number;
  route: string;
  outputDir: string;
}

export interface ScreenshotConfig {
  width: number;
  height: number;
  timeout: number;
}

export interface CLIArguments {
  port?: number;
  route?: string;
  output?: string;
  p?: number;
  r?: string;
  o?: string;
  _: string[];
}

export const OG_DIMENSIONS: ScreenshotConfig = {
  width: 1200,
  height: 630,
  timeout: 30000
};

export const HEALTH_CHECK_TIMEOUT = 5000;
export const ANIMATION_DELAY = 1000;
