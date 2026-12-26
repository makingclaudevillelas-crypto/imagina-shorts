// SET Lei 52: praça (town) / sala do Beto + props + overlay (carimbo LEI 52, notificações do banco: R$ 0,01 e o salário da cidade).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {Sala} from '../../engine/kits/casa/sala';
import {LeiStamp, Grade, Notif, ConfeteBurst, SEF} from '../../engine/kits/sef/sef';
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
export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => (<><StoryProps f={f} cam={cam} />{st.loc === 'casa' ? <Sala wall="#2c3a66" accent="#FFD23F" /> : <><Town tod={tod} />{X('rua2') && <Realismo cam={cam} f={f} back={BACK} night={NIGHT(f / 30)} moonDir={MOON} focus={['hook', 'perigo', 'transito', 'dirigia', 'riu', 'lombada', 'quebrou', 'alarme', 'final', 'bordao'].includes(shotAt(f).name) ? [0, 1, 10.2] : [0, 1, 6.2]} />}</>}</>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  return <>
    <Grade t={t} {...o} leak={[wordT('quebrou', 'naquele'), wordT('final', 'buzinou')]} redHit={[LEI_T(), wordT('alarme', 'Duzentos')]} dark={t >= wordT('lombada', 'Na') && t < wordT('quebrou', 'quebrado') ? 0.3 : 0} />
    <Notif t={t} t0={0.25} dur={2.6} title="IPVA de Sefossópolis" sub="Quem buzinar paga o de todo mundo" col={SEF.red} icon="📯" {...o} />
    <Notif t={t} t0={wordT('alarme', 'Duzentos') - 0.15} dur={2.6} title="IPVA do Prefeito Amâncio" sub="200.000 carros • alarme tocou 8 h" col={SEF.red} icon="🚨" {...o} />
    <ConfeteBurst t={t} ts={[wordT('quebrou', 'naquele'), wordT('final', 'buzinou')]} {...o} />
    <LeiStamp t={t} ti={LEI_T()} num="54" lei="QUEM BUZINA PAGA O IPVA" {...o} hideAfter={R.silencio} />
  </>; };
