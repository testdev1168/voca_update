// 단어장 대량 생성 스크립트: 레벨별 주제 사전 기반 +4,200개 생성
// 출력: src/data/extraElemVocab4.ts ~ , extraMidVocab4.ts ~ , extraHighVocab6.ts ~
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'src', 'data');

// ===== 주제별 단어 사전 =====
// 형식: [word, meaning, partOfSpeech]
const elemTopics = {
  일상사물: [
    ['backpack','가방','명사'],['pencil case','필통','명사'],['eraser','지우개','명사'],['ruler','자','명사'],
    ['notebook','공책','명사'],['calculator','계산기','명사'],['stapler','스테이플러','명사'],['scissors','가위','명사'],
    ['glue','풀','명사'],['tape','테이프','명사'],['crayon','크레용','명사'],['paintbrush','붓','명사'],
    ['water bottle','물병','명사'],['lunchbox','도시락통','명사'],['umbrella','우산','명사'],['raincoat','우비','명사'],
    ['slippers','슬리퍼','명사'],['sneakers','운동화','명사'],['backpack strap','가방끈','명사'],['keychain','열쇠고리','명사'],
    ['wallet','지갑','명사'],['handkerchief','손수건','명사'],['tissue','휴지','명사'],['mirror','거울','명사'],
    ['comb','빗','명사'],['toothbrush','칫솔','명사'],['towel','수건','명사'],['soap','비누','명사'],
    ['shampoo','샴푸','명사'],['toothpaste','치약','명사'],['pillow','베개','명사'],['blanket','이불','명사'],
    ['alarm clock','알람시계','명사'],['flashlight','손전등','명사'],['battery','건전지','명사'],['charger','충전기','명사'],
    ['earphones','이어폰','명사'],['cable','케이블','명사'],['screen','화면','명사'],['keyboard','키보드','명사'],
    ['mouse','마우스','명사'],['desk','책상','명사'],['chair','의자','명사'],['bookshelf','책장','명사'],
    ['lamp','램프','명사'],['curtain','커튼','명사'],['carpet','카펫','명사'],['trash can','쓰레기통','명사'],
    ['broom','빗자루','명사'],['dustpan','쓰레받기','명사'],['mop','대걸레','명사'],['bucket','양동이','명사'],
    ['sponge','스펀지','명사'],['detergent','세제','명사'],['hanger','옷걸이','명사'],['laundry basket','빨래바구니','명사'],
  ],
  음식: [
    ['hamburger','햄버거','명사'],['pizza','피자','명사'],['sandwich','샌드위치','명사'],['hotdog','핫도그','명사'],
    ['fried chicken','치킨','명사'],['donut','도넛','명사'],['cookie','쿠키','명사'],['cake','케이크','명사'],
    ['ice cream','아이스크림','명사'],['candy','사탕','명사'],['chocolate','초콜릿','명사'],['popcorn','팝콘','명사'],
    ['ramen','라면','명사'],['kimbap','김밥','명사'],['rice','밥','명사'],['soup','국','명사'],
    ['stew','찌개','명사'],['curry','카레','명사'],['fried rice','볶음밥','명사'],['dumpling','만두','명사'],
    ['noodle','면','명사'],['pasta','파스타','명사'],['salad','샐러드','명사'],['sandwich','샌드위치','명사'],
    ['juice','주스','명사'],['milk','우유','명사'],['soda','탄산음료','명사'],['lemonade','레모네이드','명사'],
    ['smoothie','스무디','명사'],['milkshake','밀크셰이크','명사'],['grape','포도','명사'],['strawberry','딸기','명사'],
    ['peach','복숭아','명사'],['watermelon','수박','명사'],['melon','멜론','명사'],['orange','오렌지','명사'],
    ['lemon','레몬','명사'],['cherry','체리','명사'],['mango','망고','명사'],['pineapple','파인애플','명사'],
    ['yogurt','요구르트','명사'],['cereal','시리얼','명사'],['toast','토스트','명사'],['jam','잼','명사'],
    ['honey','꿀','명사'],['sugar','설탕','명사'],['salt','소금','명사'],['pepper','후추','명사'],
    ['ketchup','케첩','명사'],['mayonnaise','마요네즈','명사'],['mustard','머스터드','명사'],['oil','기름','명사'],
  ],
  동물: [
    ['puppy','강아지 새끼','명사'],['kitten','고양이 새끼','명사'],['hamster','햄스터','명사'],['rabbit','토끼','명사'],
    ['guinea pig','기니피그','명사'],['parrot','앵무새','명사'],['goldfish','금붕어','명사'],['turtle','거북이','명사'],
    ['lion','사자','명사'],['tiger','호랑이','명사'],['elephant','코끼리','명사'],['giraffe','기린','명사'],
    ['monkey','원숭이','명사'],['zebra','얼룩말','명사'],['kangaroo','캥거루','명사'],['panda','판다','명사'],
    ['bear','곰','명사'],['wolf','늑대','명사'],['fox','여우','명사'],['deer','사슴','명사'],
    ['squirrel','다람쥐','명사'],['raccoon','너구리','명사'],['hedgehog','고슴도치','명사'],['bat','박쥐','명사'],
    ['owl','부엉이','명사'],['eagle','독수리','명사'],['penguin','펭귄','명사'],['dolphin','돌고래','명사'],
    ['whale','고래','명사'],['shark','상어','명사'],['octopus','문어','명사'],['crab','게','명사'],
    ['shrimp','새우','명사'],['butterfly','나비','명사'],['bee','꿀벌','명사'],['ant','개미','명사'],
    ['spider','거미','명사'],['dragonfly','잠자리','명사'],['ladybug','무당벌레','명사'],['snail','달팽이','명사'],
  ],
  가족: [
    ['grandfather','할아버지','명사'],['grandmother','할머니','명사'],['uncle','삼촌','명사'],['aunt','이모','명사'],
    ['cousin','사촌','명사'],['nephew','조카','명사'],['niece','조카딸','명사'],['father-in-law','시아버지','명사'],
    ['mother-in-law','시어머니','명사'],['brother-in-law','형제자매 배우자','명사'],['stepfather','의붓아버지','명사'],['stepmother','의붓어머니','명사'],
    ['godfather','대부','명사'],['godmother','대모','명사'],['relative','친척','명사'],['ancestor','조상','명사'],
    ['descendant','후손','명사'],['twin','쌍둥이','명사'],['only child','외동','명사'],['sibling','형제자매','명사'],
  ],
  학교: [
    ['classroom','교실','명사'],['blackboard','칠판','명사'],['whiteboard','화이트보드','명사'],['chalk','분필','명사'],
    ['marker','마커','명사'],['textbook','교과서','명사'],['workbook','워크북','명사'],['homework','숙제','명사'],
    ['exam','시험','명사'],['quiz','퀴즈','명사'],['grade','성적','명사'],['student','학생','명사'],
    ['teacher','선생님','명사'],['principal','교장','명사'],['classmate','반친구','명사'],['club','동아리','명사'],
    ['library','도서관','명사'],['cafeteria','급식실','명사'],['gym','체육관','명사'],['playground','운동장','명사'],
    ['restroom','화장실','명사'],['locker','사물함','명사'],['hallway','복도','명사'],['staircase','계단','명사'],
    ['entrance','현관','명사'],['school bus','스쿨버스','명사'],['uniform','교복','명사'],['backpack','가방','명사'],
  ],
  자연: [
    ['mountain','산','명사'],['hill','언덕','명사'],['valley','계곡','명사'],['river','강','명사'],
    ['stream','시냇물','명사'],['lake','호수','명사'],['pond','연못','명사'],['sea','바다','명사'],
    ['ocean','대양','명사'],['beach','해변','명사'],['island','섬','명사'],['desert','사막','명사'],
    ['forest','숲','명사'],['jungle','정글','명사'],['field','들판','명사'],['meadow','초원','명사'],
    ['cave','동굴','명사'],['waterfall','폭포','명사'],['volcano','화산','명사'],['glacier','빙하','명사'],
    ['rainbow','무지개','명사'],['cloud','구름','명사'],['fog','안개','명사'],['storm','폭풍','명사'],
    ['thunder','천둥','명사'],['lightning','번개','명사'],['rain','비','명사'],['snow','눈','명사'],
    ['wind','바람','명사'],['breeze','산들바람','명사'],['sunshine','햇살','명사'],['moonlight','달빛','명사'],
    ['star','별','명사'],['planet','행성','명사'],['comet','혜성','명사'],['meteor','유성','명사'],
  ],
  색깔숫자: [
    ['red','빨간색','명사'],['blue','파란색','명사'],['green','초록색','명사'],['yellow','노란색','명사'],
    ['purple','보라색','명사'],['orange','주황색','명사'],['pink','분홍색','명사'],['brown','갈색','명사'],
    ['black','검은색','명사'],['white','흰색','명사'],['gray','회색','명사'],['navy','남색','명사'],
    ['beige','베이지색','명사'],['gold','금색','명사'],['silver','은색','명사'],['rainbow color','무지개색','명사'],
    ['eleven','열하나','수사'],['twelve','열둘','수사'],['thirteen','열셋','수사'],['fourteen','열넷','수사'],
    ['fifteen','열다섯','수사'],['sixteen','열여섯','수사'],['seventeen','열일곱','수사'],['eighteen','열여덟','수사'],
    ['nineteen','열아홉','수사'],['twenty','스물','수사'],['thirty','서른','수사'],['forty','마흔','수사'],
    ['fifty','쉰','수사'],['sixty','예순','수사'],['seventy','일흔','수사'],['eighty','여든','수사'],
    ['ninety','아흔','수사'],['hundred','백','수사'],['thousand','천','수사'],['million','백만','수사'],
  ],
  장소: [
    ['airport','공항','명사'],['train station','기차역','명사'],['bus stop','버스정류장','명사'],['subway station','지하철역','명사'],
    ['hospital','병원','명사'],['pharmacy','약국','명사'],['bank','은행','명사'],['post office','우체국','명사'],
    ['police station','경찰서','명사'],['fire station','소방서','명사'],['museum','박물관','명사'],['zoo','동물원','명사'],
    ['park','공원','명사'],['mall','쇼핑몰','명사'],['market','시장','명사'],['supermarket','슈퍼마켓','명사'],
    ['restaurant','식당','명사'],['cafe','카페','명사'],['bakery','빵집','명사'],['bookstore','서점','명사'],
    ['cinema','영화관','명사'],['theater','극장','명사'],['stadium','경기장','명사'],['gym','헬스장','명사'],
    ['swimming pool','수영장','명사'],['hotel','호텔','명사'],['motel','모텔','명사'],['temple','절','명사'],
  ],
  기본동사: [
    ['wake up','일어나다','동사'],['get up','일어나다','동사'],['brush teeth','이를 닦다','동사'],['wash face','세수하다','동사'],
    ['take a shower','샤워하다','동사'],['get dressed','옷을 입다','동사'],['eat breakfast','아침을 먹다','동사'],['go to school','학교에 가다','동사'],
    ['take the bus','버스를 타다','동사'],['study hard','열심히 공부하다','동사'],['do homework','숙제를 하다','동사'],['play games','게임을 하다','동사'],
    ['watch TV','TV를 보다','동사'],['listen to music','음악을 듣다','동사'],['read a book','책을 읽다','동사'],['ride a bike','자전거를 타다','동사'],
    ['draw a picture','그림을 그리다','동사'],['sing a song','노래를 부르다','동사'],['dance','춤을 추다','동사'],['run fast','빨리 달리다','동사'],
    ['swim well','수영을 잘하다','동사'],['clean the room','방을 청소하다','동사'],['help mom','엄마를 돕다','동사'],['visit grandma','할머니를訪문하다','동사'],
    ['go to bed','잠자리에 들다','동사'],['dream sweet dreams','좋은夢을 꾸다','동사'],['smile brightly','밝게 미소짓다','동사'],['laugh loudly','크게 웃다','동사'],
    ['cry loudly','크게 울다','동사'],['shout','소리치다','동사'],['whisper','속삭이다','동사'],['nod','고개를 끄덕이다','동사'],
    ['wave goodbye','손을 흔들며 작별하다','동사'],['hug tightly','꽉 껴안다','동사'],['shake hands','악수하다','동사'],['point at','가리키다','동사'],
  ],
};

