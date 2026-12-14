self.onmessage = async ({ data }) => {
  try {
    importScripts('./python/pyodide.js')
    const py = await loadPyodide({
      indexURL: new URL('./python/', self.location.href).href,
    })
    self.postMessage({ ready: true })
    py.globals.set('source', data)
    const output = py.runPython(`
import ast, io, contextlib
def run(src):
    if len(src)>120:
        raise ValueError("Use at most 120 characters")
    call=ast.parse(src.strip(), mode="eval").body
    if not (isinstance(call,ast.Call) and isinstance(call.func,ast.Name) and call.func.id=="print" and len(call.args)==1 and not call.keywords):
        raise ValueError("Use print with one arithmetic expression")
    for node in ast.walk(call.args[0]):
        if not isinstance(node,(ast.BinOp,ast.UnaryOp,ast.UAdd,ast.USub,ast.Constant,ast.Add,ast.Sub,ast.Mult,ast.Div,ast.FloorDiv,ast.Mod)) or (isinstance(node,ast.Constant) and type(node.value)!=int):
            raise ValueError("Use whole numbers and arithmetic operators only")
    stream=io.StringIO()
    with contextlib.redirect_stdout(stream):
        exec(compile(src.strip(),"<exercise>","eval"),{"__builtins__":{"print":print}})
    return stream.getvalue().strip()[:160]
run(source)
`)
    self.postMessage({ output })
  } catch (e) {
    self.postMessage({
      error: String(e).trim().split('\n').pop().slice(0, 180),
    })
  }
}
