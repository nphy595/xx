// 新能源汽车驱动电机及控制技术题目数据
const questions = [
    {
        id: 1,
        category: 'motor-basics',
        difficulty: 'easy',
        question: '新能源汽车常用的驱动电机类型不包括以下哪种？',
        options: [
            '直流电机',
            '异步电机',
            '永磁同步电机',
            '步进电机'
        ],
        correctAnswer: 3,
        explanation: '新能源汽车常用的驱动电机主要有直流电机、异步电机和永磁同步电机，步进电机一般不用于汽车驱动。'
    },
    {
        id: 2,
        category: 'motor-basics',
        difficulty: 'easy',
        question: '永磁同步电机相比异步电机的主要优势是？',
        options: [
            '成本更低',
            '结构更简单',
            '效率更高',
            '维护更容易'
        ],
        correctAnswer: 2,
        explanation: '永磁同步电机具有更高的效率，这是因为它不需要励磁电流，减少了铜损耗。'
    },
    {
        id: 3,
        category: 'motor-basics',
        difficulty: 'medium',
        question: '电机的额定功率是指？',
        options: [
            '电机能够输出的最大功率',
            '电机在额定条件下长期运行时的输出功率',
            '电机的输入功率',
            '电机的损耗功率'
        ],
        correctAnswer: 1,
        explanation: '额定功率是指电机在额定电压、额定电流等额定条件下长期运行时能够输出的功率。'
    },
    {
        id: 4,
        category: 'motor-control',
        difficulty: 'easy',
        question: '电机控制器的主要功能是？',
        options: [
            '将直流电转换为交流电',
            '控制电机的转速和扭矩',
            '保护电机免受过载',
            '以上都是'
        ],
        correctAnswer: 3,
        explanation: '电机控制器的主要功能包括将直流电转换为交流电、控制电机的转速和扭矩、保护电机免受过载等。'
    },
    {
        id: 5,
        category: 'motor-control',
        difficulty: 'medium',
        question: '矢量控制（FOC）的主要优点是？',
        options: [
            '实现电机的高精度控制',
            '降低系统复杂度',
            '减少传感器使用',
            '降低成本'
        ],
        correctAnswer: 0,
        explanation: '矢量控制（Field Oriented Control）通过将定子电流分解为励磁分量和转矩分量，实现了对电机的高精度控制。'
    },
    {
        id: 6,
        category: 'motor-control',
        difficulty: 'hard',
        question: '在电机控制中，PWM（脉冲宽度调制）的主要作用是？',
        options: [
            '调节输出电压的平均值',
            '提高系统效率',
            '减少谐波分量',
            '以上都是'
        ],
        correctAnswer: 3,
        explanation: 'PWM通过调节脉冲的占空比来调节输出电压的平均值，同时可以提高系统效率和减少谐波分量。'
    },
    {
        id: 7,
        category: 'system-integration',
        difficulty: 'medium',
        question: '新能源汽车动力系统的核心部件不包括？',
        options: [
            '驱动电机',
            '电机控制器',
            '变速箱',
            '动力电池'
        ],
        correctAnswer: 2,
        explanation: '新能源汽车（特别是纯电动汽车）动力系统的核心部件包括驱动电机、电机控制器和动力电池，许多电动车采用单速变速箱或直接驱动，变速箱不是必需的核心部件。'
    },
    {
        id: 8,
        category: 'system-integration',
        difficulty: 'medium',
        question: '电机与整车控制器之间的通信通常采用什么协议？',
        options: [
            'CAN总线',
            'RS232',
            'USB',
            '以太网'
        ],
        correctAnswer: 0,
        explanation: '在汽车电子系统中，CAN总线是最常用的通信协议，具有高可靠性、实时性和抗干扰能力强等优点。'
    },
    {
        id: 9,
        category: 'system-integration',
        difficulty: 'hard',
        question: '电机温度过高时，通常采取的保护措施是？',
        options: [
            '立即停止电机运行',
            '降低电机功率输出',
            '增加冷却系统功率',
            '以上都是'
        ],
        correctAnswer: 3,
        explanation: '电机温度过高时，系统通常会根据温度程度采取不同级别的保护措施，包括降低功率输出、增加冷却和在严重情况下停止运行。'
    },
    {
        id: 10,
        category: 'virtual-simulation',
        difficulty: 'easy',
        question: '在虚拟仿真环境中，电机参数调整的目的是？',
        options: [
            '优化电机性能',
            '适应不同工况',
            '测试系统稳定性',
            '以上都是'
        ],
        correctAnswer: 3,
        explanation: '在虚拟仿真环境中，调整电机参数可以优化性能、适应不同工况并测试系统在各种条件下的稳定性。'
    },
    {
        id: 11,
        category: 'virtual-simulation',
        difficulty: 'medium',
        question: '虚拟仿真软件中，通常用来表示电机效率的指标是？',
        options: [
            '功率因数',
            '效率map图',
            '电压电流比',
            '转速扭矩比'
        ],
        correctAnswer: 1,
        explanation: '效率map图是电机在不同转速和扭矩条件下的效率分布图表，是评估电机性能的重要指标。'
    },
    {
        id: 12,
        category: 'virtual-simulation',
        difficulty: 'hard',
        question: '在仿真环境中，模拟电机故障时，需要观察的关键参数不包括？',
        options: [
            '电流波形',
            '温度变化',
            '噪声水平',
            '电压波动'
        ],
        correctAnswer: 2,
        explanation: '在虚拟仿真环境中，通常可以观察电流波形、温度变化和电压波动等参数来分析电机故障，但噪声水平一般需要实际硬件测试。'
    },
    {
        id: 13,
        category: 'motor-basics',
        difficulty: 'medium',
        question: '电机的额定转速是指？',
        options: [
            '电机的最高转速',
            '电机在额定功率下的转速',
            '电机的最低转速',
            '电机的平均转速'
        ],
        correctAnswer: 1,
        explanation: '额定转速是指电机在额定电压、额定功率条件下的转速。'
    },
    {
        id: 14,
        category: 'motor-control',
        difficulty: 'medium',
        question: '再生制动系统的主要功能是？',
        options: [
            '将动能转化为电能并回收',
            '提高制动效率',
            '减少刹车片磨损',
            '以上都是'
        ],
        correctAnswer: 3,
        explanation: '再生制动系统可以将车辆的动能转化为电能并回收存储到电池中，同时提高制动效率和减少刹车片磨损。'
    },
    {
        id: 15,
        category: 'system-integration',
        difficulty: 'medium',
        question: '电机控制器的冷却方式通常不包括？',
        options: [
            '风冷',
            '水冷',
            '油冷',
            '自然冷却'
        ],
        correctAnswer: 2,
        explanation: '电机控制器常用的冷却方式包括风冷、水冷和自然冷却，油冷一般用于大型电机或特殊应用场景。'
    },
    {
        id: 16,
        category: 'motor-basics',
        difficulty: 'hard',
        question: 'IP67防护等级表示电机具有？',
        options: [
            '完全防尘和短时间浸水能力',
            '防尘和防溅水能力',
            '防尘和防喷水能力',
            '防尘和防海浪能力'
        ],
        correctAnswer: 0,
        explanation: 'IP67防护等级中的6表示完全防尘，7表示在规定压力下短时间浸入水中不会损坏。'
    },
    {
        id: 17,
        category: 'motor-control',
        difficulty: 'hard',
        question: '电机控制中的PID控制器参数P、I、D分别影响系统的？',
        options: [
            '响应速度、稳态精度、稳定性',
            '稳态精度、响应速度、稳定性',
            '稳定性、响应速度、稳态精度',
            '响应速度、稳定性、稳态精度'
        ],
        correctAnswer: 0,
        explanation: 'PID控制器中，比例(P)参数影响系统的响应速度，积分(I)参数影响稳态精度，微分(D)参数影响系统的稳定性。'
    },
    {
        id: 18,
        category: 'virtual-simulation',
        difficulty: 'easy',
        question: '虚拟仿真的主要优势不包括？',
        options: [
            '降低测试成本',
            '缩短开发周期',
            '完全替代实物测试',
            '安全无风险'
        ],
        correctAnswer: 2,
        explanation: '虚拟仿真可以降低测试成本、缩短开发周期并提供安全的测试环境，但不能完全替代实物测试。'
    },
    {
        id: 19,
        category: 'system-integration',
        difficulty: 'easy',
        question: '电机与减速器连接的主要目的是？',
        options: [
            '增加扭矩',
            '提高转速',
            '降低成本',
            '简化结构'
        ],
        correctAnswer: 0,
        explanation: '减速器的主要作用是降低转速并增加扭矩，使电机能够输出足够的驱动力。'
    },
    {
        id: 20,
        category: 'motor-basics',
        difficulty: 'medium',
        question: '电机的转矩常数(Kt)表示？',
        options: [
            '单位电流产生的转矩',
            '单位电压产生的转速',
            '单位功率产生的转矩',
            '单位转速产生的电压'
        ],
        correctAnswer: 0,
        explanation: '转矩常数(Kt)是指电机在单位电流下能够产生的转矩，是衡量电机性能的重要参数。'
    }
];