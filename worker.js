export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);
        const originalHost = 'tienda-moncton-256528191118.southamerica-west1.run.app';
        url.hostname = originalHost;
        const newRequest = new Request(url, request);
        newRequest.headers.set('Host', originalHost);
        return fetch(newRequest);
    }
};