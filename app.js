/* ==========================================================================
   1. 마법 상점 MBTI 심리테스트 데이터 정의
   ========================================================================== */

// 12가지 질문 구성 (지표당 3문항씩 배치)
const questions = [
    {
        id: 1,
        dimension: "EI",
        question: "당신은 어두운 숲속을 걷다 우연히 영롱하게 반짝이는 마법 상점을 발견했습니다. 당신의 첫 행동은?",
        options: {
            a: { text: "일단 문을 활짝 열고 들어가 점원과 손님들에게 밝게 인사한다.", value: "E" },
            b: { text: "조금 망설이다가, 창문 너머로 안을 조심스레 살핀 뒤 기척을 줄여 들어간다.", value: "I" }
        }
    },
    {
        id: 2,
        dimension: "SN",
        question: "상점 안으로 들어서자 묘하고 신비로운 향기가 피어오릅니다. 향기를 맡았을 때 당신은?",
        options: {
            a: { text: "'은은한 시트러스 향과 말린 허브 향이 나네!' 하고 어떤 향인지 맞혀본다.", value: "S" },
            b: { text: "어린 시절의 소중한 기억이나 포근하고 꿈결 같은 어떤 순간을 연상한다.", value: "N" }
        }
    },
    {
        id: 3,
        dimension: "TF",
        question: "마법 모자를 쓴 점원이 미소를 지으며 다가옵니다. '환영합니다. 어떤 도움이 필요한가요?'",
        options: {
            a: { text: "어려운 과제를 해결하거나, 나를 더 똑똑하게 만들어 줄 실용적인 물약이 필요해요.", value: "T" },
            b: { text: "지친 마음을 위로해 주고, 따뜻한 에너지를 채워줄 힐링 포션이 필요해요.", value: "F" }
        }
    },
    {
        id: 4,
        dimension: "JP",
        question: "'마법 도구를 만들기 위해서는 재료 지도를 따라 직접 채집해오셔야 합니다.' 지도를 받은 당신은?",
        options: {
            a: { text: "지도의 지형과 루트를 분석하여 가장 효율적이고 빠르게 채집할 동선을 정한다.", value: "J" },
            b: { text: "지도는 가볍게 보고, 마음에 이끌리는 곳부터 가벼운 발걸음으로 걸어간다.", value: "P" }
        }
    },
    {
        id: 5,
        dimension: "EI",
        question: "첫 번째 재료가 있는 신비로운 온실에 들어서니 이미 여러 여행자들이 대화하고 있습니다.",
        options: {
            a: { text: "자연스럽게 그 무리에 합류하여 수다를 떨며 어떤 재료를 고를지 이야기 나눈다.", value: "E" },
            b: { text: "방해되지 않도록 조용히 지나쳐 나만의 재료가 있는 구석으로 걸어간다.", value: "I" }
        }
    },
    {
        id: 6,
        dimension: "SN",
        question: "보석 동굴에서 물약의 핵이 될 마법 결정을 하나 골라야 합니다. 당신의 선택은?",
        options: {
            a: { text: "결정의 단단함과 모양, 빛깔이 확실하고 상태가 가장 좋은 결정을 고른다.", value: "S" },
            b: { text: "보석 안에 우주가 들어있는 듯한 오묘한 느낌을 주는 결정을 고른다.", value: "N" }
        }
    },
    {
        id: 7,
        dimension: "TF",
        question: "재료를 찾던 중, 다른 여행자가 물약 병을 떨어뜨려 속상해하며 울먹이고 있습니다.",
        options: {
            a: { text: "더 늦기 전에 흘린 물약을 닦고, 점원에게 다시 재료를 요청할 수 있는 팁을 알려준다.", value: "T" },
            b: { text: "옆에 다가가 '너무 놀라셨겠어요, 많이 아깝겠네요...'라며 마음을 달래준다.", value: "F" }
        }
    },
    {
        id: 8,
        dimension: "JP",
        question: "채집한 재료들을 조제용 테이블 위에 놓았습니다. 당신이 정리한 테이블의 상태는?",
        options: {
            a: { text: "용량별, 속성별로 깔끔하고 일정하게 줄을 맞춰 정돈되어 있다.", value: "J" },
            b: { text: "종류 상관없이 자유롭게 흩어져 있지만, 내가 필요한 게 어딨는지는 이미 다 알고 있다.", value: "P" }
        }
    },
    {
        id: 9,
        dimension: "EI",
        question: "가마솥에 재료를 넣고 주문을 힘차게 외칠 시간입니다. 점원이 마법 주문을 외치라고 합니다.",
        options: {
            a: { text: "부끄러움 없이 재미있고 쾌활한 목소리로 신나게 주문을 외친다.", value: "E" },
            b: { text: "조금 쑥스럽지만 차분하고 조용한 목소리로 경건하게 속삭이듯 주문을 읊는다.", value: "I" }
        }
    },
    {
        id: 10,
        dimension: "SN",
        question: "가마솥에서 무지갯빛 오로라 연기가 피어오릅니다. 이때 당신의 머릿속에 드는 생각은?",
        options: {
            a: { text: "가마솥 온도가 맞았나 보네. 연기 색깔이 은은한 보라색으로 변했어.", value: "S" },
            b: { text: "이 연기를 타고 미지의 우주로 모험을 떠나는 환상적인 상상을 한다.", value: "N" }
        }
    },
    {
        id: 11,
        dimension: "TF",
        question: "마침내 마법 물약이 완성되었습니다! 이 물약의 성격 라벨을 작성할 때 당신의 스타일은?",
        options: {
            a: { text: "물약의 효과와 기능을 직관적이고 정확하게 적는다. (예: '집중의 비약')", value: "T" },
            b: { text: "물약이 가진 은유와 감성적인 메시지를 담아 작명한다. (예: '포근한 위로의 밤하늘 가루')", value: "F" }
        }
    },
    {
        id: 12,
        dimension: "JP",
        question: "마법 상점 문을 열고 나오면서 점원의 조언을 듣습니다. '이 물약은 달이 차올랐을 때 드셔야 해요.'",
        options: {
            a: { text: "점원이 알려준 최적의 타이밍과 활용 계획을 지키기 위해 일정을 메모해 둔다.", value: "J" },
            b: { text: "당장 필요할 때나 마시고 싶을 때 기분 내키는 대로 자유롭게 복용한다.", value: "P" }
        }
    }
];

