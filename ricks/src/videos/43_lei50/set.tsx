// SET Lei 50: rua + props + overlay (carimbo LEI 50, flashes de foto).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {LeiStamp, Grade} from '../../engine/kits/sef/sef';
import type {Stage} from './stage';
import {StoryProps, SNAPS} from './props';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, cam, tod}) => (<><StoryProps f={f} cam={cam} /><Town tod={tod} /></>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  const snaps = Object.values(SNAPS()).flat(), fl = snaps.map((s) => (t >= s && t < s + 0.15 ? 1 - (t - s) / 0.15 : 0)).reduce((a, b) => Math.max(a, b), 0);
  return <>
    <Grade t={t} {...o} leak={[R.virada + 0.4, R.juventude]} redHit={[LEI_T()]} dark={t >= R.ateque && t < R.virada ? 1 : 0} />
    {fl > 0 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.75 * fl}} />}
    <LeiStamp t={t} ti={LEI_T()} num="50" lei="1 FOTO = 1 MINUTO" {...o} hideAfter={R.bordao} />
  </>; };