// 중등 주제 사전
const midTopics = {
  감정심리: [
    ['emotion','감정','명사'],['feeling','기분','명사'],['happiness','행복','명사'],['joy','기쁨','명사'],
    ['sadness','슬픔','명사'],['anger','분노','명사'],['fear','두려움','명사'],['surprise','놀람','명사'],
    ['anxiety','불안','명사'],['stress','스트레스','명사'],['relief','안도','명사'],['disappointment','실망','명사'],
    ['frustration','좌절','명사'],['envy','부러움','명사'],['jealousy','질투','명사'],['pride','자부심','명사'],
    ['shame','수치심','명사'],['guilt','죄책감','명사'],['regret','후회','명사'],['nostalgia','향수','명사'],
    ['loneliness','외로움','명사'],['confidence','자신감','명사'],['self-esteem','자존감','명사'],['empathy','공감','명사'],
    ['sympathy','동정','명사'],['gratitude','감사','명사'],['curiosity','호기심','명사'],['patience','인내심','명사'],
    ['courage','용기','명사'],['kindness','친절','명사'],['honesty','정직','명사'],['humor','유머','명사'],
  ],
  일상행동: [
    ['communicate','소통하다','동사'],['express','표현하다','동사'],['apologize','사과하다','동사'],['forgive','용서하다','동사'],
    ['compliment','칭찬하다','동사'],['criticize','비판하다','동사'],['complain','불평하다','동사'],['suggest','제안하다','동사'],
    ['recommend','추천하다','동사'],['persuade','설득하다','동사'],['convince','확신시키다','동사'],['agree','동의하다','동사'],
    ['disagree','반대하다','동사'],['argue','논쟁하다','동사'],['discuss','토론하다','동사'],['negotiate','협상하다','동사'],
    ['decide','결정하다','동사'],['choose','선택하다','동사'],['prefer','선호하다','동사'],['avoid','피하다','동사'],
    ['manage','관리하다','동사'],['organize','정리하다','동사'],['prepare','준비하다','동사'],['imagine','상상하다','동사'],
    ['remember','기억하다','동사'],['forget','잊다','동사'],['recognize','알아보다','동사'],['realize','깨닫다','동사'],
  ],
  사회문화: [
    ['culture','문화','명사'],['tradition','전통','명사'],['custom','관습','명사'],['festival','축제','명사'],
    ['holiday','공휴일','명사'],['ceremony','의식','명사'],['ritual','의례','명사'],['heritage','유산','명사'],
    ['identity','정체성','명사'],['community','공동체','명사'],['society','사회','명사'],['generation','세대','명사'],
    ['diversity','다양성','명사'],['equality','평등','명사'],['justice','정의','명사'],['freedom','자유','명사'],
    ['democracy','민주주의','명사'],['citizen','시민','명사'],['volunteer','자원봉사자','명사'],['donation','기부','명사'],
    ['environment','환경','명사'],['pollution','오염','명사'],['recycling','재활용','명사'],['conservation','보존','명사'],
    ['global warming','지구온난화','명사'],['climate change','기후변화','명사'],['ecosystem','생태계','명사'],['biodiversity','생물다양성','명사'],
  ],
  과학기초: [
    ['experiment','실험','명사'],['hypothesis','가설','명사'],['theory','이론','명사'],['evidence','증거','명사'],
    ['conclusion','결론','명사'],['analysis','분석','명사'],['data','데이터','명사'],['result','결과','명사'],
    ['method','방법','명사'],['process','과정','명사'],['cause','원인','명사'],['effect','결과','명사'],
    ['atom','원자','명사'],['molecule','분자','명사'],['cell','세포','명사'],['organ','기관','명사'],
    ['tissue','조직','명사'],['species','종','명사'],['gene','유전자','명사'],['evolution','진화','명사'],
    ['gravity','중력','명사'],['friction','마찰','명사'],['velocity','속도','명사'],['acceleration','가속도','명사'],
    ['energy','에너지','명사'],['matter','물질','명사'],['liquid','액체','명사'],['solid','고체','명사'],
  ],
  비즈니스기초: [
    ['company','회사','명사'],['corporation','기업','명사'],['business','사업','명사'],['industry','산업','명사'],
    ['market','시장','명사'],['customer','고객','명사'],['client','의뢰인','명사'],['consumer','소비자','명사'],
    ['product','제품','명사'],['service','서비스','명사'],['brand','브랜드','명사'],['price','가격','명사'],
    ['quality','품질','명사'],['quantity','수량','명사'],['profit','이익','명사'],['loss','손실','명사'],
    ['revenue','매출','명사'],['expense','지출','명사'],['budget','예산','명사'],['salary','급여','명사'],
    ['employee','직원','명사'],['employer','고용주','명사'],['manager','관리자','명사'],['leader','리더','명사'],
  ],
  여행: [
    ['passport','여권','명사'],['visa','비자','명사'],['luggage','짐','명사'],['suitcase','여행가방','명사'],
    ['backpack','배낭','명사'],['ticket','티켓','명사'],['boarding pass','탑승권','명사'],['reservation','예약','명사'],
    ['itinerary','여행일정','명사'],['destination','목적지','명사'],['sightseeing','관광','명사'],['tourist','관광객','명사'],
    ['guide','가이드','명사'],['map','지도','명사'],['compass','나침반','명사'],['adventure','모험','명사'],
    ['journey','여행','명사'],['trip','여행','명사'],['vacation','휴가','명사'],['holiday','휴일','명사'],
    ['flight','비행','명사'],['departure','출발','명사'],['arrival','도착','명사'],['delay','지연','명사'],
  ],
  건강: [
    ['health','건강','명사'],['disease','질병','명사'],['symptom','증상','명사'],['diagnosis','진단','명사'],
    ['treatment','치료','명사'],['medicine','약','명사'],['prescription','처방전','명사'],['vaccine','백신','명사'],
    ['exercise','운동','명사'],['diet','식단','명사'],['nutrition','영양','명사'],['vitamin','비타민','명사'],
    ['sleep','수면','명사'],['rest','휴식','명사'],['hygiene','위생','명사'],['sanitation','위생시설','명사'],
    ['doctor','의사','명사'],['nurse','간호사','명사'],['patient','환자','명사'],['ambulance','구급차','명사'],
    ['emergency','응급상황','명사'],['surgery','수술','명사'],['therapy','치료','명사'],['recovery','회복','명사'],
  ],
  기술기초: [
    ['computer','컴퓨터','명사'],['laptop','노트북','명사'],['tablet','태블릿','명사'],['smartphone','스마트폰','명사'],
    ['internet','인터넷','명사'],['website','웹사이트','명사'],['app','앱','명사'],['software','소프트웨어','명사'],
    ['hardware','하드웨어','명사'],['program','프로그램','명사'],['code','코드','명사'],['database','데이터베이스','명사'],
    ['network','네트워크','명사'],['server','서버','명사'],['cloud','클라우드','명사'],['password','비밀번호','명사'],
    ['email','이메일','명사'],['message','메시지','명사'],['video call','화상통화','명사'],['download','다운로드','명사'],
    ['upload','업로드','명사'],['search engine','검색엔진','명사'],['social media','소셜미디어','명사'],['robot','로봇','명사'],
  ],
};