// 16가지 MBTI 결과 데이터
const resultsData = {
    "INFJ": {
        title: "은하수를 품은 영혼 물약",
        mbti: "INFJ",
        icon: "fa-flask",
        tags: ["#조용한_등대", "#통찰력_만렙", "#사려깊은_내면"],
        desc: "당신은 은은하지만 영원히 꺼지지 않는 은하수를 닮았습니다. 겉으로는 조용하고 수줍어 보일 수 있지만, 내면에는 세상을 보는 깊은 눈과 뜨거운 열정이 가득해요. 사람들의 마음을 꿰뚫어 보면서도 다정하게 보듬어 줄 줄 알죠. 혼자만의 시간을 가지며 영혼을 충전해야 빛을 낼 수 있어요.",
        compat: { good: "ENFJ", bad: "ESTP" }
    },
    "INFP": {
        title: "꿈의 조각을 모은 오르골",
        mbti: "INFP",
        icon: "fa-music",
        tags: ["#낭만주의자", "#풍부한_감수성", "#나만의_은하계"],
        desc: "당신은 밤하늘의 조각들이 연주하는 아름다운 오르골 소리를 닮았습니다. 세상의 모든 아름답고 사소한 것들에 의미를 부여하고 진심으로 감동하는 따뜻한 마음을 가졌어요. 나만의 신비로운 우주를 가꾸며 살아가지만, 마음이 맞는 소중한 사람들에게는 한없이 다정하고 든든한 동반자가 됩니다.",
        compat: { good: "ENFP", bad: "ESTJ" }
    },
    "INTJ": {
        title: "시간을 멈추는 회중시계",
        mbti: "INTJ",
        icon: "fa-clock",
        tags: ["#철두철미한_지략가", "#이성적_통찰", "#효율성_최고"],
        desc: "당신은 모든 톱니바퀴가 완벽하게 맞물려 돌아가는 마법 회중시계를 닮았습니다. 현상 뒤에 숨겨진 진실을 날카롭게 간파하고, 누구보다 효율적이고 논리적인 판단을 내려요. 차가워 보이지만 깊은 관심이 있는 분야에선 거침없는 추진력과 똑똑함을 발휘하는 지적인 영혼입니다.",
        compat: { good: "ENTJ", bad: "ESFP" }
    },
    "INTP": {
        title: "생각의 실타래를 푸는 만년필",
        mbti: "INTP",
        icon: "fa-pen-fancy",
        tags: ["#호기심_천국", "#지식의_탐구자", "#은근한_위트"],
        desc: "당신은 끝없이 새로운 아이디어와 지식을 적어 나가는 깃털 만년필을 닮았습니다. 세상이 어떻게 작동하는지 항상 궁금해하며, 상식을 깨는 독특한 시선으로 세상을 관찰하죠. 쓸데없는 대화보다는 흥미로운 토론을 좋아하고, 자신만의 호기심을 풀어낼 때 눈빛이 가장 반짝입니다.",
        compat: { good: "ENTP", bad: "ESFJ" }
    },
    "ISFJ": {
        title: "따뜻한 모닥불의 등불",
        mbti: "ISFJ",
        icon: "fa-fire",
        tags: ["#수호천사", "#디테일_장인", "#안전주의자"],
        desc: "당신은 거센 바람 속에서도 주변을 포근하게 채워주는 따스한 등불을 닮았습니다. 내 곁에 있는 소중한 사람들의 아주 작은 필요나 변화도 세심하게 기억해 주고, 묵묵히 챙겨주는 사려 깊은 성격입니다. 세상이 복잡해도 당신의 곁은 언제나 평화롭고 아늑한 치유 공간이 됩니다.",
        compat: { good: "ESFJ", bad: "ENTP" }
    },
    "ISFP": {
        title: "봄바람을 담은 깃털 펜",
        mbti: "ISFP",
        icon: "fa-palette",
        tags: ["#자유로운_영혼", "#예술적_감성", "#평화주의자"],
        desc: "당신은 부드럽게 불어와 모두의 뺨을 간지럽히는 봄바람과 팔레트를 닮았습니다. 순간의 아름다움을 만끽할 줄 알고, 강요나 억압 없이 물 흐르듯 자유롭게 살아가는 것을 좋아해요. 말보다는 예술, 행동, 따뜻한 눈빛으로 자신을 표현하며 사람들의 마음에 편안함을 선사합니다.",
        compat: { good: "ESTP", bad: "ENTJ" }
    },
    "ISTJ": {
        title: "영원의 기록이 담긴 고서",
        mbti: "ISTJ",
        icon: "fa-book-open",
        tags: ["#신뢰의_아이콘", "#원칙주의자", "#단단한_내공"],
        desc: "당신은 세월이 흘러도 변치 않고 빛나는 마법 역사 고서를 닮았습니다. 한 번 뱉은 말은 끝까지 지키는 강한 책임감이 있고, 성실함과 꼼꼼함으로 어디서나 인정받는 사람입니다. 흐트러짐 없는 모습 속에, 가까운 이들을 은근히 보듬는 따뜻한 질서를 만듭니다.",
        compat: { good: "ESTJ", bad: "ENFP" }
    },
    "ISTP": {
        title: "미지의 세계를 여는 열쇠",
        mbti: "ISTP",
        icon: "fa-key",
        tags: ["#쿨내진동", "#위기극복_만렙", "#실용주의자"],
        desc: "당신은 어떤 막힌 문이든 거침없이 열어젖히는 정교한 열쇠를 닮았습니다. 쓸데없는 걱정에 에너지를 쏟지 않고, 쿨하고 담백하게 눈앞의 일을 해결해요. 새로운 도전이나 액티비티를 두려워하지 않고, 혼자만의 탐험을 은근히 즐길 때 가장 빛이 나는 마이웨이 스타일입니다.",
        compat: { good: "ESTP", bad: "ENFJ" }
    },
    "ENFJ": {
        title: "상처를 치유하는 치유의 꽃",
        mbti: "ENFJ",
        icon: "fa-heart",
        tags: ["#따뜻한_태양", "#공감왕_리더", "#선한_영향력"],
        desc: "당신은 모두의 아픔을 지우고 환하게 미소 짓게 만드는 치유의 꽃을 닮았습니다. 주변 사람들을 향한 애정과 공감 능력이 넘쳐나서, 힘들어하는 사람을 보면 모른 척 지나치지 못해요. 밝고 건강한 에너지로 사람들을 이끌며, 더 나은 세상을 만들고자 앞장서는 리더입니다.",
        compat: { good: "INFJ", bad: "ISTP" }
    },
    "ENFP": {
        title: "무지갯빛 탄산수",
        mbti: "ENFP",
        icon: "fa-droplet",
        tags: ["#인간_비타민", "#아이디어_뱅크", "#자유로운_나비"],
        desc: "당신은 컵에 따르자마자 톡톡 튀며 세상을 화사하게 물들이는 무지개 탄산수를 닮았습니다. 긍정적이고 유쾌한 성격으로 만나는 모든 사람에게 해피 바이러스를 전파해요. 매 순간이 새롭고 즐거운 호기심 가득한 세상이며, 번뜩이는 상상력으로 늘 매력적인 에너지를 뿜어냅니다.",
        compat: { good: "INFP", bad: "ISTJ" }
    },
    "ENTJ": {
        title: "운명을 이끄는 나침반",
        mbti: "ENTJ",
        icon: "fa-compass",
        tags: ["#카리스마_보스", "#목표지향", "#확신에_찬_걸음"],
        desc: "당신은 어떤 폭풍 속에서도 정확히 나아갈 곳을 비추는 운명의 나침반을 닮았습니다. 뚜렷한 목표와 장기적인 계획을 가지고 거침없이 조직을 리드해 나가는 추진력이 압도적이에요. 똑똑하고 결단력이 있어 주변인들에게 언제나 듬직한 길잡이가 되어주는 사람입니다.",
        compat: { good: "INTJ", bad: "ISFP" }
    },
    "ENTP": {
        title: "번뜩이는 번개의 수정구",
        mbti: "ENTP",
        icon: "fa-wand-magic-sparkles",
        tags: ["#천재적_말빨", "#기발한_브레인", "#틀을_깨는_자유"],
        desc: "당신은 어둠 속을 한순간에 밝히는 파란 번개의 수정구를 닮았습니다. 머리회전이 비정상적으로 빠르고 유머러스하며, 정형화된 틀을 와장창 부수며 토론과 변화를 이끕니다. 흥미로운 아이디어가 번개처럼 칠 때마다 짜릿함을 느끼며 세상을 흥미진진하게 모험합니다.",
        compat: { good: "INTP", bad: "ISFJ" }
    },
    "ESFJ": {
        title: "무지개 구름의 솜사탕",
        mbti: "ESFJ",
        icon: "fa-cloud",
        tags: ["#다정한_인싸", "#친절_종결자", "#연결의_마술사"],
        desc: "당신은 보기만 해도 마음이 달콤하게 녹아내리는 솜사탕 구름을 닮았습니다. 친화력이 좋고 타인의 기분이나 집단 내 조화를 기가 막히게 잘 챙겨요. 다정하고 활기찬 모습으로 생일이나 모임을 알차게 챙기며, 따뜻하고 안정적인 공동체를 가꿔 나갑니다.",
        compat: { good: "ISFJ", bad: "INTP" }
    },
    "ESFP": {
        title: "축제의 밤을 밝히는 폭죽",
        mbti: "ESFP",
        icon: "fa-crown",
        tags: ["#주인공은_나야나", "#긍정_에너자이저", "#현재를_즐겨라"],
        desc: "당신은 고요하던 밤하늘을 일순간에 화려한 축제의 장으로 만드는 불꽃폭죽을 닮았습니다. 지루한 건 딱 질색이며 매 순간 즐겁고 활기찬 인생을 추구해요. 넘치는 스타성과 친화력으로 사람들의 이목을 사로잡으며, 오늘 바로 이 순간이 인생의 가장 젊은 날임을 만끽합니다.",
        compat: { good: "ESTP", bad: "INTJ" }
    },
    "ESTJ": {
        title: "질서를 세우는 수정 홀",
        mbti: "ESTJ",
        icon: "fa-chess-queen",
        tags: ["#체계의_수호자", "#팩폭_전문가", "#탁월한_실천력"],
        desc: "당신은 엄격하고 정의로운 결정을 내리는 단단한 수정 홀을 닮았습니다. 뜬구름 잡는 이야기보다는 실질적으로 눈에 보이는 질서와 규칙을 세우며, 계획대로 실천하여 결과를 만들어 냅니다. 빈틈없는 성격에 강한 책임감으로 팀의 단단한 주춧돌 역할을 든든히 해냅니다.",
        compat: { good: "ISTJ", bad: "INFP" }
    },
    "ESTP": {
        title: "폭풍을 부르는 모험의 부츠",
        mbti: "ESTP",
        icon: "fa-bolt",
        tags: ["#행동대장", "#스릴러버", "#임기응변_종결자"],
        desc: "당신은 거친 길도 거침없이 질주하는 야성적인 모험의 부츠를 닮았습니다. 일단 계획하기 전에 몸으로 부딪치며 즉각 반응하고 살아있음을 느끼죠. 관찰력이 매우 뛰어나 눈치가 빠르고, 어려운 문제 앞에서도 위트와 실전 감각으로 순발력 있게 위기를 돌파해냅니다.",
        compat: { good: "ISTP", bad: "INFJ" }
    }
};

