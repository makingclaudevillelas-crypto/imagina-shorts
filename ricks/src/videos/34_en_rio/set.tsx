// SET "Words float down this river" (EN): river + sea (rio kit) + story props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Rio} from '../../engine/kits/rio/rio';
import type {Stage} from './stage';
import {StoryProps} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, cam, tod}) => (<>
  <StoryProps f={f} cam={cam} />
  <Rio tod={tod} />
</>);
export const SetAfter: React.FC<P> = () => null;
