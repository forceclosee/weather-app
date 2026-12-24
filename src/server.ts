import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

export default createServerEntry({
	async fetch(request) {
		const url = new URL(request.url);

		// Redirect from forecast.forceclose.workers.dev to forecast.web.id/
		if (url.hostname.endsWith("forceclose.workers.dev")) {
			url.hostname = "forecast.web.id";
			return Response.redirect(url.toString(), 301);
		}

		return handler.fetch(request);
	},
});
