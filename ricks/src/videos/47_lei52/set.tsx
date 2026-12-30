// SET Lei 52: praça (town) / sala do Beto + props + overlay (carimbo LEI 52, notificações do banco: R$ 0,01 e o salário da cidade).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {Sala} from '../../engine/kits/casa/sala';
import {LeiStamp, Grade, Notif, ConfeteBurst, SEF} from '../../engine/kits/sef/sef';
import {T as wordT, shotAt} from '../../engine/core/clock';
import {BUS} from './stage';
import type {Stage} from './stage';
import {StoryProps} from './props';
import {Realismo} from '../../engine/kits/sef/realismo';
import {RuaReal} from '../../engine/kits/sef/real/rua';
import {loadReal} from '../../engine/kits/sef/real/mats';
import {CidadeAerea} from '../../engine/kits/sef/real/cidade';
import {X} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
import {LEI_T, NIGHT, MOON, ALT, CEU} from './look';
const BACK = {trees: [[0.12, 4.85], [-3.1, 5.0], [3.4, 5.0], [-8.5, 5.0], [9, 5.0]] as [number, number][], poles: [[-1.95, 5.05], [2.25, 5.05], [-5.8, 5.05], [6.4, 5.05]] as [number, number][]};
/** VGEO: mesmas árvores/postes; os dois que cairiam dentro do carro novo da Cida foram um pouco para o lado */
const BACKV = {trees: [[0.12, 4.85], [-3.9, 5.0], [3.4, 5.0], [-8.5, 5.0], [9, 5.0]] as [number, number][], poles: [[-5.0, 5.05], [2.25, 5.05], [-11.5, 5.05], [6.4, 5.05]] as [number, number][]};
export const ready = loadReal;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P & {cc?: any}> = ({f, st, cam, tod, cc}) => (<><StoryProps f={f} cam={cam} />{X('vgeo') ? <><RuaReal c={cc} sun={CEU(f / 30).dir} cam={cam} f={f} back={BACKV} night={NIGHT(f / 30)} focus={shotAt(f).name === 'onibus' ? [BUS[0], 1.5, BUS[2]] : [0, 1, 6.2]} show={st.loc !== 'casa'} />{f < 94 && <CidadeAerea t={f / 30} k={ALT(f / 30).k} />}{st.loc === 'casa' && <Sala wall="#8a6f58" accent="#8f7a62" />}</> : st.loc === 'casa' ? <Sala wall="#2c3a66" accent="#FFD23F" /> : <><Town tod={tod} />{X('rua2') && <Realismo cam={cam} f={f} back={BACK} night={NIGHT(f / 30)} moonDir={MOON} focus={shotAt(f).name === 'onibus' ? [BUS[0], 1.5, BUS[2]] : [0, 1, 6.2]} />}</>}</>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  const VIR = wordT('gente', 'gente.');
  return <>
    <Grade t={t} {...o} leak={[wordT('cida', 'carro'), wordT('rico', 'Beto.'), R.final + 1.5]} redHit={[LEI_T(), wordT('centavo', 'centavo.')]} dark={t >= wordT('gente', 'E') && t < VIR ? 0.45 : 0} />
    <Notif t={t} t0={wordT('centavo', 'salário') - 0.15} dur={2.6} title="Salário de dezembro" sub="R$ 0,01 • 0 horas dormidas" col={SEF.red} icon="🏦" {...o} />
    <Notif t={t} t0={wordT('rico', 'caiu') - 0.2} dur={2.4} title="Salário da cidade inteira" sub="+ R$ 1.000.000 • Faísca: 30 h" col="#2BB673" icon="🐉" {...o} />
    <ConfeteBurst t={t} ts={[wordT('cida', 'carro'), wordT('rico', 'Beto.')]} {...o} />
    <LeiStamp t={t} ti={LEI_T()} num="52" lei="QUEM DORME MAIS GANHA" {...o} hideAfter={R.padaria} />
  </>; };
