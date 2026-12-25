// SET Lei 67: praça (town) / sala do Beto + props + overlay (carimbo LEI 67 com o MEME do 67: contraste estourado, "67" gigante).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {Sala} from '../../engine/kits/casa/sala';
import {LeiStamp, Grade, Meme67, SEF} from '../../engine/kits/sef/sef';
import {T as wordT} from '../../engine/core/clock';
import type {Stage} from './stage';
import {StoryProps} from './props';
import {SHOT_REAL as R} from './timeline';
import {LEI_T, MEME} from './look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => (<><StoryProps f={f} cam={cam} />{st.loc === 'casa' ? <Sala wall="#f2dcc0" accent="#d0602a" /> : <Town tod={tod} />}</>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height}, [m0, m1] = MEME();
  return <>
    <Grade t={t} {...o} leak={[R.virada + 0.6, wordT('dragao', 'dragãozinho.')]} redHit={[LEI_T()]} dark={t >= R.ateque && t < R.virada ? 1 : t >= R.virada && t < wordT('virada', 'O') ? 0.6 : 0} tint={t >= R.virada && t < wordT('virada', 'O') ? 'rgba(40,60,160,.6)' : undefined} />
    <Meme67 t={t} t0={m0} t1={m1} {...o} />
    <LeiStamp t={t} ti={LEI_T()} num="67" lei="CHOQUE SEU OVO" {...o} hideAfter={R.bordao} />
  </>; };
