// SET "A fazenda dos aplausos": campo kit (road, meadows, poles) + farm props; kitchen = sala kit.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Campo} from '../../engine/kits/campo/campo';
import {Car} from '../../engine/kits/downtown/street';
import {Sala} from '../../engine/kits/casa/sala';
import type {Stage} from './stage';
import {StoryProps} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod, cam}) => (<>
  <StoryProps f={f} cam={cam} />
  {st.loc === 'sala' ? <Sala wall="#f1e2c4" accent="#c0583a" /> : <><Campo tod={tod} />{st.cars.map((c, i) => <Car key={i} c={c} />)}</>}
</>);
export const SetAfter: React.FC<P> = () => null;
