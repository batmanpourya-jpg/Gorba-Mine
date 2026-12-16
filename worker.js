export default {
  async fetch(request, env) {
    if (env && env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Gorbamine Worker Ready", {
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
