# AList 3.66.0 · LMLU

The [server snapshot](https://github.com/minglu-lin/alist/tree/lmlu-2026-12-22) uses upstream v3.66.0 at 92e7453. The [web snapshot](https://github.com/minglu-lin/alist-web/tree/lmlu-2026-12-22) uses 3.66.0 at 6a47b02 and pins the [router source](https://github.com/minglu-lin/solid-router/tree/f77b206e8592bb56d2d001e9488de5a54a13699b). Both drive.lmlu.de and pan.lmlu.de use this build. The same theme is included with each source tree for independent recovery.

The deployed ARM64 container used xhofe/alist with image digest sha256:afa909f81817770520df07515287eb3df3d4e3c6631ca28b02cbae8499149b39. The executable in that container has SHA-256 fb089f38b17336e5f84708166a85c3b65ca5ddaf2637ccb5865ef5ecb3ead8e2. The matching web distribution archive dist.tar.gz has SHA-256 f0e42134d4c2cead509f7847304c0e8b52e299e3cfe6e8ab033fb8c2eb9248df. Do not resolve a floating latest tag for a restore.

The host serves the included theme.js and theme.css at the paths in [head.html](head.html). Insert that snippet once before the closing head tag on HTML responses. The files match the published assets for this release. Credentials, server configuration and data stay outside this repository.
