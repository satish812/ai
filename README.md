# Illustrator to CorelDRAW: website

One page, `index.html`. The converting is done by the backend, a separate service that the
visitor's browser calls directly.

## Put it on Vercel

1. Import this repository in Vercel. Leave the build settings alone.
2. Settings > Environment Variables:
   - `CONVERTER_URL`: `https://gateway.domsglobal.co/api/ai2corel`
   - `CONVERTER_KEY` or `AI2COREL_KEY`: the same text as `AI2COREL_KEY` in the backend
   - `SITE_PASSWORD`: the password visitors must type
3. Deploy. After changing a variable, deploy again.

The password is checked by `api/open.js` on Vercel, which then gives the browser the converter's key.
Neither is in the page or in this repository. Eight wrong tries block an address for 15 minutes. That
slows guessing down but does not stop it, so a longer password is safer than four digits.

To shut everybody out, change `SITE_PASSWORD`, and also the key here and on the backend: someone who
has been in may have kept the key.

## Try it on this computer

    set CONVERTER_URL=https://gateway.domsglobal.co/api/ai2corel
    set AI2COREL_KEY=...
    set SITE_PASSWORD=...
    npx vercel dev
