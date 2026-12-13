# MoonTown web modules

Each entry has a MoonBit module and a module.json descriptor. The descriptor
records its output path, static and deferred imports, worker modules and public
exports. Keep changes in the MoonBit sources and descriptor. The corresponding
JS files are compiler output. The bridge package uses Rabbita's JavaScript
bindings for browser and Node APIs.

Use these commands from the repository root with the pinned MoonBit toolchain,
Node 24, and the dependencies from src/ui/rabbita-town/package-lock.json.

```sh
moon -C src/ui/town-web fmt
moon -C src/ui/town-web info --target js
moon run scripts/build-web.mbtx
moon run scripts/build-web.mbtx -- --check
moon -C src/ui/landmark-studio build --target js --release
moon run scripts/assemble-landmark-studio.mbtx
moon -C src/ui/rabbita-town build --target js --release main
cd src/ui/rabbita-town
node scripts/derive-wlxk.mjs
node --test *.test.js *.test.mjs styles/*.test.js
node scripts/assemble-production-build.mjs
node scripts/verify-production-build.mjs
```

A change to the renderer, viewer or model bytes may require new projection
captures and both camera atlases. Run the existing local MoonRend studies
and bake commands, then verify the packaged studies with MOONTOWN_PACKAGED=1.
Generate from a loopback public preview with no private state.

The hall and tour use the compiler-output optimizer in compact_web_mjs.
Acorn and esbuild run during packaging. Browser entry points have no parser
dependency. The reviewed WLXK source remains immutable. The builder validates
its digest and inserts the compiled MoonBit client into the approved shell.
The desktop server embeds the generated login page with moon tool embed.
The public world linker replaces two sentinel constants with a digest,
compiler-owned prototypes and the verified asset location. The packer tests
the same graph decoder used at runtime.

PNG assembly keeps the original asset if compression does not improve it.
For changed IDAT streams, it verifies the original chunk checksums and
compares every inflated byte before writing new framing and CRCs.

The account gateway embeds src/account_gateway/src/main/public-scope.js
from the public_scope_js package at native build time. Rebuild it using the
same web linker before staging a gateway. Its one scope marker is a JSON
string literal. The gateway replaces it after verifying the session. Never
substitute this endpoint for the static platform-scope.js client.
