// SET Lei 47: rua de Sefossópolis (town kit com exp 'sef') + props + overlay (carimbo da lei, luz/cor, notificação).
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
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, cam, tod}) => (<><StoryProps f={f} cam={cam} /><Town tod={tod} /></>);
export const SetAfter: React.FC<P> = () => null;
import {LEI_T} from './look';
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30;
  return <>
    <Grade t={t} width={width} height={height} leak={[R.virada, wordT('pref', 'graça.')]} redHit={[LEI_T()]} dark={t >= R.ateque && t < R.virada ? 1 : 0} />
    <LeiStamp t={t} ti={LEI_T()} num="47" lei="SENHA = SUA IDADE" width={width} height={height} hideAfter={R.bordao} />
    <Notif t={t} t0={wordT('pref', 'graça.') - 0.2} dur={2.2} title="Passagem 047 PRAIA" sub="R$ 0,00 • PREFERENCIAL" col={SEF.teal} icon="🚌" width={width} height={height} />
  </>; };
