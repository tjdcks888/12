// 전역 변수
let currentScenario = 0;
let totalPoints = 0;
let selectedEmotion = '';

// 시나리오 데이터
const scenarios = [
    {
        id: 1,
        title: "친구들과의 모임",
        description: "친구들이 담배를 피우자고 제안합니다. 어떻게 하시겠습니까?",
        choices: [
            {
                text: "같이 피운다",
                result: "괜찮아요, 완벽한 사람은 없으니까요. 😊 하지만 담배는 당신의 소중한 몸과 마음을 아프게 할 수 있어요. 친구들과의 진정한 우정은 담배 없이도 더욱 깊어질 수 있답니다. 다음엔 다른 선택을 해볼까요? 당신을 믿어요! 💪",
                points: -10
            },
            {
                text: "정중히 거절한다",
                result: "정말 대단해요! 💖 자신의 건강을 지키면서도 친구들을 배려하는 마음이 너무 아름다워요. 이런 당신의 용기가 친구들에게도 좋은 영향을 줄 거예요. 진정한 친구라면 당신의 건강한 선택을 존중하고 응원할 거예요. 자랑스러워요! 🌟",
                points: 10
            },
            {
                text: "다른 활동을 제안한다",
                result: "와, 정말 멋진 리더십이에요! 🎉 건강한 대안을 제시하는 당신의 모습이 정말 빛나요. 이런 창의적이고 따뜻한 마음이 친구들에게 새로운 즐거움을 선사할 거예요. 당신 같은 친구가 있다면 정말 행복할 것 같아요! 계속 이런 멋진 선택을 해주세요. 🌈",
                points: 15
            }
        ]
    },
    {
        id: 2,
        title: "스트레스 상황",
        description: "시험 스트레스로 힘들어하고 있습니다. 친구가 술을 마시자고 제안합니다.",
        choices: [
            {
                text: "술로 스트레스를 풀어본다",
                result: "마음이 많이 힘들었나 봐요. 😔 그런 마음 충분히 이해해요. 하지만 술은 잠깐의 위로일 뿐, 진짜 상처는 치유해주지 못해요. 오히려 더 큰 아픔을 가져올 수 있어서 걱정돼요. 당신은 더 나은 방법으로 이겨낼 수 있는 강한 사람이에요. 함께 다른 방법을 찾아봐요! 💙",
                points: -10
            },
            {
                text: "운동이나 취미활동을 한다",
                result: "정말 현명하고 멋진 선택이에요! 🏃‍♀️✨ 몸을 움직이면서 마음도 함께 가볍게 만드는 당신이 정말 대단해요. 운동할 때 나오는 행복 호르몬이 당신의 마음을 따뜻하게 감싸줄 거예요. 이런 건강한 방법으로 스트레스를 이겨내는 당신을 진심으로 응원해요! 💪🌟",
                points: 15
            },
            {
                text: "친구나 가족과 대화한다",
                result: "와, 정말 용기 있는 선택이에요! 💕 혼자 끙끙 앓지 않고 마음을 나눌 수 있다는 건 정말 큰 힘이에요. 당신을 사랑하는 사람들이 따뜻한 위로와 힘을 줄 거예요. 마음을 여는 것만으로도 이미 반은 해결된 거예요. 당신은 혼자가 아니라는 걸 기억해주세요! 🤗",
                points: 12
            }
        ]
    },
    {
        id: 3,
        title: "파티 상황",
        description: "친구의 생일파티에서 술과 담배가 돌고 있습니다. 모든 사람이 참여하고 있어요.",
        choices: [
            {
                text: "분위기 때문에 어쩔 수 없이 참여한다",
                result: "분위기를 읽고 맞추려는 당신의 마음, 정말 따뜻하고 이해해요. 💛 모든 사람과 잘 지내고 싶은 마음이겠죠. 하지만 당신의 건강과 행복이 가장 소중해요. 진정한 친구라면 당신의 마음을 이해하고 존중할 거예요. 다음에는 자신을 더 사랑하는 선택을 해봐요. 당신은 충분히 사랑받을 자격이 있어요! 🌸",
                points: -5
            },
            {
                text: "거절하고 다른 방법으로 축하한다",
                result: "정말 아름다운 마음이에요! 💖✨ 자신의 건강을 지키면서도 친구의 특별한 날을 축하하려는 당신의 따뜻한 마음이 너무 감동이에요. 무알코올 음료로 건배하거나 케이크를 함께 나누는 것만으로도 충분히 멋진 축하가 될 거예요. 이런 당신과 함께라면 파티가 더욱 빛날 거예요! 🎉",
                points: 12
            },
            {
                text: "일찍 집에 간다",
                result: "자신을 보호하는 현명한 판단이에요! 🏠💙 때로는 그 자리를 떠나는 것이 가장 용기 있는 선택일 수 있어요. 당신의 안전과 편안함이 가장 중요하니까요. 집에서 좋아하는 것들을 하며 자신만의 시간을 보내는 것도 정말 소중한 시간이 될 거예요. 자신을 아끼는 당신이 자랑스러워요! 🌙",
                points: 8
            }
        ]
    }
];