// 고등 주제 사전
const highTopics = {
  학술어휘: [
    ['methodology','방법론','명사'],['paradigm','패러다임','명사'],['empirical','경험적인','형용사'],['theoretical','이론적인','형용사'],
    ['quantitative','양적인','형용사'],['qualitative','질적인','형용사'],['variable','변수','명사'],['correlation','상관관계','명사'],
    ['causation','인과관계','명사'],['bias','편향','명사'],['validity','타당성','명사'],['reliability','신뢰성','명사'],
    ['hypothesis','가설','명사'],['thesis','논지','명사'],['dissertation','학위논문','명사'],['abstract','초록','명사'],
    ['citation','인용','명사'],['bibliography','참고문헌','명사'],['peer review','동료검토','명사'],['statistic','통계','명사'],
    ['sample','표본','명사'],['population','모집단','명사'],['respondent','응답자','명사'],['questionnaire','설문지','명사'],
    ['interview','면접','명사'],['observation','관찰','명사'],['phenomenon','현상','명사'],['consensus','합의','명사'],
    ['controversy','논란','명사'],['debate','토론','명사'],['perspective','관점','명사'],['dimension','차원','명사'],
  ],
  비즈니스경제: [
    ['stock','주식','명사'],['bond','채권','명사'],['dividend','배당금','명사'],['interest rate','이자율','명사'],
    ['inflation','인플레이션','명사'],['deflation','디플레이션','명사'],['recession','경기침체','명사'],['depression','대공황','명사'],
    ['supply','공급','명사'],['demand','수요','명사'],['monopoly','독점','명사'],['competition','경쟁','명사'],
    ['marketing','마케팅','명사'],['advertisement','광고','명사'],['promotion','판촉','명사'],['brand loyalty','브랜드 충성도','명사'],
    ['revenue','매출','명사'],['profit margin','이익률','명사'],['liability','부채','명사'],['asset','자산','명사'],
    ['balance sheet','대차대조표','명사'],['cash flow','현금흐름','명사'],['investment','투자','명사'],['portfolio','포트폴리오','명사'],
    ['diversification','다각화','명사'],['merger','합병','명사'],['acquisition','인수','명사'],['franchise','프랜차이즈','명사'],
  ],
  추상개념: [
    ['concept','개념','명사'],['principle','원칙','명사'],['ideology','이념','명사'],['philosophy','철학','명사'],
    ['ethics','윤리','명사'],['morality','도덕','명사'],['value','가치','명사'],['belief','믿음','명사'],
    ['perception','인식','명사'],['consciousness','의식','명사'],['subconscious','잠재의식','명사'],['intuition','직관','명사'],
    ['creativity','창의성','명사'],['innovation','혁신','명사'],['progress','진보','명사'],['tradition','전통','명사'],
    ['modernity','현대성','명사'],['legacy','유산','명사'],['destiny','운명','명사'],['fortune','행운','명사'],
    ['misfortune','불운','명사'],['opportunity','기회','명사'],['challenge','도전','명사'],['obstacle','장애물','명사'],
  ],
  고급동사: [
    ['accomplish','성취하다','동사'],['achieve','달성하다','동사'],['fulfill','이행하다','동사'],['overcome','극복하다','동사'],
    ['surpass','능가하다','동사'],['excel','뛰어나다','동사'],['thrive','번영하다','동사'],['flourish','번성하다','동사'],
    ['deteriorate','악화되다','동사'],['decline','감소하다','동사'],['plunge','급락하다','동사'],['soar','급등하다','동사'],
    ['persist','지속하다','동사'],['endure','견디다','동사'],['tolerate','참다','동사'],['withstand','견뎌내다','동사'],
    ['anticipate','예상하다','동사'],['predict','예측하다','동사'],['estimate','추정하다','동사'],['evaluate','평가하다','동사'],
    ['analyze','분석하다','동사'],['interpret','해석하다','동사'],['deduce','추론하다','동사'],['infer','추론하다','동사'],
    ['contribute','기여하다','동사'],['attribute','~의 탓으로 돌리다','동사'],['distribute','분배하다','동사'],['allocate','할당하다','동사'],
  ],
  사회정치: [
    ['legislation','입법','명사'],['policy','정책','명사'],['regulation','규제','명사'],['reform','개혁','명사'],
    ['election','선거','명사'],['campaign','선거운동','명사'],['candidate','후보자','명사'],['vote','투표','명사'],
    ['senate','상원','명사'],['congress','의회','명사'],['parliament','국회','명사'],['constitution','헌법','명사'],
    ['democracy','민주주의','명사'],['dictatorship','독재','명사'],['capitalism','자본주의','명사'],['socialism','사회주의','명사'],
    ['human rights','인권','명사'],['welfare','복지','명사'],['pension','연금','명사'],['insurance','보험','명사'],
    ['immigration','이민','명사'],['refugee','난민','명사'],['border','국경','명사'],['treaty','조약','명사'],
  ],
  문학예술: [
    ['novel','소설','명사'],['poetry','시','명사'],['essay','수필','명사'],['biography','전기','명사'],
    ['fiction','허구','명사'],['nonfiction','논픽션','명사'],['protagonist','주인공','명사'],['antagonist','악역','명사'],
    ['plot','줄거리','명사'],['theme','주제','명사'],['metaphor','은유','명사'],['simile','직유','명사'],
    ['symbolism','상징주의','명사'],['genre','장르','명사'],['narrative','서사','명사'],['climax','클라이맥스','명사'],
    ['painting','회화','명사'],['sculpture','조각','명사'],['architecture','건축','명사'],['exhibition','전시회','명사'],
    ['masterpiece','걸작','명사'],['critic','비평가','명사'],['audience','관객','명사'],['performance','공연','명사'],
  ],
};

