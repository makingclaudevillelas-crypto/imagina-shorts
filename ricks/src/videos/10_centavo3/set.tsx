// SET: street (downtown kit), sewer (esgoto kit) or grandma's living room (sala kit), picked per shot + story props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {Esgoto} from '../../engine/kits/esgoto/esgoto';
import {Sala} from '../../engine/kits/casa/sala';
import type {Stage} from './stage';
import {StoryProps} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => (<>
  <StoryProps f={f} cam={cam} />
  {st.loc === 'rua' && <><Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />{st.cars.map((c, i) => <Car key={i} c={c} />)}</>}
  {st.loc === 'esgoto' && <Esgoto />}
  {st.loc === 'sala' && <Sala wall="#efe2c8" accent="#7a5a6e" />}
</>);
export const SetAfter: React.FC<P> = () => null;
