// Serves piano.techedgeinnovation.com.
// Static files (the landing page at / and the Sightread build under /sightread/)
// are served by Cloudflare's asset handler before this code runs. This code only
// runs when no file matched, so it can hand Sightread's client-side routes
// (like /sightread/songs) the app's index.html.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/sightread') {
      url.pathname = '/sightread/'
      return Response.redirect(url.toString(), 301)
    }

    if (url.pathname.startsWith('/sightread/')) {
      const appUrl = new URL('/sightread/index.html', url)
      const res = await env.ASSETS.fetch(new Request(appUrl, request))
      return new Response(res.body, { status: 200, headers: res.headers })
    }

    return env.ASSETS.fetch(new Request(new URL('/404.html', url), request)).then(
      (res) => new Response(res.body, { status: 404, headers: res.headers }),
    )
  },
}
