// SET Lei 49: rua + props + overlay (carimbo LEI 49, notificações de Pix).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {LeiStamp, Grade, Notif, SEF} from '../../engine/kits/sef/sef';
import {T as wordT} from '../../engine/core/clock';
import {RuaReal} from '../../engine/kits/sef/real/rua';
import {loadReal} from '../../engine/kits/sef/real/mats';
import {X} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {StoryProps} from './props';
import {SHOT_REAL as R} from './timeline';
import {LEI_T, CEU, ACESA} from './look';
const BACK = {lote: [0, 1, 2, 3, 5, 4, 6], trees: [[4.3, 4.5], [-4.9, 4.6], [12.9, 4.8], [-9.5, 5.0], [17.5, 5.0]] as [number, number][], poles: [[5.9, 4.6], [-6.8, 5.05], [11.4, 5.0], [-13, 5.05]] as [number, number][]};
const FOCO: Record<string, [number, number, number]> = {lei: [2, 1, 5.5], prefeito: [2, 1, 5.5], cida: [-1.9, 1, 6], audio: [-1.9, 1, 6], ninguem: [-1.2, 1, 6.2], ateque: [-1.9, 1, 6], vo: [-1, 1, 6]};
export const ready = loadReal;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P & {cc?: any}> = ({f, cam, tod, cc}) => (<><StoryProps f={f} cam={cam} />{X('vgeo') ? <RuaReal c={cc} sun={CEU(f / 30).dir} cam={cam} f={f} back={BACK} folhasAoFundo night={0} acesa={ACESA(f / 30)} focus={FOCO[shotAt(f).name] ?? [0, 1, 6]} show /> : <Town tod={tod} />}</>);
export const SetAfter: React.FC<P> = () => null;
const w = wordT;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  return <>
    <Grade t={t} {...o} leak={X('vgeo') ? [] : [R.virada + 0.3]} redHit={[LEI_T()]} dark={['ateque'].includes(shotAt(f).name) ? 1 : 0} />
    <LeiStamp t={t} ti={LEI_T()} num="49" lei="MENTIU? PIX." {...o} hideAfter={R.bordao} stay={X('humano') ? 0.85 : undefined} />
    <Notif t={t} t0={w('hook', 'Pix')} dur={1.4} title="Pix enviado" sub="- R$ 2,00" col={SEF.red} icon="Pix" {...o} />
    <Notif t={t} t0={w('exemplos', 'Somem')} dur={1.2} title="Pix enviado" sub="- R$ 2,00" col={SEF.red} icon="Pix" {...o} />
    <Notif t={t} t0={w('exemplos', 'Cinco')} dur={1.2} title="Pix enviado" sub="- R$ 5,00" col={SEF.red} icon="Pix" {...o} />
    {[0, 1, 2].map((i) => <Notif key={i} t={t} t0={w('cida', 'celular') + i * 0.35} dur={2.6 - i * 0.35} title="Pix recebido" sub={['+ R$ 2,00', '+ R$ 5,00', '+ R$ 2,00'][i]} col="#2BB673" icon="Pix" stack={i} esc={X('humano') ? 0.72 : 1} {...o} />)}
    <Notif t={t} t0={w('audio', 'casaco?') + 0.2} dur={1.4} title="Pix recebido" sub="+ R$ 2,00" col="#2BB673" icon="Pix" {...o} />
    <Notif t={t} t0={w('vo', 'Pix.')} dur={1.5} title="Pix recebido (Vó)" sub="+ R$ 2,00" col="#2BB673" icon="Pix" {...o} />
    <Notif t={t} t0={w('prefeito', 'Faliu.') - 0.1} dur={1.6} title="Saldo do prefeito" sub="R$ 0,00" col={SEF.red} icon="Pix" {...o} />
  </>; };
