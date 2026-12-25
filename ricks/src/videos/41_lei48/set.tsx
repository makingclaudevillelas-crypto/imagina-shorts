// SET Lei 48: rua de Sefossópolis + props + overlay (carimbo LEI 48 e, no fim, LEI 48-B da Dona Cida).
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
import {LEI_T, LEI2_T} from './look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, cam, tod}) => (<><StoryProps f={f} cam={cam} /><Town tod={tod} /></>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, night = t >= R.meia && t < R.praca;
  return <>
    <Grade t={t} width={width} height={height} leak={[R.virada + 0.6]} redHit={[LEI_T(), LEI2_T()]} dark={t >= R.ateque && t < R.virada ? 1 : night ? 0.7 : 0} tint={night ? 'rgba(40,60,160,.6)' : undefined} />
    <LeiStamp t={t} ti={LEI_T()} num="48" lei="ATRASOU? ESTÁTUA." width={width} height={height} hideAfter={LEI2_T() - 0.4} />
    <LeiStamp t={t} ti={LEI2_T()} num="48-B" lei="IDOSO NÃO PAGA BOLETO" width={width} height={height} hideAfter={R.bordao} stay={1.6} />
    <Notif t={t} t0={wordT('cida', 'pagou')} dur={1.8} title="Boleto pago ✔" sub="- R$ 89,90 (Dona Cida)" col="#2BB673" icon="✔" width={width} height={height} />
  </>; };
