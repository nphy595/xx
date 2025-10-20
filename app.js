// 应用主逻辑
const app = {
    currentQuestions: [],
    currentIndex: 0,
    userAnswers: [],
    score: 0,
    currentSessionId: null,
    realtimeProgress: null,
    
    // 初始化应用
    init: function() {
        this.setupCommonEventListeners();
        
        // 根据页面类型初始化不同功能
        if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
            this.setupPracticeEventListeners();
            this.setupCategoryCards();
            this.updateProgressDisplay(); // 更新首页进度显示
        } else if (window.location.pathname.endsWith('wrong-questions.html')) {
            this.initWrongQuestionsPage();
        } else if (window.location.pathname.endsWith('review-report.html')) {
            this.initReviewReportPage();
        } else if (window.location.pathname.endsWith('practical-exam.html')) {
            this.initPracticalExamPage();
        } else if (window.location.pathname.endsWith('user-center.html')) {
            this.initUserCenterPage();
        }
        
        // 检查登录状态
        this.checkLoginStatus();
        
        // 初始化事件监听，用于跨页面数据更新
        this.setupDataSyncListeners();
    },
    
    // 设置通用事件监听器
    setupCommonEventListeners: function() {
        // 平滑滚动
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // 退出登录按钮
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    },
    
    // 设置练习相关事件监听器
    setupPracticeEventListeners: function() {
        // 开始练习按钮
        const startPracticeBtn = document.getElementById('start-practice-btn');
        if (startPracticeBtn) {
            startPracticeBtn.addEventListener('click', () => this.startPractice());
        }
        
        // 提交答案按钮
        const submitAnswerBtn = document.getElementById('submit-answer-btn');
        if (submitAnswerBtn) {
            submitAnswerBtn.addEventListener('click', () => this.submitAnswer());
        }
        
        // 上一题按钮
        const prevQuestionBtn = document.getElementById('prev-question-btn');
        if (prevQuestionBtn) {
            prevQuestionBtn.addEventListener('click', () => this.prevQuestion());
        }
        
        // 下一题按钮
        const nextQuestionBtn = document.getElementById('next-question-btn');
        if (nextQuestionBtn) {
            nextQuestionBtn.addEventListener('click', () => this.nextQuestion());
        }
        
        // 重新练习按钮
        const restartPracticeBtn = document.getElementById('restart-practice-btn');
        if (restartPracticeBtn) {
            restartPracticeBtn.addEventListener('click', () => this.restartPractice());
        }
    },
    
    // 设置事件监听器
    setupEventListeners: function() {
        // 开始练习按钮
        document.getElementById('start-practice-btn').addEventListener('click', () => {
            this.startPractice();
        });
        
        // 提交答案按钮
        document.getElementById('submit-answer-btn').addEventListener('click', () => {
            this.submitAnswer();
        });
        
        // 上一题按钮
        document.getElementById('prev-question-btn').addEventListener('click', () => {
            this.prevQuestion();
        });
        
        // 下一题按钮
        document.getElementById('next-question-btn').addEventListener('click', () => {
            this.nextQuestion();
        });
        
        // 重新练习按钮
        document.getElementById('restart-practice-btn').addEventListener('click', () => {
            this.restartPractice();
        });
        
        // 平滑滚动
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            });
        });
    },
    
    // 设置分类卡片点击事件
    setupCategoryCards: function() {
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const category = card.getAttribute('data-category');
                document.getElementById('category-select').value = category;
                // 滚动到练习区域
                document.getElementById('practice').scrollIntoView({ behavior: 'smooth' });
            });
        });
    },
    
    // 开始练习
    startPractice: function() {
        const category = document.getElementById('category-select').value;
        const difficulty = document.getElementById('difficulty-select').value;
        
        // 过滤题目
        this.currentQuestions = questions.filter(question => {
            const categoryMatch = category === 'all' || question.category === category;
            const difficultyMatch = difficulty === 'all' || question.difficulty === difficulty;
            return categoryMatch && difficultyMatch;
        });
        
        if (this.currentQuestions.length === 0) {
            alert('没有找到符合条件的题目，请尝试其他筛选条件。');
            return;
        }
        
        // 打乱题目顺序
        this.shuffleArray(this.currentQuestions);
        
        // 初始化
        this.currentIndex = 0;
        this.userAnswers = new Array(this.currentQuestions.length).fill(null);
        this.score = 0;
        
        // 创建新的练习会话ID
        this.currentSessionId = Date.now().toString();
        
        // 初始化实时进度数据
        this.realtimeProgress = {
            sessionId: this.currentSessionId,
            category: category,
            difficulty: difficulty,
            startTime: new Date().toISOString(),
            totalQuestions: this.currentQuestions.length,
            answeredQuestions: 0,
            correctAnswers: 0,
            lastUpdated: new Date().toISOString()
        };
        
        // 保存初始进度
        this.updateRealtimeProgress();
        
        // 显示题目容器，隐藏其他容器
        document.querySelector('.practice-options').classList.add('hidden');
        document.getElementById('question-container').classList.remove('hidden');
        document.getElementById('result-container').classList.add('hidden');
        
        // 加载第一题
        this.loadQuestion();
    },
    
    // 加载题目
    loadQuestion: function() {
        const question = this.currentQuestions[this.currentIndex];
        
        // 更新题目信息
        document.getElementById('question-number').textContent = `第 ${this.currentIndex + 1}/${this.currentQuestions.length} 题`;
        
        // 设置难度标签
        const difficultyTag = document.getElementById('question-difficulty');
        difficultyTag.textContent = `难度：${this.getDifficultyText(question.difficulty)}`;
        difficultyTag.setAttribute('data-difficulty', question.difficulty);
        
        // 设置题目内容
        document.getElementById('question-content').textContent = question.question;
        
        // 设置选项
        const optionsContainer = document.getElementById('question-options');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = `question-option ${this.userAnswers[this.currentIndex] === index ? 'selected' : ''}`;
            optionElement.innerHTML = `
                <input type="radio" name="question-option" id="option-${index}" value="${index}">
                <label for="option-${index}">${String.fromCharCode(65 + index)}. ${option}</label>
            `;
            
            // 添加点击事件
            optionElement.addEventListener('click', () => {
                document.querySelectorAll('.question-option').forEach(el => el.classList.remove('selected'));
                optionElement.classList.add('selected');
                document.getElementById(`option-${index}`).checked = true;
            });
            
            // 如果已经有答案，选中对应的选项
            if (this.userAnswers[this.currentIndex] === index) {
                document.getElementById(`option-${index}`).checked = true;
            }
            
            optionsContainer.appendChild(optionElement);
        });
        
        // 更新按钮状态
        this.updateButtonStates();
    },
    
    // 更新按钮状态
    updateButtonStates: function() {
        document.getElementById('prev-question-btn').disabled = this.currentIndex === 0;
        document.getElementById('next-question-btn').disabled = this.currentIndex === this.currentQuestions.length - 1;
    },
    
    // 提交答案
    submitAnswer: function() {
        // 获取选中的选项
        const selectedOption = document.querySelector('input[name="question-option"]:checked');
        
        if (selectedOption === null) {
            alert('请选择一个答案');
            return;
        }
        
        const answerIndex = parseInt(selectedOption.value);
        this.userAnswers[this.currentIndex] = answerIndex;
        
        // 立即更新实时进度
        if (this.realtimeProgress) {
            this.realtimeProgress.answeredQuestions++;
            
            // 检查答案是否正确
            const currentQuestion = this.currentQuestions[this.currentIndex];
            if (answerIndex === currentQuestion.correctAnswer) {
                this.realtimeProgress.correctAnswers++;
            }
            
            this.realtimeProgress.lastUpdated = new Date().toISOString();
            this.updateRealtimeProgress();
            
            // 触发数据更新事件，以便其他页面可以监听并更新
            this.triggerDataUpdateEvent();
        }
        
        // 检查是否完成所有题目
        if (this.currentIndex === this.currentQuestions.length - 1) {
            this.showResults();
        } else {
            // 自动进入下一题
            this.nextQuestion();
        }
    },
    
    // 上一题
    prevQuestion: function() {
        if (this.currentIndex > 0) {
            // 保存当前答案
            const selectedOption = document.querySelector('input[name="question-option"]:checked');
            if (selectedOption) {
                this.userAnswers[this.currentIndex] = parseInt(selectedOption.value);
            }
            
            this.currentIndex--;
            this.loadQuestion();
        }
    },
    
    // 下一题
    nextQuestion: function() {
        if (this.currentIndex < this.currentQuestions.length - 1) {
            // 保存当前答案
            const selectedOption = document.querySelector('input[name="question-option"]:checked');
            if (selectedOption) {
                this.userAnswers[this.currentIndex] = parseInt(selectedOption.value);
            }
            
            this.currentIndex++;
            this.loadQuestion();
        }
    },
    
    // 显示结果
    showResults: function() {
        // 计算得分
        this.score = 0;
        const incorrectQuestions = [];
        
        this.currentQuestions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correctAnswer) {
                this.score++;
            } else {
                incorrectQuestions.push({
                    question: question,
                    userAnswer: this.userAnswers[index],
                    questionIndex: index
                });
            }
        });
        
        // 记录错题
        if (incorrectQuestions.length > 0) {
            this.recordWrongQuestions(incorrectQuestions);
        }
        
        // 更新最终进度数据
        if (this.realtimeProgress) {
            this.realtimeProgress.correctAnswers = this.score;
            this.realtimeProgress.endTime = new Date().toISOString();
            this.realtimeProgress.lastUpdated = new Date().toISOString();
            this.updateRealtimeProgress();
        }
        
        // 记录学习数据
        this.recordStudyData({
            type: 'theory',
            category: document.getElementById('category-select')?.value || 'all',
            questionCount: this.currentQuestions.length,
            correctCount: this.score,
            accuracy: Math.round((this.score / this.currentQuestions.length) * 100),
            timestamp: new Date().toISOString(),
            sessionId: this.currentSessionId
        });
        
        // 触发数据更新事件
        this.triggerDataUpdateEvent();
        
        // 计算正确率
        const accuracy = Math.round((this.score / this.currentQuestions.length) * 100);
        
        // 更新结果显示
        document.getElementById('score').textContent = this.score;
        document.getElementById('total-questions').textContent = this.currentQuestions.length;
        document.getElementById('accuracy').textContent = accuracy;
        
        // 显示错误题目解析
        const incorrectContainer = document.getElementById('incorrect-questions');
        incorrectContainer.innerHTML = '';
        
        if (incorrectQuestions.length > 0) {
            incorrectQuestions.forEach((item, index) => {
                const questionElement = document.createElement('div');
                questionElement.className = 'incorrect-question';
                
                questionElement.innerHTML = `
                    <h4>第 ${index + 1} 题：</h4>
                    <p><strong>题目：</strong>${item.question.question}</p>
                    <p><strong>你的答案：</strong>${item.userAnswer !== null ? String.fromCharCode(65 + item.userAnswer) + '. ' + item.question.options[item.userAnswer] : '未作答'}</p>
                    <p><strong>正确答案：</strong>${String.fromCharCode(65 + item.question.correctAnswer) + '. ' + item.question.options[item.question.correctAnswer]}</p>
                    <p><strong>解析：</strong>${item.question.explanation}</p>
                `;
                
                incorrectContainer.appendChild(questionElement);
            });
        } else {
            incorrectContainer.innerHTML = '<p>恭喜你！所有题目都答对了！</p>';
        }
        
        // 显示结果容器，隐藏题目容器
        document.getElementById('question-container').classList.add('hidden');
        document.getElementById('result-container').classList.remove('hidden');
    },
    
    // 重新练习
    restartPractice: function() {
        document.getElementById('result-container').classList.add('hidden');
        document.querySelector('.practice-options').classList.remove('hidden');
    },
    
    // 获取难度文本
    getDifficultyText: function(difficulty) {
        const difficultyMap = {
            'easy': '简单',
            'medium': '中等',
            'hard': '困难'
        };
        return difficultyMap[difficulty] || '未知';
    },
    
    // 打乱数组
    shuffleArray: function(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    },
    
    // 更新实时进度数据
    updateRealtimeProgress: function() {
        if (!this.realtimeProgress) return;
        
        // 获取现有进度数据
        let allProgress = JSON.parse(localStorage.getItem('realtimeProgress') || '{}');
        
        // 更新当前会话的进度
        allProgress[this.currentSessionId] = this.realtimeProgress;
        
        // 保存到localStorage
        localStorage.setItem('realtimeProgress', JSON.stringify(allProgress));
    },
    
    // 获取最新学习统计数据
    getLatestLearningStats: function() {
        const studyData = JSON.parse(localStorage.getItem('studyData') || '[]');
        const wrongQuestions = JSON.parse(localStorage.getItem('wrongQuestions') || '[]');
        
        // 计算最近7天的学习数据
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const recentData = studyData.filter(item => new Date(item.timestamp) > sevenDaysAgo);
        
        const totalQuestions = recentData.reduce((sum, item) => sum + item.questionCount, 0);
        const totalCorrect = recentData.reduce((sum, item) => sum + item.correctCount, 0);
        const averageAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
        
        return {
            totalSessions: recentData.length,
            totalQuestions: totalQuestions,
            totalCorrect: totalCorrect,
            averageAccuracy: averageAccuracy,
            wrongQuestionCount: wrongQuestions.length,
            lastActive: studyData.length > 0 ? 
                new Date(studyData[studyData.length - 1].timestamp).toLocaleDateString() : 
                '暂无数据'
        };
    },
    
    // 更新进度显示
    updateProgressDisplay: function() {
        const stats = this.getLatestLearningStats();
        
        // 更新首页进度卡片
        const progressCard = document.getElementById('learning-progress-card');
        if (progressCard) {
            const progressHTML = `
                <h3>学习进度</h3>
                <div class="progress-stats">
                    <div class="stat-item">
                        <span class="stat-value">${stats.totalSessions}</span>
                        <span class="stat-label">本周练习次数</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${stats.totalQuestions}</span>
                        <span class="stat-label">本周答题数</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${stats.averageAccuracy}%</span>
                        <span class="stat-label">平均正确率</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${stats.wrongQuestionCount}</span>
                        <span class="stat-label">错题总数</span>
                    </div>
                </div>
                <div class="last-active">最近学习: ${stats.lastActive}</div>
            `;
            progressCard.innerHTML = progressHTML;
        }
    },
    
    // 设置数据同步监听器
    setupDataSyncListeners: function() {
        // 监听其他窗口的数据更新事件
        window.addEventListener('storage', (e) => {
            if (e.key === 'studyData' || e.key === 'wrongQuestions' || e.key === 'realtimeProgress') {
                // 更新当前页面的数据显示
                if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
                    this.updateProgressDisplay();
                } else if (window.location.pathname.endsWith('progress.html') || 
                           window.location.pathname.endsWith('review-report.html') ||
                           window.location.pathname.endsWith('user-center.html')) {
                    // 如果是这些页面，可以重新加载数据
                    this.refreshPageData();
                }
            }
        });
    },
    
    // 触发数据更新事件
    triggerDataUpdateEvent: function() {
        // 通过localStorage的更改来触发其他窗口的storage事件
        localStorage.setItem('dataUpdateTrigger', Date.now().toString());
    },
    
    // 刷新页面数据
    refreshPageData: function() {
        console.log('刷新页面数据');
        // 在这里可以添加特定页面的数据刷新逻辑
        if (window.location.pathname.endsWith('user-center.html')) {
            this.updateUserCenterStats();
        }
    },
    
    // 更新个人中心统计数据
    updateUserCenterStats: function() {
        const stats = this.getLatestLearningStats();
        // 这里可以添加更新个人中心页面统计数据的逻辑
        console.log('更新个人中心统计数据', stats);
    },
    
    // 检查登录状态
    checkLoginStatus: function() {
        const user = localStorage.getItem('currentUser');
        const loginBtns = document.querySelectorAll('.login-required');
        
        if (user) {
            // 用户已登录，隐藏登录按钮，显示用户信息
            document.querySelectorAll('.guest-only').forEach(el => el.style.display = 'none');
            document.querySelectorAll('.user-only').forEach(el => el.style.display = 'block');
            
            // 更新用户信息显示
            const userData = JSON.parse(user);
            const userInfoEl = document.getElementById('user-info');
            if (userInfoEl) {
                userInfoEl.textContent = `${userData.realName || userData.username}`;
            }
        } else {
            // 用户未登录，显示登录按钮，隐藏用户信息
            document.querySelectorAll('.guest-only').forEach(el => el.style.display = 'block');
            document.querySelectorAll('.user-only').forEach(el => el.style.display = 'none');
            
            // 要求登录的按钮添加点击事件
            loginBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    alert('请先登录');
                    window.location.href = 'login.html';
                });
            });
        }
        
        return user ? true : false;
    },
    
    // 退出登录
    logout: function() {
        localStorage.removeItem('currentUser');
        alert('已退出登录');
        window.location.href = 'index.html';
    },
    
    // 记录错题
    recordWrongQuestions: function(incorrectQuestions) {
        // 从localStorage获取现有错题
        let wrongQuestions = JSON.parse(localStorage.getItem('wrongQuestions') || '[]');
        
        // 添加新错题（避免重复）
        incorrectQuestions.forEach(item => {
            // 通过题目内容检查是否已存在
            const exists = wrongQuestions.some(wq => wq.question.question === item.question.question);
            if (!exists) {
                wrongQuestions.push({
                    ...item,
                    addedTime: new Date().toISOString()
                });
            }
        });
        
        // 保存到localStorage
        localStorage.setItem('wrongQuestions', JSON.stringify(wrongQuestions));
    },
    
    // 记录学习数据
    recordStudyData: function(data) {
        // 获取现有学习数据
        let studyData = JSON.parse(localStorage.getItem('studyData') || '[]');
        
        // 添加新记录
        studyData.push(data);
        
        // 只保留最近100条记录
        if (studyData.length > 100) {
            studyData = studyData.slice(-100);
        }
        
        // 保存到localStorage
        localStorage.setItem('studyData', JSON.stringify(studyData));
    },
    
    // 初始化错题集页面
    initWrongQuestionsPage: function() {
        if (!this.checkLoginStatus()) {
            alert('请先登录查看错题集');
            window.location.href = 'login.html';
            return;
        }
        
        // 这里可以添加错题集页面的初始化逻辑
        console.log('错题集页面初始化');
    },
    
    // 初始化复盘报告页面
    initReviewReportPage: function() {
        if (!this.checkLoginStatus()) {
            alert('请先登录查看复盘报告');
            window.location.href = 'login.html';
            return;
        }
        
        // 这里可以添加复盘报告页面的初始化逻辑
        console.log('复盘报告页面初始化');
    },
    
    // 初始化实操考核页面
    initPracticalExamPage: function() {
        if (!this.checkLoginStatus()) {
            alert('请先登录进行实操考核');
            window.location.href = 'login.html';
            return;
        }
        
        // 这里可以添加实操考核页面的初始化逻辑
        console.log('实操考核页面初始化');
    },
    
    // 初始化个人中心页面
    initUserCenterPage: function() {
        if (!this.checkLoginStatus()) {
            alert('请先登录查看个人中心');
            window.location.href = 'login.html';
            return;
        }
        
        // 这里可以添加个人中心页面的初始化逻辑
        console.log('个人中心页面初始化');
    }
};

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    app.init();
    
    // 添加定时更新，确保数据实时性
    setInterval(() => {
        // 只在需要实时更新的页面上执行
        if (window.location.pathname.endsWith('index.html') || 
            window.location.pathname.endsWith('/') ||
            window.location.pathname.endsWith('progress.html') ||
            window.location.pathname.endsWith('review-report.html') ||
            window.location.pathname.endsWith('user-center.html')) {
            app.updateProgressDisplay();
        }
    }, 10000); // 每10秒更新一次
});