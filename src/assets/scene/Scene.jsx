import abrildos1 from "../abrildos1.jpeg";
import abrildos2 from "../abrildos2.jpeg";
import mayouno1 from "../mayouno1.jpeg";
import mayouno2 from "../mayouno2.jpeg";
import mayovtr1 from "../mayovtr1.jpeg";
import mayovtr2 from "../mayovtr2.jpeg";
import juns1 from "../juns1.jpeg";
import juns2 from "../juns2.jpeg";
import jundc1 from "../jundc1.jpeg";
import jundc2 from "../jundc2.jpeg";
import cn1 from "../cn1.png";
import cn2 from "../cn2.png";
import cn3 from "../cn3.png";
import cn4 from "../cn4.png";
import cn5 from "../cn5.png";
import cn6 from "../cn6.png";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";
import { useEffect, useMemo, useRef, useState } from "react";

const memories = [
  {
    id: "1",
    title: "2 de abril",
    text: "El primer día en el que nos vimos después de hacer lo nuestro oficial. Después de suplicar a mis padres durante semanas, pude ir a veros a Rebeca y a ti. Cuando te vi salir de tu portal por primera vez, la verdad es que no sabía cómo reaccionar. Nos dimos nuestro primer beso. Y ese día a partir de ese instante, la verdad es que fue uno de los días más bonitos de mi vida.",
    image: "",
    layout: "two-16x9",
    photos: [
  { id: "1-1", ratio: "9:16", label: "Foto 1", src: abrildos1 },
  { id: "1-2", ratio: "9:16", label: "Foto 2", src: abrildos2 },
],
  },
  {
    id: "2",
    title: "1 de mayo",
    text: "La primera vez que cogí un bus para ir a verte. Estar sentado una hora y media pensando que voy a poder darte un abrazo superfuerte se hace eterno. Aunque no estuvimos taaaanto rato juntos, mereció todo muchísimo la pena y disfrutamos un montonazo el día. Me dio mucha penita despedirme de ti en la estación pero ambos sabemos que todo esto merece la pena",
    image: "",
    layout: "two-16x9",
    photos: [
  { id: "2-1", ratio: "9:16", label: "Foto 1", src: mayouno1 },
  { id: "2-2", ratio: "9:16", label: "Foto 2", src: mayouno2 },
],
  },
  {
    id: "3",
    title: "23 de mayo",
    text: "La primera vez que viniste a casitaaaa. Conociste a mi familia, a brais, te enseñé mi casa y me hiciste lo que puedo presumir como el regalo más bonito que jamás me han hecho, y que orgullosamente pongo en mi habitación. Comimos unas pizzas súper ricas y disfrutamos el resto de la tarde a nuestra manera, como taaaaaanto (excesivamente) nos gusta. Me gustas tanto amor",
    image: "",
    layout: "two-16x9",
    photos: [
  { id: "3-1", ratio: "9:16", label: "Foto 1", src: mayovtr1 },
  { id: "3-2", ratio: "9:16", label: "Foto 2", src: mayovtr2 },
],
  },
  {
    id: "4",
    title: "6 de junio",
    text: "De las mejores sorpresas que me han dado jamás. Que estuvieses en un momento tan importante para mí realmente significa mucho muchísimo. Comimos super bien en el coreano y luego fuimos a mi casa a matar las horas juntitos. Conocí a mis queridos suegros que me cayeron super geniaaaaaal",
    image: "",
    layout: "mixed-4x3-16x9",
    photos: [
  { id: "4-1", ratio: "4:3", label: "Foto 1", src: juns1 },
  { id: "4-2", ratio: "9:16", label: "Foto 2", src: juns2 },
],
  },
  {
    id: "5",
    title: "19 de junio",
    text: "Madrugar para ver a mi princesa realmente no es nada malo. Desde la charla en tu insti a comer en tu casita, todo fue muy divertido. En contra de todo pronóstico, nos lo pasamos muy, pero que muy bien, y en general fue un día súper romántico que me hace dar volteretas ahora cuando se pasa por mi cabeza",
    image: "",
    layout: "two-16x9",
    photos: [
  { id: "5-1", ratio: "9:16", label: "Foto 1", src: jundc1 },
  { id: "5-2", ratio: "9:16", label: "Foto 2", src: jundc2 },
],
  },
  {
    id: "6",
    title: "Las risas contigo",
    text: "Cada coña que hacemos juntos, cada vez que decimos que algo 'ha picado' o nos descojonamos vivos, si es a tu lado esas cosas son mil veces más graciosas y considero que construyen una relación súper bonita entre nosotros. Me haces súper feliz, eso tenlo claro el resto de tu vida",
    image: "",
    layout: "six-grid",
   photos: [
  { id: "6-1", ratio: "9:16", label: "Foto 1", src: cn1 },
  { id: "6-2", ratio: "9:16", label: "Foto 2", src: cn2 },
  { id: "6-3", ratio: "9:16", label: "Foto 3", src: cn3 },
  { id: "6-4", ratio: "9:16", label: "Foto 4", src: cn4 },
  { id: "6-5", ratio: "9:16", label: "Foto 5", src: cn5 },
  { id: "6-6", ratio: "9:16", label: "Foto 6", src: cn6 },
],
  },
];