/* ==========================================================================
   2. Web Audio API 기반 오디오 신디사이저 구현
   ========================================================================== */
const AudioHelper = {
    ctx: null,
    enabled: false,

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    },

    toggle(state) {
        this.enabled = state;
        const btn = document.getElementById('sound-toggle');
        
        if (state) {
            this.init();
            btn.innerHTML = '<i class="fas fa-volume-up"></i>';
            btn.style.borderColor = 'rgba(156, 255, 253, 0.4)';
            btn.style.boxShadow = '0 0 10px rgba(156, 255, 253, 0.3)';
        } else {
            btn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            btn.style.borderColor = 'var(--glass-border)';
            btn.style.boxShadow = 'none';
        }
    },

    // 클릭 시 영롱한 띵~ (Pluck) 사운드
    playClick() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.ctx;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        // 몽환적인 딩~ 소리를 위한 삼각파
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(659.25, now); // E5 노트
        osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.12); // E6 옥타브 도약

        gainNode.gain.setValueAtTime(0.12, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.25);
    },

    // 조제 로딩 화면 시 보글보글 (Bubble Bubble) 사운드
    playBubble() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.ctx;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'sine';
        // 짧게 낮은 피치에서 급속히 긁어 올라가는 주파수
        const baseFreq = 200 + Math.random() * 150;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 4, now + 0.12);

        filter.type = 'bandpass';
        filter.frequency.value = 800;

        gainNode.gain.setValueAtTime(0.06, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.12);
    },

    // 결과 공개 시 샤라랑~ 아르페지오 (Sparkling Cascade) 사운드
    playResult() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.ctx;
        const now = ctx.currentTime;

        // C 메이저 기반의 몽환적인 음계 나열
        const melody = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00, 2637.02];

        melody.forEach((freq, idx) => {
            const time = now + idx * 0.07;
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, time);

            // 잔향 효과처럼 각 노트를 부드럽게 감쇠
            gainNode.gain.setValueAtTime(0.0, time);
            gainNode.gain.linearRampToValueAtTime(0.08, time + 0.015);
            gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.45);

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            osc.start(time);
            osc.stop(time + 0.5);
        });
    }
};

