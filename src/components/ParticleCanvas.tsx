import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ParticleCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Check system resources for fallback
    const cores = navigator.hardwareConcurrency || 4;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const useWebGL = cores >= 4 && !isMobile;

    let cleanup: () => void = () => {};

    if (useWebGL) {
      cleanup = initWebGL(canvasRef.current);
    } else {
      cleanup = initCanvas2D(canvasRef.current);
    }

    return () => {
      cleanup();
    };
  }, []);

  // Three.js WebGL Particle Network
  const initWebGL = (canvas: HTMLCanvasElement) => {
    let width = window.innerWidth;
    let height = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 150;

    const particleCount = 200;
    const maxDistance = 35;
    const colors = [
      new THREE.Color('#914bf1'), // Purple
      new THREE.Color('#ffffff')  // White
    ];

    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 400;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 300;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 150;

      const color = colors[Math.floor(Math.random() * colors.length)];
      particleColors[i * 3] = color.r;
      particleColors[i * 3 + 1] = color.g;
      particleColors[i * 3 + 2] = color.b;

      velocities.push({
        x: (Math.random() - 0.5) * 0.15,
        y: (Math.random() - 0.5) * 0.15,
        z: (Math.random() - 0.5) * 0.1
      });
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.15,
      linewidth: 1
    });
    let linesMesh: THREE.LineSegments | null = null;

    const mouse = new THREE.Vector2(-9999, -9999);
    const targetMouse = new THREE.Vector2(-9999, -9999);

    const handleMouseMove = (event: MouseEvent) => {
      targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    let animationFrameId = 0;

    const tick = () => {
      animationFrameId = requestAnimationFrame(tick);

      mouse.x += (targetMouse.x - mouse.x) * 0.1;
      mouse.y += (targetMouse.y - mouse.y) * 0.1;

      const vector = new THREE.Vector3(mouse.x, mouse.y, 0.5);
      vector.unproject(camera);
      const dir = vector.sub(camera.position).normalize();
      const distance = -camera.position.z / dir.z;
      const mouseWorldPos = camera.position.clone().add(dir.multiplyScalar(distance));

      const positionsAttribute = particlesGeometry.attributes.position;
      const posArray = positionsAttribute.array as Float32Array;

      const linePositions: number[] = [];
      const lineColors: number[] = [];

      for (let i = 0; i < particleCount; i++) {
        posArray[i * 3] += velocities[i].x;
        posArray[i * 3 + 1] += velocities[i].y;
        posArray[i * 3 + 2] += velocities[i].z;

        if (Math.abs(posArray[i * 3]) > 250) velocities[i].x *= -1;
        if (Math.abs(posArray[i * 3 + 1]) > 200) velocities[i].y *= -1;
        if (Math.abs(posArray[i * 3 + 2]) > 100) velocities[i].z *= -1;

        const dx = posArray[i * 3] - mouseWorldPos.x;
        const dy = posArray[i * 3 + 1] - mouseWorldPos.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        if (distToMouse < 40) {
          const force = (40 - distToMouse) / 40;
          velocities[i].x += (dx / distToMouse) * force * 0.02;
          velocities[i].y += (dy / distToMouse) * force * 0.02;
          velocities[i].x *= 0.95;
          velocities[i].y *= 0.95;
        } else {
          if (Math.abs(velocities[i].x) > 0.2) velocities[i].x *= 0.98;
          if (Math.abs(velocities[i].y) > 0.2) velocities[i].y *= 0.98;
        }

        for (let j = i + 1; j < particleCount; j++) {
          const dx2 = posArray[i * 3] - posArray[j * 3];
          const dy2 = posArray[i * 3 + 1] - posArray[j * 3 + 1];
          const dz2 = posArray[i * 3 + 2] - posArray[j * 3 + 2];
          const dist = Math.sqrt(dx2 * dx2 + dy2 * dy2 + dz2 * dz2);

          if (dist < maxDistance) {
            linePositions.push(
              posArray[i * 3], posArray[i * 3 + 1], posArray[i * 3 + 2],
              posArray[j * 3], posArray[j * 3 + 1], posArray[j * 3 + 2]
            );

            const c1x = particleColors[i * 3];
            const c1y = particleColors[i * 3 + 1];
            const c1z = particleColors[i * 3 + 2];
            const c2x = particleColors[j * 3];
            const c2y = particleColors[j * 3 + 1];
            const c2z = particleColors[j * 3 + 2];

            lineColors.push(c1x, c1y, c1z, c2x, c2y, c2z);
          }
        }
      }

      positionsAttribute.needsUpdate = true;

      if (linesMesh) {
        scene.remove(linesMesh);
        linesMesh.geometry.dispose();
      }

      if (linePositions.length > 0) {
        const linesGeom = new THREE.BufferGeometry();
        linesGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        linesGeom.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));
        linesMesh = new THREE.LineSegments(linesGeom, linesMaterial);
        scene.add(linesMesh);
      }

      scene.rotation.y += 0.0003;
      scene.rotation.x += 0.0001;

      renderer.render(scene, camera);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      linesMaterial.dispose();
      if (linesMesh) {
        linesMesh.geometry.dispose();
      }
    };
  };

  // Canvas 2D Fallback for Low Performance/Mobile Devices
  const initCanvas2D = (canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d')!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }[] = [];

    const particleCount = 50; // Fewer particles for 2D fallback

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 1
      });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let animationFrameId = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(145, 75, 241, 0.4)'; // Seera purple accent tint
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(145, 75, 241, ${0.12 - dist / 1000})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  };

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
      <canvas ref={canvasRef} className="w-full h-full opacity-60 dark:opacity-75" />
    </div>
  );
};
