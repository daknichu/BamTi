'use strict';
function playNightBell(ctx){
 const now=ctx.currentTime;
 for(const [delay,pitch] of [[0,587.33],[0.48,440]]){
  const start=now+delay;
  for(const [ratio,level,decay] of [[1,.46,1.05],[2.4,.17,.54],[3.8,.085,.28]]){
   const voice=ctx.createOscillator(), envelope=ctx.createGain();
   voice.frequency.value=pitch*ratio;
   envelope.gain.setValueAtTime(.001,start);
   envelope.gain.exponentialRampToValueAtTime(level,start+.012);
   envelope.gain.exponentialRampToValueAtTime(.001,start+decay);
   voice.connect(envelope);
   envelope.connect(ctx.destination);
   voice.onended=()=>{voice.disconnect();envelope.disconnect();};
   voice.start(start);
   voice.stop(start+decay+.01);
  }
 }
}
const names = {trolls:'항아리 트롤',banished_knights:'땅 잃은 기사',crucible_knights:'도가니 기사',royal_revenant:'왕족의 망령',black_knife_assassin:'검은 칼날의 자객',leonine_misbegotten:'사자 혼종',ancient_hero_of_zamor:'자미엘의 옛 영웅',bell_bearing_hunter:'방울 사냥꾼',red_wolf:'붉은 늑대',grafted_scion:'접목의 귀공자',royal_carian_knight:'카리아의 왕가 기사',death_rite_bird:'죽음 의례의 새',ulcerated_tree_spirit:'문드러진 나무령',tree_sentinel:'트리 가드',erdtree_avatar:'황금 나무의 화신',ancestor_spirit:'선조령',black_blade_kindred:'흑검의 권속',magma_wyrm:'용암토룡',draconic_tree_sentinel:'용의 트리 가드'};
const $=id=>document.getElementById(id);
// Nightreign Seed Observer bossAssignments, keyed by seed ID.
const nightBosses={"000":["아인 여왕과 검사","트리 가드"],"001":["아인 여왕과 검사","트리 가드"],"002":["방울 사냥꾼","모르고트"],"003":["방울 사냥꾼","모르고트"],"004":["아인 여왕과 검사","트리 가드"],"005":["아인 여왕과 검사","모르고트"],"006":["아인 여왕과 검사","모르고트"],"007":["방울 사냥꾼","모르고트"],"008":["방울 사냥꾼","모르고트"],"009":["방울 사냥꾼","모르고트"],"010":["방울 사냥꾼","모르고트"],"011":["아인 여왕과 검사","트리 가드"],"012":["아인 여왕과 검사","트리 가드"],"013":["아인 여왕과 검사","모르고트"],"014":["방울 사냥꾼","트리 가드"],"015":["방울 사냥꾼","트리 가드"],"016":["아인 여왕과 검사","트리 가드"],"017":["방울 사냥꾼","트리 가드"],"018":["방울 사냥꾼","트리 가드"],"019":["아인 여왕과 검사","모르고트"],"020":["방울 사냥꾼","트리 가드"],"021":["방울 사냥꾼","모르고트"],"022":["아인 여왕과 검사","트리 가드"],"023":["방울 사냥꾼","모르고트"],"024":["아인 여왕과 검사","모르고트"],"025":["방울 사냥꾼","트리 가드"],"026":["아인 여왕과 검사","트리 가드"],"027":["아인 여왕과 검사","모르고트"],"028":["방울 사냥꾼","모르고트"],"029":["방울 사냥꾼","모르고트"],"030":["아인 여왕과 검사","모르고트"],"031":["아인 여왕과 검사","모르고트"],"032":["방울 사냥꾼","트리 가드"],"033":["아인 여왕과 검사","모르고트"],"034":["방울 사냥꾼","트리 가드"],"035":["아인 여왕과 검사","모르고트"],"036":["방울 사냥꾼","모르고트"],"037":["방울 사냥꾼","트리 가드"],"038":["아인 여왕과 검사","트리 가드"],"039":["아인 여왕과 검사","모르고트"],"040":["밤 기병 둘","고룡"],"041":["탐식의 드래곤","고룡"],"042":["공작의 프레이자","도가니의 기사와 황금 하마"],"043":["지렁이 얼굴","고룡"],"044":["탐식의 드래곤","고룡"],"045":["밤 기병 둘","변방의 노장"],"046":["공작의 프레이자","고룡"],"047":["탐식의 드래곤","고룡"],"048":["밤 기병 둘","변방의 노장"],"049":["공작의 프레이자","도가니의 기사와 황금 하마"],"050":["영웅의 가고일","변방의 노장"],"051":["공작의 프레이자","고룡"],"052":["밤 기병 둘","도가니의 기사와 황금 하마"],"053":["영웅의 가고일","도가니의 기사와 황금 하마"],"054":["영웅의 가고일","고룡"],"055":["지렁이 얼굴","변방의 노장"],"056":["지렁이 얼굴","고룡"],"057":["영웅의 가고일","고룡"],"058":["지렁이 얼굴","변방의 노장"],"059":["탐식의 드래곤","도가니의 기사와 황금 하마"],"060":["공작의 프레이자","고룡"],"061":["탐식의 드래곤","도가니의 기사와 황금 하마"],"062":["지렁이 얼굴","변방의 노장"],"063":["영웅의 가고일","도가니의 기사와 황금 하마"],"064":["밤 기병 둘","고룡"],"065":["영웅의 가고일","도가니의 기사와 황금 하마"],"066":["탐식의 드래곤","변방의 노장"],"067":["밤 기병 둘","고룡"],"068":["공작의 프레이자","고룡"],"069":["지렁이 얼굴","도가니의 기사와 황금 하마"],"070":["영웅의 가고일","고룡"],"071":["공작의 프레이자","변방의 노장"],"072":["지렁이 얼굴","변방의 노장"],"073":["탐식의 드래곤","고룡"],"074":["밤 기병 둘","도가니의 기사와 황금 하마"],"075":["영웅의 가고일","변방의 노장"],"076":["밤 기병 둘","고룡"],"077":["공작의 프레이자","도가니의 기사와 황금 하마"],"078":["지렁이 얼굴","변방의 노장"],"079":["탐식의 드래곤","고룡"],"080":["티비아의 배","대토룡"],"081":["용철 데몬","용인병"],"082":["용철 데몬","용인병"],"083":["전장의 노장","용의 트리 가드"],"084":["티비아의 배","용의 트리 가드"],"085":["티비아의 배","용인병"],"086":["용철 데몬","용의 트리 가드"],"087":["전장의 노장","용의 트리 가드"],"088":["문드러진 나무령","대토룡"],"089":["용철 데몬","용인병"],"090":["지네 데몬","용인병"],"091":["지네 데몬","대토룡"],"092":["전장의 노장","용인병"],"093":["문드러진 나무령","대토룡"],"094":["전장의 노장","대토룡"],"095":["문드러진 나무령","용의 트리 가드"],"096":["문드러진 나무령","대토룡"],"097":["지네 데몬","대토룡"],"098":["티비아의 배","대토룡"],"099":["지네 데몬","용의 트리 가드"],"100":["용철 데몬","용의 트리 가드"],"101":["지네 데몬","대토룡"],"102":["티비아의 배","용의 트리 가드"],"103":["전장의 노장","대토룡"],"104":["문드러진 나무령","용인병"],"105":["지네 데몬","용인병"],"106":["티비아의 배","용인병"],"107":["용철 데몬","용의 트리 가드"],"108":["문드러진 나무령","용의 트리 가드"],"109":["전장의 노장","용의 트리 가드"],"110":["용철 데몬","대토룡"],"111":["지네 데몬","대토룡"],"112":["문드러진 나무령","용인병"],"113":["티비아의 배","용의 트리 가드"],"114":["전장의 노장","용인병"],"115":["문드러진 나무령","용의 트리 가드"],"116":["지네 데몬","용인병"],"117":["전장의 노장","대토룡"],"118":["티비아의 배","대토룡"],"119":["용철 데몬","용인병"],"120":["탐식의 드래곤","신의 살갗의 두 명"],"121":["영웅의 가고일","트리 가드"],"122":["지렁이 얼굴","신의 살갗의 두 명"],"123":["탐식의 드래곤","트리 가드"],"124":["지렁이 얼굴","내리는 별의 짐승"],"125":["용철 데몬","내리는 별의 짐승"],"126":["영웅의 가고일","트리 가드"],"127":["접목의 군주","내리는 별의 짐승"],"128":["용철 데몬","트리 가드"],"129":["접목의 군주","트리 가드"],"130":["용철 데몬","내리는 별의 짐승"],"131":["탐식의 드래곤","내리는 별의 짐승"],"132":["용철 데몬","신의 살갗의 두 명"],"133":["영웅의 가고일","내리는 별의 짐승"],"134":["지렁이 얼굴","트리 가드"],"135":["탐식의 드래곤","내리는 별의 짐승"],"136":["지렁이 얼굴","신의 살갗의 두 명"],"137":["영웅의 가고일","신의 살갗의 두 명"],"138":["접목의 군주","신의 살갗의 두 명"],"139":["접목의 군주","내리는 별의 짐승"],"140":["영웅의 가고일","트리 가드"],"141":["접목의 군주","신의 살갗의 두 명"],"142":["용철 데몬","내리는 별의 짐승"],"143":["지렁이 얼굴","트리 가드"],"144":["탐식의 드래곤","내리는 별의 짐승"],"145":["지렁이 얼굴","신의 살갗의 두 명"],"146":["용철 데몬","내리는 별의 짐승"],"147":["접목의 군주","내리는 별의 짐승"],"148":["탐식의 드래곤","트리 가드"],"149":["영웅의 가고일","신의 살갗의 두 명"],"150":["지렁이 얼굴","트리 가드"],"151":["탐식의 드래곤","내리는 별의 짐승"],"152":["접목의 군주","내리는 별의 짐승"],"153":["용철 데몬","신의 살갗의 두 명"],"154":["영웅의 가고일","신의 살갗의 두 명"],"155":["접목의 군주","신의 살갗의 두 명"],"156":["탐식의 드래곤","내리는 별의 짐승"],"157":["영웅의 가고일","트리 가드"],"158":["용철 데몬","내리는 별의 짐승"],"159":["지렁이 얼굴","신의 살갗의 두 명"],"160":["전장의 노장","도가니의 기사와 황금 하마"],"161":["티비아의 배","죽음 의례의 새"],"162":["지네 데몬","죽음 의례의 새"],"163":["티비아의 배","도가니의 기사와 황금 하마"],"164":["지네 데몬","신의 살갗의 두 명"],"165":["전장의 노장","죽음 의례의 새"],"166":["공작의 프레이자","도가니의 기사와 황금 하마"],"167":["공작의 프레이자","죽음 의례의 새"],"168":["왕족의 망령","죽음 의례의 새"],"169":["티비아의 배","신의 살갗의 두 명"],"170":["왕족의 망령","죽음 의례의 새"],"171":["공작의 프레이자","죽음 의례의 새"],"172":["지네 데몬","신의 살갗의 두 명"],"173":["공작의 프레이자","죽음 의례의 새"],"174":["지네 데몬","도가니의 기사와 황금 하마"],"175":["티비아의 배","도가니의 기사와 황금 하마"],"176":["전장의 노장","신의 살갗의 두 명"],"177":["전장의 노장","죽음 의례의 새"],"178":["왕족의 망령","도가니의 기사와 황금 하마"],"179":["왕족의 망령","죽음 의례의 새"],"180":["왕족의 망령","도가니의 기사와 황금 하마"],"181":["지네 데몬","신의 살갗의 두 명"],"182":["전장의 노장","죽음 의례의 새"],"183":["공작의 프레이자","도가니의 기사와 황금 하마"],"184":["티비아의 배","죽음 의례의 새"],"185":["지네 데몬","죽음 의례의 새"],"186":["왕족의 망령","신의 살갗의 두 명"],"187":["공작의 프레이자","도가니의 기사와 황금 하마"],"188":["티비아의 배","죽음 의례의 새"],"189":["전장의 노장","도가니의 기사와 황금 하마"],"190":["공작의 프레이자","도가니의 기사와 황금 하마"],"191":["전장의 노장","도가니의 기사와 황금 하마"],"192":["지네 데몬","죽음 의례의 새"],"193":["왕족의 망령","신의 살갗의 두 명"],"194":["티비아의 배","죽음 의례의 새"],"195":["전장의 노장","신의 살갗의 두 명"],"196":["공작의 프레이자","도가니의 기사와 황금 하마"],"197":["지네 데몬","도가니의 기사와 황금 하마"],"198":["티비아의 배","죽음 의례의 새"],"199":["왕족의 망령","죽음 의례의 새"],"200":["탐식의 드래곤","이름 없는 왕"],"201":["왕족의 망령","변방의 노장"],"202":["지네 데몬","변방의 노장"],"203":["지렁이 얼굴","이름 없는 왕"],"204":["밤 기병 둘","변방의 노장"],"205":["지네 데몬","이름 없는 왕"],"206":["밤 기병 둘","용인병"],"207":["지렁이 얼굴","용인병"],"208":["지렁이 얼굴","변방의 노장"],"209":["지네 데몬","이름 없는 왕"],"210":["지네 데몬","이름 없는 왕"],"211":["탐식의 드래곤","용인병"],"212":["탐식의 드래곤","이름 없는 왕"],"213":["왕족의 망령","용인병"],"214":["밤 기병 둘","이름 없는 왕"],"215":["밤 기병 둘","이름 없는 왕"],"216":["탐식의 드래곤","용인병"],"217":["왕족의 망령","변방의 노장"],"218":["지렁이 얼굴","이름 없는 왕"],"219":["왕족의 망령","이름 없는 왕"],"220":["지렁이 얼굴","용인병"],"221":["탐식의 드래곤","변방의 노장"],"222":["왕족의 망령","이름 없는 왕"],"223":["지네 데몬","이름 없는 왕"],"224":["밤 기병 둘","용인병"],"225":["지네 데몬","변방의 노장"],"226":["왕족의 망령","용인병"],"227":["탐식의 드래곤","이름 없는 왕"],"228":["지렁이 얼굴","용인병"],"229":["밤 기병 둘","이름 없는 왕"],"230":["지네 데몬","용인병"],"231":["지렁이 얼굴","이름 없는 왕"],"232":["탐식의 드래곤","변방의 노장"],"233":["왕족의 망령","이름 없는 왕"],"234":["밤 기병 둘","변방의 노장"],"235":["지렁이 얼굴","용인병"],"236":["탐식의 드래곤","이름 없는 왕"],"237":["왕족의 망령","변방의 노장"],"238":["밤 기병 둘","이름 없는 왕"],"239":["지네 데몬","변방의 노장"],"240":["문드러진 나무령","차가운 골짜기의 무희"],"241":["문드러진 나무령","차가운 골짜기의 무희"],"242":["용철 데몬","차가운 골짜기의 무희"],"243":["접목의 군주","차가운 골짜기의 무희"],"244":["용철 데몬","용의 트리 가드"],"245":["공작의 프레이자","신의 살갗의 두 명"],"246":["접목의 군주","차가운 골짜기의 무희"],"247":["공작의 프레이자","용의 트리 가드"],"248":["티비아의 배","용의 트리 가드"],"249":["용철 데몬","차가운 골짜기의 무희"],"250":["접목의 군주","용의 트리 가드"],"251":["문드러진 나무령","차가운 골짜기의 무희"],"252":["접목의 군주","신의 살갗의 두 명"],"253":["용철 데몬","차가운 골짜기의 무희"],"254":["티비아의 배","신의 살갗의 두 명"],"255":["공작의 프레이자","용의 트리 가드"],"256":["문드러진 나무령","신의 살갗의 두 명"],"257":["공작의 프레이자","차가운 골짜기의 무희"],"258":["티비아의 배","용의 트리 가드"],"259":["티비아의 배","차가운 골짜기의 무희"],"260":["문드러진 나무령","신의 살갗의 두 명"],"261":["용철 데몬","차가운 골짜기의 무희"],"262":["접목의 군주","용의 트리 가드"],"263":["티비아의 배","차가운 골짜기의 무희"],"264":["공작의 프레이자","용의 트리 가드"],"265":["접목의 군주","차가운 골짜기의 무희"],"266":["공작의 프레이자","차가운 골짜기의 무희"],"267":["용철 데몬","신의 살갗의 두 명"],"268":["문드러진 나무령","용의 트리 가드"],"269":["티비아의 배","용의 트리 가드"],"270":["공작의 프레이자","차가운 골짜기의 무희"],"271":["용철 데몬","신의 살갗의 두 명"],"272":["티비아의 배","용의 트리 가드"],"273":["문드러진 나무령","용의 트리 가드"],"274":["접목의 군주","차가운 골짜기의 무희"],"275":["접목의 군주","신의 살갗의 두 명"],"276":["공작의 프레이자","차가운 골짜기의 무희"],"277":["티비아의 배","용의 트리 가드"],"278":["문드러진 나무령","용의 트리 가드"],"279":["용철 데몬","차가운 골짜기의 무희"],"280":["영웅의 가고일","죽음 의례의 새"],"281":["용철 데몬","대토룡"],"282":["공작의 프레이자","고룡"],"283":["영웅의 가고일","차가운 골짜기의 무희"],"284":["전장의 노장","도가니의 기사와 황금 하마"],"285":["지렁이 얼굴","모르고트"],"286":["문드러진 나무령","죽음 의례의 새"],"287":["왕족의 망령","이름 없는 왕"],"288":["아인 여왕과 검사","용의 트리 가드"],"289":["방울 사냥꾼","용인병"],"290":["밤 기병 둘","내리는 별의 짐승"],"291":["탐식의 드래곤","고룡"],"292":["지네 데몬","이름 없는 왕"],"293":["문드러진 나무령","변방의 노장"],"294":["왕족의 망령","대토룡"],"295":["접목의 군주","신의 살갗의 두 명"],"296":["티비아의 배","트리 가드"],"297":["밤 기병 둘","변방의 노장"],"298":["전장의 노장","내리는 별의 짐승"],"299":["접목의 군주","차가운 골짜기의 무희"],"300":["영웅의 가고일","대토룡"],"301":["밤 기병 둘","용인병"],"302":["티비아의 배","내리는 별의 짐승"],"303":["전장의 노장","대토룡"],"304":["지렁이 얼굴","죽음 의례의 새"],"305":["접목의 군주","도가니의 기사와 황금 하마"],"306":["방울 사냥꾼","모르고트"],"307":["왕족의 망령","용의 트리 가드"],"308":["아인 여왕과 검사","변방의 노장"],"309":["문드러진 나무령","트리 가드"],"310":["탐식의 드래곤","이름 없는 왕"],"311":["아인 여왕과 검사","고룡"],"312":["공작의 프레이자","차가운 골짜기의 무희"],"313":["용철 데몬","대토룡"],"314":["지네 데몬","모르고트"],"315":["영웅의 가고일","차가운 골짜기의 무희"],"316":["왕족의 망령","고룡"],"317":["방울 사냥꾼","내리는 별의 짐승"],"318":["문드러진 나무령","죽음 의례의 새"],"319":["접목의 군주","이름 없는 왕"],"1000":["아인 여왕과 검사","모르고트"],"1001":["아인 여왕과 검사","모르고트"],"1002":["방울 사냥꾼","트리 가드"],"1003":["아인 여왕과 검사","트리 가드"],"1004":["방울 사냥꾼","모르고트"],"1010":["영웅의 가고일","고룡"],"1011":["밤 기병 둘","도가니의 기사와 황금 하마"],"1012":["밤 기병 둘","도가니의 기사와 황금 하마"],"1013":["영웅의 가고일","도가니의 기사와 황금 하마"],"1014":["영웅의 가고일","고룡"],"1020":["문드러진 나무령","용의 트리 가드"],"1021":["문드러진 나무령","대토룡"],"1022":["문드러진 나무령","대토룡"],"1023":["전장의 노장","용의 트리 가드"],"1024":["전장의 노장","용의 트리 가드"],"1030":["영웅의 가고일","신의 살갗의 두 명"],"1031":["접목의 군주","내리는 별의 짐승"],"1032":["접목의 군주","신의 살갗의 두 명"],"1033":["영웅의 가고일","신의 살갗의 두 명"],"1034":["접목의 군주","내리는 별의 짐승"],"1040":["왕족의 망령","죽음 의례의 새"],"1041":["왕족의 망령","도가니의 기사와 황금 하마"],"1042":["왕족의 망령","도가니의 기사와 황금 하마"],"1043":["전장의 노장","도가니의 기사와 황금 하마"],"1044":["전장의 노장","죽음 의례의 새"],"1050":["왕족의 망령","변방의 노장"],"1051":["밤 기병 둘","변방의 노장"],"1052":["왕족의 망령","이름 없는 왕"],"1053":["밤 기병 둘","변방의 노장"],"1054":["왕족의 망령","이름 없는 왕"],"1060":["접목의 군주","용의 트리 가드"],"1061":["접목의 군주","용의 트리 가드"],"1062":["문드러진 나무령","차가운 골짜기의 무희"],"1063":["문드러진 나무령","차가운 골짜기의 무희"],"1064":["접목의 군주","용의 트리 가드"],"1070":["전장의 노장","트리 가드"],"1071":["밤 기병 둘","도가니의 기사와 황금 하마"],"1072":["밤 기병 둘","트리 가드"],"1073":["영웅의 가고일","용의 트리 가드"],"1074":["영웅의 가고일","도가니의 기사와 황금 하마"],"1080":["신수 전사와 주검사","모그"],"1081":["신수 전사와 주검사","모그"],"1082":["데몬들","데몬의 왕자"],"1083":["데몬들","데몬의 왕자"],"1084":["데몬들","데몬의 왕자"],"1085":["신수 전사와 주검사","모그"],"1086":["신수 전사와 주검사","모그"],"1087":["신수 전사와 주검사","모그"],"1088":["데몬들","데몬의 왕자"],"1089":["신수 전사와 주검사","모그"],"1090":["신수 전사와 주검사","모그"],"1091":["데몬들","데몬의 왕자"],"1092":["신수 전사와 주검사","모그"],"1093":["데몬들","데몬의 왕자"],"1094":["데몬들","데몬의 왕자"],"1095":["데몬들","데몬의 왕자"],"1096":["신수 전사와 주검사","모그"],"1097":["데몬들","데몬의 왕자"],"1098":["신수 전사와 주검사","모그"],"1099":["데몬들","데몬의 왕자"],"1100":["데몬들","데몬의 왕자"],"1101":["신수 전사와 주검사","모그"],"1102":["신수 전사와 주검사","모그"],"1103":["신수 전사와 주검사","모그"],"1104":["데몬들","데몬의 왕자"],"1105":["신수 전사와 주검사","모그"],"1106":["데몬들","데몬의 왕자"],"1107":["데몬들","데몬의 왕자"],"1108":["신수 전사와 주검사","모그"],"1109":["데몬들","데몬의 왕자"],"1110":["데몬들","데몬의 왕자"],"1111":["신수 전사와 주검사","모그"],"1112":["데몬들","데몬의 왕자"],"1113":["신수 전사와 주검사","모그"],"1114":["신수 전사와 주검사","모그"],"1135":["데몬들","데몬의 왕자"],"1136":["데몬들","데몬의 왕자"],"1137":["신수 전사와 주검사","모그"],"1138":["신수 전사와 주검사","모그"],"1139":["데몬들","데몬의 왕자"],"1140":["거대한 붉은곰","신수 사자무"],"1141":["거대한 붉은곰","신수 사자무"],"1142":["거대한 붉은곰","신수 사자무"],"1143":["거대한 붉은곰","신수 사자무"],"1144":["죽음의 기사들","아르토리우스"],"1145":["죽음의 기사들","아르토리우스"],"1146":["죽음의 기사들","아르토리우스"],"1147":["죽음의 기사들","신수 사자무"],"1148":["거대한 붉은곰","신수 사자무"],"1149":["죽음의 기사들","신수 사자무"],"1150":["거대한 붉은곰","아르토리우스"],"1151":["거대한 붉은곰","신수 사자무"],"1152":["죽음의 기사들","아르토리우스"],"1153":["죽음의 기사들","아르토리우스"],"1154":["죽음의 기사들","아르토리우스"],"1155":["거대한 붉은곰","신수 사자무"],"1156":["죽음의 기사들","아르토리우스"],"1157":["죽음의 기사들","아르토리우스"],"1158":["거대한 붉은곰","아르토리우스"],"1159":["거대한 붉은곰","신수 사자무"],"1160":["거대한 붉은곰","신수 사자무"],"1161":["거대한 붉은곰","아르토리우스"],"1162":["죽음의 기사들","신수 사자무"],"1163":["죽음의 기사들","아르토리우스"],"1164":["죽음의 기사들","아르토리우스"],"1165":["거대한 붉은곰","신수 사자무"],"1166":["죽음의 기사들","신수 사자무"],"1167":["죽음의 기사들","아르토리우스"],"1168":["거대한 붉은곰","신수 사자무"],"1169":["거대한 붉은곰","아르토리우스"],"1170":["죽음의 기사들","아르토리우스"],"1171":["죽음의 기사들","아르토리우스"],"1172":["죽음의 기사들","아르토리우스"],"1173":["거대한 붉은곰","신수 사자무"],"1174":["거대한 붉은곰","신수 사자무"],"1195":["거대한 붉은곰","아르토리우스"],"1196":["거대한 붉은곰","아르토리우스"],"1197":["죽음의 기사들","신수 사자무"],"1198":["거대한 붉은곰","신수 사자무"],"1199":["죽음의 기사들","신수 사자무"],"1005":["방울 사냥꾼","모르고트"],"1006":["아인 여왕과 검사","모르고트"],"1007":["방울 사냥꾼","모르고트"],"1008":["방울 사냥꾼","트리 가드"],"1009":["아인 여왕과 검사","트리 가드"],"1015":["밤 기병 둘","고룡"],"1016":["지렁이 얼굴","도가니의 기사와 황금 하마"],"1017":["밤 기병 둘","변방의 노장"],"1018":["영웅의 가고일","변방의 노장"],"1019":["영웅의 가고일","고룡"],"1025":["용철 데몬","용의 트리 가드"],"1026":["티비아의 배","대토룡"],"1027":["문드러진 나무령","용인병"],"1028":["전장의 노장","용인병"],"1029":["지네 데몬","대토룡"],"1035":["지렁이 얼굴","신의 살갗의 두 명"],"1036":["영웅의 가고일","내리는 별의 짐승"],"1037":["탐식의 드래곤","트리 가드"],"1038":["접목의 군주","내리는 별의 짐승"],"1039":["용철 데몬","신의 살갗의 두 명"],"1045":["지네 데몬","죽음 의례의 새"],"1046":["전장의 노장","도가니의 기사와 황금 하마"],"1047":["왕족의 망령","신의 살갗의 두 명"],"1048":["티비아의 배","죽음 의례의 새"],"1049":["공작의 프레이자","도가니의 기사와 황금 하마"],"1055":["밤 기병 둘","용인병"],"1056":["지렁이 얼굴","이름 없는 왕"],"1057":["탐식의 드래곤","이름 없는 왕"],"1058":["왕족의 망령","변방의 노장"],"1059":["지네 데몬","용인병"],"1065":["문드러진 나무령","차가운 골짜기의 무희"],"1066":["티비아의 배","신의 살갗의 두 명"],"1067":["접목의 군주","용의 트리 가드"],"1068":["용철 데몬","용의 트리 가드"],"1069":["공작의 프레이자","차가운 골짜기의 무희"],"1075":["지렁이 얼굴","용의 트리 가드"],"1076":["전장의 노장","도가니의 기사와 황금 하마"],"1077":["밤 기병 둘","신의 살갗의 두 명"],"1078":["티비아의 배","용인병"],"1079":["탐식의 드래곤","변방의 노장"],"1115":["신수 전사와 주검사","모그"],"1116":["데몬들","데몬의 왕자"],"1117":["신수 전사와 주검사","모그"],"1118":["신수 전사와 주검사","모그"],"1119":["신수 전사와 주검사","모그"],"1120":["신수 전사와 주검사","모그"],"1121":["데몬들","데몬의 왕자"],"1122":["데몬들","데몬의 왕자"],"1123":["데몬들","데몬의 왕자"],"1124":["신수 전사와 주검사","모그"],"1125":["신수 전사와 주검사","모그"],"1126":["데몬들","데몬의 왕자"],"1127":["데몬들","데몬의 왕자"],"1128":["데몬들","데몬의 왕자"],"1129":["데몬들","데몬의 왕자"],"1130":["데몬들","데몬의 왕자"],"1131":["신수 전사와 주검사","모그"],"1132":["데몬들","데몬의 왕자"],"1133":["신수 전사와 주검사","모그"],"1134":["신수 전사와 주검사","모그"],"1175":["죽음의 기사들","신수 사자무"],"1176":["거대한 붉은곰","신수 사자무"],"1177":["거대한 붉은곰","신수 사자무"],"1178":["죽음의 기사들","아르토리우스"],"1179":["죽음의 기사들","아르토리우스"],"1180":["죽음의 기사들","아르토리우스"],"1181":["죽음의 기사들","신수 사자무"],"1182":["거대한 붉은곰","신수 사자무"],"1183":["죽음의 기사들","신수 사자무"],"1184":["거대한 붉은곰","아르토리우스"],"1185":["죽음의 기사들","아르토리우스"],"1186":["죽음의 기사들","아르토리우스"],"1187":["거대한 붉은곰","신수 사자무"],"1188":["거대한 붉은곰","아르토리우스"],"1189":["거대한 붉은곰","신수 사자무"],"1190":["죽음의 기사들","신수 사자무"],"1191":["거대한 붉은곰","아르토리우스"],"1192":["거대한 붉은곰","신수 사자무"],"1193":["죽음의 기사들","아르토리우스"],"1194":["거대한 붉은곰","아르토리우스"]};
const pronunciationKey='bamti-boss-pronunciation-language';
const pronunciationButton=$('pronunciationLanguage');
const pronunciationLanguages=[
 {id:'ja',label:'일본어',flag:'🇯🇵',readingIndex:1},
 {id:'en',label:'영어',flag:'🇺🇸',readingIndex:0},
 {id:'zh',label:'중국어',flag:'🇨🇳',readingIndex:2}
];
let pronunciationIndex=0;
try{
 const saved=localStorage.getItem(pronunciationKey);
 pronunciationIndex=Math.max(0,pronunciationLanguages.findIndex(language=>language.id===saved));
}catch{}
pronunciationButton.onclick=()=>{
 pronunciationIndex=(pronunciationIndex+1)%pronunciationLanguages.length;
 try{localStorage.setItem(pronunciationKey,pronunciationLanguages[pronunciationIndex].id);}catch{}
 show();
};
function appendPronunciation(element,name,readingIndex){
 const reading=bossPronunciations[name]?.[readingIndex];
 if(!reading)return;
 const span=document.createElement('span');
 span.className='pronunciation';
 span.textContent='('+reading+')';
 element.append(' ',span);
}
function nightBossText(ids){
 return [0,1].map(day=>{
  const bosses=new Set((ids||[]).map(id=>nightBosses[id]?.[day]));
  const name=bosses.size===1 && [...bosses][0];
  return (day+1)+'일차 밤 보스 · '+(name||'미확인');
 }).join('\n');
}
function renderBossLines(element,text,readingIndex){
 element.replaceChildren();
 for(const [index,line] of text.split('\n').entries()){
  if(index)element.append(document.createElement('br'));
  element.append(line);
  const [,name]=line.split(' · ',2);
  appendPronunciation(element,name,readingIndex);
 }
}
const sessionKey='bamti-photo-run-v1';
let session=null, audio=null, lastSecond=0;
const stages=[[270,'첫 번째 밤비 시작'],[450,'첫 번째 축소 완료'],[660,'두 번째 밤비 시작'],[840,'밤 보스 진입 예상']];
const alerts=[[240,'30초 뒤 첫 번째 밤비'],...stages,[630,'30초 뒤 두 번째 밤비']].sort((a,b)=>a[0]-b[0]);
function save(){
 try{if(session)localStorage.setItem(sessionKey,JSON.stringify(session));else localStorage.removeItem(sessionKey);}catch{}
}
function show(){
 $('home').hidden=!!session;$('run').hidden=!session;
 if(!session){closeNightMap();return;}
 const confirmed=session.ids?.length===1 && !session.uncertain;
 const language=pronunciationLanguages[pronunciationIndex];
 const nextLanguage=pronunciationLanguages[(pronunciationIndex+1)%pronunciationLanguages.length];
 const readingIndex=confirmed ? language.readingIndex : null;
 pronunciationButton.hidden=!confirmed;
 pronunciationButton.textContent=language.flag;
 pronunciationButton.setAttribute('aria-label','발음 언어 '+language.label+'. '+nextLanguage.label+'로 전환');
 renderBossLines($('nightBosses'),nightBossText(session.ids),readingIndex);
 renderBossLines($('castle'),session.castle,readingIndex);

 const evidence=$('evidence');
 const [terrain,lord,...details]=(session.observation||'').split(' · ');
 evidence.textContent=terrain;
 appendPronunciation(evidence,terrain,readingIndex);
 if(lord){
  const seedLord=confirmed && session.filter?.hiddenLord ? session.seedLord : '';
  const inferredName=hiddenLordNames[seedLord] || bossName(seedLord);
  evidence.append(' · '+(inferredName ? '밤의 왕 미공개('+inferredName+')' : lord));
  appendPronunciation(evidence,inferredName||lord,readingIndex);
 }
 if(details.length)evidence.append(' · '+details.join(' · '));
 $('manual').hidden=$('retake').hidden=!session.uncertain;
 const routeAvailable=confirmed && !!bamtiNightMap.seedCircles[session.ids[0]];
 $('viewNightMap').hidden=!routeAvailable;
 if(!routeAvailable)closeNightMap();
 else if(!$('nightMapPanel').hidden)renderNightMap();
 tick();
}
function nightMapDirection(point,origin){
 const dx=point.x-origin.x,dy=point.y-origin.y;
 if(Math.hypot(dx,dy)<25)return '중심 부근';
 const octant=(Math.round(Math.atan2(dx,-dy)/(Math.PI/4))+8)%8;
 return ['위쪽','오른쪽 위','오른쪽','오른쪽 아래','아래쪽','왼쪽 아래','왼쪽','왼쪽 위'][octant];
}
function appendNightMapMarker(board,point,text,style){
 const marker=document.createElement('span');
 marker.className='night-map-marker '+style;
 marker.textContent=text;
 marker.style.left=point.x/10+'%';
 marker.style.top=point.y/10+'%';
 board.append(marker);
}
function renderNightMap(){
 const id=session.ids[0],map=session.map||session.filter?.map;
 const locations=bamtiNightMap.seedCircles[id];
 const points=locations.map(name=>bamtiNightMap.positions[name]);
 const hasCastle=['Normal','Crater','Mountaintop','Rotted'].includes(map);
 const origin=hasCastle?bamtiNightMap.castlePosition:{x:500,y:500};
 const board=$('nightMapBoard');
 board.replaceChildren();
 board.style.backgroundImage='url("'+BamTiRecognition.mapBackgrounds[map]+'")';
 appendNightMapMarker(board,origin,hasCastle?'성채':'중심','map-origin');
 const adjacent=Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y)<110;
 const directions=$('nightMapDirections');
 directions.replaceChildren();
 for(const [i,point] of points.entries()){
  appendNightMapMarker(board,point,(i+1)+'밤','day'+(i+1)+(adjacent?' adjacent':''));
  const line=document.createElement('p');
  line.textContent=(i+1)+'밤 · '+nightBosses[id][i]+' · '+nightMapDirection(point,origin);
  directions.append(line);
 }
 $('castleRisk').hidden=!hasCastle;
 $('noCastleNote').hidden=hasCastle;
 if(hasCastle){
  for(const [i,name] of locations.entries()){
   const risk=100-bamtiNightMap.castleSafePercent[name];
   const result=$('castleRisk'+(i+1));
   result.textContent=Number.isFinite(risk)?risk+'%':'미확인';
   result.className=risk===0?'low':risk<=50?'medium':'high';
  }
 }
}
function closeNightMap(){
 $('nightMapPanel').hidden=true;
 $('viewNightMap').setAttribute('aria-expanded','false');
 $('viewNightMap').textContent='지도 보기';
}
$('viewNightMap').onclick=()=>{
 if(!$('nightMapPanel').hidden){closeNightMap();return;}
 if(!session||session.uncertain||session.ids?.length!==1)return;
 renderNightMap();
 $('nightMapPanel').hidden=false;
 $('viewNightMap').setAttribute('aria-expanded','true');
 $('viewNightMap').textContent='지도 닫기';
 $('nightMapPanel').scrollIntoView({block:'nearest'});
};
$('closeNightMap').onclick=()=>{closeNightMap();window.scrollTo(0,0);};
let popupTimeout;
function clearPopup(){
 clearTimeout(popupTimeout);
 $('message').textContent='';
}
function announce(text){
 clearPopup();
 $('message').textContent=text;
 popupTimeout=setTimeout(clearPopup,1000);
 if(audio?.state==='running')playNightBell(audio);
}
function tick(){
 if(!session)return;
 const day=session.day||1;
 const end=stages[stages.length-1][0];
 const elapsed=Math.floor((Date.now()-session.start)/1000);
 const stage=stages.find(([time])=>time>elapsed);
 const stopped=session.bossReached||!stage;
 $('lessTime').hidden=stopped;
 $('moreTime').hidden=stopped;
 const left=stopped?0:stage[0]-elapsed;
 $('next').textContent=day+'일차 · '+(stopped?(day===1?'보스 전투 · 일시 정지':'보스 전투 · 타이머 종료'):stage[1]+'까지');
 $('time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 $('day2').hidden=!(stopped && day===1);
 if(session.bossReached)return;
 if(stopped){
  session.bossReached=true;save();
  if(elapsed-end<3)announce(day+'일차 밤 보스 진입');
 }else{
  const cue=alerts.find(([sec])=>sec>lastSecond&&sec<=elapsed&&elapsed-sec<3);
  if(cue)announce(cue[1]);
 }
 lastSecond=elapsed;
}
function adjustRemaining(seconds){
 if(!session)return;
 tick();
 if(session.bossReached)return;
 session.start+=seconds*1000;
 save();
 tick();
}
$('lessTime').onclick=()=>adjustRemaining(-3);
$('moreTime').onclick=()=>adjustRemaining(3);
$('day2').onclick=()=>{
 if(!session||session.day===2||!session.bossReached)return;
 clearPopup();unlock();
 Object.assign(session,{day:2,start:Date.now(),bossReached:false});
 lastSecond=0;save();show();
};
function unlock(){
 try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});}catch{}
}
let database;
async function getData(){
 if(database)return database;
 const response=await fetch('./seeds.json');
 if(!response.ok)throw Error();
 database=await response.json();
 return database;
}
function matchTowers(pool,icons,coords){
 if(pool.length<2||!icons.lord||icons.slots.length<2)return pool;
 const found=coords.filter(p=>{
  const count=pool.filter(seed=>seed.slots[p.id]==='sorcerers').length;
  return count>0 && count<pool.length && icons.towerAt(p);
 });
 const matches=pool.filter(seed=>found.every(p=>seed.slots[p.id]==='sorcerers'));
 return matches.length && matches.length<pool.length ? matches : pool;
}
async function identifyWithUnrevealedLord(source,icons,data){
 const terrain=await BamTiRecognition.classifyMapScreenshot(source,{registered:true});
 if(terrain.scores.length!==6 || terrain.confidence<.34)throw Error();
 const {mapType:map,distance}=terrain.best;
 const terrainClear=terrain.second.distance-distance>.015;
 const terrainPool=data.seeds.filter(seed=>seed.map===map);
 const supported=map!=='Great Hollow';
 let slots=supported?icons.slots:[];
 const churches=terrainPool.filter(seed=>slots.every(id=>['church','church_spawn'].includes(seed.slots[id])));
 let towers=slots.length>=2 ? data.coords.baseSlots.filter(point=>
  churches.some(seed=>seed.slots[point.id]==='sorcerers') && icons.towerAt(point)
 ) : [];
 let matches=churches.filter(seed=>towers.every(point=>seed.slots[point.id]==='sorcerers'));
 // A weaker third church needs independent support from a distinguishing tower.
 if(terrainClear && supported && matches.length>1 && (icons.thirdChurch || slots.length>=3)){
  const narrowed=icons.thirdChurch
   ? matches.filter(seed=>['church','church_spawn'].includes(seed.slots[icons.thirdChurch]))
   : matches;
  const towerPoints=data.coords.baseSlots.filter(point=>narrowed.some(seed=>seed.slots[point.id]==='sorcerers'));
  const candidates=[
   [point=>icons.towerScore(point,16),.68,.12],
   [icons.darkTowerScore,.83,.12]
  ].flatMap(([scoreAt,minimum,margin])=>{
   const [best,second]=towerPoints.map(point=>({point,score:scoreAt(point)})).sort((a,b)=>b.score-a.score);
   return best && second && best.score>minimum && best.score-second.score>margin ? [best.point] : [];
  });
  const [tower]=candidates;
  const agree=!tower || candidates.every(point=>point.id===tower.id);
  const supportedSeeds=tower?narrowed.filter(seed=>seed.slots[tower.id]==='sorcerers'):narrowed;
  if(agree && supportedSeeds.length===1 && (towers.length || (tower && narrowed.length>1))){
   matches=supportedSeeds;
   if(icons.thirdChurch)slots=[...slots,icons.thirdChurch];
   if(tower && !towers.includes(tower))towers=[...towers,tower];
  }
 }
 const confirmed=terrainClear && matches.length===1 && towers.length>0;
 const result=summary(matches);
 return {...result,uncertain:!confirmed,seedLord:confirmed?matches[0].lord:'',
  towerMatched:towers.length>0 && matches.length>0,
  map,ids:matches.map(seed=>seed.id),filter:{map,lord:'',hiddenLord:true,slots}};
}
async function identifyHollow(source,alternatives,data){
 const map='Great Hollow';
 const pool=data.seeds.filter(seed=>seed.map===map);
 const portraits=new Set();
 const slots=new Set();
 for(const panel of [source,...alternatives.filter(a=>a.strength).map(a=>a.make())]){
  if(panel.width!==512 || panel.height!==512)continue;
  const terrain=await BamTiRecognition.classifyMapScreenshot(panel,{registered:true});
  if(terrain.best?.mapType!==map || terrain.confidence<.34 ||
   terrain.second?.distance-terrain.best.distance<.05)continue;
  const icons=scanMapIcons(panel,[]);
  if(icons.hiddenLord)continue;
  const lord=icons.lord || (icons.gnosterPortrait?'3_Gnoster':'');
  if(lord)portraits.add(lord);
  const [best,second]=icons.registeredChurches(data.coords.greatHollowSlots,terrain.best);
  if(best && second && best.score>.70 && best.score-second.score>.08)slots.add(best.id);
 }
 const lord=portraits.size===1?[...portraits][0]:'';
 const eligible=pool.filter(seed=>!lord || seed.lord===lord);
 const observed=slots.size===1?[...slots]:[];
 const matches=eligible.filter(seed=>observed.every(id=>['church','church_spawn'].includes(seed.slots[id])));
 const results=matches.length?matches:eligible;
 return {...summary(results),uncertain:!lord || !observed.length || matches.length!==1,
  map,ids:results.map(seed=>seed.id),filter:{map,lord,slots:matches.length?observed:[]}};
}
// A recovered photo with matching terrain, churches and a distinguishing
// tower can rank an ambiguous portrait; a portrait alone never confirms it.
function suggestRecoveredSeed(matches,icons,{recoveredFrame,towerMatched}){
 if(!recoveredFrame || !towerMatched || icons.hiddenLord || icons.lord || !icons.tentativeLord ||
    new Set(icons.slots).size<2 || matches.length<2 || matches.length>8)return null;
 const possible=matches.filter(seed=>seed.lord===icons.tentativeLord);
 return possible.length===1?{id:possible[0].id,lord:possible[0].lord}:null;
}
async function identifyOriginal(img){
 const data=await getData();
 const photo=prepareMapPhoto(img);
 const alternatives=[];
 let source=framedPanel(photo,alternatives);
 if(source===photo && Math.abs(img.naturalWidth/img.naturalHeight-16/9)<.055){
  source=document.createElement('canvas');source.width=512;source.height=512;
  source.getContext('2d').drawImage(img,img.width*.568,img.height*.16,img.width*.386,img.height*.694,0,0,512,512);
 }
 // A registered Limveld panel can be identified by its visible church glyphs
 // even when the terrain classifier is inconclusive.
 let icons=scanMapIcons(source,data.coords.baseSlots);
 if(source!==photo && icons.hiddenLord)return identifyWithUnrevealedLord(source,icons,data);
 if(!icons.lord){
  for(const alternative of alternatives){
   const panel=alternative.make();
   const boss=scanMapIcons(panel,[]);
   if(boss.hiddenLord && alternative.strength){
    return identifyWithUnrevealedLord(panel,scanMapIcons(panel,data.coords.baseSlots),data);
   }
   if(!boss.lord)continue;
   const retry=scanMapIcons(panel,data.coords.baseSlots);
   const records=data.seeds.filter(s=>s.map!=='Great Hollow' && s.lord===retry.lord);
   const slots=(retry.trio.length?retry.trio:retry.slots).filter(id=>records.some(s=>['church','church_spawn'].includes(s.slots[id])));
   if(slots.length<2||!data.seeds.some(s=>s.map!=='Great Hollow' && s.lord===retry.lord && slots.every(id=>['church','church_spawn'].includes(s.slots[id]))))continue;
   source=panel;icons=retry;break;
  }
 }
 if(icons.lord){
  const records=data.seeds.filter(s=>s.map!=='Great Hollow'&&s.lord===icons.lord);
  if(icons.trio.length && records.some(seed=>icons.trio.every(id=>['church','church_spawn'].includes(seed.slots[id])))){
   icons.slots=icons.trio;
  }
  icons.slots=icons.slots.filter(id=>records.some(s=>['church','church_spawn'].includes(s.slots[id])));
 }
 if(icons.lord && icons.slots.length>=2){
  const pool=data.seeds.filter(s=>s.map!=='Great Hollow'&&(!icons.lord||s.lord===icons.lord)&&icons.slots.every(id=>['church','church_spawn'].includes(s.slots[id])));
  if(pool.length && pool.every(s=>s.map===pool[0].map)){
   const map=pool[0].map;
   const matches=matchTowers(pool,icons,data.coords.baseSlots);
   return {towerMatched:matches!==pool,...summary(matches),map,ids:matches.map(s=>s.id),filter:{map,lord:icons.lord,slots:icons.slots}};
  }
 }
 let result=await BamTiRecognition.classifyMapScreenshot(source);
 let recoveredFrame=false;
 if(!icons.lord && !icons.hiddenLord && alternatives.some(panel=>panel.strength)){
  // A TV or HUD edge can win the frame scan. Prefer a different crop only
  // when the terrain and visible church positions both support it.
  const original=await BamTiRecognition.classifyMapScreenshot(source,{registered:true});
  let bestDistance=original.best?.distance ?? Infinity;
  for(const alternative of alternatives){
   if(!alternative.strength)continue;
   const panel=alternative.make();
   const retry=scanMapIcons(panel,data.coords.baseSlots);
   if(retry.lord || retry.hiddenLord || retry.slots.length<2)continue;
   const terrain=await BamTiRecognition.classifyMapScreenshot(panel,{registered:true});
   if(terrain.scores.length!==6 || terrain.best.distance>.22 || terrain.confidence<.34
    || terrain.second.distance-terrain.best.distance<.025
    || terrain.best.distance+.045>=original.best?.distance
    || terrain.best.distance>=bestDistance)continue;
   const map=terrain.best.mapType;
   if(map==='Great Hollow' || !data.seeds.some(seed=>seed.map===map &&
    retry.slots.every(id=>['church','church_spawn'].includes(seed.slots[id]))))continue;
   bestDistance=terrain.best.distance;
   source=panel;icons=retry;result=terrain;recoveredFrame=true;
  }
 }
 if(source!==img && result.confidence<.34)result=await BamTiRecognition.classifyMapScreenshot(img);
 if(!result.best||result.confidence<.34||result.scores.length!==6)throw Error();
 const map=result.best.mapType;
 if(map==='Great Hollow')return identifyHollow(source,alternatives,data);
 const terrainPool=data.seeds.filter(s=>s.map===map&&(!icons.lord||s.lord===icons.lord));
 if(!terrainPool.length)throw Error();
 const slots=map!=='Great Hollow'?icons.slots:[];
 const filtered=terrainPool.filter(s=>slots.every(id=>['church','church_spawn'].includes(s.slots[id])));
 const base=filtered.length?filtered:terrainPool;
 let matches=filtered.length && map!=='Great Hollow'?matchTowers(base,icons,data.coords.baseSlots):base;
 if(recoveredFrame && base.length>1){
  const [tower,runnerUp]=data.coords.baseSlots
   .filter(point=>base.some(seed=>seed.slots[point.id]==='sorcerers'))
   .map(point=>({id:point.id,score:icons.towerScore(point,16)}))
   .sort((a,b)=>b.score-a.score);
  if(tower && runnerUp && tower.score>.74 && tower.score-runnerUp.score>.12)
   matches=base.filter(seed=>seed.slots[tower.id]==='sorcerers');
 }
 const suggestion=suggestRecoveredSeed(matches,icons,{recoveredFrame,towerMatched:matches!==base});
 if(suggestion)matches=[matches.find(seed=>seed.id===suggestion.id),...matches.filter(seed=>seed.id!==suggestion.id)];
 const resultSummary=summary(matches);
 if(suggestion)resultSummary.castle+='\n우선 후보 #'+suggestion.id+' · '+(bossName(suggestion.lord)||suggestion.lord)+' (미확정)\n수동 보정에서 실제 밤의 왕을 확인해 주세요.';
 if(!icons.lord && matches.length===1){
  resultSummary.uncertain=true;
  resultSummary.castle+='\n밤의 왕을 확인해 주세요.';
 }
 return {towerMatched:matches!==base,...resultSummary,suggestion,map,ids:matches.map(s=>s.id),filter:{map,lord:icons.lord,slots:filtered.length?slots:[]}};
}
// Retry uncertain captures using additional frame geometry and coherent icon evidence.
async function identify(img){
 const initial=await identifyOriginal(img);
 if(!initial.uncertain)return initial;
 const data=await getData(), photo=prepareMapPhoto(img), alternatives=[];
 const source=framedPanel(photo,alternatives,true);
 const reports=[];
 for(const panel of [source,...alternatives.filter(a=>a.strength).map(a=>a.make())]){
  if(panel.width!==512 || panel.height!==512)continue;
  const icons=scanMapIcons(panel,data.coords.baseSlots,true);
  const terrain=await BamTiRecognition.classifyMapScreenshot(panel,{registered:true});
  if(terrain.best?.mapType!==initial.map || terrain.confidence<.34 ||
     terrain.second.distance-terrain.best.distance<.025)continue;
  const map=initial.map;
  if(icons.hiddenLord && map!=='Great Hollow'){
   const retry=await identifyWithUnrevealedLord(panel,icons,data);
   if(!retry.uncertain)reports.push(retry);
   continue;
  }
  const lord=icons.lord;
  const positions=map==='Great Hollow'?icons.registeredChurches(data.coords.greatHollowSlots,terrain.best):null;
  let slots=positions?(positions[0]?.score>.70 && positions[0].score-(positions[1]?.score||0)>.08?[positions[0].id]:
   positions[1]?.score>.70 && positions[1].score-(positions[2]?.score||0)>.12 &&
   positions[0].score!==positions[1].score?[positions[0].id,positions[1].id]:[]):icons.slots;
  if(!lord && !icons.tentativeLord && !(map==='Great Hollow' && slots.length>=2))continue;
  const records=data.seeds.filter(seed=>seed.map===map && (!lord || seed.lord===lord));
  let matching=records.filter(seed=>slots.every(id=>['church','church_spawn'].includes(seed.slots[id])));
  // Nearby database slots may match the very same church. If the first
  // pass has no solution, test both alternatives without dropping distinct icons.
  if(!matching.length && lord && map!=='Great Hollow' && slots.length>=4){
   const points=data.coords.baseSlots.filter(p=>slots.includes(p.id));
   const scores=new Map(icons.churchScores.map(p=>[p.id,p.score]));
   const pairs=points.flatMap((p,i)=>points.slice(i+1).filter(q=>
    Math.hypot(p.x-q.x,p.y-q.y)<=35 && Math.abs(scores.get(p.id)-scores.get(q.id))<.015
   ).map(q=>[p.id,q.id]));
   if(pairs.length===1){
    const choices=pairs[0].map(id=>{
     const observed=slots.filter(slot=>slot!==id);
     return {observed,seeds:records.filter(seed=>observed.every(slot=>['church','church_spawn'].includes(seed.slots[slot])))};
    }).filter(choice=>choice.seeds.length);
    if(choices.length===1){slots=choices[0].observed;matching=choices[0].seeds;}
   }
  }
  if(!matching.length)continue;
  let matches=matching;
  let towerMatched=false;
  if(map!=='Great Hollow' && slots.length>=2 && lord){
   matches=matchTowers(matching,icons,data.coords.baseSlots);
   towerMatched=matches!==matching;
  }
  const enough=map==='Great Hollow'?slots.length>=1:slots.length>=3 || (slots.length>=2 && towerMatched);
  const confirmed=Boolean(lord && enough && matches.length===1);
  // Weak portraits can rank a result only, never remove other possibilities.
  const guess=!lord && slots.length>=2 ? matches.filter(seed=>seed.lord===icons.tentativeLord):[];
  const suggestion=guess?.length===1?{id:guess[0].id,lord:guess[0].lord}:null;
  if(!lord && !suggestion && !(map==='Great Hollow' && slots.length>=2))continue;
  const ids=matches.map(seed=>seed.id);
  const result={...summary(matches),uncertain:!confirmed,map,ids,filter:{map,lord,slots,hiddenLord:icons.hiddenLord},towerMatched,suggestion};
  if(suggestion)result.castle+='\n우선 후보 #'+suggestion.id+' · '+(bossName(suggestion.lord)||suggestion.lord)+' (미확정)';
  reports.push(result);
 }
 // Independent crops that disagree cannot promote an automatic confirmation.
 const confirmed=reports.filter(r=>!r.uncertain);
 if(confirmed.length && confirmed.every(r=>r.ids[0]===confirmed[0].ids[0]) &&
    (!initial.filter.lord || !confirmed[0].filter.lord || initial.filter.lord===confirmed[0].filter.lord) &&
    initial.ids.includes(confirmed[0].ids[0]) && (!initial.filter.hiddenLord || confirmed[0].filter.hiddenLord))return confirmed[0];
 const compatible=reports.filter(r=>r.uncertain && r.ids.every(id=>initial.ids.includes(id)) &&
  (!initial.filter.lord || initial.filter.lord===r.filter.lord) && (!initial.filter.hiddenLord || r.filter.hiddenLord) &&
  initial.filter.slots.every(id=>r.filter.slots.includes(id)));
 if(!compatible.length)return initial;
 compatible.sort((a,b)=>a.ids.length-b.ids.length||Number(!!b.suggestion)-Number(!!a.suggestion));
 const best=compatible[0];
 if(compatible.some(r=>r.ids.length===best.ids.length && r.ids.some(id=>!best.ids.includes(id))))return initial;
 return best.ids.length<initial.ids.length || (best.suggestion && !initial.suggestion)?best:initial;
}
function summary(matches){
 if(!matches.length)return {castle:'일치하는 후보가 없습니다. 지도 위치나 밤의 왕을 수정하세요.',uncertain:true};
 const lines=[matches.length===1?'사진 추정 시드 #'+matches[0].id:'사진 추정 후보 '+matches.length+'개'];
 if(matches.every(s=>!s.castle))lines.push('이 지형에는 성채 배정 기록이 없습니다.');
 else for(const [i,title] of ['수비대','지하','옥상'].entries()){
  const values=new Set(matches.map(s=>s.castle?.[i]));
  const value=matches[0].castle?.[i];
  lines.push(title+' · '+(value&&values.size===1?(names[value]||value):'미확인'));
 }
 return {castle:lines.join('\n'),uncertain:matches.length!==1};
}
for(const id of ['photo','camera']){
 $(id).onclick=unlock;
 $(id).onchange=registerPhoto;
}
let photoUploadAttempt=0;
function beginPhotoUploadStatus(){
 const attempt=++photoUploadAttempt;
 const report=message=>{
  if(attempt!==photoUploadAttempt)return;
  for(const id of ['photoUploadHome','photoUploadRun'])$(id).textContent=message?'실패 사진 · '+message:'';
 };
 report('');
 return report;
}
function logAnalysis(kind,result,image,report){
 const outcome=!result.filter?'no_result':result.uncertain?'uncertain':'confirmed';
 bamtiAnalytics.record(kind,result,outcome,image,report);
}
async function registerPhoto(e){
 const file=e.target.files[0];if(!file)return;
 const report=beginPhotoUploadStatus();
 const start=Date.now(), url=URL.createObjectURL(file),img=new Image();
 $('camera').disabled=$('photo').disabled=true;$('error').textContent='사진 확인 중…';
 try{
  img.src=url;await img.decode();
  const active={start,castle:'시드 식별 중…',uncertain:false};session=active;lastSecond=0;save();show();
  let result;
  try{result=await identify(img);}catch{result={castle:'사진에서 시드를 확인하기 어렵습니다.',uncertain:true};}
  if(session===active){
   applyPhotoResult(active,result);
   logAnalysis('first',result,img,report);
   show();
  }
 }catch{bamtiAnalytics.record('first',null,'decode_error',null,report);$('error').textContent='사진을 읽을 수 없습니다. 다시 촬영해 주세요.';}
 finally{if($('error').textContent==='사진 확인 중…')$('error').textContent='';URL.revokeObjectURL(url);$('camera').disabled=$('photo').disabled=false;$('camera').value=$('photo').value='';}
};
function applyPhotoResult(active,result){
 closeNightMap();
 const {filter,towerMatched}=result;
 const observation=filter ? [
  terrainNames[filter.map],
  filter.lord?bossNames[parseInt(filter.lord)-1]:filter.hiddenLord?'밤의 왕 미공개':'밤의 왕 미확인',
  '성배병 '+filter.slots.length+'곳 인식'
 ].join(' · ')+(towerMatched?' · 마술사 탑 확인':'') : '';
 Object.assign(active,result,{observation,seedLord:result.seedLord||'',manualBase:null,
  filter:filter||null,ids:result.ids||[]});
 save();
}
const retakeCamera=$('retakeCamera');
const retakeStatus=$('retakeStatus');
const retakeButtons=[$('retake'),$('retakeFromMap')];
for(const button of retakeButtons){
 button.onclick=()=>{
  retakeStatus.textContent='';
  button.parentElement.after(retakeStatus);
  retakeCamera.click();
 };
}
retakeCamera.onchange=async()=>{
 const active=session;
 const file=retakeCamera.files[0];
 retakeCamera.value='';
 if(!active||!file)return;
 const report=beginPhotoUploadStatus();
 for(const button of retakeButtons)button.disabled=true;
 retakeStatus.textContent='새 지도 사진 확인 중…';
 const url=URL.createObjectURL(file);
 let decoded=false;
 try{
  const img=new Image();
  img.src=url;
  await img.decode();
  decoded=true;
  const result=await identify(img);
  if(session!==active)return;
  applyPhotoResult(active,result);
  logAnalysis('retake',result,null,report);
  retakeStatus.textContent='';
  closeRefine();
 }catch{
  if(session===active)bamtiAnalytics.record('retake',null,decoded?'no_result':'decode_error',null,report);
  if(session===active)retakeStatus.textContent='새 지도 사진을 인식하지 못했습니다. 다시 찍어 주세요.';
 }finally{
  URL.revokeObjectURL(url);
  for(const button of retakeButtons)button.disabled=false;
 }
};
$('end').onclick=()=>{if(confirm('이번 출격을 종료할까요?')){session=null;beginPhotoUploadStatus();$('refine').hidden=true;retakeStatus.textContent='';save();clearPopup();show();}};
const terrainNames={Normal:'일반',Crater:'화구',Mountaintop:'산령',Rotted:'부패의 숲',Noklateo:'노크라테오','Great Hollow':'대공동'};
const bossNames=['글라디우스','에델레','그노스터','마리스','리브라','풀고르','칼리고','나멜레스','안녕을 가져오는 자들','잔해의 왕'];
const hiddenLordNames={'9_Balancers':'하르모니아','10_Greg':'스트라게스'};
function bossName(id){
 return bossNames[parseInt(id,10)-1];
}
function closeRefine(){
 $('retake').parentElement.after(retakeStatus);
 $('refine').hidden=true;show();window.scrollTo(0,0);
}
$('back').onclick=closeRefine;
// Rebuild from the original photo evidence, not the last narrowed list.
// Explicit changes to terrain, lord or flask markers replace the photo filter.
function sameMapEvidence(filter,original){
 return !!original && filter.map===original.map && filter.lord===original.lord &&
  filter.slots.length===original.slots.length && filter.slots.every(id=>original.slots.includes(id));
}
const markerLabels={church:'성배병',spawn:'시작 위치',sorcerers:'마술사 탑',fort:'요새',greatchurch:'대교회',mainencampment:'대형 야영지',ruins:'폐허',forge:'갱도',marsh:'늪',township:'마을'};
const elementLabels={magic:'마력',fire:'화염',eletric:'벼락',holy:'신성',poison:'독',frostbite:'동상',madness:'발광',sleep:'수면',bleed:'출혈',blight:'죽음',rot:'부패'};
function markerLabel(type){
 if(!type.startsWith('='))return markerLabels[type]||type;
 const [family,element]=type.slice(1).split('_');
 return markerLabels[family]+' · '+(elementLabels[element]||element);
}
function matchesMarker(value,type){
 if(type==='spawn')return value==='empty_spawn'||value==='church_spawn';
 if(type==='church')return value==='church'||value==='church_spawn';
 if(type==='sorcerers')return value==='sorcerers'||value==='diff_sorcerers';
 if(type.startsWith('='))return value===type.slice(1);
 return value===type||!!value?.startsWith(type+'_');
}
function fillMarkerTypes(){
 const control=$('markerType');
 const values=new Set(database.seeds.flatMap(seed=>Object.values(seed.slots)));
 control.replaceChildren();
 for(const type of Object.keys(markerLabels)){
  control.add(new Option(markerLabels[type],type));
  for(const value of values){
   if(value.startsWith(type+'_') && elementLabels[value.slice(type.length+1)])
    control.add(new Option('　'+markerLabel('='+value),'='+value));
  }
 }
 control.value='church';
}
function hasExtraMarkers(filter){
 return !!filter.spawn||Object.keys(filter.landmarks||{}).length>0;
}
function manualCandidates(data,filter,base){
 const mapPool=data.seeds.filter(seed=>seed.map===filter.map &&
  (!filter.lord || seed.lord===filter.lord) &&
  filter.slots.every(id=>matchesMarker(seed.slots[id],'church')) &&
  (!filter.spawn||matchesMarker(seed.slots[filter.spawn],'spawn')) &&
  Object.entries(filter.landmarks||{}).every(([id,type])=>matchesMarker(seed.slots[id],type)));
 const source=!hasExtraMarkers(filter) && sameMapEvidence(filter,base?.filter) && base.ids?.length
  ? mapPool.filter(seed=>base.ids.includes(seed.id)) : mapPool;
 const nightMatches=seed=>(!filter.day1 || nightBosses[seed.id]?.[0]===filter.day1) &&
  (!filter.day2 || nightBosses[seed.id]?.[1]===filter.day2);
 const narrowed=source.filter(nightMatches);
 // A manually observed night boss may contradict an uncertain photo-only
 // ranking. Recheck the full pool that still satisfies the selected map markers.
 return narrowed.length || (!filter.day1 && !filter.day2) ? narrowed : mapPool.filter(nightMatches);
}
function drawNightFilters(count){
 const f=session.filter;
 for(const [day,id,key] of [[0,'day1Boss','day1'],[1,'day2Boss','day2']]){
  const control=$(id);
  const bosses=[...new Set(database.seeds.map(seed=>nightBosses[seed.id]?.[day]).filter(Boolean))]
   .sort((a,b)=>a.localeCompare(b,'ko'));
  control.replaceChildren(new Option('미확인',''),...bosses.map(name=>new Option(name,name)));
  control.value=f[key]||'';
 }
 $('manualCount').textContent=count===0?'일치 후보 없음 · 지도 위치 또는 보스 선택을 확인하세요.':'남은 시드 후보 '+count+'개';
}
$('manual').onclick=async()=>{
 const active=session;
 try{await getData();}catch{$('castle').textContent='시드 데이터를 불러오지 못했습니다. 연결 후 다시 눌러 주세요.';return;}
 if(!active||active!==session)return;
 session.filter??={map:session.map||'Normal',lord:'',slots:[]};
 const f=session.filter;
 session.manualBase??={filter:{map:f.map,lord:f.lord,slots:[...f.slots]},ids:[...(session.ids||[])]};
 $('terrain').replaceChildren(...Object.entries(terrainNames).map(([id,n])=>new Option(n,id)));
 $('boss').replaceChildren(new Option('밤의 왕 미확인',''),...[...new Set(database.seeds.map(s=>s.lord))].sort((a,b)=>parseInt(a)-parseInt(b)).map(id=>new Option(bossNames[parseInt(id)-1],id)));
 $('terrain').value=f.map;$('boss').value=f.lord;
 fillMarkerTypes();
 $('refine').hidden=false;drawPoints();
 drawNightFilters(manualCandidates(database,f,session.manualBase).length);
 save();
 $('board').scrollIntoView({block:'nearest'});
};
function toggleMarker(f,id,type){
 if(type==='spawn'){
  f.spawn=f.spawn===id?'':id;
  if(f.spawn&&f.landmarks)delete f.landmarks[id];
 }else if(type==='church'){
  f.slots=f.slots.includes(id)?f.slots.filter(slot=>slot!==id):[...f.slots,id];
  if(f.landmarks)delete f.landmarks[id];
 }else{
  f.landmarks??={};
  if(f.landmarks[id]===type)delete f.landmarks[id];
  else{
   f.landmarks[id]=type;
   f.slots=f.slots.filter(slot=>slot!==id);
   if(f.spawn===id)f.spawn='';
  }
 }
}
function drawPoints(){
 const f=session.filter,board=$('board'),type=$('markerType').value||'church';
 const selected=[...(f.spawn?['시작 '+f.spawn+'번']:[]),...Object.entries(f.landmarks||{}).map(([id,kind])=>id+'번 '+markerLabel(kind))];
 $('markerSummary').textContent=selected.join(' · ');
 board.replaceChildren();board.style.backgroundImage='url("'+BamTiRecognition.mapBackgrounds[f.map]+'")';
 for(const p of database.coords[f.map==='Great Hollow'?'greatHollowSlots':'baseSlots']){
  const b=document.createElement('button');
  b.textContent=p.id;b.style.left=p.x/10+'%';b.style.top=p.y/10+'%';
  const marked=f.spawn===p.id?'spawn':f.landmarks?.[p.id]?'landmark':f.slots.includes(p.id)?'church':'';
  if(marked)b.dataset.marked=marked;
  b.setAttribute('aria-pressed',String(!!marked));
  b.setAttribute('aria-label',p.id+'번 '+(marked?markerLabel(marked==='landmark'?f.landmarks[p.id]:marked)+' 선택됨, ':'')+markerLabel(type)+' 표시');
  b.onclick=()=>{toggleMarker(f,p.id,type);refine();};
  board.append(b);
 }
}
function refine(){
 const f=session.filter;
 const pool=manualCandidates(database,f,session.manualBase);
 const explicitlyRefined=!!(f.day1||f.day2||hasExtraMarkers(f)||!sameMapEvidence(f,session.manualBase?.filter));
 Object.assign(session,summary(pool),{
  map:f.map,ids:pool.map(seed=>seed.id),seedLord:pool.length===1?pool[0].lord:'',
  uncertain:pool.length!==1||!explicitlyRefined,
  observation:[terrainNames[f.map],f.hiddenLord?'밤의 왕 미공개':
   (bossName(f.lord || (pool.length===1 && explicitlyRefined?pool[0].lord:''))||'밤의 왕 미확인'),
   '성배병 '+f.slots.length+'곳 선택',...(f.spawn?['시작 위치 확인']:[]),...(Object.keys(f.landmarks||{}).length?['구조물 '+Object.keys(f.landmarks).length+'곳 선택']:[])].join(' · ')
 });save();show();
 if(!session.uncertain){
  bamtiAnalytics.record('manual',{filter:f},'confirmed');
  closeRefine();
 }else{drawPoints();drawNightFilters(pool.length);}
}
$('markerType').onchange=drawPoints;
$('terrain').onchange=()=>{session.filter.map=$('terrain').value;session.filter.slots=[];session.filter.spawn='';session.filter.landmarks={};refine();};
$('boss').onchange=()=>{session.filter.lord=$('boss').value;refine();};
$('day1Boss').onchange=()=>{session.filter.day1=$('day1Boss').value;refine();};
$('day2Boss').onchange=()=>{session.filter.day2=$('day2Boss').value;refine();};
try{
 const saved=JSON.parse(localStorage.getItem(sessionKey));
 if(saved&&Number.isFinite(saved.start)&&Date.now()-saved.start<60*60*1000){
  session=saved;lastSecond=Math.floor((Date.now()-saved.start)/1000);
  if(session.castle==='시드 식별 중…'){session.castle='사진 분석이 중단됐습니다.';session.uncertain=true;}
  if(saved.filter?.hiddenLord && !saved.uncertain && saved.ids?.length===1 && !saved.seedLord){
   getData().then(data=>{
    if(session!==saved)return;
    saved.seedLord=data.seeds.find(seed=>seed.id===saved.ids[0])?.lord||'';
    save();show();
   }).catch(()=>{});
  }
 }
}catch{}
document.addEventListener('click',()=>{if(session)unlock();});
show();setInterval(tick,250);
if('serviceWorker' in navigator)navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
