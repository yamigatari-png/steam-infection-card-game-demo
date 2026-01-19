export const onRequest: PagesFunction = async ({ request, env, next }) => {
  const USER = env.BASIC_USER as string | undefined;
  const PASS = env.BASIC_PASS as string | undefined;

  if (!USER || !PASS) return next();

  const auth = request.headers.get("Authorization") || "";
  const realm = 'Basic realm="ICG"';

  if (!auth.startsWith("Basic ")) {
    return new Response("Authentication required", {
      status: 401,
      headers: { "WWW-Authenticate": realm },
    });
  }

  let decoded = "";
  try {
    decoded = atob(auth.slice("Basic ".length));
  } catch {
    return new Response("Bad auth header", {
      status: 401,
      headers: { "WWW-Authenticate": realm },
    });
  }

  const [u, p] = decoded.split(":");
  if (u !== USER || p !== PASS) {
    return new Response("Unauthorized", {
      status: 401,
      headers: { "WWW-Authenticate": realm },
    });
  }

  return next();
};