const centerMemory = {
  id: "3-center",
  title: "Mensaje final",
  text: "Aunque creas que hacer esto por ti sea un esfuerzo inhumano o que 'no hace falta', sinceramente daría el mundo y todo lo que fuese por ti (como para no hacer estas chorradas de vez en cuando). Yo espero que esto te haga hecho ilusión y te de algo de felicidad, porque quiero que todo esto merezca mucho la pena y que te enamores más de mí, así podemos vivir tooooda la vida juntos, casarnos, tener hijos y todo lo que te puedas imaginar. Eres mi mundo entero, bebé, y nunca me cansaré de decirte lo mucho que te quiero. Para mi princesita, el amor de mi vida, mi pequeñaja",
  image: "",
  layout: "text-only",
  photos: [],
};

function Sprinkle({ position, rotation, color, scale = 1 }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={[0.04, 0.012, 0.04]} />
      <meshStandardMaterial color={color} roughness={0.42} />
    </mesh>
  );
}

function Drip({ position, color, scale = 1 }) {
  return (
    <mesh position={position} scale={scale}>
      <cylinderGeometry args={[0.05, 0.08, 0.34, 12]} />
      <meshStandardMaterial color={color} roughness={0.72} />
    </mesh>
  );
}

function MemoryPhoto({ photo }) {
  const ratio =
    photo?.ratio === "4:3" ? "4 / 3" : photo?.ratio === "9:16" ? "9 / 16" : "16 / 9";
  const label = photo?.label || "Foto";
  const hasSrc = Boolean(photo?.src);

  return (
    <div
      style={{
        aspectRatio: ratio,
        borderRadius: 16,
        overflow: "hidden",
        border: "1px dashed rgba(78, 70, 120, 0.25)",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.96), rgba(246,242,255,0.96))",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.55)",
        position: "relative",
      }}
    >
      {hasSrc ? (
        <img
          src={photo.src}
          alt={label}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: 6,
            color: "#5f5a88",
            textAlign: "center",
            padding: 12,
          }}
        >
          <div style={{ fontWeight: 900, fontSize: 14 }}>{label}</div>
          <div style={{ fontSize: 12, opacity: 0.72 }}>{photo?.ratio || "9:16"}</div>
        </div>
      )}
    </div>
  );
}

function MemoryMedia({ memory }) {
  const photos = memory?.photos || [];
  if (!photos.length || memory?.layout === "text-only") {
    return null;
  }

  if (memory.layout === "six-grid") {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
          gap: 8,
          marginBottom: 14,
          width: "100%",
        }}
      >
        {photos.map((photo) => (
          <MemoryPhoto key={photo.id} photo={photo} />
        ))}
      </div>
    );
  }

  if (photos.length === 2) {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 10,
          marginBottom: 14,
          width: "100%",
        }}
      >
        {photos.map((photo) => (
          <MemoryPhoto key={photo.id} photo={photo} />
        ))}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gap: 10,
        marginBottom: 14,
      }}
    >
      {photos.map((photo) => (
        <MemoryPhoto key={photo.id} photo={photo} />
      ))}
    </div>
  );
}