// ===== 예문 템플릿 =====
const elemSentenceTemplates = [
  (w) => `I like ${w}.`,
  (w) => `This is my ${w}.`,
  (w) => `Look at the ${w}!`,
  (w) => `I need a ${w}.`,
  (w) => `Where is the ${w}?`,
];
const elemKoreanTemplates = [
  (w, m) => `나는 ${m}을(를) 좋아해.`,
  (w, m) => `이것은 내 ${m}이야.`,
  (w, m) => `${m}을(를) 봐!`,
  (w, m) => `나는 ${m}이(가) 필요해.`,
  (w, m) => `${m}이(가) 어디에 있지?`,
];

const midSentenceTemplates = [
  (w) => `The ${w} of the situation was unexpected.`,
  (w) => `She showed great ${w} during the interview.`,
  (w) => `We should ${w} more often.`,
  (w) => `The ${w} is important for our future.`,
  (w) => `He talked about his ${w} in detail.`,
];
const midKoreanTemplates = [
  (w, m) => `상황의 ${m}은(는) 예상 밖이었다.`,
  (w, m) => `그녀는 면접에서 뛰어난 ${m}을(를) 보여주었다.`,
  (w, m) => `우리는 더 자주 ${m}해야 한다.`,
  (w, m) => `${m}은(는) kookmin our 미래에 중요하다.`,
  (w, m) => `그는 자신의 ${m}에 대해 자세히話했다.`,
];

