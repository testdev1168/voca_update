// 팝송 리스닝 훈련용 짧은 가사 스타일 문장 모음
// 실제 팝송 가사는 저작권 문제로 수록하지 않음 — 대신 앱 내장 TTS로 한 줄씩 읽어주고,
// 사용자는 유튜브/스포티파이로 실제 노래를 들으면서 이 문장들의 빈칸을 맞히는 식으로 활용한다.
import { LyricSong } from '../types';
import { lyricSongs2 } from './lyricsData2';
import { lyricSongs3 } from './lyricsData3';
import { lyricSongs4 } from './lyricsData4';
import { lyricSongs5 } from './lyricsData5';
import { lyricSongs6 } from './lyricsData6';
import { lyricSongs7 } from './lyricsData7';
import { lyricSongs8 } from './lyricsData8';
import { lyricSongs9 } from './lyricsData9';
import { lyricSongs10 } from './lyricsData10';
import { lyricSongs11 } from './lyricsData11';
import { lyricSongs12 } from './lyricsData12';
import { lyricSongs13 } from './lyricsData13';
import { lyricSongs14 } from './lyricsData14';
import { lyricSongs15 } from './lyricsData15';
import { lyricSongs16 } from './lyricsData16';
import { lyricSongs17 } from './lyricsData17';
import { lyricSongs18 } from './lyricsData18';
import { lyricSongs19 } from './lyricsData19';
import { lyricSongs20 } from './lyricsData20';
import { lyricSongs21 } from './lyricsData21';
import { lyricSongs22 } from './lyricsData22';
import { lyricSongs23 } from './lyricsData23';