// 감정별 활동 데이터
const emotions = [
    {
        name: "스트레스",
        activities: [
            "💨 깊~게 숨 쉬어보기 (4초 들이쉬고, 7초 참고, 8초 내쉬기)",
            "🚶‍♀️ 좋아하는 음악 들으며 10분 산책하기",
            "🎵 마음을 위로해주는 음악에 몸을 맡기기",
            "🤸‍♀️ 어깨와 목을 부드럽게 풀어주는 스트레칭",
            "☕ 따뜻한 차 한 잔과 함께하는 소중한 나만의 시간"
        ]
    },
    {
        name: "불안",
        activities: [
            "🧘‍♀️ 마음을 차분하게 해주는 5분 명상 (앱 추천: 마보, 헤드스페이스)",
            "📝 오늘 감사한 세 가지 적어보기 - 작은 것도 좋아요!",
            "💬 믿을 수 있는 사람과 마음 나누기 - 혼자가 아니에요",
            "📚 마음을 편안하게 해주는 책 한 페이지씩 읽기",
            "🕯️ 좋은 향으로 마음의 평화 찾기 (라벤더, 유칼립투스)"
        ]
    },
    {
        name: "우울",
        activities: [
            "☀️ 창가에서 따뜻한 햇살 받으며 5분만 앉아있기",
            "😊 웃음이 나오는 영상이나 드라마 보기 - 웃는 것만으로도 치유돼요",
            "🎨 좋아하는 것에 집중하기 (그림, 음악, 게임 뭐든 좋아요)",
            "💪 몸을 조금만 움직여보기 (침대에서 스트레칭도 좋아요)",
            "👩‍🍳 맛있는 것 만들어 먹기 - 라면에 계란 하나 더해도 특별해져요"
        ]
    },
    {
        name: "화남",
        activities: [
            "🥊 베개를 마음껏 때리며 화 풀기 - 아무도 다치지 않아요!",
            "🎤 큰 소리로 좋아하는 노래 부르기 - 스트레스도 날아가요",
            "✍️ 화가 난 이유를 종이에 써보고 찢어버리기",
            "🏃‍♂️ 격렬한 운동으로 에너지 발산하기 (댄스, 달리기)",
            "💧 차가운 물로 세수하며 마음 진정시키기"
        ]
    },
    {
        name: "외로움",
        activities: [
            "📞 그리운 사람에게 안부 전화하기 - 용기 내어 연락해보세요",
            "👥 관심사가 같은 온라인 커뮤니티에서 소통하기",
            "🤝 봉사활동으로 따뜻한 마음 나누기 - 함께하는 기쁨을 느껴보세요",
            "✉️ 새로운 친구 만들기 (펜팔, 동호회 등)",
            "🐕 동물과 교감하기 - 반려동물 카페나 동물 영상도 좋아요"
        ]
    }
];

// DOM 로드 완료 후 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 앱 초기화
function initializeApp() {
    setupNavigation();
    setupDiaryPage();
    setupSimulationPage();
    setupStressReliefPage();
    setCurrentDate();
    loadDiaryEntries();
    loadCompletedActivities();
}

// 네비게이션 설정
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // 활성 네비게이션 업데이트
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// 페이지 표시
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId + '-page').classList.add('active');
    
    if (pageId === 'simulation') {
        resetSimulation();
    }
}

// 현재 날짜 설정
function setCurrentDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('diary-date').value = today;
}

// 일기 페이지 설정
function setupDiaryPage() {
    const form = document.getElementById('diary-form');
    const smokingRadios = document.querySelectorAll('input[name="smoking"]');
    const drinkingRadios = document.querySelectorAll('input[name="drinking"]');
    
    // 담배/술 라디오 버튼 이벤트
    smokingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const reasonGroup = document.getElementById('smoking-reason-group');
            reasonGroup.style.display = this.value === 'true' ? 'block' : 'none';
        });
    });
    
    drinkingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const reasonGroup = document.getElementById('drinking-reason-group');
            reasonGroup.style.display = this.value === 'true' ? 'block' : 'none';
        });
    });
    
    // 폼 제출 이벤트
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        saveDiaryEntry();
    });
}

