# Trillionaire 3D

A browser 3D money-collecting game that uses JavaScript with WebGL and includes C++, C, C#, and Python component sources as a five-language foundation.

## Play

Open `index.html` in a modern browser or serve the folder with:

```bash
python3 -m http.server 8080
```

Visit `http://localhost:8080`.

## Controls

- **WASD / arrow keys** — move
- **Mouse** — look
- **Coins** — walk through them to collect money
- **Goal** — reach **£1,000,000,000,000**

## Languages

- JavaScript — game and WebGL application
- C++ — WebAssembly-compatible native collector logic
- C — WebAssembly-compatible value and formatting helpers
- C# — WebAssembly/game-state design source
- Python — simulation and tooling source