/* ==========================================================================
   3. 캔버스 기반 영롱한 오로라 파티클 효과
   ========================================================================== */
const CanvasBackground = {
    canvas: null,
    ctx: null,
    orbs: [],
    stars: [],
    animationId: null,

    init() {
        this.canvas = document.getElementById('aurora-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        
        window.addEventListener('resize', () => this.resize());

        // 큰 오로라 구체 3개 정의 (화면 뒤에서 부드럽게 유영)
        this.orbs = [
            { x: this.canvas.width * 0.2, y: this.canvas.height * 0.3, radius: 250, vx: 0.3, vy: 0.2, color: 'rgba(255, 156, 252, 0.08)' },
            { x: this.canvas.width * 0.8, y: this.canvas.height * 0.7, radius: 320, vx: -0.2, vy: -0.3, color: 'rgba(156, 255, 253, 0.08)' },
            { x: this.canvas.width * 0.5, y: this.canvas.height * 0.5, radius: 280, vx: 0.15, vy: -0.15, color: 'rgba(190, 156, 255, 0.1)' }
        ];

        // 작은 별가루 파티클 35개 생성
        this.stars = [];
        for (let i = 0; i < 35; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                alpha: Math.random(),
                twinkle: Math.random() * 0.02 + 0.005,
                dy: -(Math.random() * 0.2 + 0.05) // 위로 천천히 떠오르는 흐름
            });
        }

        this.animate();
    },

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 1. 오로라 구체 렌더링
        this.orbs.forEach(orb => {
            orb.x += orb.vx;
            orb.y += orb.vy;

            // 벽면 튕기기
            if (orb.x - orb.radius < 0 || orb.x + orb.radius > this.canvas.width) orb.vx *= -1;
            if (orb.y - orb.radius < 0 || orb.y + orb.radius > this.canvas.height) orb.vy *= -1;

            const grad = this.ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
            grad.addColorStop(0, orb.color);
            grad.addColorStop(1, 'transparent');

            this.ctx.fillStyle = grad;
            this.ctx.beginPath();
            this.ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // 2. 별가루 파티클 렌더링
        this.stars.forEach(star => {
            star.alpha += star.twinkle;
            if (star.alpha > 1 || star.alpha < 0.1) {
                star.twinkle *= -1; // 반짝임 반전
            }
            star.y += star.dy; // 천천히 부유

            // 화면을 벗어나면 다시 아래에서 생성
            if (star.y < 0) {
                star.y = this.canvas.height;
                star.x = Math.random() * this.canvas.width;
            }

            this.ctx.save();
            this.ctx.globalAlpha = star.alpha;
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            this.ctx.shadowBlur = 4;
            this.ctx.shadowColor = '#fff';
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });

        this.animationId = requestAnimationFrame(() => this.animate());
    }
};

