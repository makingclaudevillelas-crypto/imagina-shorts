// SET Lei 52: praça (town) / sala do Beto + props + overlay (carimbo LEI 52, notificações do banco: R$ 0,01 e o salário da cidade).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {Sala} from '../../engine/kits/casa/sala';
import {LeiStamp, Grade, Notif, ConfeteBurst, Fogos, SEF} from '../../engine/kits/sef/sef';
import {T as wordT, shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {StoryProps} from './props';
import {Realismo} from '../../engine/kits/sef/realismo';
import {X} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
import {LEI_T, NIGHT, MOON} from './look';
const BACK = {trees: [[0.12, 4.85], [-3.1, 5.0], [3.4, 5.0], [-8.5, 5.0], [9, 5.0]] as [number, number][], poles: [[-1.95, 5.05], [2.25, 5.05], [-5.8, 5.05], [6.4, 5.05]] as [number, number][]};
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => (<><StoryProps f={f} cam={cam} />{st.loc === 'casa' ? <Sala wall="#2c3a66" accent="#FFD23F" /> : <><Town tod={tod} />{X('rua2') && <Realismo cam={cam} f={f} back={BACK} night={NIGHT(f / 30)} moonDir={MOON} focus={[0, 1, 6.2]} />}</>}</>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  const fogos = (a: number, b: number) => Array.from({length: Math.floor((b - a) / 0.45)}, (_, i) => a + i * 0.45 + (i % 3) * 0.07);
  return <>
    <Fogos t={t} ts={[...fogos(0, R.academia), ...fogos(R.virada, R.contrato), ...fogos(R.bordao, 60)]} {...o} />
    <Grade t={t} {...o} leak={[wordT('virada', 'gritou:'), wordT('cida', 'mesmo.')]} redHit={[LEI_T(), wordT('contrato', 'milhão.')]} dark={t >= wordT('cida', 'até') && t < wordT('cida', 'paga') ? 0.35 : 0} />
    <Notif t={t} t0={wordT('neide', 'pagou') - 0.15} dur={2.2} title="Multa da promessa" sub="- R$ 300 • comeu 1 pastel" col={SEF.red} icon="📜" {...o} />
    <Notif t={t} t0={wordT('contrato', 'multa') - 0.2} dur={2.4} title="Contrato de Ano Novo" sub="Multa: R$ 1.000.000 se não ficar rico" col={SEF.red} icon="📜" {...o} />
    <Notif t={t} t0={wordT('cida', 'mesmo.') - 0.1} dur={2.4} title="Pix recebido" sub="+ R$ 1.000.000 • de: Beto para: Beto" col="#2BB673" icon="💸" {...o} />
    <ConfeteBurst t={t} ts={[wordT('cida', 'mesmo.')]} {...o} />
    <LeiStamp t={t} ti={LEI_T()} num="53" lei="PROMESSA VIRA CONTRATO" {...o} hideAfter={R.academia} />
  </>; };
