import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HolographicBlocksProps {
  animate?: boolean;
  blockCount?: number;
  color?: string;
}

export default function HolographicBlocks({ 
  animate = true, 
  blockCount = 20,
  color = '#ffffff'
}: HolographicBlocksProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    cubes: THREE.Mesh[];
    lines: THREE.Line[];
    frameId: number | null;
  } | null>(null);

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75, 
      containerRef.current.clientWidth / containerRef.current.clientHeight, 
      0.1, 
      1000
    );
    camera.position.z = 5;
    
    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0); // Transparent background
    containerRef.current.appendChild(renderer.domElement);
    
    // Create cubes
    const cubes: THREE.Mesh[] = [];
    const lines: THREE.Line[] = [];
    const cubeMaterial = new THREE.MeshBasicMaterial({ 
      color: new THREE.Color(color),
      wireframe: true,
      transparent: true,
      opacity: 0.5
    });
    
    const lineMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.3
    });
    
    // Create blocks in a circular pattern
    for (let i = 0; i < blockCount; i++) {
      // Random size for each cube
      const size = 0.1 + Math.random() * 0.3;
      const geometry = new THREE.BoxGeometry(size, size, size);
      const cube = new THREE.Mesh(geometry, cubeMaterial);
      
      // Position in a wider sphere-like distribution
      const radius = 3 + Math.random() * 2; // Increased radius range for more spacing
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      cube.position.x = radius * Math.sin(phi) * Math.cos(theta);
      cube.position.y = radius * Math.sin(phi) * Math.sin(theta);
      cube.position.z = radius * Math.cos(phi);
      
      // Random rotation
      cube.rotation.x = Math.random() * Math.PI;
      cube.rotation.y = Math.random() * Math.PI;
      
      cubes.push(cube);
      scene.add(cube);
    }
    
    // Connect some cubes with lines
    for (let i = 0; i < cubes.length - 1; i++) {
      if (Math.random() > 0.7) continue; // Only connect some cubes
      
      const points = [];
      points.push(new THREE.Vector3(
        cubes[i].position.x, 
        cubes[i].position.y, 
        cubes[i].position.z
      ));
      
      // Find closest cube to connect to
      let closestIndex = -1;
      let closestDistance = Infinity;
      
      for (let j = 0; j < cubes.length; j++) {
        if (i === j) continue;
        
        const distance = cubes[i].position.distanceTo(cubes[j].position);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = j;
        }
      }
      
      if (closestIndex !== -1 && closestDistance < 2) {
        points.push(new THREE.Vector3(
          cubes[closestIndex].position.x,
          cubes[closestIndex].position.y,
          cubes[closestIndex].position.z
        ));
        
        const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(lineGeometry, lineMaterial);
        lines.push(line);
        scene.add(line);
      }
    }
    
    sceneRef.current = {
      scene,
      camera,
      renderer,
      cubes,
      lines,
      frameId: null
    };
    
    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current || !sceneRef.current) return;
      
      const { camera, renderer } = sceneRef.current;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Animation function
    const animate = () => {
      if (!sceneRef.current) return;
      
      const { scene, camera, renderer, cubes, frameId } = sceneRef.current;
      
      // Rotate each cube slightly - slower rotation speed
      cubes.forEach(cube => {
        cube.rotation.x += 0.002; // Reduced from 0.005
        cube.rotation.y += 0.004; // Reduced from 0.01
      });
      
      renderer.render(scene, camera);
      sceneRef.current.frameId = requestAnimationFrame(animate);
    };
    
    // Start animation if enabled
    if (animate) {
      animate();
    }
    
    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      
      if (sceneRef.current && sceneRef.current.frameId !== null) {
        cancelAnimationFrame(sceneRef.current.frameId);
      }
      
      if (containerRef.current && containerRef.current.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
      
      // Clean up Three.js objects
      cubes.forEach(cube => {
        cube.geometry.dispose();
        (cube.material as THREE.Material).dispose();
      });
      
      lines.forEach(line => {
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
      });
    };
  }, [animate, blockCount, color]);
  
  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 pointer-events-none z-0"
      style={{ height: '100%', width: '100%' }}
    />
  );
}