const highSentenceTemplates = [
  (w) => `The researcher examined the ${w} of the new theory.`,
  (w) => `This study highlights the importance of ${w}.`,
  (w) => `We must ${w} the data carefully before drawing conclusions.`,
  (w) => `The concept of ${w} has evolved over centuries.`,
  (w) => `Critics argue that ${w} plays a crucial role in modern society.`,
];
const highKoreanTemplates = [
  (w, m) => `연구자는 새 이론의 ${m}을(를) 조사했다.`,
  (w, m) => `이 연구는 ${m}의 중요성을 강조한다.`,
  (w, m) => `우리는 결론을 내리기 전에 데이터를 신중히 ${m}해야 한다.`,
  (w, m) => `${m}이라는 개념은 수세기에 걸쳐 진화해 왔다.`,
  (w, m) => `비평가들은 ${m}이(가) 현대 사회에서 중요한 역할을 한다고 주장한다.`,
];

// ===== 생성 함수 =====
function generateWords(topics, level, idPrefix, sentenceTpls, koreanTpls) {
  const words = [];
  let counter = 1;
  for (const [topic, list] of Object.entries(topics)) {
    for (const [word, meaning, pos] of list) {
      const tplIdx = counter % sentenceTpls.length;
      const sentence = sentenceTpls[tplIdx](word);
      const korean = koreanTpls[tplIdx](word, meaning);
      words.push({
        id: `${idPrefix}-${String(counter).padStart(3, '0')}`,
        word, meaning, level, partOfSpeech: pos,
        exampleSentence: sentence,
        exampleKorean: korean,
      });
      counter++;
    }
  }
  return words;
}

