export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (!url.pathname.startsWith("/api/v1/")) return new Response(null, {status: 404})
    if (env.READINESS_ONLY !== "false" &&
        (url.pathname !== "/api/v1/health" || !["GET","HEAD","OPTIONS"].includes(request.method))) {
      return new Response(null, {status: 503})
    }
    const upstream = new Request("http://127.0.0.1:3333" + url.pathname + url.search, request)
    return env.API.fetch(upstream, {redirect: "manual"})
  }
}
