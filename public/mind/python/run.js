// Each run gets a fresh sandbox without same-origin, storage or network privileges.
window.addEventListener("message", async function start(e) {
  if (e.source !== parent || !e.data?.files) return;
  window.removeEventListener("message", start);
  const { files, entry } = e.data;
  const log = document.querySelector("pre");
  const size = Math.min(innerWidth, innerHeight);
  Sk.TurtleGraphics = {
    target: "turtle",
    width: size,
    height: size,
    worldWidth: 460,
    worldHeight: 460,
    animate: false,
    allowUndo: false,
  };
  Sk.configure({
    __future__: Sk.python3,
    execLimit: 3500,
    yieldLimit: 30,
    output(text) {
      if (log.textContent.length < 12000) log.textContent += text;
    },
    read(path) {
      if (Object.hasOwn(Sk.builtinFiles.files, path))
        return Sk.builtinFiles.files[path];
      const filename = path.replace(/^\.\//, "");
      if (filename.endsWith(".py") && Object.hasOwn(files, filename))
        return files[filename];
      throw Error("File not found: " + path);
    },
  });
  // A click starts a new turn. Waiting for the player is not CPU time.
  for (const event of ["mousedown", "keydown"]) {
    window.addEventListener(event, (e) => {
      if (e.isTrusted) Sk.execStart = Date.now();
    }, true);
  }
  try {
    await Sk.misceval.asyncToPromise(() =>
      Sk.importMainWithBody("<stdin>", false, files[entry], true),
    );
  } catch (err) {
    log.className = "error";
    log.textContent = String(err);
  }
});