/* ==========================================================================
   4. 심리테스트 메인 컨트롤 흐름 엔진
   ========================================================================== */
const QuizEngine = {
    currentIndex: 0,
    scores: {
        E: 0, I: 0,
        S: 0, N: 0,
        T: 0, F: 0,
        J: 0, P: 0
    },
    bubbleInterval: null,

    init() {
        // 요소 바인딩
        this.startBtn = document.getElementById('start-btn');
        this.optionABtn = document.getElementById('option-a');
        this.optionBBtn = document.getElementById('option-b');
        this.restartBtn = document.getElementById('restart-btn');
        this.shareBtn = document.getElementById('share-btn');
        this.soundBtn = document.getElementById('sound-toggle');

        // 스크린 매핑
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.loadingScreen = document.getElementById('loading-screen');
        this.resultScreen = document.getElementById('result-screen');

        // 진행 요소
        this.progressBar = document.getElementById('progress-bar');
        this.currentQNum = document.getElementById('current-question-num');
        this.questionText = document.getElementById('question-text');
        this.optionAText = document.getElementById('option-a-text');
        this.optionBText = document.getElementById('option-b-text');

        // 결과 요소
        this.resultTitle = document.getElementById('result-title');
        this.resultMbti = document.getElementById('result-mbti');
        this.resultDesc = document.getElementById('result-desc-text');
        this.resultTags = document.getElementById('result-tags');
        this.resultIcon = document.getElementById('result-icon');
        this.compatGood = document.getElementById('compat-good-name');
        this.compatBad = document.getElementById('compat-bad-name');

        this.bindEvents();
    },

    bindEvents() {
        // 사운드 토글
        this.soundBtn.addEventListener('click', () => {
            AudioHelper.toggle(!AudioHelper.enabled);
            AudioHelper.playClick();
        });

        // 테스트 시작
        this.startBtn.addEventListener('click', () => {
            AudioHelper.playClick();
            this.showScreen(this.quizScreen);
            this.loadQuestion();
        });

        // 답안 A 선택
        this.optionABtn.addEventListener('click', () => {
            AudioHelper.playClick();
            this.selectAnswer('a');
        });

        // 답안 B 선택
        this.optionBBtn.addEventListener('click', () => {
            AudioHelper.playClick();
            this.selectAnswer('b');
        });

        // 다시 하기
        this.restartBtn.addEventListener('click', () => {
            AudioHelper.playClick();
            this.resetQuiz();
        });

        // 링크 공유하기
        this.shareBtn.addEventListener('click', () => {
            AudioHelper.playClick();
            this.copyLinkToClipboard();
        });
    },

    showScreen(targetScreen) {
        // 모든 스크린 숨기기
        [this.startScreen, this.quizScreen, this.loadingScreen, this.resultScreen].forEach(screen => {
            screen.classList.remove('active');
            screen.classList.add('hide');
        });

        // 타겟 스크린만 띄우기
        targetScreen.classList.remove('hide');
        targetScreen.classList.add('active');
    },

    loadQuestion() {
        const q = questions[this.currentIndex];
        
        // 게이지 진행바 업데이트
        const progressPercent = (this.currentIndex / questions.length) * 100;
        this.progressBar.style.width = `${progressPercent}%`;
        this.currentQNum.innerText = this.currentIndex + 1;

        // 질문 텍스트 및 옵션 업데이트
        this.questionText.innerText = q.question;
        this.optionAText.innerText = q.options.a.text;
        this.optionBText.innerText = q.options.b.text;
    },

    selectAnswer(optionKey) {
        const q = questions[this.currentIndex];
        const val = q.options[optionKey].value;

        // 스코어 반영
        this.scores[val]++;

        // 다음 단계
        this.currentIndex++;
        if (this.currentIndex < questions.length) {
            this.loadQuestion();
        } else {
            // 마지막 문제 풀이 완료 -> 로딩 및 조제 화면 전환
            this.progressBar.style.width = `100%`;
            this.runLoadingScreen();
        }
    },

    runLoadingScreen() {
        this.showScreen(this.loadingScreen);

        // 로딩 중 보글보글 거품 소리 효과 (0.35초 주기)
        if (AudioHelper.enabled) {
            this.bubbleInterval = setInterval(() => {
                AudioHelper.playBubble();
            }, 350);
        }

        const statusMsgs = [
            "당신의 재료를 마법 가마솥에 넣는 중...",
            "비약의 농도를 알맞게 휘젓는 중...",
            "주문서를 읊어 영혼의 마력을 불어넣는 중..."
        ];
        
        let msgIdx = 0;
        const statusTextElement = document.getElementById('loading-status');
        
        const textInterval = setInterval(() => {
            msgIdx++;
            if (msgIdx < statusMsgs.length) {
                statusTextElement.innerText = statusMsgs[msgIdx];
            }
        }, 900);

        // 3초 후 결과 화면 노출
        setTimeout(() => {
            clearInterval(this.bubbleInterval);
            clearInterval(textInterval);
            this.calculateAndShowResult();
        }, 2800);
    },

    calculateAndShowResult() {
        // 성격 유형 판정
        const mbtiResult = [
            this.scores.E >= this.scores.I ? "E" : "I",
            this.scores.S >= this.scores.N ? "S" : "N",
            this.scores.T >= this.scores.F ? "T" : "F",
            this.scores.J >= this.scores.P ? "J" : "P"
        ].join("");

        const result = resultsData[mbtiResult];

        // 결과 상세 바인딩
        this.resultTitle.innerText = result.title;
        this.resultMbti.innerText = result.mbti;
        this.resultDesc.innerText = result.desc;
        
        // 아이콘 설정
        this.resultIcon.className = `fas ${result.icon}`;

        // 해시태그 렌더링
        this.resultTags.innerHTML = "";
        result.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.innerText = tag;
            this.resultTags.appendChild(span);
        });

        // 환상의 케미 및 아쉬운 케미 매핑
        const goodCompatMbti = result.compat.good;
        const badCompatMbti = result.compat.bad;

        this.compatGood.innerText = resultsData[goodCompatMbti].title;
        this.compatBad.innerText = resultsData[badCompatMbti].title;

        // 결과 화면 전환 및 사운드 효과음
        this.showScreen(this.resultScreen);
        AudioHelper.playResult();
    },

    resetQuiz() {
        this.currentIndex = 0;
        this.scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        // URL의 쿼리 파라미터(?result=...)를 지워 새로고침 시 다시 첫 화면으로 가도록 개선
        if (window.location.search) {
            try {
                history.replaceState({}, document.title, window.location.pathname);
            } catch (e) {
                console.warn("Could not clean URL state:", e);
            }
        }
        this.showScreen(this.startScreen);
    },

    copyLinkToClipboard() {
        // 결과 MBTI 정보까지 포함해 공유할 수 있도록 현재 URL에 파라미터 구성
        const currentMbti = this.resultMbti.innerText;
        let shareUrl = `${window.location.origin}${window.location.pathname}?result=${currentMbti}`;
        
        // file:// 프로토콜 대응
        if (window.location.protocol === 'file:') {
            shareUrl = `${window.location.href.split('?')[0]}?result=${currentMbti}`;
        }

        navigator.clipboard.writeText(shareUrl).then(() => {
            this.showToast("마법 상점 링크가 복사되었습니다!");
        }).catch(err => {
            // 모바일 구 브라우저 에러 대비 예비 방식
            const tempInput = document.createElement('input');
            tempInput.value = shareUrl;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            this.showToast("마법 상점 링크가 복사되었습니다!");
        });
    },

    showToast(message) {
        // 기존 토스트 제거
        const existing = document.querySelector('.magical-toast');
        if (existing) {
            document.body.removeChild(existing);
        }

        const toast = document.createElement('div');
        toast.className = 'magical-toast';
        toast.innerText = message;

        // 토스트 CSS 스타일 동적 부여 (영롱한 글래스 스타일)
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%) translateY(20px)',
            background: 'rgba(18, 16, 46, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            boxShadow: '0 8px 25px rgba(156, 255, 253, 0.25)',
            backdropFilter: 'blur(10px)',
            color: '#f5f3ff',
            padding: '12px 24px',
            borderRadius: '20px',
            fontSize: '0.88rem',
            fontWeight: '500',
            zIndex: '1000',
            opacity: '0',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: 'none'
        });

        document.body.appendChild(toast);

        // 표시 애니메이션
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        }, 50);

        // 페이드 아웃 후 삭제
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(10px)';
            setTimeout(() => {
                if (toast.parentNode) {
                    document.body.removeChild(toast);
                }
            }, 400);
        }, 2200);
    }
};