// 일기 저장
function saveDiaryEntry() {
    const formData = {
        id: Date.now(),
        date: document.getElementById('diary-date').value,
        smoking: document.querySelector('input[name="smoking"]:checked').value === 'true',
        drinking: document.querySelector('input[name="drinking"]:checked').value === 'true',
        smokingReason: document.getElementById('smoking-reason').value,
        drinkingReason: document.getElementById('drinking-reason').value,
        emotion: document.getElementById('emotion').value,
        notes: document.getElementById('notes').value
    };
    
    // localStorage에 저장
    const entries = JSON.parse(localStorage.getItem('diaryEntries') || '[]');
    entries.push(formData);
    localStorage.setItem('diaryEntries', JSON.stringify(entries));
    
    // 폼 리셋
    document.getElementById('diary-form').reset();
    setCurrentDate();
    document.getElementById('smoking-reason-group').style.display = 'none';
    document.getElementById('drinking-reason-group').style.display = 'none';
    
    // 기록 목록 업데이트
    loadDiaryEntries();
    
    // 따뜻한 격려 메시지들 
    const encouragingMessages = [
        "오늘 하루도 수고했어요! 💕 당신의 솔직한 마음을 나눠줘서 고마워요.",
        "일기를 쓰는 것만으로도 자신을 돌보는 거예요. 정말 대단해요! 🌟",
        "당신의 마음이 느껴져요. 혼자가 아니라는 걸 기억해주세요. 💙",
        "오늘의 선택들을 되돌아보는 당신이 너무 멋져요! 🌈",
        "힘든 하루였다면 내일은 더 밝을 거예요. 함께 해요! 💛"
    ];
    
    const randomMessage = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
    alert(randomMessage);
}

// 일기 기록 불러오기
function loadDiaryEntries() {
    const entries = JSON.parse(localStorage.getItem('diaryEntries') || '[]');
    const container = document.getElementById('entries-list');
    const entriesDiv = document.getElementById('diary-entries');
    
    if (entries.length === 0) {
        entriesDiv.style.display = 'none';
        return;
    }
    
    entriesDiv.style.display = 'block';
    container.innerHTML = '';
    
    // 최근 5개 기록만 표시
    entries.slice(-5).reverse().forEach(entry => {
        const entryElement = document.createElement('div');
        entryElement.className = 'entry-card';
        entryElement.innerHTML = `
            <div class="entry-date">${entry.date}</div>
            <div class="entry-summary">
                ${entry.smoking ? '🚬' : '🚭'} 
                ${entry.drinking ? '🍺' : '🚫'} 
                감정: ${entry.emotion}
            </div>
        `;
        container.appendChild(entryElement);
    });
}

// 시뮬레이션 페이지 설정
function setupSimulationPage() {
    resetSimulation();
}

// 시뮬레이션 리셋
function resetSimulation() {
    currentScenario = 0;
    totalPoints = 0;
    updateTotalPoints();
    showCurrentScenario();
}

// 현재 시나리오 표시
function showCurrentScenario() {
    const scenario = scenarios[currentScenario];
    const progress = document.getElementById('simulation-progress');
    const title = document.getElementById('scenario-title');
    const description = document.getElementById('scenario-description');
    const choices = document.getElementById('choices');
    const result = document.getElementById('result');
    
    progress.textContent = `${currentScenario + 1} / ${scenarios.length}`;
    title.textContent = scenario.title;
    description.textContent = scenario.description;
    
    // 선택지 생성
    choices.innerHTML = '';
    choices.style.display = 'flex'; // 선택지 영역 다시 보이기
    scenario.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-btn';
        button.textContent = choice.text;
        button.addEventListener('click', () => selectChoice(choice));
        choices.appendChild(button);
    });
    
    result.style.display = 'none';
}

// 선택지 선택
function selectChoice(choice) {
    const choices = document.getElementById('choices');
    const result = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const points = document.getElementById('points');
    const nextBtn = document.getElementById('next-btn');
    
    choices.style.display = 'none';
    result.style.display = 'block';
    
    resultText.textContent = choice.result;
    points.textContent = choice.points > 0 ? `+${choice.points}점` : `${choice.points}점`;
    
    totalPoints += choice.points;
    updateTotalPoints();
    
    if (currentScenario < scenarios.length - 1) {
        nextBtn.textContent = '다음 상황';
        nextBtn.onclick = nextScenario;
    } else {
        nextBtn.textContent = '시뮬레이션 완료';
        nextBtn.onclick = completeSimulation;
    }
}

// 다음 시나리오
function nextScenario() {
    currentScenario++;
    showCurrentScenario();
}

