// SET "This city has no ground" (EN): sky city Vertis (ceu kit) + story props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Ceu} from '../../engine/kits/ceu/ceu';
import type {Stage} from './stage';
import {StoryProps} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, cam, tod}) => (<>
  <StoryProps f={f} cam={cam} />
  <Ceu tod={tod} skipHouse={2} />
</>);
export const SetAfter: React.FC<P> = () => null;
