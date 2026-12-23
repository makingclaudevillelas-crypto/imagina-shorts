// SET "Everything you draw comes to life" (EN): classroom + yard (escola kit), blank white world.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Escola, Branco} from '../../engine/kits/escola/escola';
import type {Stage} from './stage';
import {StoryProps} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => (<>
  <StoryProps f={f} cam={cam} />
  {st.loc === 'branco' ? <Branco /> : <Escola />}
</>);
export const SetAfter: React.FC<P> = () => null;
