// SET Lei 49: rua + props + overlay (carimbo LEI 49, notificações de Pix).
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
const w = wordT;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  return <>
    <Grade t={t} {...o} leak={[R.virada + 0.3]} redHit={[LEI_T()]} dark={t >= R.ateque && t < R.virada ? 1 : 0} />
    <LeiStamp t={t} ti={LEI_T()} num="49" lei="MENTIU? PIX." {...o} hideAfter={R.bordao} />
    <Notif t={t} t0={w('hook', 'Pix')} dur={1.4} title="Pix enviado" sub="- R$ 2,00" col={SEF.red} icon="Pix" {...o} />
    <Notif t={t} t0={w('exemplos', 'Somem')} dur={1.2} title="Pix enviado" sub="- R$ 2,00" col={SEF.red} icon="Pix" {...o} />
    <Notif t={t} t0={w('exemplos', 'Cinco')} dur={1.2} title="Pix enviado" sub="- R$ 5,00" col={SEF.red} icon="Pix" {...o} />
    {[0, 1, 2].map((i) => <Notif key={i} t={t} t0={w('cida', 'celular') + i * 0.35} dur={2.6 - i * 0.35} title="Pix recebido" sub={['+ R$ 2,00', '+ R$ 5,00', '+ R$ 2,00'][i]} col="#2BB673" icon="Pix" stack={i} {...o} />)}
    <Notif t={t} t0={w('audio', 'casaco?') + 0.2} dur={1.4} title="Pix recebido" sub="+ R$ 2,00" col="#2BB673" icon="Pix" {...o} />
    <Notif t={t} t0={w('vo', 'Pix.')} dur={1.5} title="Pix recebido (Vó)" sub="+ R$ 2,00" col="#2BB673" icon="Pix" {...o} />
    <Notif t={t} t0={w('prefeito', 'Faliu.') - 0.1} dur={1.6} title="Saldo do prefeito" sub="R$ 0,00" col={SEF.red} icon="Pix" {...o} />
  </>; };
