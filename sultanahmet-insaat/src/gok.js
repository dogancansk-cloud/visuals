// Stüdyo fonu ve yansıma ışığı (Topkapı sayfasındaki gökyüzünden sadeleştirildi)
export function fonKur(THREE, sahne, renderer, gunes) {
  const V = 'varying vec3 vD; void main(){ vD=normalize((modelMatrix*vec4(position,0.)).xyz); gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }', F = `varying vec3 vD; uniform vec3 uG; uniform float uE;
    void main(){ vec3 d=normalize(vD); float s=max(dot(d,uG),0.); vec3 c=uE>.5?mix(vec3(.80,.77,.71),vec3(.46,.58,.70),smoothstep(-.35,.55,d.y)):mix(vec3(.60,.64,.68),vec3(.30,.40,.54),smoothstep(0.,.8,d.y)); c=mix(c,uE>.5?vec3(.60,.55,.48):vec3(.34,.30,.25),smoothstep(-.1,-.75,d.y)); c+=vec3(1.,.86,.62)*pow(s,10.)*.16; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`;
  const m = new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: F, side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uG: { value: gunes }, uE: { value: 0 } } }), g = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), m); g.frustumCulled = false; g.renderOrder = -5;
  const s2 = new THREE.Scene(); s2.add(g.clone()); const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(s2, 0, 0.1, 100); m.uniforms.uE.value = 1; sahne.add(g); sahne.environment = rt.texture; sahne.environmentIntensity = 0.75; pm.dispose(); return g;
}
// kaidenin altındaki yumuşak gölge
export function altGolge(THREE, y) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 26, 64, 64, 64); r.addColorStop(0, 'rgba(40,30,22,.62)'); r.addColorStop(1, 'rgba(40,30,22,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const m = new THREE.Mesh(new THREE.PlaneGeometry(700, 520).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, fog: false })); m.position.set(44, y, 22); m.renderOrder = -4; return m; }
