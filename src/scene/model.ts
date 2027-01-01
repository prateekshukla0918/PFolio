import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { paint, grain, display, halo } from "./textures";
export function build(scene: T.Scene) {
  const fixed = new T.Group();
  scene.add(fixed);
  const pbr = (
    color: string,
    metalness = 0.2,
    roughness = 0.53,
    map: T.Texture | null = null,
  ) => new T.MeshStandardMaterial({ color, metalness, roughness, map });
  const basic = (color: string, map: T.Texture | null = null) =>
    new T.MeshBasicMaterial({ color, map });
  const black = pbr("#151823"),
    steel = pbr("#444959", 0.68, 0.29),
    leather = pbr("#252932", 0.08, 0.61),
    wood = pbr("#ebc6ac", 0.08, 0.39, grain(true)),
    stone = pbr("#666970", 0.1, 0.63, grain(false)),
    gold = pbr("#f5ad43", 0.48, 0.23),
    white = pbr("#eeeeea"),
    amber = basic("#ffb454"),
    cyan = basic("#41dfff"),
    bulb = basic("#fff3c6"),
    led = basic("#57fbbe");
  type M = T.Material;
  function mesh<A extends M>(
    g: T.BufferGeometry,
    m: A,
    x: number,
    y: number,
    z: number,
    parent: T.Object3D = fixed,
  ) {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    m: M,
    r = 0,
    parent?: T.Object3D,
  ) {
    return mesh(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      m,
      x,
      y,
      z,
      parent,
    );
  }
  function cyl(
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    m: M,
    top = r,
    parent?: T.Object3D,
  ) {
    return mesh(new T.CylinderGeometry(top, r, h, 32), m, x, y, z, parent);
  }
  function ring(x: number, y: number, z: number, r: number, t: number, m: M) {
    return mesh(new T.TorusGeometry(r, t, 8, 40), m, x, y, z);
  }
  function cable(pts: number[][], m: M = black, r = 0.006) {
    mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v))),
        24,
        r,
        6,
        false,
      ),
      m,
      0,
      0,
      0,
    );
  }
  const targets: T.Mesh[] = [];
  function hit(
    name: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const obj = box(x, y, z, w, h, d, black, 0, scene);
    obj.name = name;
    obj.visible = false;
    targets.push(obj);
    return obj;
  }
  const soft = halo();
  function glow(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    color: string,
    a: number,
  ) {
    const s = new T.Sprite(
      new T.SpriteMaterial({
        map: soft,
        color,
        transparent: true,
        opacity: a,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    s.position.set(x, y, z);
    s.scale.set(w, h, 1);
    scene.add(s);
    return s;
  }
  function shadow(x: number, y: number, z: number, w: number, h: number) {
    mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        map: soft,
        color: 0,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
      }),
      x,
      y,
      z,
      scene,
    ).rotation.x = -Math.PI / 2;
  }
  function light(
    x: number,
    y: number,
    z: number,
    color: string,
    i: number,
    d: number,
  ) {
    const l = new T.PointLight(color, i, d);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }
  const ambient = new T.HemisphereLight(0xc6ddff, 0xe7b392, 1.25);
  scene.add(ambient);
  const rim = new T.DirectionalLight(0xa2d9ff, 2.4);
  rim.position.set(-3, 4, -5);
  scene.add(rim);
  const deskLight = light(0, 1.24, -0.04, "#29bfff", 0.38, 2);
  const lamp = light(-1.26, 1.26, 0.14, "#ffad52", 2, 2.8);
  const under = light(0.2, 0.42, 0.34, "#ff8d32", 1.8, 2.7);
  const trophy = light(-3.35, 1.75, -0.68, "#ffb460", 4, 3);
  const edge = light(1.37, 1.6, 0.34, "#ffac62", 1.3, 2.7);
  // Glazing, wall battens and recessed cove
  box(0, -0.09, 1, 13, 0.18, 8, stone);
  for (let i = -10; i <= 10; i++)
    box(i * 0.6, 0.001, 1, 0.006, 0.002, 8, black);
  box(0, 3.55, 0, 12, 0.2, 8, black);
  for (const x of [-2.1, -0.67, 1.16, 2.74, 4.4]) {
    box(x, 1.75, -1.65, 0.068, 3.5, 0.16, black);
    box(x - 0.034, 1.75, -1.59, 0.006, 3.5, 0.025, steel);
  }
  for (const y of [0.25, 2.96, 3.3])
    box(1.1, y, -1.64, 6.8, 0.085, 0.13, black);
  box(1, 0.14, -1.62, 7, 0.28, 0.3, black);
  box(1, 0.28, -1.457, 7, 0.013, 0.015, amber);
  for (const x of [-3.8, 4.3]) {
    box(x, 1.75, -1.77, 3.35, 3.5, 0.19, stone);
    for (let i = 0; i < 50; i++)
      box(x - 1.61 + i * 0.066, 1.74, -1.63, 0.038, 3.48, 0.08, wood);
    box(x - 1.63, 1.72, -1.54, 0.013, 3.44, 0.02, amber);
  }
  // Workbench, drawer cabinet, padded desk mat
  box(0, 0.754, 0, 3.12, 0.087, 1.03, wood, 0.018);
  box(0, 0.699, 0, 3.07, 0.035, 0.987, black, 0.009);
  box(0, 0.681, 0.483, 3.02, 0.009, 0.01, amber);
  for (const x of [-1.42, 1.42]) {
    box(x, 0.355, 0, 0.09, 0.71, 0.88, black, 0.015);
    box(x, 0.023, 0, 0.2, 0.046, 0.95, steel, 0.015);
    shadow(x, 0.004, 0, 1, 1.6);
  }
  for (let j = 0; j < 3; j++) {
    box(1.16, 0.135 + j * 0.206, 0, 0.44, 0.197, 0.87, wood, 0.012);
    box(1.16, 0.19 + j * 0.206, 0.44, 0.19, 0.018, 0.024, steel);
  }
  box(0.05, 0.803, 0.208, 1.27, 0.009, 0.49, leather, 0.004);
  const screens = [0, 1, 2].map((i) => basic("white", display(i)));
  function monitor(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    i: number,
    angle: number,
  ) {
    const group = new T.Group();
    fixed.add(group);
    group.position.set(x, y, z);
    group.rotation.y = angle;
    box(0, 0, 0, w + 0.033, h + 0.034, 0.049, black, 0.016, group);
    box(0, 0, 0.026, w, h, 0.003, screens[i], 0, group);
    box(0, -h / 2 - 0.008, 0.027, 0.026, 0.003, 0.003, cyan, 0, group);
    if (i !== 2) {
      cyl(x, 1, z - 0.056, 0.029, 0.41, steel);
      box(x, 0.811, z, 0.31, 0.022, 0.2, black, 0.01);
      shadow(x, 0.8, z, 0.59, 0.42);
      cable([
        [x + 0.03, y, z - 0.06],
        [x + 0.12, 0.87, z - 0.125],
        [x, 0.806, -0.49],
        [x, 0.52, -0.56],
      ]);
    }
    hit(["PrateekOS", "Skills", "Programming"][i], x, y, z, w, h, 0.085);
  }
  monitor(0, 1.294, -0.25, 1.4, 0.595, 0, -0.15);
  monitor(0.984, 1.285, -0.078, 0.425, 0.802, 1, -0.58);
  monitor(-0.993, 1.004, 0.092, 0.514, 0.329, 2, 0.23);
  box(-0.956, 0.812, 0.259, 0.56, 0.024, 0.34, steel, 0.01).rotation.y = 0.23;
  box(-0.968, 0.826, 0.214, 0.51, 0.006, 0.19, black).rotation.y = 0.23;
  hit("Programming", -0.956, 0.82, 0.26, 0.56, 0.05, 0.34);
  box(-0.055, 0.825, 0.216, 0.616, 0.038, 0.206, steel, 0.014);
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 18; i++) {
      if (j === 5 && i > 4 && i < 11) continue;
      const x = i * 0.033 - 0.336,
        z = 0.133 + j * 0.033;
      box(
        x + (j === 5 && i === 4 ? 0.099 : 0),
        0.85,
        z,
        j === 5 && i === 4 ? 0.227 : 0.029,
        0.021,
        0.029,
        i === 0 && j === 0 ? gold : leather,
      );
      box(x, 0.861, z, 0.009, 0.001, 0.003, i % 4 ? cyan : amber);
    }
  hit("Terminal", -0.06, 0.85, 0.22, 0.62, 0.07, 0.2);
  mesh(
    new T.SphereGeometry(0.053, 24, 16),
    black,
    0.438,
    0.827,
    0.24,
  ).scale.set(0.92, 0.69, 1.45);
  box(0.438, 0.865, 0.22, 0.006, 0.004, 0.018, cyan);
  hit("PrateekOS", 0.44, 0.85, 0.24, 0.1, 0.1, 0.16);
  box(-0.605, 0.811, 0.37, 0.109, 0.019, 0.2, steel, 0.009).rotation.y = 0.25;
  box(-0.605, 0.822, 0.37, 0.099, 0.005, 0.184, basic("#156589")).rotation.y =
    0.25;
  hit("Contact", -0.605, 0.82, 0.37, 0.14, 0.057, 0.21);
  box(0.76, 0.832, 0.27, 0.24, 0.061, 0.146, black, 0.015);
  for (let i = 0; i < 4; i++)
    cyl(
      0.686 + 0.046 * i,
      0.868,
      0.272,
      0.015,
      0.014,
      [amber, cyan, white, steel][i],
    );
  hit("Settings", 0.76, 0.832, 0.27, 0.25, 0.115, 0.16);
  cyl(0.526, 0.83, -0.105, 0.041, 0.04, steel);
  cyl(0.526, 0.855, -0.105, 0.03, 0.011, cyan);
  hit("Power", 0.526, 0.85, -0.105, 0.1, 0.1, 0.1);
  // articulated task lamp
  cyl(-1.391, 0.818, -0.178, 0.13, 0.034, black);
  const joints = [
    [-1.39, 0.834, -0.18],
    [-1.55, 1.26, -0.22],
    [-1.27, 1.58, -0.12],
  ];
  for (let i = 0; i < 2; i++) cable(joints.slice(i, i + 2), steel, 0.017);
  for (const [x, y, z] of joints)
    cyl(x, y, z, 0.035, 0.033, black).rotation.x = 1.57;
  cyl(-1.27, 1.506, -0.12, 0.143, 0.141, black, 0.047);
  cyl(-1.27, 1.435, -0.12, 0.144, 0.008, bulb);
  const flare = glow(-1.27, 1.42, -0.08, 0.92, 0.54, "#ff9b34", 0.65);
  hit("Lamp", -1.31, 1.44, -0.1, 0.4, 0.36, 0.32);
  cyl(1.253, 0.898, 0.28, 0.074, 0.198, white, 0.081);
  cyl(1.253, 0.999, 0.28, 0.072, 0.002, black);
  ring(1.34, 0.91, 0.28, 0.053, 0.012, white);
  hit("About", 1.26, 0.9, 0.28, 0.24, 0.23, 0.19);
  for (let i = 0; i < 3; i++)
    box(
      1.35,
      0.822 + i * 0.04,
      -0.19,
      0.28,
      0.037,
      0.34,
      [black, wood, leather][i],
      0.01,
    );
  hit("Skills", 1.35, 0.88, -0.19, 0.3, 0.16, 0.35);
  ring(-0.81, 0.634, 0.522, 0.137, 0.016, black);
  for (const x of [-0.943, -0.677])
    cyl(x, 0.553, 0.53, 0.085, 0.055, leather).rotation.z = 1.57;
  hit("Audio", -0.81, 0.61, 0.53, 0.36, 0.33, 0.18);
  // ergonomic seat with lumbar seams and wheeled base
  // Local contact shadows and light spill
  shadow(-0.96, 0.801, 0.24, 0.9, 0.65);
  shadow(-0.05, 0.81, 0.22, 0.94, 0.36);
  shadow(0.439, 0.809, 0.24, 0.22, 0.31);
  shadow(1.249, 0.799, 0.28, 0.39, 0.33);
  shadow(-1.39, 0.8, -0.18, 0.55, 0.55);
  shadow(0, 0.005, 0.02, 4.7, 2.4);
  const spill = mesh(
    new T.PlaneGeometry(2.4, 1.6),
    new T.MeshBasicMaterial({
      map: soft,
      color: "#ff932e",
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    0,
    0.009,
    0.45,
    scene,
  );
  spill.rotation.x = -Math.PI / 2;
  const pool = mesh(
    new T.PlaneGeometry(1.34, 0.92),
    spill.material.clone(),
    -1.23,
    0.799,
    0.005,
    scene,
  );
  pool.rotation.x = -Math.PI / 2;
  const reflection = glow(0.1, 1.29, -0.37, 2.55, 1.5, "#00aeff", 0.27);
  const chair = new T.Group();
  fixed.add(chair);
  chair.position.set(0.83, 0, 1.16);
  chair.rotation.y = -0.47;
  for (let i = 0; i < 5; i++) {
    const a = i * 1.257;
    box(
      Math.sin(a) * 0.18,
      0.103,
      Math.cos(a) * 0.18,
      0.061,
      0.049,
      0.392,
      steel,
      0.019,
      chair,
    ).rotation.y = a;
    cyl(
      Math.sin(a) * 0.338,
      0.047,
      Math.cos(a) * 0.338,
      0.044,
      0.07,
      black,
      0.044,
      chair,
    ).rotation.z = 1.57;
  }
  cyl(0, 0.301, 0, 0.061, 0.42, steel, 0.05, chair);
  box(0, 0.536, 0, 0.635, 0.153, 0.615, black, 0.076, chair);
  box(0, 0.987, 0.287, 0.626, 0.893, 0.153, black, 0.076, chair).rotation.x =
    0.15;
  for (const x of [-0.268, 0.268]) {
    box(x, 0.998, 0.29, 0.107, 0.832, 0.191, leather, 0.053, chair).rotation.x =
      0.15;
    box(x, 0.698, 0, 0.052, 0.338, 0.062, steel, 0.02, chair);
    box(x, 0.866, 0, 0.095, 0.049, 0.323, black, 0.023, chair);
  }
  for (let j = 0; j < 16; j++)
    box(
      0,
      0.69 + j * 0.041,
      0.328 + j * 0.006,
      0.439,
      0.009,
      0.018,
      leather,
      0.004,
      chair,
    );
  box(0, 1.48, 0.357, 0.43, 0.21, 0.162, leather, 0.08, chair);
  shadow(0.83, 0.006, 1.16, 1.75, 1.43);
  hit("About", 0.83, 0.8, 1.16, 0.56, 1.47, 0.5);
  // Equipment rack
  const fans: T.Group[] = [];
  box(2.04, 0.858, -0.55, 0.72, 1.715, 0.82, black, 0.03);
  for (const x of [1.695, 2.385]) {
    box(x, 0.857, -0.111, 0.033, 1.71, 0.063, steel);
    box(x, 0.858, -0.072, 0.006, 1.64, 0.008, amber);
  }
  for (let i = 0; i < 11; i++) {
    const y = 0.52 + i * 0.099;
    box(2.04, y, -0.115, 0.63, 0.085, 0.061, leather, 0.008);
    for (let j = 0; j < 18; j++)
      box(1.791 + j * 0.029, y, -0.081, 0.017, 0.036, 0.01, black);
    for (let j = 0; j < 4; j++)
      box(
        1.767 + j * 0.031,
        y + 0.029,
        -0.08,
        0.013,
        0.006,
        0.006,
        j % 2 ? led : amber,
      );
  }
  for (let j = 0; j < 6; j++)
    cable(
      [
        [2 + j * 0.031, 1.413, -0.07],
        [2 + j * 0.027, 1.335, 0.024],
        [2.16 + j * 0.032, 1.216, -0.07],
      ],
      j % 2 ? steel : gold,
      0.008,
    );
  for (const x of [1.89, 2.19]) {
    ring(x, 0.26, -0.103, 0.124, 0.006, cyan);
    const fan = new T.Group();
    scene.add(fan);
    fan.position.set(x, 0.26, -0.105);
    fans.push(fan);
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7;
      box(
        Math.sin(a) * 0.057,
        Math.cos(a) * 0.057,
        0,
        0.053,
        0.104,
        0.016,
        steel,
        0.007,
        fan,
      ).rotation.z = -a + 0.4;
    }
  }
  box(2.04, 1.609, -0.126, 0.5, 0.115, 0.046, screens[2]);
  hit("Infrastructure", 2.04, 0.855, -0.55, 0.74, 1.71, 0.86);
  // Cabinet and display plinths
  box(-3.36, 1.23, -1.4, 1.78, 2.46, 0.24, black);
  for (const x of [-4.2, -3.36, -2.52])
    box(x, 1.23, -1.09, 0.055, 2.46, 0.58, wood);
  for (const y of [0.52, 1.42, 2.36]) {
    box(-3.36, y, -1.09, 1.77, 0.064, 0.6, wood);
    box(-3.36, y - 0.035, -0.84, 1.69, 0.018, 0.022, amber);
  }
  for (let i = 0; i < 4; i++) {
    const x = -3.78 + (i % 2) * 0.84,
      y = i < 2 ? 1.46 : 0.56;
    cyl(x, y + 0.052, -1.083, 0.184, 0.098, leather);
    box(x, y + 0.059, -0.9, 0.193, 0.046, 0.008, gold);
    if (i === 0 || i === 2) {
      const pts = [
        [0.126, 0.102],
        [0.126, 0.137],
        [0.052, 0.188],
        [0.025, 0.328],
        [0.126, 0.37],
        [0.183, 0.5],
        [0.201, 0.684],
        [0.184, 0.684],
        [0.164, 0.53],
        [0.06, 0.425],
      ];
      mesh(
        new T.LatheGeometry(
          pts.map((p) => new T.Vector2(...p)),
          48,
        ),
        gold,
        x,
        y,
        -1.07,
      );
      for (const s of [-1, 1])
        ring(x + s * 0.183, y + 0.505, -1.07, 0.103, 0.017, gold).scale.y =
          1.28;
    } else {
      for (const s of [-1, 1])
        box(
          x + s * 0.079,
          y + 0.528,
          -1.07,
          0.068,
          0.411,
          0.019,
          i === 1 ? steel : wood,
        ).rotation.z = -s * 0.41;
      cyl(x, y + 0.31, -1.06, 0.149, 0.046, gold).rotation.x = 1.57;
      ring(x, y + 0.31, -1.03, 0.127, 0.007, amber);
    }
    hit("Award" + i, x, y + 0.38, -1.07, 0.75, 0.78, 0.52);
  }
  box(
    -3.36,
    1.45,
    -0.788,
    1.7,
    1.84,
    0.008,
    new T.MeshStandardMaterial({
      color: "#aaccee",
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
    }),
  );
  // bookshelf
  for (let j = 0; j < 5; j++) {
    const y = 0.23 + j * 0.452;
    box(3.62, y, -1.31, 1.53, 0.06, 0.5, wood);
    for (let i = 0; i < 22; i++) {
      const h = 0.225 + Math.random() * 0.172;
      box(
        2.96 + i * 0.062,
        y + h / 2 + 0.03,
        -1.27,
        0.056,
        h,
        0.273,
        [black, leather, wood, steel][(i + j * j) % 4],
      );
      box(2.96 + i * 0.062, y + 0.1, -1.13, 0.041, 0.009, 0.005, gold);
    }
  }
  hit("Skills", 3.62, 1.34, -1.3, 1.55, 2.3, 0.56);
  // racket, strings, shuttlecocks and ball
  const sx = -2.19;
  ring(sx, 0.894, -0.017, 0.234, 0.014, white).scale.y = 1.3;
  for (let i = -8; i <= 8; i++) {
    const len = Math.sqrt(0.234 ** 2 - (i * 0.026) ** 2) * 2;
    box(sx + i * 0.026, 0.894, -0.017, 0.002, len * 1.3, 0.002, steel);
    box(sx, 0.894 + i * 0.0338, -0.017, len, 0.002, 0.002, steel);
  }
  cyl(sx, 0.35, -0.017, 0.011, 0.506, gold);
  cyl(sx, 0.146, -0.017, 0.026, 0.29, white);
  hit("Badminton", sx, 0.68, -0.017, 0.51, 1.28, 0.1);
  for (let i = 0; i < 3; i++) {
    cyl(-2.5 + i * 0.12, 0.079, 0.14, 0.022, 0.11, white, 0.054);
    cyl(-2.5 + i * 0.12, 0.018, 0.14, 0.023, 0.036, black);
  }
  const ball = new T.Group();
  scene.add(ball);
  mesh(new T.DodecahedronGeometry(0.198, 3), white, 0, 0, 0, ball);
  const verts = new T.IcosahedronGeometry(1).attributes.position;
  for (let i = 0; i < verts.count; i++) {
    const v = new T.Vector3()
      .fromBufferAttribute(verts, i)
      .multiplyScalar(0.1985);
    const patch = mesh(
      new T.CircleGeometry(0.064, 5),
      black,
      v.x,
      v.y,
      v.z,
      ball,
    );
    patch.lookAt(v.clone().multiplyScalar(2));
  }
  const ballHit = hit("Football", -1.87, 0.21, 0.58, 0.4, 0.4, 0.4);
  ball.position.copy(ballHit.position);
  shadow(-1.87, 0.01, 0.58, 0.77, 0.56);
  const clock = paint(256, 76, () => {});
  box(-0.55, 0.878, -0.173, 0.331, 0.13, 0.104, black, 0.024);
  box(-0.55, 0.878, -0.118, 0.302, 0.09, 0.008, basic("white", clock));
  hit("About", -0.55, 0.88, -0.16, 0.34, 0.13, 0.1);
  // Batch static surfaces by material, keeping interactive bounds independent.
  fixed.updateMatrixWorld();
  const batches = new Map<M, T.BufferGeometry[]>();
  fixed.traverse((o) => {
    if (o instanceof T.Mesh) {
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
      g.applyMatrix4(o.matrixWorld);
      if (!batches.has(o.material)) batches.set(o.material, []);
      batches.get(o.material)!.push(g);
    }
  });
  for (const [m, geos] of batches) {
    mesh(mergeGeometries(geos), m, 0, 0, 0, scene);
    geos.forEach((g) => g.dispose());
  }
  scene.remove(fixed);
  return {
    pool,
    spill,
    reflection,
    ambient,
    rim,
    deskLight,
    lamp,
    under,
    trophy,
    edge,
    amber,
    bulb,
    led,
    flare,
    targets,
    screens,
    clock,
    ball,
    ballHit,
    fans,
  };
}
