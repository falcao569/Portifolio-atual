import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function ThreeBg(){
  const ref = useRef(null)

  useEffect(() => {
    const container = document.createElement('div')
    container.style.position = 'fixed'
    container.style.inset = '0'
    container.style.zIndex = '10'
    container.style.pointerEvents = 'none'
    ref.current.appendChild(container)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 3

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    // nebula-like blobs optimized (low poly + soft material)
    const group = new THREE.Group()
    scene.add(group)

    const createBlob = (color, radius, x, detail=32) => {
      const geo = new THREE.SphereGeometry(radius, Math.max(8, detail), Math.max(8, detail))
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.5,
        metalness: 0.05,
        transparent: true,
        opacity: 0.9
      })
      const m = new THREE.Mesh(geo, mat)
      m.position.x = x
      group.add(m)
      return m
    }

    const blobs = [
      createBlob(0x7c3aed, 0.9, -0.8, 16),
      createBlob(0x06b6d4, 0.7, 0.6, 12),
      createBlob(0xffffff, 0.5, 1.2, 10)
    ]

    const light1 = new THREE.DirectionalLight(0xffffff, 1)
    light1.position.set(5,5,5)
    scene.add(light1)
    const amb = new THREE.AmbientLight(0x222222, 0.9)
    scene.add(amb)

    let t = 0
    let req = null
    function animate(){
      t += 0.01
      group.rotation.y = t * 0.08
      blobs.forEach((b, i) => {
        b.position.y = Math.sin(t * (0.6 + i*0.2)) * 0.2
        b.rotation.x = t * (0.2 + i*0.1)
        b.scale.setScalar(1 + Math.sin(t * 0.5 + i) * 0.04)
      })
      renderer.render(scene, camera)
      req = requestAnimationFrame(animate)
    }
    req = requestAnimationFrame(animate)

    function onResize(){ 
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(req)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      ref.current.removeChild(container)
    }
  }, [])

  return <div ref={ref} aria-hidden='true' />
}