function Candle({
  position,
  color = "#ffd1dc",
  blown,
  onClick,
  isCenter = false,
  scale = 1,
}) {
  const groupRef = useRef(null);
  const flameRef = useRef(null);
  const smokeRef = useRef(null);
  const hoverRef = useRef(false);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.8 + position[0] * 2) * 0.08;
      groupRef.current.position.y =
        position[1] + Math.sin(t * 2 + position[0]) * 0.008;

      const target = hoverRef.current ? scale * 1.07 : scale;
      groupRef.current.scale.lerp(
        new THREE.Vector3(target, target, target),
        0.12
      );
    }

    if (flameRef.current) {
      if (blown) {
        flameRef.current.visible = false;
        flameRef.current.scale.lerp(new THREE.Vector3(0.001, 0.001, 0.001), 0.2);
      } else {
        flameRef.current.visible = true;
        const pulse = 1 + Math.sin(t * 10 + position[0]) * 0.08;
        flameRef.current.scale.lerp(
          new THREE.Vector3(pulse, pulse, pulse),
          0.18
        );
      }
    }

    if (smokeRef.current) {
      if (blown) {
        smokeRef.current.visible = true;
        smokeRef.current.position.y =
          0.92 + Math.sin(t * 1.7 + position[0]) * 0.05;
        smokeRef.current.rotation.z = Math.sin(t * 1.2 + position[0]) * 0.14;
        smokeRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
      } else {
        smokeRef.current.visible = false;
        smokeRef.current.scale.lerp(new THREE.Vector3(0.001, 0.001, 0.001), 0.2);
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      onPointerOver={() => {
        hoverRef.current = true;
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        hoverRef.current = false;
        document.body.style.cursor = "default";
      }}
    >
      {/* Cuerpo de la vela */}
      <mesh position={[0, 0.31, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.62, 20]} />
        <meshStandardMaterial color={isCenter ? "#fff2f8" : color} roughness={0.56} />
      </mesh>

      {/* Brillo lateral */}
      <mesh position={[0.018, 0.31, 0.045]}>
        <cylinderGeometry args={[0.02, 0.02, 0.58, 12]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>

      {/* Punta / cera superior */}
      <mesh position={[0, 0.65, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial
          color={blown ? "#6c7a86" : "#ffd166"}
          emissive={blown ? "#000000" : "#ffe8a3"}
          emissiveIntensity={blown ? 0 : 0.85}
        />
      </mesh>

      {/* Pequeño pabilo */}
      <mesh position={[0, 0.73, 0]}>
        <cylinderGeometry args={[0.01, 0.012, 0.055, 10]} />
        <meshStandardMaterial color="#4d3b3b" roughness={0.95} />
      </mesh>

      {/* Llama */}
      <group ref={flameRef} position={[0, 0.805, 0]}>
        <mesh>
          <coneGeometry args={[0.085, 0.22, 18]} />
          <meshStandardMaterial
            color="#ffb703"
            emissive="#ff8c00"
            emissiveIntensity={1.4}
          />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <coneGeometry args={[0.045, 0.11, 18]} />
          <meshStandardMaterial
            color="#fff2be"
            emissive="#fff2be"
            emissiveIntensity={1.8}
          />
        </mesh>
      </group>

      {/* Humo */}
      <group ref={smokeRef} position={[0, 0.94, 0]}>
        <mesh position={[0, 0.03, 0]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#cfd4db" transparent opacity={0.28} />
        </mesh>
        <mesh position={[0.04, 0.11, 0]}>
          <sphereGeometry args={[0.038, 16, 16]} />
          <meshStandardMaterial color="#cfd4db" transparent opacity={0.22} />
        </mesh>
        <mesh position={[-0.035, 0.19, 0]}>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial color="#cfd4db" transparent opacity={0.18} />
        </mesh>
      </group>
    </group>
  );
}

function CakeScene({ blownIds, onBlow, allBlown }) {
  const cakeRef = useRef(null);

  const candlePositions = useMemo(() => {
    const count = memories.length;
    const radius = 1.02;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return [Math.cos(angle) * radius, 1.115, Math.sin(angle) * radius];
    });
  }, []);

  const dripData = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => {
      const angle = (i / 22) * Math.PI * 2;
      const x = Math.cos(angle) * 1.02;
      const z = Math.sin(angle) * 1.02;
      return {
        position: [x, 0.91, z],
        color: i % 2 === 0 ? "#fff3f8" : "#ffe1ec",
        scale: 0.9 + (i % 3) * 0.1,
      };
    });
  }, []);

  const sprinkleData = useMemo(() => {
    const palette = ["#ffd166", "#ff8fab", "#a0e7e5", "#cdb4db", "#f7a072", "#ffffff"];
    return Array.from({ length: 34 }, (_, i) => {
      const angle = (i / 34) * Math.PI * 2 + (i % 5) * 0.11;
      const radius = 0.22 + (i % 6) * 0.12;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      return {
        position: [x, 1.155 + (i % 3) * 0.003, z],
        rotation: [Math.random() * Math.PI, angle, Math.random() * Math.PI],
        color: palette[i % palette.length],
        scale: 1 + (i % 4) * 0.1,
      };
    });
  }, []);

  const pearlData = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      return {
        position: [Math.cos(angle) * 1.07, 1.075, Math.sin(angle) * 1.07],
        color: i % 2 === 0 ? "#fff5fa" : "#ffe8f1",
      };
    });
  }, []);

  const berryData = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      const angle = (i / 5) * Math.PI * 2 + 0.22;
      return {
        position: [Math.cos(angle) * 0.62, 1.13, Math.sin(angle) * 0.62],
        leafRotation: [0.7, angle, 0.2],
      };
    });
  }, []);

  const lowerDecorData = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => {
      const angle = (i / 14) * Math.PI * 2;
      return {
        position: [Math.cos(angle) * 1.55, 0.12, Math.sin(angle) * 1.55],
        color: i % 2 === 0 ? "#ffffff" : "#ff8fab",
      };
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!cakeRef.current) return;

    cakeRef.current.rotation.y = Math.sin(t * 0.18) * 0.14;
    cakeRef.current.position.y = Math.sin(t * 1.2) * 0.02;
    if (allBlown) {
      cakeRef.current.rotation.x = Math.sin(t * 0.25) * 0.02;
    } else {
      cakeRef.current.rotation.x = 0;
    }
  });

  return (
    <>
      <ambientLight intensity={allBlown ? 1.55 : 1.28} />
      <directionalLight position={[5, 7, 5]} intensity={allBlown ? 1.7 : 1.45} />
      <pointLight position={[-4, 4, 3]} intensity={0.7} />
      <pointLight position={[0, 6, 0]} intensity={allBlown ? 0.85 : 0.5} />
      {/* Plato */}
      <mesh position={[0, -1.05, 0]} receiveShadow>
        <cylinderGeometry args={[2.35, 2.35, 0.18, 64]} />
        <meshStandardMaterial color="#f7f4ff" roughness={0.28} metalness={0.02} />
      </mesh>

      {/* Sombra */}
      <ContactShadows
        position={[0, -1.16, 0]}
        opacity={0.42}
        blur={2.4}
        scale={18}
        far={5}
      />

      {/* Tarta */}
      <group ref={cakeRef}>
        {/* Base inferior */}
        <mesh position={[0, -0.36, 0]} castShadow>
          <cylinderGeometry args={[1.56, 1.66, 1.02, 64]} />
          <meshStandardMaterial color="#f5a3c2" roughness={0.95} />
        </mesh>

        {/* Crema entre pisos */}
        <mesh position={[0, 0.17, 0]} castShadow>
          <cylinderGeometry args={[1.59, 1.59, 0.08, 64]} />
          <meshStandardMaterial color="#fff2f7" roughness={0.42} />
        </mesh>

        {/* Piso superior */}
        <mesh position={[0, 0.64, 0]} castShadow>
          <cylinderGeometry args={[1.0, 1.08, 0.82, 64]} />
          <meshStandardMaterial color="#ffc7df" roughness={0.92} />
        </mesh>

        {/* Glaseado superior */}
        <mesh position={[0, 1.08, 0]} castShadow>
          <cylinderGeometry args={[1.08, 1.08, 0.09, 64]} />
          <meshStandardMaterial color="#fff7fb" roughness={0.36} />
        </mesh>

        {/* Gotas de glaseado */}
        {dripData.map((d, i) => (
          <Drip
            key={`drip-${i}`}
            position={d.position}
            color={d.color}
            scale={d.scale}
          />
        ))}

        {/* Perlas alrededor del borde superior */}
        {pearlData.map((p, i) => (
          <mesh key={`pearl-${i}`} position={p.position}>
            <sphereGeometry args={[0.055, 14, 14]} />
            <meshStandardMaterial color={p.color} roughness={0.38} />
          </mesh>
        ))}

        {/* Decoración del primer piso */}
        {lowerDecorData.map((d, i) => (
          <mesh key={`lower-${i}`} position={d.position}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color={d.color} roughness={0.4} />
          </mesh>
        ))}

        {/* Sprinkles */}
        {sprinkleData.map((s, i) => (
          <Sprinkle
            key={`spr-${i}`}
            position={s.position}
            rotation={s.rotation}
            color={s.color}
            scale={s.scale}
          />
        ))}

        {/* Frutas / decoración superior */}
        {berryData.map((b, i) => (
          <group key={`berry-${i}`} position={b.position} rotation={b.leafRotation}>
            <mesh position={[0, 0.08, 0]}>
              <sphereGeometry args={[0.1, 18, 18]} />
              <meshStandardMaterial color="#d62839" roughness={0.36} />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <coneGeometry args={[0.06, 0.12, 5]} />
              <meshStandardMaterial color="#7cb342" roughness={0.7} />
            </mesh>
          </group>
        ))}

        {/* Cherry central */}
        <mesh position={[0, 1.16, 0]}>
          <sphereGeometry args={[0.09, 18, 18]} />
          <meshStandardMaterial color="#d62839" roughness={0.33} metalness={0.08} />
        </mesh>

        {/* Velas alrededor */}
        {memories.map((m, i) => (
          <Candle
            key={m.id}
            position={candlePositions[i]}
            color={i % 2 === 0 ? "#ffd1dc" : "#ffe3a3"}
            blown={blownIds.includes(m.id)}
            onClick={() => onBlow(m.id, m)}
          />
        ))}

        {/* Vela central del 3 */}
        <Candle
          position={[0, 1.115, 0]}
          color="#fff2f8"
          isCenter
          blown={blownIds.includes("3-center")}
          scale={1.12}
          onClick={() => onBlow("3-center", centerMemory)}
        />
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={5.8}
        maxDistance={10.5}
        rotateSpeed={0.7}
        target={[0, 0.42, 0]}
      />
    </>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [blownIds, setBlownIds] = useState([]);
  const [allBlown, setAllBlown] = useState(false);

  const totalCandles = memories.length + 1;

  const confetti = useMemo(() => {
    const palette = ["#ff8fab", "#ffd166", "#a0e7e5", "#cdb4db", "#f7a072", "#ffffff"];
    return Array.from({ length: 48 }, (_, i) => {
      const left = (i * 7.7 + (i % 4) * 3.1) % 100;
      const delay = (i % 12) * 0.16;
      const duration = 5.5 + (i % 6) * 0.55;
      const size = 7 + (i % 4) * 2;
      const drift = i % 2 === 0 ? 24 + (i % 5) * 6 : -(20 + (i % 5) * 7);
      return {
        left,
        delay,
        duration,
        size,
        drift,
        color: palette[i % palette.length],
        rotate: (i * 33) % 360,
      };
    });
  }, []);


  useEffect(() => {
    document.body.style.cursor = "default";
    return () => {
      document.body.style.cursor = "default";
    };
  }, []);

  useEffect(() => {
    if (blownIds.length === totalCandles) {
      const timer = setTimeout(() => setAllBlown(true), 650);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [blownIds, totalCandles]);

  const blowCandle = (id, memory) => {
    setBlownIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setSelected(memory);
  };

  const resetScene = () => {
    setSelected(null);
    setBlownIds([]);
    setAllBlown(false);
    document.body.style.cursor = "default";
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background:
          "radial-gradient(circle at top, #fffafc 0%, #fff1f7 35%, #f4f6ff 100%)",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes confettiFall {
          0% {
            transform: translate3d(0, -18vh, 0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            transform: translate3d(var(--drift), 118vh, 0) rotate(760deg);
            opacity: 0;
          }
        }

        @keyframes floatGlow {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -10px, 0); }
        }

        @keyframes softPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
      `}</style>

      {/* HUD */}
      <div
        style={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 25,
          padding: "14px 18px",
          borderRadius: 20,
          background: "rgba(255,255,255,0.88)",
          border: "1px solid rgba(255,255,255,0.82)",
          boxShadow: "0 10px 26px rgba(0,0,0,0.09)",
          backdropFilter: "blur(10px)",
          maxWidth: 320,
          width: "min(320px, calc(100vw - 32px))",
        }}
      >
        <div style={{ fontWeight: 900, color: "#2e2b45", fontSize: 16 }}>
          Tres meses con mi niñaaaaaa
        </div>
        <div style={{ color: "#6a6782", fontSize: 13, marginTop: 6, lineHeight: 1.4 }}>
          Haz click en cada vela para abrir una sorpresita.
        </div>
      </div>

      <button
        onClick={resetScene}
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 25,
          border: "none",
          borderRadius: 16,
          padding: "12px 16px",
          background: "linear-gradient(135deg, #2e2b45, #5f5a88)",
          color: "white",
          fontWeight: 800,
          cursor: "pointer",
          boxShadow: "0 10px 18px rgba(46,43,69,0.18)",
        }}
      >
        Reiniciar
      </button>

      <div
  style={{
    position: "fixed",
    bottom: 16,
    left: 16,
    right: 16,
    zIndex: 20,
    display: "flex",
    justifyContent: "center",
  }}
>
  <div
    style={{
      padding: "12px 18px",
      borderRadius: 999,
      background: "rgba(255,255,255,0.75)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255,255,255,0.75)",
      color: "#6a6782",
      fontSize: 13,
      boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
      animation: "floatGlow 6s ease-in-out infinite",
      width: "min(650px, 100%)",
      textAlign: "center",
    }}
  >
    Por celebrar muchos más meses a tu lado, pequeñaja.
    Eres lo mejor que me ha pasado. 🤍
  </div>
</div>


      <Canvas
        style={{ width: "100%", height: "100%" }}
        camera={{ position: [0, 2.9, 8.35], fov: 36 }}
      >
        <CakeScene blownIds={blownIds} onBlow={blowCandle} allBlown={allBlown} />
      </Canvas>

      {/* Modal de recuerdos */}
      {selected && !allBlown && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(4px)",
            padding: 18,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(440px, 96vw)",
              borderRadius: 24,
              overflow: "hidden",
              background: "linear-gradient(180deg, #ffffff, #fff7fb)",
              border: "1px solid rgba(255,255,255,0.9)",
              boxShadow: "0 22px 60px rgba(0,0,0,0.23)",
              animation: "softPulse 2.8s ease-in-out infinite",
            }}
          >
            <div
              style={{
                padding: "16px 18px",
                background: "linear-gradient(135deg, #ffbfd6, #ffe3ee)",
                color: "#2e2b45",
                fontWeight: 900,
                fontSize: 15,
              }}
            >
              {selected.title}
            </div>

            <div style={{ padding: 18 }}>
              <MemoryMedia memory={selected} />

              <p
                style={{
                  margin: 0,
                  fontSize: 18,
                  lineHeight: 1.55,
                  color: "#2e2b45",
                  fontWeight: 700,
                  textAlign: "center",
                  whiteSpace: "pre-wrap",
                }}
              >
                {selected.text}
              </p>

              <div
                style={{
                  marginTop: 18,
                  display: "flex",
                  gap: 10,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() => setSelected(null)}
                  style={{
                    border: "none",
                    borderRadius: 14,
                    padding: "10px 16px",
                    background: "#ece8ff",
                    color: "#2e2b45",
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Final */}
      {allBlown && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "rgba(15, 12, 26, 0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            padding: 18,
          }}
        >
          {confetti.map((piece, i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                top: "-15vh",
                left: `${piece.left}%`,
                width: piece.size,
                height: piece.size * 0.36,
                borderRadius: 999,
                background: piece.color,
                opacity: 0,
                transform: `rotate(${piece.rotate}deg)`,
                ["--drift"]: `${piece.drift}px`,
                animation: `confettiFall ${piece.duration}s linear infinite`,
                animationDelay: `${piece.delay}s`,
                boxShadow: "0 0 0 1px rgba(255,255,255,0.15)",
              }}
            />
          ))}

          <div
            style={{
              width: "min(560px, 94vw)",
              borderRadius: 28,
              padding: 26,
              textAlign: "center",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,247,252,0.96))",
              border: "1px solid rgba(255,255,255,0.9)",
              boxShadow: "0 28px 70px rgba(0,0,0,0.28)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div style={{ fontSize: 42, lineHeight: 1 }}>🎉</div>
            <h1 style={{ margin: "10px 0 8px", color: "#2e2b45", fontSize: 34 }}>
              3 meses contigo
            </h1>
            <p
              style={{
                margin: 0,
                color: "#2e2b45",
                fontSize: 18,
                lineHeight: 1.6,
                fontWeight: 700,
              }}
            >
              Has apagado todas las velas. Gracias por estos tres meses tan bonitos
              y por hacer que cada recuerdo contigo valga muchísimo más.
            </p>

            <button
              onClick={resetScene}
              style={{
                marginTop: 20,
                border: "none",
                borderRadius: 14,
                padding: "12px 18px",
                background: "#2e2b45",
                color: "white",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              Volver a empezar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}