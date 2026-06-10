/* eslint-disable react/no-unknown-property */
'use client';
import { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, extend, useFrame } from '@react-three/fiber';
import { useGLTF, useTexture, Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import * as THREE from 'three';

extend({ MeshLineGeometry, MeshLineMaterial });

const BLANK_PIXEL =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

const FRONT_UV_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };


const DESKTOP_CAMERA_POSITION = [0, 0, 20];                                                                      
const DESKTOP_GRAVITY = [0, -0.1, 0];                                                                            
const DESKTOP_FOV = 10;                                                                                          

const MOBILE_CAMERA_POSITION = [0, 0, 12];
const MOBILE_GRAVITY = [0, -9.8, 0];                                                                                          
const MOBILE_FOV = 28;                                                                                                        

export default function Lanyard({
    transparent = true,
    frontImage = null,
    backImage = null,
    imageFit = 'cover',
    lanyardImage = null,
    lanyardWidth = 1.5
}) {
    const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Pilih konfigurasi kamera berdasarkan ukuran layar
    const cameraPosition = isMobile ? MOBILE_CAMERA_POSITION : DESKTOP_CAMERA_POSITION;
    const gravity = isMobile ? MOBILE_GRAVITY : DESKTOP_GRAVITY;
    const fov = isMobile ? MOBILE_FOV : DESKTOP_FOV;

    return (
        <div className="w-full h-full flex justify-center items-center">
            <Canvas
                camera={{ position: cameraPosition, fov: fov }}
                dpr={[1, isMobile ? 1.2 : 1.5]}
                gl={{ alpha: transparent }}
                onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)}
            >
                <ambientLight intensity={Math.PI} />
                <Suspense fallback={null}>
                    <Physics gravity={gravity}>
                        <Band
                            isMobile={isMobile}
                            frontImage={frontImage}
                            backImage={backImage}
                            imageFit={imageFit}
                            lanyardImage={lanyardImage}
                            lanyardWidth={lanyardWidth}
                        />
                    </Physics>
                </Suspense>
                <Environment blur={0.75}>
                    <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                </Environment>
            </Canvas>
        </div>
    );
}

