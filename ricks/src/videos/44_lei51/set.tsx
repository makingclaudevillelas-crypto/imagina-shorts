// SET Lei 51: rua + props + overlay (carimbo LEI 51; no fim a "letra da lei" em destaque).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {LeiStamp, Grade, Notif, SEF} from '../../engine/kits/sef/sef';
import {T as wordT} from '../../engine/core/clock';
import type {Stage} from './stage';
import {StoryProps} from './props';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, cam, tod}) => (<><StoryProps f={f} cam={cam} /><Town tod={tod} /></>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  return <>
    <Grade t={t} {...o} leak={[R.virada + 0.2]} redHit={[LEI_T()]} dark={t >= R.ateque && t < R.virada ? 1 : 0} />
    <LeiStamp t={t} ti={LEI_T()} num="51" lei="SÓ PARA PRA QUEM CANTA" {...o} hideAfter={R.bordao} />
    <Notif t={t} t0={wordT('lei2', 'canta,') - 0.2} dur={2.2} title="LEI Nº 51, art. 1º" sub={'"quem CANTA", não quem embarca'} col={SEF.orange} icon="§" {...o} />
  </>; };
