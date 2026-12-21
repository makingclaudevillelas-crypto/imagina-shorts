// SET "A internet do abraço – Parte 2": the corner store (grocery kit) on the downtown street + story props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {Sala} from '../../engine/kits/casa/sala';
import {seriesOverlay} from '../../engine/render/SeriesOverlay';
import type {Stage} from './stage';
import {StoryProps} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => (<>
  <StoryProps f={f} cam={cam} />
  {st.loc === 'sala' ? <Sala wall="#e3e0d2" accent="#4f7a8c" /> : <><Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />{st.cars.map((c, i) => <Car key={i} c={c} />)}</>}
</>);
export const SetAfter: React.FC<P> = () => null;
export const Overlay = seriesOverlay({part: 2, next: 3, endAt: 58.13});