const lyricSongsBase: LyricSong[] = [
  {
    id: 'song-01', title: 'Sunny Morning', artist: '학습용 미니송', level: 'easy',
    note: '아침 풍경을 담은 가장 쉬운 문장들. 먼저 전체를 듣고 따라 말해 보세요.',
    lines: [
      { text: 'The sun is rising over the city.', korean: '태양이 도시 위로 떠오르고 있다' },
      { text: 'I open the window and breathe in the fresh air.', korean: '창문을 열고 상쾌한 공기를 들이마신다' },
      { text: 'Birds are singing in the old oak tree.', korean: '새들이 오래된 참나무에서 노래한다' },
      { text: 'A warm cup of coffee is waiting on the table.', korean: '따뜻한 커피 한 잔이 테이블에서 기다리고 있다' },
      { text: 'Today is going to be a good day.', korean: '오늘이 좋은 하루가 될 것 같다' },
      { text: 'I smile because life feels simple and bright.', korean: '삶이 단순하고 밝게 느껴져서 미소가 난다' },
      { text: 'The city wakes up slowly, street by street.', korean: '도시가 거리마다 천천히 깨어난다' },
      { text: 'I make a pise to myself today.', korean: '오늘 나 자신에게 약속을 한다' },
      { text: 'Small steps are still steps forward.', korean: '작은 걸음도 앞으로 나아가는 걸음이다' },
      { text: 'And I choose to walk with a happy heart.', korean: '그리고 행복한 마음으로 걸어가기로 선택한다' },
    ],
  },
  {
    id: 'song-02', title: 'Rainy Afternoon', artist: '학습용 미니송', level: 'easy',
    note: '비 오는 날의 잔잔한 표현. 강약 리듬을 느끼며 따라 말하기 좋은 문장들.',
    lines: [
      { text: 'Rain is falling on the window.', korean: '창문에 빗방울이 떨어진다' },
      { text: 'I watch the drops race each other down the glass.', korean: '물방울들이 서로 경쟁하듯 유리를 타고 내려가는 걸 본다' },
      { text: 'The street below is quiet and gray.', korean: '아래 거리는 조용하고 회색이다' },
      { text: 'I light a candle and read my favorite book.', korean: '초를 켜고 좋아하는 책을 읽는다' },
      { text: 'The sound of rain is like soft music.', korean: '빗소리는 부드러운 음악 같다' },
      { text: 'Time slows down inside this room.', korean: '이 방 안에서는 시간이 천천히 흐른다' },
      { text: 'I think about all the things I am grateful for.', korean: '내가 고마워하는 모든 것들을 생각한다' },
      { text: 'A warm blanket, a hot drink, a quiet day.', korean: '따뜻한 담요, 뜨거운 음료, 조용한 하루' },
      { text: 'Sometimes the best days are the rainy ones.', korean: '어떨 때는 비 오는 날이 최고의 하루다' },
      { text: 'I let the world slow down outside.', korean: '바깥세상이 천천히 흘러가게 내버려 둔다' },
    ],
  },
  {
    id: 'song-03', title: 'City Lights', artist: '학습용 미니송', level: 'easy',
    note: '밤거리 산책. 짧은 문장이라 따라 말하기 가장 쉽다.',
    lines: [
      { text: 'The city lights shine like stars.', korean: '도시의 불빛이 별처럼 빛난다' },
      { text: 'I walk alone but I am not lonely.', korean: '혼자 걸어도 외롭지 않다' },
      { text: 'Every corner has a story to tell.', korean: '모든 모퉁이에 들려줄 이야기가 있다' },
      { text: 'Neon signs paint the night in pink and blue.', korean: '네온사인이 밤을 분홍과 파랑으로 칠한다' },
      { text: 'A street musician plays a slow song.', korean: '거리음악가 en 가 느린 노래를 연주한다' },
      { text: 'I stop and listen for a while.', korean: '잠시 멈춰 서서 한동안 듣는다' },
      { text: 'The music follows me down the street.', korean: '음악이 거리를 따라 나를 쫓는다' },
      { text: 'For a moment, everything feels like a movie.', korean: '잠깐, 모든 게 영화의 한 장면 같다' },
      { text: 'I smile at a stranger and they smile back.', korean: '모르는 사람에게 미소 짓자 그들도 웃어준다' },
      { text: 'The night is young and full of possibilities.', korean: '밤은 젊고무한한 가능성으로 가득하다' },
    ],
  },
  {
    id: 'song-04', title: 'Dream Big', artist: '학습용 미니송', level: 'medium',
    note: '꿈과 목표.조금 긴 문장이지만 같은 표현이 반복돼서 외우기 좋다.',
    lines: [
      { text: 'Close your eyes and imagine the future.', korean: '눈을 감고 미래를 상상해 봐' },
      { text: 'What do you see when you dream big?', korean: '크게 꿈을 꿀 때 무엇이 보이나요?' },
      { text: 'A life that you truly want to live.', korean: '당신이 진심으로 살고 싶은 삶' },
      { text: 'Do not let fear hold you back.', korean: '두려움이 널 붙들지 못하게 해' },
      { text: 'Every great thing started with a small dream.', korean: '모든 위대한 일은 작은 꿈에서 시작했다' },
      { text: 'You have the power to change your story.', korean: '네 stories 를 바꿀 힘은 네 안에 있다' },
      { text: 'One step at a time, one day at a time.', korean: '한 걸음씩, 하루씩' },
      { text: 'Believe in yourself even when no one else does.', korean: '아무도 널 믿어주지 않을 때도 너 자신을 믿어' },
      { text: 'The world is waiting for what only you can give.', korean: '세상은 오직 너만 줄 수 있는 것을 기다린다' },
      { text: 'So dream big, work hard, and never give up.', korean: '그러니 크게 꿈꿔, 열심히 일하고, 절대 포기하지 마' },
    ],
  },
  {
    id: 'song-05', title: 'Ocean Waves', artist: '학습용 미니송', level: 'medium',
    note: '바다 파도 소리를 닮은 리듬감 있는 문장들. 강세를 느끼며 따라 말해 보세요.',
    lines: [
      { text: 'The ocean waves crash on the shore.', korean: '바다 파도가 해변에 부서진다' },
      { text: 'Salt air fills my lungs with freedom.', korean: '짠 공기가 내 폐를 자유로 채운다' },
      { text: 'I walk along the water, barefoot.', korean: '맨발로 물가를 따라 걷는다' },
      { text: 'The sand is cool beneath my feet.', korean: '모래가 발밑에서 시원하다' },
      { text: 'Seagulls cry out above the waves.', korean: '갈매기들이 파도 위에서 울어댄다' },
      { text: 'I collect shells and pocket them like treasures.', korean: '조개를 주워 보물처럼 주머니에 넣는다' },
      { text: 'The horizon is endless and blue.', korean: '수평선은 끝없이 푸르다' },
      { text: 'I breathe in and let the worries go.', korean: '숨을 들이마시고 걱정을 날려버린다' },
      { text: 'The sea reminds me how big the world is.', korean: '바다는 세상이 얼마나 큰지 일깨워준다' },
      { text: 'And how small my problems really are.', korean: '그리고 내문제들이 얼마나 작은지도' },
    ],
  },
  {
    id: 'song-06', title: 'Coffee Shop', artist: '학습용 미니송', level: 'medium',
    note: '카페 풍경. 일상 표현이 많아 실제 회화에도 바로 쓸 수 있다.',
    lines: [
      { text: 'I walk into my favorite coffee shop.', korean: '내가 제일 좋아하는 카페에 들어간다' },
      { text: 'The smell of fresh coffee hits me first.', korean: '갓 내린 커피 냄새가 가장 먼저 맞는다' },
      { text: 'The barista greets me with a warm smile.', korean: '바리스타가 따뜻한 미소로 인사한다' },
      { text: 'I order my usual, a large Americano.', korean: '늘 마시던 것, 큰 아메리카노를 주문한다' },
      { text: 'I find a seat by the window.', korean: '창가 자리를 잡는다' },
      { text: 'People are talking, laptops are open.', korean: '사람들이이야기하고 노트북이 열려 있다' },
      { text: 'I open my book and start to read.', korean: '책을 펴고 읽기 시작한다' },
      { text: 'For a while, this little shop is my whole world.', korean: '잠시 동안 이 작은 가게가 내 온 세상이다' },
      { text: 'The rain outside makes the inside cozier.', korean: '밖의 비가 안을 더 아늑하게 만든다' },
      { text: 'I sip my coffee and feel perfectly calm.', korean: '커피를 한 모금 마시며 완벽하게 편안해진다' },
    ],
  },
  {
    id: 'song-07', title: 'Midnight Train', artist: '학습용 미니송', level: 'medium',
    note: '기차 여행. 과거형 표현이 섞여 있어 시제 연습에도 좋다.',
    lines: [
      { text: 'The midnight train is leaving soon.', korean: '자정 기차가 곧 출발한다' },
      { text: 'I bought my ticket last night.', korean: '어젯밤에 표를 샀다' },
      { text: 'I packed my bag and said goodbye.', korean: '가방을 싸고 작별 인사를 했다' },
      { text: 'The platform was crowded with travelers.', korean: '승강장은 여행객들로 붐볐다' },
      { text: 'I found my seat and looked out the window.', korean: '자리를 찾아 창밖을 바라봤다' },
      { text: 'The city lights faded into the dark.', korean: '도시 불빛이 어둠 속으로 사라졌다' },
      { text: 'I thought about where I was going.', korean: '내가 어디로 가는지 생각했다' },
      { text: 'Sometimes you need to leave to find yourself.', korean: '어떨 땐자신 찾으려면 떠나야 한다' },
      { text: 'The train rocked me like a cradle.', korean: '기차가 요람처럼 나를 흔들었다' },
      { text: 'I fell asleep with a smile on my face.', korean: '얼굴에 미소를 띤 채 잠들었다' },
    ],
  },
  {
    id: 'song-08', title: 'Mountain Top', artist: '학습용 미니송', level: 'medium',
    note: '산 정상 풍경. "I made it" 같은 성취 표현이 포함되어 있어 동기부여에 좋다.',
    lines: [
      { text: 'The trail was steep and long.', korean: '산길은 가파르고 길었다' },
      { text: 'My legs were tired but my heart was light.', korean: '다리는 피곤했지만 마음은 가벼웠다' },
      { text: 'I took a break and drank some water.', korean: '잠시 쉬며 물을 마셨다' },
      { text: 'Step by step, I climbed higher.', korean: '한 걸음 한 걸음 더 높이 올라갔다' },
      { text: 'Finally, I reached the top.', korean: '마침내 정상에 도착했다' },
      { text: 'The view f up here is incredible.', korean: '여기서 보이는 경치가 굉장하다' },
      { text: 'The whole world spread out below me.', korean: '온 세상이 내 아래 펼쳐져 있었다' },
      { text: 'I shouted with joy, and the echo answered.', korean: '기뻐서 소리쳤더니 메아리가 대답했다' },
      { text: 'I made it, and I knew I could do hard things.', korean: '해냈다는 걸 알았다, 어려운 일도 할 수 있다는 걸' },
      { text: 'I sat down and watched the clouds drift by.', korean: '앉아서 구름이 흘러가는 걸 바라봤다' },
    ],
  },
  {
    id: 'song-09', title: 'Little Things', artist: '학습용 미니송', level: 'medium',
    note: '작은행복들. "remind me of" 표현이 반복되어 외우기 좋다.',
    lines: [
      { text: 'Happiness is made of little things.', korean: '행복은 작은 것들로 이루어진다' },
      { text: 'A song on the radio reminds me of home.', korean: '라디오에서 나온 노래가 집을 떠올리게 한다' },
      { text: 'A text f an old friend reminds me I am loved.', korean: '옛 친구의 문자에 사랑받고 있다는 걸 느낀다' },
      { text: 'Morning light on my desk reminds me of new beginnings.', korean: '책상 위의 아침 햇살이 새로운 시작을 떠올리게 한다' },
      { text: 'I used to rush through my days.', korean: '예전엔 하루를 허겁지겁 보냈는데' },
      { text: 'Now I try to notice the small moments.', korean: '이제는 작은 순간들을 알아차리려고 한다' },
      { text: 'A shared meal, a laugh, a quiet walk.', korean: '함께 먹는 식사, 웃음, 조용한 산책' },
      { text: 'These are the things that make a life.', korean: '이것들이 인생을 만드는 것이다' },
      { text: 'I am rich in the ways that matter.', korean: '중요한 것들로는 나는 풍족하다' },
      { text: 'And I am grateful every single day.', korean: '그리고 매일매일 감사한다' },
    ],
  },
  {
    id: 'song-10', title: 'New City', artist: '학습용 미니송', level: 'hard',
    note: '처음 들어보는 도시. 비교적 긴 문장이라 천천히 따라 말하기 연습용.',
    lines: [
      { text: 'I arrived in a new city with nothing but a backpack and a dream.', korean: '가방 하나와 꿈 하나만 들고 새로운 도시에 도착했다' },
      { text: 'The streets were unfamiliar, but the people were kind.', korean: '거리는 낯설었지만 사람들은 친절했다' },
      { text: 'An old man showed me the way to the hostel.', korean: '어떤 노인이 호스텔로 가는 길을 가르쳐줬다' },
      { text: 'We talked for an hour, even though we spoke different languages.', korean: '서로 다른 언어를 썼지만 한 시간이나 얘기했다' },
      { text: 'That night, I lay on a small bed and smiled.', korean: '그날 밤, 작은 침대에 누워 미소 지었다' },
      { text: 'I realized that courage is not about being fearless.', korean: '용기는 두려움이 없는 것이 아니라는 걸 깨달았다' },
      { text: 'It is about moving forward even when you are afraid.', korean: '두려워도 앞으로 나아가는 것이다' },
      { text: 'This city taught me that home is not a place.', korean: '이 도시가 가르쳐준 건 집은 장소가 아니라는 것' },
      { text: 'It is the people you meet along the way.', korean: '길에서 만나는 사람들이다' },
      { text: 'And I cannot wait to see who I will meet next.', korean: '다음엔 누굴 만날지 기대된다' },
    ],
  },
  {
    id: 'song-11', title: 'Study Hard', artist: '학습용 미니송', level: 'hard',
    note: '공부/노력.현재완료와 비교급 표현이 섞여 있어시험 대비에도 유용하다.',
    lines: [
      { text: 'I have been studying English for two years now.', korean: '이제 영어를 2년째 공부하고 있다' },
      { text: 'At first, I could barely introduce myself.', korean: '처음엔 자기소개도 겨우 할 수 있었다' },
      { text: 'But now I can talk about my daily life without thinking too hard.', korean: '하지만 이제는 일상을 크게생각하지 않고 말할 수 있다' },
      { text: 'My vocabulary has grown, and my listening has improved a lot.', korean: '어휘도 늘었고 리스닝도 많이 좋아졌다' },
      { text: 'I used to be afraid of making mistakes.', korean: '실수하는 게 무서웠는데' },
      { text: 'Now I know that mistakes are how we learn.', korean: '이제는 실수가 우리를 가르친다는 걸 안다' },
      { text: 'The more I practice, the more confident I become.', korean: '연습할수록 더 자신감이 생긴다' },
      { text: 'I am not fluent yet, but I am getting better every day.', korean: '아직 유창하진 않지만 매일 나아지고 있다' },
      { text: 'And that is enough reason to keep going.', korean: '그것만으로도 계속할 이유는 충분하다' },
      { text: 'So I open my book again, and start again.', korean: '그래서 책을 다시 펴고, 다시 시작한다' },
    ],
  },
  {
    id: 'song-12', title: 'Goodbye Summer', artist: '학습용 미니송', level: 'hard',
    note: '이별과 아쉬움. 과거시제가 많아 회상 표현 연습에 좋다.',
    lines: [
      { text: 'Summer is ending, and the days are getting shorter.', korean: '여름이 끝나가고 낮이 짧아지고 있다' },
      { text: 'I remember the beach, the laughter, and the warm nights.', korean: '해변과 웃음소리, 따뜻했던 밤들을 기억한다' },
      { text: 'We pised to meet again next year.', korean: '다음 해에 다시 만나기로 약속했다' },
      { text: 'But pises are easy, and goodbyes are hard.', korean: '약속은 쉽지만 이별은 어렵다' },
      { text: 'I walked her to the station in the rain.', korean: '비 오는 날 그녀를 역까지 배웅했다' },
      { text: 'We stood there for a long time without saying much.', korean: '우리는 별말 없이 오래 거기 서 있었다' },
      { text: 'Sometimes the things we do not say matter the most.', korean: '때로는 말하지 않는 것이 가장 중요하다' },
      { text: 'I watched the train disappear into the distance.', korean: '기차가 머나먼 곳으로 사라지는 걸 바라봤다' },
      { text: 'I turned around and walked home slowly.', korean: '몸을 돌려 천천히 집으로 걸어갔다' },
      { text: 'Autumn will come, and so will new beginnings.', korean: '가을이 오겠지, 그리고 새로운 시작도 오겠지' },
    ],
  },
];

// 전체 세트 합치기 (총 64세트)
export const lyricSongs: LyricSong[] = [...lyricSongsBase, ...lyricSongs2, ...lyricSongs3, ...lyricSongs4, ...lyricSongs5, ...lyricSongs6, ...lyricSongs7, ...lyricSongs8, ...lyricSongs9, ...lyricSongs10, ...lyricSongs11, ...lyricSongs12, ...lyricSongs13, ...lyricSongs14, ...lyricSongs15, ...lyricSongs16, ...lyricSongs17, ...lyricSongs18, ...lyricSongs19, ...lyricSongs20, ...lyricSongs21, ...lyricSongs22, ...lyricSongs23];
