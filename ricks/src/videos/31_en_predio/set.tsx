// SET "Every floor makes you one year older" (EN): stairwell (escada kit), garage (concrete), living room (sala kit).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Escada} from '../../engine/kits/escada/escada';
import {Sala} from '../../engine/kits/casa/sala';
import type {Stage} from './stage';
import {StoryProps} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => (<>
  <StoryProps f={f} cam={cam} />
  {st.loc === 'sala' ? <Sala wall="#f2e2c8" accent="#3a8ad0" /> : <Escada concrete={st.loc === 'garagem'} />}
</>);
export const SetAfter: React.FC<P> = () => null;
