import * as T from "three";
export function paint(
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d")!);
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export function grain(wood: boolean) {
  return paint(1024, 512, (c) => {
    c.fillStyle = wood ? "#835337" : "#353941";
    c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 48000; i++) {
      c.fillStyle = Math.random() < 0.5 ? "#10090524" : "#ffdead15";
      c.fillRect(
        Math.random() * 1200 - 150,
        Math.random() * 512,
        wood ? Math.random() * 190 : 2,
        Math.random() * 2,
      );
    }
  });
}
export function display(mode: number) {
  return paint(mode === 1 ? 512 : 1280, mode === 1 ? 960 : 550, (c) => {
    const { width: w, height: h } = c.canvas;
    c.fillStyle = "#06111e";
    c.fillRect(0, 0, w, h);
    if (mode === 0) {
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#061320");
      g.addColorStop(0.56, "#032f52");
      g.addColorStop(1, "#0a0d1b");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "lighter";
      for (let j = 0; j < 140; j++) {
        c.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const u = x / w;
          c.lineTo(
            x,
            318 +
              135 * Math.sin(u * 7.8 - 2 + j * 0.009) +
              75 * Math.cos(u * 5 + j * 0.021) +
              j * 0.41,
          );
        }
        c.strokeStyle = j % 4 ? "#00aaff43" : "#60efffb0";
        c.stroke();
      }
      c.globalCompositeOperation = "source-over";
      c.font = "bold 58px monospace";
      c.fillStyle = "white";
      c.fillText(">_", 65, 105);
      c.font = "18px monospace";
      c.fillText("P R A T E E K   O S", 68, 145);
      for (let k = 0; k < 11; k++) {
        c.fillStyle = ["#ddd", "#17a7e6", "#fdb056"][k % 3];
        c.fillRect(485 + k * 30, 510, 19, 19);
      }
    } else {
      c.fillStyle = "#142b42";
      c.fillRect(0, 0, w, 43);
      c.fillRect(0, 0, 36, h);
      c.font = "bold 18px monospace";
      c.fillStyle = "#c6eeff";
      c.fillText(
        mode === 1 ? "◈    workspace   /   studio.ts" : "◈    algorithms.cpp",
        50,
        28,
      );
      for (let i = 0; i < 48; i++) {
        let x = 55 + (i % 8) * 12;
        for (let k = 0; k < 2 + Math.random() * 6; k++) {
          const a = Math.random() * 64 + 10;
          c.fillStyle = ["#ffa056", "#39ccff", "#e6eaff", "#93edcd", "#c386ff"][
            Math.floor(Math.random() * 5)
          ];
          c.fillRect(x, 65 + i * 19, a, 7);
          x += a + 10;
        }
      }
      if (mode === 2) {
        c.fillStyle = "#07121e";
        c.fillRect(630, 46, 650, 510);
        c.fillStyle = "#47e8bb";
        c.font = "40px monospace";
        c.fillText("400+   SOLVED", 700, 163);
        for (let j = 0; j < 182; j++) {
          c.globalAlpha = 0.2 + Math.random() * 0.8;
          c.fillRect(
            700 + (j % 26) * 19,
            224 + Math.floor(j / 26) * 19,
            15,
            15,
          );
        }
      }
    }
  });
}
export function halo() {
  return paint(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.28, "#ffffff73");
    g.addColorStop(1, "#ffffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}