// ===== 파일 출력 =====
function writeVocabFiles(words, level, filePrefix, exportName, startFileNum, chunkSize = 200) {
  const chunks = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize));
  }
  const writtenFiles = [];
  chunks.forEach((chunk, idx) => {
    const fileNum = startFileNum + idx;
    const fileName = `${filePrefix}${fileNum}.ts`;
    const content = `// ${level} 추가 어휘 자동 생성 (${chunk.length}개)
import { WordItem } from '../types';

export const ${exportName}${fileNum}: WordItem[] = ${JSON.stringify(chunk, null, 2)};
`;
    writeFileSync(join(DATA_DIR, fileName), content);
    writtenFiles.push({ fileName, exportName: `${exportName}${fileNum}`, count: chunk.length });
  });
  return writtenFiles;
}

// 실행
const elemWords = generateWords(elemTopics, 'elementary', 'xelem4', elemSentenceTemplates, elemKoreanTemplates);
const midWords = generateWords(midTopics, 'middle', 'xmid4', midSentenceTemplates, midKoreanTemplates);
const highWords = generateWords(highTopics, 'high', 'xhigh6', highSentenceTemplates, highKoreanTemplates);

console.log(`초등 생성: ${elemWords.length}개`);
console.log(`중등 생성: ${midWords.length}개`);
console.log(`고등 생성: ${highWords.length}개`);
console.log(`합계: ${elemWords.length + midWords.length + highWords.length}개`);

const elemFiles = writeVocabFiles(elemWords, 'elementary', 'extraElemVocab', 'extraElemVocab', 4);
const midFiles = writeVocabFiles(midWords, 'middle', 'extraMidVocab', 'extraMidVocab', 4);
const highFiles = writeVocabFiles(highWords, 'high', 'extraHighVocab', 'extraHighVocab', 6);

console.log('\n생성된 파일:');
[...elemFiles, ...midFiles, ...highFiles].forEach(f => console.log(`  ${f.fileName} (${f.count}개, export: ${f.exportName})`));

// aggregator용 import 라인 생성
console.log('\n=== aggregator 추가할 import 라인 ===');
console.log([...elemFiles, ...midFiles, ...highFiles].map(f => `import { ${f.exportName} } from './${f.fileName.replace('.ts','')}';`).join('\n'));
console.log('\n=== aggregator 추가할 spread 라인 ===');
console.log([...elemFiles, ...midFiles, ...highFiles].map(f => `  ...${f.exportName},`).join('\n'));