function Band({
    maxSpeed = 100,
    minSpeed = 0,
    isMobile = false,
    frontImage = null,
    backImage = null,
    imageFit = 'cover',
    lanyardImage = null,
    lanyardWidth = 1.4
}) {
    const band = useRef(), fixed = useRef(), j1 = useRef(), j2 = useRef(), j3 = useRef(), card = useRef();
    const vec = new THREE.Vector3(), ang = new THREE.Vector3(), dir = new THREE.Vector3();
    const eulerRotation = new THREE.Euler();

    const segmentProps = {
        type: 'dynamic',
        canSleep: false,
        colliders: false,
        angularDamping: 25,
        linearDamping: 25
    };
    const gltf = useGLTF('/card.glb');
    const texture = useTexture(lanyardImage || '/Lanyard.png');
    const frontTex = useTexture(frontImage || BLANK_PIXEL);
    const backTex = useTexture(backImage || BLANK_PIXEL);

    // Efek kosong — hanya untuk memastikan texture ter-load sebelum render
    useEffect(() => {
        // Textures loaded
    }, [texture, frontTex, backTex]);

    const cardMap = useMemo(() => {
        if (!gltf || !gltf.materials || !gltf.materials.base) return new THREE.Texture();

        const baseMap = gltf.materials.base.map;
        const baseImg = baseMap?.image;
        const W = baseImg ? baseImg.width : 1024;
        const H = baseImg ? baseImg.height : 1024;

        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        if (!ctx) return new THREE.Texture();

        ctx.fillStyle = '#120F17';
        ctx.fillRect(0, 0, W, H);

        if (baseImg) ctx.drawImage(baseImg, 0, 0, W, H);

        const drawFitted = (img, rect) => {
            if (!img || !img.width) return;
            const rx = rect.x * W;
            const ry = rect.y * H;
            const rw = rect.w * W;
            const rh = rect.h * H;
            const scale = Math.max(rw / img.width, rh / img.height);
            const dw = img.width * scale;
            const dh = img.height * scale;
            const dx = rx + (rw - dw) / 2;
            const dy = ry + (rh - dh) / 2;
            ctx.save();
            ctx.beginPath();
            ctx.rect(rx, ry, rw, rh);
            ctx.clip();
            ctx.drawImage(img, dx, dy, dw, dh);
            ctx.restore();
        };

        if (frontImage && frontTex?.image) drawFitted(frontTex.image, FRONT_UV_RECT);
        if (backImage && backTex?.image) drawFitted(backTex.image, BACK_UV_RECT);

        const composite = new THREE.CanvasTexture(canvas);
        composite.colorSpace = THREE.SRGBColorSpace;
        if (baseMap) composite.flipY = baseMap.flipY;
        composite.needsUpdate = true;
        return composite;
    }, [gltf, frontImage, backImage, frontTex, backTex]);

    const [curve] = useState(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]));
    const [dragged, drag] = useState(false);
    const [hovered, hover] = useState(false);

    useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.2]);
    useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.5]);
    useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1.0]);
    useSphericalJoint(j3, card, [[0, 0, 0], [0, 2.766, 0]]);

    useEffect(() => {
        if (hovered) {
            document.body.style.cursor = dragged ? 'grabbing' : 'grab';
            return () => void (document.body.style.cursor = 'auto');
        }
    }, [hovered, dragged]);

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.03);

        // PROTEKSI INTERAKSI: Validasi translesi posisi agar tidak NaN sebelum di-set kedalam rigidBody
        if (dragged && card.current) {
            vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
            dir.copy(vec).sub(state.camera.position).normalize();
            vec.add(dir.multiplyScalar(state.camera.position.length()));

            const targetX = vec.x - dragged.x;
            const targetY = vec.y - dragged.y;
            const targetZ = vec.z - dragged.z;

            if (!isNaN(targetX) && !isNaN(targetY) && !isNaN(targetZ)) {
                [card, j1, j2, j3, fixed].forEach(ref => ref.current?.wakeUp());
                card.current.setNextKinematicTranslation({ x: targetX, y: targetY, z: targetZ });
            }
        }

        if (fixed.current && card.current && j1.current && j2.current && j3.current) {
            let hasNaN = false;

            [j1, j2].forEach(ref => {
                const trans = ref.current.translation();
                if (!trans || isNaN(trans.x) || isNaN(trans.y) || isNaN(trans.z)) {
                    hasNaN = true;
                    return;
                }
                if (!ref.current.lerped) {
                    ref.current.lerped = new THREE.Vector3(trans.x, trans.y, trans.z);
                }
                const clampedDistance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(trans)));
                ref.current.lerped.lerp(trans, dt * (minSpeed + clampedDistance * (maxSpeed - minSpeed)));
            });

            const t3 = j3.current.translation();
            const tf = fixed.current.translation();

            if (!t3 || isNaN(t3.x) || isNaN(t3.y) || isNaN(t3.z) ||
                !tf || isNaN(tf.x) || isNaN(tf.y) || isNaN(tf.z)) {
                hasNaN = true;
            }

            if (!hasNaN) {
                curve.points[0].copy(t3);
                if (j2.current.lerped) curve.points[1].copy(j2.current.lerped);
                if (j1.current.lerped) curve.points[2].copy(j1.current.lerped);
                curve.points[3].copy(tf);

                if (band.current) {
                    band.current.geometry.setPoints(curve.getPoints(isMobile ? 16 : 32));
                }
            }

            const currentRotation = card.current.rotation();
            const currentAngvel = card.current.angvel();

            if (currentRotation && currentAngvel &&
                !isNaN(currentRotation.x) && !isNaN(currentRotation.y) && !isNaN(currentRotation.z) && !isNaN(currentRotation.w) &&
                !isNaN(currentAngvel.x) && !isNaN(currentAngvel.y) && !isNaN(currentAngvel.z)) {

                eulerRotation.setFromQuaternion(
                    new THREE.Quaternion(
                        currentRotation.x,
                        currentRotation.y,
                        currentRotation.z,
                        currentRotation.w
                    )
                );

                ang.copy(currentAngvel);

                card.current.setAngvel({
                    x: ang.x,
                    y: ang.y - eulerRotation.y * 0.15,
                    z: ang.z
                }, true);
            }
        }
    });

    curve.curveType = 'chordal';
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

    if (!gltf || !gltf.nodes) return null;


    return (
        <>
            <group position={[0, 2.5, 0]}>
                <RigidBody ref={fixed} type="fixed" />
                <RigidBody position={[0, -0.6, 0]} ref={j1} {...segmentProps}><BallCollider args={[0.02]} /></RigidBody>
                <RigidBody position={[0, -1.2, 0]} ref={j2} {...segmentProps}><BallCollider args={[0.02]} /></RigidBody>
                <RigidBody position={[0, -1.8, 0]} ref={j3} {...segmentProps}><BallCollider args={[0.02]} /></RigidBody>

                <RigidBody
                    position={[0, -4.566, 0]}
                    ref={card}
                    {...segmentProps}
                    type={dragged ? 'kinematicPosition' : 'dynamic'}
                >
                    <CuboidCollider args={[0.45, 0.65, 0.01]} />

                    <group
                        scale={2.25}
                        position={[0, 0, 0]}
                        onPointerOver={() => hover(true)}
                        onPointerOut={() => hover(false)}
                        onPointerUp={e => (e.target.releasePointerCapture(e.pointerId), drag(false))}
                        onPointerDown={e => {
                            if (card.current) {
                                e.target.setPointerCapture(e.pointerId);
                                const cardPos = card.current.translation();
                                drag(new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(cardPos.x, cardPos.y, cardPos.z)));
                            }
                        }}
                    >
                        <mesh geometry={gltf.nodes.card.geometry}>
                            <meshPhysicalMaterial map={cardMap} clearcoat={isMobile ? 0 : 1} clearcoatRoughness={0.15} roughness={0.4} metalness={0.2} />
                        </mesh>
                        <mesh geometry={gltf.nodes.clip.geometry} material={gltf.materials.metal} material-roughness={0.3} />
                        <mesh geometry={gltf.nodes.clamp.geometry} material={gltf.materials.metal} />
                    </group>
                </RigidBody>
            </group>

            <mesh ref={band}>
                <meshLineGeometry />
                <meshLineMaterial color="white" depthTest={false} resolution={isMobile ? [1000, 2000] : [1000, 1000]} useMap map={texture} repeat={[-4, 1]} lineWidth={lanyardWidth} />
            </mesh>
        </>
    );
}

useGLTF.preload('/card.glb');