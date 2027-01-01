// CÂMERA Lei 49: gancho = o Beto mente no telefone e o dinheiro voa; carimbo; exemplos rápidos; cidade falida (sem cor); Cida rica (dourado);
// PISTA = áudios no grupo da família; FREEZE; o Beto lê a letra miúda (SLAM); "Comi sim, vó" -> Pix; o prefeito discursa e fale; loop.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R, palavra} from './timeline';
import {LEI_T} from './look';
import {X} from '../../engine/look/look';
const t = T, H = X('humano') && X('vgeo'), cel = (sx: number, sy = 0) => (H ? {sx, sy} : {});   // abre espaço na direita para o celular caber inteiro
export const PROPS: Props = {pile: [[-1.45, 0.4, 6.1], [0.5, 0.4, 0.4]], pal: [[2.2, 1.2, 5.5], [0.6, 1.0, 0.4]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'GANCHO: o Beto mente no telefone e o dinheiro sai voando do bolso', keys: [
    K(R.hook, ['beto', 'man'], 'MS', 12, 4, 38, {push: 1.07, settle: [0, 0.01], ...cel(-0.12)}),
    K(t('hook', 'Pix') - 0.1, 'beto', 'MCU', 18, 4, 32, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.3, push: 1.05, ...cel(-0.14)})]},
  {name: 'lei', why: 'LEI 49 carimbada no palanque', keys: [K(R.lei, 'prefeito', 'MCU', 10, 4, 34, {push: 1.08, settle: [0.05, 0.2]}),
    K(LEI_T() - 0.05, ['prefeito', 'prop:pal'], 'MS', 10, 4, 38, {move: 'pullpush', bump: 0.2, lead: 0.03, dur: 0.25, push: 1.04})]},
  {name: 'exemplos', why: '"tô chegando" -2 reais; "adorei o presente" -5 reais', keys: [K(R.exemplos, 'youngwoman', 'MCU', 15, 4, 34, {push: 1.06, settle: [0.05, 0.2], ...cel(-0.21)}),
    K(t('exemplos', 'Adorei') - 0.12, ['kid', 'grandma'], 'MS', -12, 8, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.05})]},
  {name: 'falida', why: 'a cidade ficou falida', keys: [K(R.falida, ['man', 'kid'], 'MS', 0, 6, 40, {push: 1.04, settle: [0.05, 0.25], arc: 10})]},
  {name: 'cida', why: 'mas a Dona Cida ficou rica; o celular apita sem parar', keys: [K(R.cida, ['cida', 'prop:pile'], 'MS', 15, 6, 38, {push: 1.06, settle: [0.05, 0.2]}),
    ...(R.mansao ? [] : [K(palavra('celular') - 0.1, 'cida', 'MCU', 10, 4, 32, {move: 'pullpush', bump: 0.15, lead: 0.04, dur: 0.25, push: 1.06, ...cel(-0.2, -0.1)})])]},
  ...(R.mansao ? [{name: 'mansao', why: 'close -> boia de flamingo na piscina de moedas -> mansão -> celular (câmera em cena.ts)', keys: [K(R.mansao, 'cida', 'MCU', 0, 4, 30)]}] : []),
  {name: 'audio', why: 'PISTA: áudio no grupo da família ("já comeu? tá de casaco?")', keys: [K(R.audio, 'cida', 'MCU', -15, 4, 30, {push: 1.07, settle: [0.05, 0.2], ...cel(-0.22)})]},
  {name: 'ninguem', why: 'ninguém entendia de onde vinha tanto dinheiro', keys: [K(R.ninguem, ['cida', 'woman'], 'MS', 20, 6, 40, {push: 1.05, settle: [0.05, 0.25]})]},
  {name: 'ateque', why: 'FREEZE: até que...', keys: [K(R.ateque, 'cida', 'MCU', 5, 2, 30, {push: 1.0, settle: [0, 0.05]})]},
  {name: 'virada', why: 'SLAM: o Pix vai pra quem OUVIU a mentira', keys: [K(R.virada, 'beto', 'MCU', 12, 6, 34, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('virada', 'Pix') - 0.08, 'beto', 'MCU', 5, 4, 28, {move: 'pullpush', bump: 0.22, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'vo', why: 'vó é a mais enganada do Brasil; "comi sim, vó" -> Pix', keys: [K(R.vo, 'cida', 'MCU', 12, 4, 32, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('vo', 'Comi') - 0.12, ['beto', 'cida'], 'MS', 15, 5, 38, {move: 'whip', lead: 0.05, dur: 0.22, blur: 1, push: 1.05, ...cel(-0.08)})]},
  {name: 'prefeito', why: 'o prefeito discursou... faliu', keys: [K(R.prefeito, ['prefeito', 'prop:pal'], 'MS', -12, 6, 38, {push: 1.06, settle: [0.05, 0.2]}),
    K(t('prefeito', 'Faliu.') - 0.08, 'prefeito', 'MCU', -8, 4, 32, {move: 'pullpush', bump: 0.2, lead: 0.04, dur: 0.25, push: 1.05})]},
  {name: 'bordao', why: 'bordão em sépia, quadro do gancho (loop)', keys: [K(R.bordao, ['beto', 'man'], 'MS', 12, 4, 38, {push: 1.03, ease: 'lin', settle: [0.06, 0.4]})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'Pix'), a: 0.9, z: 0.025}, {t: LEI_T(), a: 1.0, z: 0.035}, {t: t('exemplos', 'Somem'), a: 0.6, z: 0.015}, {t: t('exemplos', 'Cinco'), a: 0.6, z: 0.015},
  {t: palavra('rica.'), a: 0.7, z: 0.02}, {t: t('virada', 'Pix'), a: 1.0, z: 0.03}, {t: t('vo', 'Pix.'), a: 0.8, z: 0.02}, {t: t('prefeito', 'Faliu.'), a: 0.9, z: 0.025}];
export const WHIPS: Whip[] = [{t: R.lei, s: 1}, {t: R.exemplos, s: -1}, {t: R.falida, s: 1}, {t: R.cida, s: -1}, {t: R.audio, s: 1}, {t: R.vo, s: -1}, {t: R.prefeito, s: 1}];
export const FLASHES: Flash[] = [{t: LEI_T(), a: 0.3}, {t: t('virada', 'Pix'), a: 0.35}, ...(R.mansao ? [] : [{t: palavra('rica.'), a: 0.25}])];
