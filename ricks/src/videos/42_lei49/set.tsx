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
import {SHOT_REAL as R, palavra, TM} from './timeline';
import {CAMERA as CAM, espelho, quadFone} from './cena';
import {Espelho, Sigma, SigmaApp} from '../../engine/kits/sef/sigma';
import {mansao} from '../../engine/kits/sef/real/mansao';
import {MX} from './stage';
import {LEI_T, CEU, ACESA} from './look';
const BACK = {lote: [0, 1, 2, 3, 5, 4, 6], trees: [[4.3, 4.5], [-4.9, 4.6], [12.9, 4.8], [-9.5, 5.0], [17.5, 5.0]] as [number, number][], poles: [[5.9, 4.6], [-6.8, 5.05], [11.4, 5.0], [-13, 5.05]] as [number, number][]};
const FOCO: Record<string, [number, number, number]> = {lei: [2, 1, 5.5], prefeito: [2, 1, 5.5], cida: [-1.9, 1, 6], audio: [-1.9, 1, 6], ninguem: [-1.2, 1, 6.2], ateque: [-1.9, 1, 6], vo: [-1, 1, 6]};
export const ready = loadReal;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
const sigma = () => X('vgeo') && !!R.mansao;
export const CAMERA = X('saida=3') && X('vgeo') ? CAM : undefined;
const Mansao: React.FC<{f: number}> = ({f}) => { const S = React.useMemo(() => { const m = mansao(); m.G.position.x = MX; return m; }, []); S.poe(f / 30, f / 30 < palavra('celular') - .1); return <primitive object={S.G} dispose={null} />; };
/** telas do SigmaBank espelhadas: entram por baixo da legenda */
export const Under: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, e = sigma() ? espelho(t) : null; if (!e || e.g <= 0) return null; const q = quadFone(f, width, height); if (!q) return null; const w = palavra;
  const A = e.cena === 'hook' ? {nome: 'Beto', saldo: 12.4, pix: [{t0: w('Pix') + .05, valor: -2, quem: 'mentira detectada · para: Mãe'}]} : e.cena === 'exemplos' ? {nome: 'Juju', saldo: 31.9, pix: [{t0: w('Somem') + .04, valor: -2, quem: 'mentira detectada · para: Chefe'}]} : e.cena === 'vo' ? {nome: 'Beto', saldo: 4.15, pix: [{t0: w('Pix.') + .02, valor: -2, quem: 'mentira detectada · para: Vó'}]}
    : {nome: 'Dona Cida', saldo: 3482951, pix: ['de: Beto', 'de: Juju', 'de: Seu Zé', 'de: Carteiro', 'de: Padeiro', 'de: Vizinha', 'de: Neto'].map((quem, i) => ({t0: w('apitava') + .16 + i * .2, valor: i % 3 === 1 ? 5 : 2, quem: 'mentira ouvida · ' + quem}))};
  return <Espelho quad={q} g={e.g} sai={e.sai} width={width} height={height}><SigmaApp t={t} {...A} /></Espelho>; };
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P & {cc?: any}> = ({f, cam, tod, cc}) => (<><StoryProps f={f} cam={cam} />{sigma() && shotAt(f).name === 'mansao' ? <Mansao f={f} /> : null}{X('vgeo') ? <RuaReal c={cc} sun={CEU(f / 30).dir} cam={cam} f={f} back={BACK} folhasAoFundo night={0} acesa={ACESA(f / 30)} focus={FOCO[shotAt(f).name] ?? [0, 1, 6]} show={shotAt(f).name !== 'mansao'} /> : <Town tod={tod} />}</>);
export const SetAfter: React.FC<P> = () => null;
const w = wordT;
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => { const t = f / 30, o = {width, height};
  return <>
    <Grade t={t} {...o} leak={X('vgeo') ? [] : [R.virada + 0.3]} redHit={[LEI_T()]} dark={['ateque'].includes(shotAt(f).name) ? 1 : 0} />
    {!(sigma() && espelho(t).g > 0.5) && <LeiStamp t={t} ti={LEI_T()} num="49" lei="MENTIU? PIX." {...o} hideAfter={R.bordao} stay={X('humano') ? 0.85 : undefined} />}
    {!sigma() && <><Notif t={t} t0={w('hook', 'Pix')} dur={1.4} title={(sigma() ? 'SigmaBank: ' : '') + 'Pix enviado'} sub="- R$ 2,00" col={SEF.red} icon={(sigma() ? <Sigma s={64} cor="#c8f542" /> : 'Pix') as any} {...o} />
    <Notif t={t} t0={w('exemplos', 'Somem')} dur={1.2} title={(sigma() ? 'SigmaBank: ' : '') + 'Pix enviado'} sub="- R$ 2,00" col={SEF.red} icon={(sigma() ? <Sigma s={64} cor="#c8f542" /> : 'Pix') as any} {...o} /></>}
    <Notif t={t} t0={w('exemplos', 'Cinco')} dur={1.2} title={(sigma() ? 'SigmaBank: ' : '') + 'Pix enviado'} sub="- R$ 5,00" col={SEF.red} icon={(sigma() ? <Sigma s={64} cor="#c8f542" /> : 'Pix') as any} {...o} />
    {!sigma() && [0, 1, 2].map((i) => <Notif key={i} t={t} t0={palavra('celular') + i * 0.35} dur={2.6 - i * 0.35} title="Pix recebido" sub={['+ R$ 2,00', '+ R$ 5,00', '+ R$ 2,00'][i]} col="#2BB673" icon="Pix" stack={i} esc={X('humano') ? 0.72 : 1} {...o} />)}
    <Notif t={t} t0={w('audio', 'casaco?') + 0.2} dur={1.4} title={(sigma() ? 'SigmaBank: ' : '') + 'Pix recebido'} sub="+ R$ 2,00" col="#2BB673" icon={(sigma() ? <Sigma s={64} cor="#c8f542" /> : 'Pix') as any} {...o} />
    {!sigma() && <Notif t={t} t0={w('vo', 'Pix.')} dur={1.5} title="Pix recebido (Vó)" sub="+ R$ 2,00" col="#2BB673" icon="Pix" {...o} />}
    <Notif t={t} t0={w('prefeito', 'Faliu.') - 0.1} dur={1.6} title={(sigma() ? 'SigmaBank: ' : '') + 'Saldo do prefeito'} sub="R$ 0,00" col={SEF.red} icon={(sigma() ? <Sigma s={64} cor="#c8f542" /> : 'Pix') as any} {...o} />
  </>; };