// 시뮬레이션 완료
function completeSimulation() {
    let message = '';
    if (totalPoints >= 30) {
        message = `🎉 정말 놀라워요! 총 ${totalPoints}점이에요! 당신의 현명한 판단력과 따뜻한 마음이 빛나네요. 실제 상황에서도 이런 멋진 선택을 할 수 있을 거예요! 자신을 믿어요! 💖`;
    } else if (totalPoints >= 15) {
        message = `🌟 좋은 선택들이었어요! 총 ${totalPoints}점이에요. 때로는 어려운 선택이었을 텐데도 잘 해내셨어요. 계속 이런 마음가짐이면 더욱 건강하고 행복해질 거예요! 💙`;
    } else if (totalPoints >= 0) {
        message = `💛 괜찮아요! 총 ${totalPoints}점이에요. 완벽하지 않아도 괜찮고, 실수해도 괜찮아요. 중요한 건 계속 노력하는 마음이니까요. 다음엔 더 좋은 선택을 할 수 있을 거예요! 응원해요! 🤗`;
    } else {
        message = `🌸 힘들었겠어요. 총 ${totalPoints}점이지만 점수는 중요하지 않아요. 당신이 여기서 연습하고 생각해본 것만으로도 충분히 의미 있어요. 천천히, 하나씩 바꿔나가면 돼요. 당신을 믿어요! 💕`;
    }
    alert(message);
    resetSimulation();
}

// 총점 업데이트
function updateTotalPoints() {
    document.getElementById('total-points').textContent = `현재 점수: ${totalPoints}점`;
}

// 스트레스 해소 페이지 설정
function setupStressReliefPage() {
    const emotionGrid = document.getElementById('emotion-grid');
    
    // 감정 버튼 생성
    emotions.forEach(emotion => {
        const button = document.createElement('button');
        button.className = 'emotion-btn';
        button.textContent = emotion.name;
        button.addEventListener('click', () => selectEmotion(emotion));
        emotionGrid.appendChild(button);
    });
}

// 감정 선택
function selectEmotion(emotion) {
    selectedEmotion = emotion.name;
    
    // 감정 버튼 상태 업데이트
    const emotionBtns = document.querySelectorAll('.emotion-btn');
    emotionBtns.forEach(btn => {
        btn.classList.remove('selected');
        if (btn.textContent === emotion.name) {
            btn.classList.add('selected');
        }
    });
    
    // 활동 표시
    showActivities(emotion);
}

// 활동 표시
function showActivities(emotion) {
    const section = document.getElementById('activities-section');
    const title = document.getElementById('selected-emotion-title');
    const activities = document.getElementById('activities');
    
    section.style.display = 'block';
    title.textContent = `${emotion.name}일 때 추천 활동`;
    
    activities.innerHTML = '';
    emotion.activities.forEach(activity => {
        const activityCard = document.createElement('div');
        activityCard.className = 'activity-card';
        activityCard.innerHTML = `
            <p>${activity}</p>
            <button class="btn btn-small" onclick="completeActivity('${activity}')">완료!</button>
        `;
        activities.appendChild(activityCard);
    });
}

// 활동 완료
function completeActivity(activity) {
    const completed = JSON.parse(localStorage.getItem('completedActivities') || '[]');
    completed.push({
        activity: activity,
        date: new Date().toLocaleString()
    });
    localStorage.setItem('completedActivities', JSON.stringify(completed));
    
    loadCompletedActivities();
    const completionMessages = [
        "정말 멋져요! 💖 당신의 노력이 마음을 치유하고 있어요!",
        "잘했어요! 🌟 작은 실천이 큰 변화를 만들어요!",
        "대단해요! 💙 자신을 돌보는 당신이 정말 자랑스러워요!",
        "훌륭해요! 🌈 마음이 한결 가벼워지셨나요?",
        "좋아요! 💛 이런 따뜻한 시간들이 당신을 더 강하게 만들어요!"
    ];
    
    const randomMessage = completionMessages[Math.floor(Math.random() * completionMessages.length)];
    alert(randomMessage);
}

// 완료된 활동 불러오기
function loadCompletedActivities() {
    const completed = JSON.parse(localStorage.getItem('completedActivities') || '[]');
    const section = document.getElementById('completed-section');
    const container = document.getElementById('completed-activities');
    
    if (completed.length === 0) {
        section.style.display = 'none';
        return;
    }
    
    section.style.display = 'block';
    container.innerHTML = '';
    
    // 최근 5개 활동만 표시
    completed.slice(-5).reverse().forEach(item => {
        const activityElement = document.createElement('div');
        activityElement.className = 'completed-activity';
        activityElement.innerHTML = `
            <span>${item.activity}</span>
            <small>${item.date}</small>
        `;
        container.appendChild(activityElement);
    });
}