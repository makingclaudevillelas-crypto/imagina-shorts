// SET Especial 300: rua + props + overlay (carimbo LEI 300, botão INSCREVER-SE, metas, fogos e confete, luz de festa).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {LeiStamp, Grade, SubButton, MetaCard, Fogos, ConfeteBurst, SEF} from '../../engine/kits/sef/sef';
import {T as wordT} from '../../engine/core/clock';
import type {Stage} from './stage';
import {StoryProps} from './props';
import {SHOT_REAL as R} from './timeline';
import {LEI_T} from './look';
import {T300} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, cam, tod}) => (<><StoryProps f={f} cam={cam} /><Town tod={tod} /></>);
export const SetAfter: React.FC<P> = () => null;
const w = wordT;
export const FOGOS = () => [T300(), T300() + 0.5, T300() + 1.0, w('inscrito', 'trezentos'), w('inscrito', 'trezentos') + 0.4, w('inscrito', 'trezentos') + 0.8, w('inscrito', 'inscritos.') + 0.3, R.bordao + 0.5];
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  return <>
    <Grade t={t} {...o} leak={[T300(), R.virada + 0.2, w('inscrito', 'trezentos')]} redHit={[LEI_T()]} dark={t >= R.ateque && t < R.virada ? 1 : t < T300() ? 0.35 : 0} />
    <Fogos t={t} ts={FOGOS()} {...o} />
    <ConfeteBurst t={t} ts={[T300(), w('inscrito', 'trezentos')]} {...o} />
    <LeiStamp t={t} ti={LEI_T()} num="300" lei="CLICOU? VIROU MORADOR" {...o} hideAfter={R.metas} />
    <SubButton t={t} t0={w('virada', 'inscrever,') - 0.25} t1={R.inscrito + 1.2} {...o} y={0.73} />
    <MetaCard t={t} t0={w('metas', 'trezentos')} t1={w('metas', 'E') - 0.1} icon="💬" goal="300 COMENTÁRIOS" reward="SUA LEI VIRA VÍDEO" col={SEF.teal} {...o} y={0.035} />
    <MetaCard t={t} t0={w('metas', 'mil')} t1={R.bordao} icon="❤️" goal="1.000 CURTIDAS" reward="A DONA CIDA ABRE A BOLSA" col={SEF.red} {...o} y={0.035} />
  </>; };
