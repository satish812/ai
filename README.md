# Illustrator to CorelDRAW: website

One page, `index.html`. The converting is done by the backend, a separate service that the
visitor's browser calls directly.

## Put it on Vercel

1. Import this repository in Vercel. Leave the build settings alone.
2. Settings > Environment Variables:
   - `CONVERTER_URL`: the backend's own address, such as `https://YOUR-CONVERTER.onrender.com`
   - `CONVERTER_KEY`: the same text as `SERVICE_KEY` in the backend
3. Deploy. After changing a variable, deploy again.

The key is sent to every visitor's browser, so anyone can read it. It opens only the converter; use
it for nothing else.

## Try it on this computer

    set CONVERTER_URL=https://YOUR-CONVERTER.onrender.com
    set CONVERTER_KEY=...
    node build.js
    npx serve dist
