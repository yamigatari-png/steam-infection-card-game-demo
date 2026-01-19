// Cloudflare Pages Functions 用の最小型定義
declare type PagesFunction = (context: {
  request: Request;
  env: Record<string, string>;
  next: () => Promise<Response>;
}) => Promise<Response> | Response;
