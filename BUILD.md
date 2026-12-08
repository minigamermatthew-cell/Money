# Compile native modules to WebAssembly.

The browser game is ready as JavaScript/WebGL and does not require a build step.
To compile C:

```bash
clang --target=wasm32 -nostdlib -Wl,--no-entry -Wl,--export=c_collect -Wl,--export=c_get_goal -o money-c.wasm src/money.c
```

To compile C++:

```bash
em++ src/money.cpp -O3 -s STANDALONE_WASM=1 -o money-cpp.wasm
```

C# can be built as a Blazor WebAssembly project, and Python can run in the browser with Pyodide.