// 공유 파라미터 인입 처리 (공유된 링크로 들어오면 곧바로 해당 결과를 보여줌)
function checkSharedLink() {
    const urlParams = new URLSearchParams(window.location.search);
    const sharedMbti = urlParams.get('result');

    if (sharedMbti && resultsData[sharedMbti.toUpperCase()]) {
        // 즉시 해당 결과 세팅
        const mbti = sharedMbti.toUpperCase();
        const result = resultsData[mbti];

        // 결과 컴포넌트에 주입
        QuizEngine.resultTitle.innerText = result.title;
        QuizEngine.resultMbti.innerText = result.mbti;
        QuizEngine.resultDesc.innerText = result.desc;
        QuizEngine.resultIcon.className = `fas ${result.icon}`;

        QuizEngine.resultTags.innerHTML = "";
        result.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.innerText = tag;
            QuizEngine.resultTags.appendChild(span);
        });

        QuizEngine.compatGood.innerText = resultsData[result.compat.good].title;
        QuizEngine.compatBad.innerText = resultsData[result.compat.bad].title;

        // 결과 스크린으로 즉각 이동
        QuizEngine.showScreen(QuizEngine.resultScreen);
    }
}

/* ==========================================================================
   5. 초기화 엔트리 포인트
   ========================================================================= */
document.addEventListener('DOMContentLoaded', () => {
    CanvasBackground.init();
    QuizEngine.init();
    checkSharedLink();
});
