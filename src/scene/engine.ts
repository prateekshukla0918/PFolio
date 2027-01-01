import * as T from "three";
import { build } from "./model";
import { defaults, Settings } from "../config/data";
export type View = {
  step: number;
  free: boolean;
  focus: string;
  settings: Settings;
  paused: boolean;
  skip: boolean;
};
const paths = [
  [-1.46, 1.59, 3.06, -1.02, 1.11, 0, 47],
  [-0.67, 1.47, 2, -0.27, 1.13, 0, 45],
  [-0.32, 1.41, 1.46, 0, 1.23, -0.24, 41],
  [-1.23, 1.32, 1.04, -0.99, 0.988, 0.09, 39],
  [1.51, 1.28, 1.98, 2.04, 0.89, -0.28, 51],
  [-3.01, 1.57, 1.51, -3.36, 1.39, -1.09, 48],
  [-2.51, 1.04, 2.11, -2.13, 0.51, 0.14, 51],
  [3.13, 1.58, 1.34, 3.61, 1.34, -1.21, 55],
  [-0.69, 1.39, 0.788, -0.605, 0.82, 0.37, 34],
  [-0.87, 1.66, 3.65, -0.44, 1.2, 0, 62],
];
const palette = ["#ffad51", "#9752ff", "#b6edff", "#375997"];
export function init(
  canvas: HTMLCanvasElement,
  select: (n: string) => void,
  label: (n: string, x: number, y: number) => void,
  ready: () => void,
  fail: () => void,
  markers: HTMLElement,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: innerWidth > 760,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(47, 1, 0.016, 70),
    r = build(scene);
  scene.background = new T.Color("#0b172b");
  let alive = true,
    loaded = false;
  const skyTex = new T.TextureLoader().load(
    "/sky.webp",
    () => {
      if (alive) {
        loaded = true;
        ready();
      }
    },
    undefined,
    () => {
      if (alive) fail();
    },
  );
  skyTex.colorSpace = T.SRGBColorSpace;
  skyTex.wrapS = T.MirroredRepeatWrapping;
  skyTex.repeat.x = 3;
  skyTex.offset.x = -1;
  const sky = new T.Mesh(
    new T.PlaneGeometry(81, 11.25),
    new T.MeshBasicMaterial({ map: skyTex }),
  );
  sky.position.set(0.35, 0.29, -10.8);
  scene.add(sky);
  const daylight = new T.Mesh(
    sky.geometry,
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
  );
  daylight.position.copy(sky.position);
  daylight.position.z += 0.01;
  scene.add(daylight);
  let dayRequested = false;
  const traffic = new T.InstancedMesh(
    new T.SphereGeometry(0.012, 6, 4),
    new T.MeshBasicMaterial({ color: "#ffcc8a" }),
    36,
  );
  const transform = new T.Matrix4();
  traffic.frustumCulled = false;
  scene.add(traffic);
  const rainGeo = new T.BufferGeometry(),
    rainPts = [];
  for (let i = 0; i < (innerWidth < 700 ? 260 : 1050); i++) {
    const x = Math.random() * 12 - 6,
      y = Math.random() * 6 - 1,
      z = -1.8 - Math.random() * 2;
    rainPts.push(x, y, z, x + 0.009, y + 0.086, z);
  }
  rainGeo.setAttribute("position", new T.Float32BufferAttribute(rainPts, 3));
  const rain = new T.LineSegments(
    rainGeo,
    new T.LineBasicMaterial({
      color: "#aaddff",
      transparent: true,
      opacity: 0.32,
    }),
  );
  scene.add(rain);
  const pins = Array.from(markers.children).map((el) => ({
    el: el as HTMLElement,
    obj: r.targets.find((t) => t.name === el.getAttribute("data-pin"))!,
  }));
  const point = new T.Vector3();
  const state: View = {
    step: 0,
    free: false,
    focus: "",
    settings: defaults,
    paused: false,
    skip: false,
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let then = performance.now(),
    time = 0,
    lastClick = -10,
    yaw = 0,
    pitch = 0,
    zoom = 1,
    start: number[] | null = null,
    dirty = true,
    pixel = 1,
    frame = 0,
    minute = "",
    drag = false;
  const ray = new T.Raycaster(),
    aim = new T.Vector3(),
    eye = new T.Vector3(),
    look = new T.Vector3(),
    targetColor = new T.Color();
  function resize() {
    cam.aspect = innerWidth / innerHeight;
    pixel = Math.min(devicePixelRatio, innerWidth < 760 ? 1.3 : 1.65);
    renderer.setPixelRatio(pixel);
    renderer.setSize(innerWidth, innerHeight, false);
    dirty = true;
  }
  resize();
  function pick(e: PointerEvent) {
    ray.setFromCamera(
      new T.Vector2(
        (2 * e.clientX) / innerWidth - 1,
        1 - (2 * e.clientY) / innerHeight,
      ),
      cam,
    );
    return ray.intersectObjects(r.targets, false)[0]?.object.name || "";
  }
  canvas.onpointerdown = (e) => {
    start = [e.clientX, e.clientY, yaw, pitch];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 6) {
      drag = true;
      if (state.free) {
        yaw = T.MathUtils.clamp(
          start[2] - (e.clientX - start[0]) * 0.004,
          -1.07,
          1.07,
        );
        pitch = T.MathUtils.clamp(
          start[3] + (e.clientY - start[1]) * 0.003,
          -0.45,
          0.44,
        );
        dirty = true;
      }
      return;
    }
    const n = pick(e);
    canvas.style.cursor = n ? "pointer" : state.free ? "grab" : "default";
    label(n, e.clientX, e.clientY);
  };
  canvas.onpointerleave = () => label("", 0, 0);
  canvas.onpointercancel = () => {
    drag = false;
    start = null;
  };
  canvas.onpointerup = (e) => {
    const n = pick(e);
    if (!drag && n) {
      if (n === "Football") {
        lastClick = time;
        dirty = true;
      } else select(n);
    } else if (!state.free && start && Math.abs(start[1] - e.clientY) > 45)
      select(start[1] > e.clientY ? "Next" : "Back");
    drag = false;
    start = null;
    label("", 0, 0);
  };
  canvas.onwheel = (e) => {
    if (state.free) {
      zoom = T.MathUtils.clamp(zoom + e.deltaY * 0.001, 0.64, 1.26);
      dirty = true;
    }
  };
  const mix = (a: number, b: number, f: number) => a + (b - a) * f;
  let first = true;
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (!loaded || state.paused || document.hidden) return;
    const mobile = cam.aspect < 0.95,
      dt = Math.min(0.09, (now - then) / 1000);
    if (
      !dirty &&
      ((reduced && new Date().toTimeString().slice(0, 5) === minute) ||
        dt < (mobile ? 0.031 : 0.015))
    )
      return;
    then = now;
    time += dt;
    const { step, settings: s, focus } = state;
    const v = [...paths[step]];
    if (state.free && step === 0) {
      v[3] = -0.4;
      v[6] = 62;
    }
    if (focus === "PrateekOS") {
      v.splice(0, 7, -0.09, 1.294, 0.34, 0, 1.294, -0.23, 52);
    }
    if (focus.startsWith("Award")) {
      const i = Number(focus.slice(-1));
      v[0] = v[3] = -3.78 + (i % 2) * 0.84;
      v[1] = v[4] = i < 2 ? 1.87 : 0.98;
      v[2] = 0.47;
    }
    if (mobile && step === 0 && !state.free && !focus) {
      v[0] = -0.87;
      v[1] = 1.51;
      v[2] = 2.61;
      v[3] = -0.32;
      v[4] = 1.77;
      v[6] = 65;
    } else if (mobile && !focus) v[6] = Math.min(91, v[6] * 1.42);
    eye.set(v[0], v[1], v[2]);
    aim.set(v[3] + Math.tan(yaw) * 2.9, v[4] + pitch * 3, v[5]);
    const intro =
      reduced || state.skip || step || state.free
        ? 1
        : Math.min(1, time / 1.45);
    eye.z += 0.59 * (1 - intro) ** 3;
    eye.y += 0.19 * (1 - intro) ** 3;
    const f = reduced || first ? 1 : 1 - Math.exp(-dt * 5.7);
    first = false;
    cam.position.lerp(eye, f);
    look.lerp(aim, f);
    cam.lookAt(look);
    cam.fov = mix(cam.fov, v[6] * zoom, f);
    cam.updateProjectionMatrix();
    r.spill.material.opacity = r.under.intensity * 0.22;
    r.spill.material.color.copy(r.under.color);
    r.pool.material.opacity = r.lamp.intensity * 0.26;
    r.pool.material.color.copy(r.lamp.color);
    r.reflection.material.opacity = r.deskLight.intensity * 0.51;
    const level = s.lights ? [1, 1.12, 1.3, 0.09][s.theme] : 0.015;
    const ramp = (n: number) => T.MathUtils.clamp((intro - n) * 3, 0, 1);
    targetColor.set(palette[s.theme]);
    r.amber.color
      .lerp(targetColor, f)
      .multiplyScalar(1 - (1 - Math.min(1, level * ramp(0.49))) * f);
    for (const l of [r.under, r.edge, r.trophy, r.lamp])
      l.color.lerp(targetColor, f);
    r.under.intensity = mix(r.under.intensity, 2 * level * ramp(0.21), f);
    r.edge.intensity = mix(r.edge.intensity, 1.42 * level * ramp(0.54), f);
    r.trophy.intensity = mix(r.trophy.intensity, 4 * level * ramp(0.62), f);
    r.lamp.intensity = mix(
      r.lamp.intensity,
      s.lamp ? 2.25 * level * ramp(0.23) : 0,
      f,
    );
    r.flare.material.opacity = r.lamp.intensity * 0.31;
    r.bulb.color.setScalar(r.lamp.intensity * 0.49);
    r.deskLight.intensity = mix(
      r.deskLight.intensity,
      s.power ? 0.55 * ramp(0.04) : 0,
      f,
    );
    for (const screen of r.screens)
      screen.color.setScalar(r.deskLight.intensity * 2.1);
    r.led.color.setRGB(
      0.06,
      ramp(0.33) * (0.58 + 0.38 * Math.sin(time * 6)),
      0.39,
    );
    r.ambient.intensity = mix(
      r.ambient.intensity,
      (s.day ? 2 : 0.25) + level * ramp(0.42) * 0.69,
      f,
    );
    r.rim.intensity = s.day ? 4 : 1.95;
    sky.material.color.lerp(
      targetColor.set(
        s.day
          ? "#ffffff"
          : s.theme === 1
            ? "#cf9aff"
            : s.theme === 3
              ? "#778fba"
              : "#c4d6f4",
      ),
      f,
    );
    if (s.day && !dayRequested) {
      dayRequested = true;
      new T.TextureLoader().load("/day.webp", (texture) => {
        if (!alive) {
          texture.dispose();
          return;
        }
        texture.colorSpace = T.SRGBColorSpace;
        texture.wrapS = T.MirroredRepeatWrapping;
        texture.repeat.x = 3;
        texture.offset.x = -1;
        daylight.material.map = texture;
        daylight.material.needsUpdate = true;
        dirty = true;
      });
    }
    daylight.material.opacity = mix(
      daylight.material.opacity,
      s.day && daylight.material.map ? 1 : 0,
      f,
    );
    daylight.visible = daylight.material.opacity > 0.001;
    traffic.visible = !s.day;
    for (let j = 0; j < traffic.count; j++) {
      const v = (j * 1.71 + time * 0.12) % 6;
      transform.makeTranslation(
        v - 3,
        -0.45 - v * 0.14 + (j % 2) * 0.033,
        -8.2,
      );
      traffic.setMatrixAt(j, transform);
    }
    traffic.instanceMatrix.needsUpdate = true;
    (scene.background as T.Color).set(s.day ? "#b0ddff" : "#09132b");
    rain.visible = s.weather > 0;
    rain.position.y = (-time * 1.48) % 1;
    if (!reduced && s.weather === 2 && time % 9 < 0.14)
      r.ambient.intensity += 0.52;

    if (!reduced && Math.floor(time * 2) !== Math.floor((time - dt) * 2)) {
      const monitor = r.screens[1].map!,
        ctx = (monitor.image as HTMLCanvasElement).getContext("2d")!;
      ctx.fillStyle = "#06111e";
      ctx.fillRect(0, 915, 512, 45);
      ctx.fillStyle = "#31e0bd";
      ctx.font = "15px monospace";
      ctx.fillText(
        "> studio.ready()" + (Math.floor(time * 2) % 2 ? "_" : ""),
        50,
        940,
      );
      monitor.needsUpdate = true;
    }
    r.fans.forEach((o) => (o.rotation.z = time * 4));
    const t = Math.min(1.6, time - lastClick);
    r.ball.position.x = -1.87 - 0.71 * Math.sin((t * Math.PI) / 1.6);
    r.ball.position.y =
      0.209 + 0.59 * Math.abs(Math.sin((t * Math.PI) / 0.4)) * (1 - t / 1.6);
    r.ball.rotation.z = t * 6;
    r.ballHit.position.copy(r.ball.position);
    const stamp = new Date().toTimeString().slice(0, 5);
    if (stamp !== minute) {
      minute = stamp;
      const c = r.clock.image.getContext("2d")!;
      c.fillStyle = "#050710";
      c.fillRect(0, 0, 256, 76);
      c.fillStyle = "#ffbf71";
      c.font = "65px monospace";
      c.fillText(stamp, 31, 61);
      r.clock.needsUpdate = true;
    }
    if (time > 2 && dt > 0.049 && pixel > 1) {
      pixel = Math.max(1, pixel - 0.1);
      renderer.setPixelRatio(pixel);
    }
    renderer.render(scene, cam);
    if (state.free) {
      for (const { el, obj } of pins) {
        point.copy(obj.position).project(cam);
        el.hidden =
          point.z > 1 || Math.abs(point.y) > 0.69 || Math.abs(point.x) > 0.95;
        el.style.transform =
          "translate(" +
          (((point.x + 1) * innerWidth) / 2 - 14) +
          "px," +
          (((1 - point.y) * innerHeight) / 2 - 14) +
          "px)";
      }
    }
    dirty = false;
  }
  window.addEventListener("resize", resize);
  frame = requestAnimationFrame(draw);
  return {
    update(next: View) {
      if (
        next.step !== state.step ||
        next.free !== state.free ||
        next.focus !== state.focus
      ) {
        yaw = pitch = 0;
        zoom = 1;
      }
      Object.assign(state, next);
      dirty = true;
    },
    dispose() {
      alive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      scene.traverse((o) => {
        if (
          o instanceof T.Mesh ||
          o instanceof T.Points ||
          o instanceof T.LineSegments ||
          o instanceof T.Sprite
        ) {
          if (o instanceof T.InstancedMesh) o.dispose();
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
