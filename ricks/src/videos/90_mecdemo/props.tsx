// demo props: the kid's ball (real bounces from his hand, every 1.1 s)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import {ballDrop, cv, T} from '../../engine/kits/props/common';
import {stage} from './stage';
export const StoryProps: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const ball = useMemo(() => { const [c, g] = cv(128, 64); g.fillStyle = '#e8402a'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#ffffff'; g.fillRect(0, 28, 128, 8); g.fillRect(60, 0, 8, 64);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), lookToon({color: '#ffffff', map: T(c)})); m.castShadow = true; return m; }, []);
  const st = stage(f), kid = st.people.find((p) => p.who === 'kid')!, q = charPts(kid, f, cam), t = f / 30;
  const per = 1.1, ph = t % per, hand = q.handR.clone();
  // drop from the hand, two-three real bounces, then the next dribble (the ball is pushed down: vy0 = -2.2)
  const b = ballDrop(ph, Math.max(0.5, hand.y), -2.4, 0.12, 0.75);
  ball.position.set(hand.x + 0.05, b.y, hand.z + 0.15); ball.rotation.z = -t * 3;
  return <primitive object={ball} dispose={null} />;
};
