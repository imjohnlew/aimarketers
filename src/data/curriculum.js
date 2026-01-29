
export const curriculum = [
  {
    id: 'module-1',
    title: 'Unit 1: Getting the Client',
    description: 'Master the art of outreach, proposals, and making a great first impression.',
    icon: 'Send',
    lessons: [
      {
        id: '1-1',
        title: 'Cold DM Strategy',
        type: 'chat',
        scenarioId: 'outreach-1'
      },
      {
        id: '1-3',
        title: 'Job Spotter: Real vs Scam',
        type: 'scanner',
        jobs: [
          {
            id: 1,
            title: 'Need Expert Web Developer for 5 Minute Job - $5000',
            budget: '$5000 Phone Verify',
            time: '2m ago',
            clientLocation: 'Unknown',
            verified: false,
            rating: 0,
            spent: '$0',
            description: "I need a rockstar to fix my site. Easy job. Must contact me on Telegram @scammy immediately. Huge budget for right person.",
            isGood: false,
            reason: "SCAM ALERT! They are asking to go off-platform (Telegram) and the budget is unrealistically high for a '5 minute job'. 0% hire rate is also a red flag."
          },
          {
            id: 2,
            title: 'React.js Developer for Ongoing E-commerce Project',
            budget: '$30 - $50/hr',
            time: '4h ago',
            clientLocation: 'United States',
            verified: true,
            rating: 4.9,
            spent: '$120k+',
            description: "We are looking for an experienced React dev to help build features for our Shopify store. Must have experience with Redux and API integration. Long term potential.",
            isGood: true,
            reason: "This is a great lead. Payment verified, high total spent ($120k+), specific technical requirements, and reasonable rate."
          },
          {
            id: 3,
            title: 'Type PDF to Word - Easy Job',
            budget: '$3000',
            time: '12m ago',
            clientLocation: 'India',
            verified: false,
            rating: 0,
            spent: '$0',
            description: "Simple typing job. Students welcome. Need security deposit for insurance fee.",
            isGood: false,
            reason: "CLASSIC SCAM. Never pay a 'security deposit' to get a job. 'Type PDF to Word' with high budget is almost always a scam."
          }
        ]
      },
      {
        id: '1-2',
        title: 'The Upwork Proposal',
        type: 'quiz',
        questions: [
          {
            id: 'q1',
            type: 'choice',
            question: 'Which opening sentence is best for an Upwork proposal?',
            options: [
              { text: 'Dear Hiring Manager, I am writing to apply...', correct: false, feedback: 'Too formal and robotic. Looks like a template.' },
              { text: 'Hi! I saw you need a React developer. I built a similar site last week:', correct: true, feedback: 'Excellent. Immediate relevance and proof.' },
              { text: 'I have 10 years experience and I am hard working.', correct: false, feedback: 'Focus on THEM, not YOU.' }
            ]
          },
          {
            id: 'q2',
            type: 'choice',
            question: 'The client asks "Do you have experience with Shopify?" What is the best reply?',
            options: [
              { text: 'Yes, I do.', correct: false, feedback: 'Too short. Prove it.' },
              { text: 'I have built 5 Shopify stores. Here is a link to the one that sells coffee...', correct: true, feedback: 'Perfect. Claim + Evidence.' },
              { text: 'No, but I can learn fast.', correct: false, feedback: 'Honest, but weak. Better to highlight related skills.' }
            ]
          },
          {
            id: 'q3',
            type: 'choice',
            question: 'What is the goal of the first sentence of your cover letter?',
            options: [
              { text: 'To introduce yourself completely.', correct: false, feedback: 'No, they dont care about you yet.' },
              { text: 'To ask for the job.', correct: false, feedback: 'Too desperate.' },
              { text: 'To prove you read their job post.', correct: true, feedback: 'Yes. Mention a specific detail from their post.' }
            ]
          },
          {
            id: 'q4',
            type: 'choice',
            question: 'A job post has 50+ proposals. What should you do?',
            options: [
              { text: 'Give up, it is too crowded.', correct: false, feedback: 'Most proposals are spam. You can still win.' },
              { text: 'Copy paste your best template to be fast.', correct: false, feedback: 'Speed matters, but quality matters more.' },
              { text: 'Apply anyway with a highly custom first line.', correct: true, feedback: 'Standing out is easier than you think.' }
            ]
          },
          {
            id: 'q5',
            type: 'choice',
            question: 'The client asks for a "Rockstar Ninja". This is usually a sign of:',
            options: [
              { text: 'A cool, modern company.', correct: false, feedback: 'Rarely.' },
              { text: 'A high-stress, low-pay environment.', correct: true, feedback: 'Red flag. They expect magic for cheap.' },
              { text: 'A music industry job.', correct: false, feedback: 'No.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'module-2',
    title: 'Unit 2: The Interview',
    description: 'Survive the Zoom call. Small talk, confidence, and closing the deal.',
    icon: 'Video',
    lessons: [
      { id: '2-1', title: 'Small Talk Mastery', type: 'chat', scenarioId: 'small-talk-1' },
      { id: '2-2', title: 'Handling "Tell me about yourself"', type: 'chat', scenarioId: 'interview-intro' },
      {
        id: '2-3',
        title: 'Zoom Etiquette Quiz',
        type: 'quiz',
        questions: [
          {
            id: 'iq1',
            type: 'choice',
            question: 'What is the most important technical check before a call?',
            options: [
              { text: 'Checking your hair.', correct: false, feedback: 'Important, but not #1.' },
              { text: 'Testing your microphone and internet.', correct: true, feedback: 'Audio issues kill deals instantly.' },
              { text: 'Cleaning your entire room.', correct: false, feedback: 'Just clean what is visible on camera.' }
            ]
          },
          {
            id: 'iq2',
            type: 'choice',
            question: 'Where should you look while speaking?',
            options: [
              { text: 'At the clients eyes on the screen.', correct: false, feedback: 'Natural, but looks like you are looking down.' },
              { text: 'At your own reflection.', correct: false, feedback: 'Distracting.' },
              { text: 'Directly at the camera lens.', correct: true, feedback: 'This simulates eye contact for the other person.' }
            ]
          },
          {
            id: 'iq3',
            type: 'choice',
            question: 'The client is 5 minutes late. What do you do?',
            options: [
              { text: 'Leave the meeting immediately.', correct: false, feedback: 'Too impatient.' },
              { text: 'Wait 10-15 mins, then send a polite message.', correct: true, feedback: 'Professional standard.' },
              { text: 'Start spamming them on WhatsApp.', correct: false, feedback: 'Too aggressive.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'module-3',
    title: 'Unit 3: Negotiation & Money',
    description: 'Stop undercharging. Learn to discuss budget and get paid what you are worth.',
    icon: 'DollarSign',
    lessons: [
      { id: '3-1', title: 'The "You are too expensive" Trap', type: 'chat', scenarioId: 'price-objection' },
      {
        id: '3-2', title: 'Asking for a Deposit', type: 'quiz',
        questions: [
          {
            id: 'dep1',
            type: 'choice',
            question: 'When should you ask for a deposit?',
            options: [
              { text: 'Never, it scares clients.', correct: false, feedback: 'Wrong. Professionals ask for deposits.' },
              { text: 'Before starting any work.', correct: true, feedback: 'Correct. Usually 50% upfront.' },
              { text: 'After I finish the first draft.', correct: false, feedback: 'Too risky. You might work for free.' }
            ]
          },
          {
            id: 'dep2',
            type: 'choice',
            question: 'A client says "I dont pay deposits". What do you do?',
            options: [
              { text: 'Say "Okay fine" and start working.', correct: false, feedback: 'Dangerous. You have no leverage.' },
              { text: 'Politely explain that you schedule time only after deposit to ensure quality.', correct: true, feedback: 'Frame it as a benefit to THEM (guaranteed schedule).' },
              { text: 'Get angry and block them.', correct: false, feedback: 'Unprofessional.' }
            ]
          },
          {
            id: 'dep3',
            type: 'choice',
            question: 'What is a typical deposit amount for freelancers?',
            options: [
              { text: '10%', correct: false, feedback: 'Too low.' },
              { text: '50%', correct: true, feedback: 'Standard industry practice.' },
              { text: '100%', correct: false, feedback: 'Aggressive for new clients, but okay for small tasks.' }
            ]
          },
          {
            id: 'dep4',
            type: 'choice',
            question: 'The client asks to pay via PayPal "Friends and Family".',
            options: [
              { text: 'Accept it to save fees.', correct: false, feedback: 'No protection. High risk of scam.' },
              { text: 'Refuse. Use an invoice/contract method.', correct: true, feedback: 'Always keep it professional and traceable.' },
              { text: 'Suggest crypto instead.', correct: false, feedback: 'Depends, but generally less professional for first corporate clients.' }
            ]
          },
          {
            id: 'dep5',
            type: 'choice',
            question: 'Scope Creep: The client adds "just one more small thing" 5 times.',
            options: [
              { text: 'Do it for free to be nice.', correct: false, feedback: 'You are teaching them to abuse you.' },
              { text: 'Say "Sure! That will be an extra $50. Shall I add it to the final invoice?"', correct: true, feedback: 'Polite but firm boundaries.' },
              { text: 'Ignore the request.', correct: false, feedback: 'Passive aggressive.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'module-4',
    title: 'Unit 4: Crisis Management',
    description: 'You made a mistake. How to fix it without losing the client.',
    icon: 'AlertTriangle',
    lessons: [
      { id: '4-1', title: 'The Missed Deadline', type: 'chat', scenarioId: 'missed-deadline' },
      {
        id: '4-2',
        title: 'Damage Control Quiz',
        type: 'quiz',
        questions: [
          {
            id: 'cq1',
            type: 'choice',
            question: 'The client hates your first draft. They say "This is garbage".',
            options: [
              { text: 'Argue that you followed instructions.', correct: false, feedback: 'Defensive.' },
              { text: 'Apologize, ask specifically what they dislike, and offer a revision call.', correct: true, feedback: 'Turn the conflict into collaboration.' },
              { text: 'Ghost them.', correct: false, feedback: 'Career over.' }
            ]
          },
          {
            id: 'cq2',
            type: 'choice',
            question: 'You accidentally deleted the project files.',
            options: [
              { text: 'Tell the client your computer exploded.', correct: false, feedback: 'Lies catch up to you.' },
              { text: 'Admit the mistake immediately and offer a full refund + extra credit.', correct: true, feedback: 'Painful, but saves your reputation.' },
              { text: 'Send a corrupt file and pretend it works.', correct: false, feedback: 'They will find out.' }
            ]
          },
          {
            id: 'cq3',
            type: 'choice',
            question: 'A client is abusive and insults you personally.',
            options: [
              { text: 'Insult them back.', correct: false, feedback: 'Never wrestle with a pig.' },
              { text: 'Apologize for everything.', correct: false, feedback: 'Do not be a doormat.' },
              { text: 'Professionally end the contract and fire the client.', correct: true, feedback: 'Protect your mental health.' }
            ]
          }
        ]
      }
    ]
  }
];

export const scenarios = {
  // --- MODULE 1: OUTREACH ---
  'outreach-1': {
    title: { en: 'Winning the First Reply', cn: '赢得回复', vn: 'Giành được phản hồi đầu tiên', ms: 'Memenangi Balasan Pertama' },
    clientName: 'Sarah (Marketing)',
    clientRole: { en: 'Potential Client', cn: '潜在客户', vn: 'Khách hàng tiềm năng', ms: 'Klien Berpotensi' },
    location: { en: 'LinkedIn DM', cn: '领英私信', vn: 'Tin nhắn LinkedIn', ms: 'Mesej LinkedIn' },
    context: {
      en: "You look for a video editing gig. You found Sarah on LinkedIn. Send her a DM.",
      cn: "你在找视频剪辑的活。你在领英找到了Sarah。发私信给她申请。",
      vn: "Bạn đang tìm công việc chỉnh sửa video. Bạn tìm thấy Sarah trên LinkedIn. Hãy gửi tin nhắn cho cô ấy.",
      ms: "Anda sedang mencari kerja penyuntingan video. Anda menjumpai Sarah di LinkedIn. Hantar DM kepadanya."
    },
    vocab: [
      { en: "Portfolio", cn: "作品集", vn: "Hồ sơ năng lực", ms: "Portfolio" },
      { en: "Relevant", cn: "相关的", vn: "Liên quan", ms: "Berkaitan" },
      { en: "Flat fee", cn: "一口价", vn: "Phí trọn gói", ms: "Bayaran tetap" }
    ],
    initialMessage: {
      en: "Hi there, thanks for connecting. I see you're an editor?",
      cn: "你好，谢谢连接。我看你是做剪辑的？",
      vn: "Chào bạn, cảm ơn đã kết nối. Tôi thấy bạn làm nghề chỉnh sửa video phải không?",
      ms: "Hai, terima kasih kerana berhubung. Saya lihat anda seorang penyunting?"
    },
    steps: [
      {
        id: 'start',
        options: [
          {
            text: "Hello Sir/Madam. Yes I need job.",
            translation: { cn: "你好先生/女士。我需要工作。", vn: "Chào Ông/Bà. Vâng, tôi cần việc làm.", ms: "Helo Tuan/Puan. Ya saya perlukan kerja." },
            feedback: { en: "Too generic and desperate.", cn: "太通用且显得绝望。", vn: "Quá chung chung và có vẻ tuyệt vọng.", ms: "Terlalu umum dan nampak terdesak." },
            score: 2, next: 'fail_generic'
          },
          {
            text: "Hi Sarah! Yes, I specialize in high-retention Shorts. I saw your post hiring.",
            translation: { cn: "嗨Sarah！是的，我专攻高留存率的短视频。看到你在招人。", vn: "Chào Sarah! Tôi chuyên về video ngắn giữ chân người xem cao. Tôi thấy bài đăng tuyển dụng của bạn.", ms: "Hai Sarah! Ya, saya pakar dalam video pendek 'Shorts'. Saya melihat iklan kerja anda." },
            feedback: { en: "Strong. Specific and personal.", cn: "很棒。具体且个性化。", vn: "Tuyệt vời. Cụ thể và cá nhân hóa.", ms: "Kuat. Spesifik dan peribadi." },
            score: 10, next: 'portfolio'
          },
          {
            text: "I am a video editor. Here is my portfolio.",
            translation: { cn: "我是视频剪辑师。这是我的作品集。", vn: "Tôi là biên tập video. Đây là hồ sơ của tôi.", ms: "Saya penyunting video. Ini portfolio saya." },
            feedback: { en: "A bit robotic, but acceptable.", cn: "有点机器人，但可接受。", vn: "Hơi máy móc, nhưng chấp nhận được.", ms: "Agak robotik, tapi boleh diterima." },
            score: 5, next: 'portfolio'
          }
        ]
      },
      {
        id: 'portfolio',
        message: { en: "We need someone for TikTok. Do you have examples?", cn: "我们需要TikTok运营。你有案例吗？", vn: "Chúng tôi cần người làm TikTok. Bạn có ví dụ nào không?", ms: "Kami memerlukan seseorang untuk TikTok. Adakah anda mempunyai contoh?" },
        options: [
          {
            text: "Check my bio.",
            translation: { cn: "看我主页。", vn: "Xem trang cá nhân của tôi.", ms: "Lihat bio saya." },
            feedback: { en: "Too lazy.", cn: "太懒了。", vn: "Quá lười biếng.", ms: "Terlalu malas." },
            score: 3, next: 'fail_lazy'
          },
          {
            text: "Here are 3 links to videos with 100k+ views I edited...",
            translation: { cn: "这是我剪辑的3个10万播放的视频...", vn: "Đây là 3 liên kết video hơn 100k view tôi đã sửa...", ms: "Ini 3 pautan video dengan 100k+ tontonan yang saya sunting..." },
            feedback: { en: "Perfect proof.", cn: "完美的证据。", vn: "Bằng chứng hoàn hảo.", ms: "Bukti yang sempurna." },
            score: 10, next: 'rate_pivot'
          }
        ]
      },
      {
        id: 'rate_pivot',
        message: { en: "Impressive numbers. What is your rate per video?", cn: "数据不错。你剪一个视频多少钱？", vn: "Số liệu ấn tượng đấy. Giá mỗi video của bạn là bao nhiêu?", ms: "Nombor yang mengagumkan. Berapa kadar anda untuk satu video?" },
        options: [
          {
            text: "$50 per video.",
            translation: { cn: "50美元一个。", vn: "$50 mỗi video.", ms: "$50 setiap video." },
            feedback: { en: "You are now a commodity. They will price shop you.", cn: "你成了商品。他们会比价。", vn: "Bạn giờ là hàng hóa. Họ sẽ so sánh giá.", ms: "Anda kini komoditi. Mereka akan bandingkan harga." },
            score: 4, next: 'fail_lowball'
          },
          {
            text: "It depends on scope. Are you free for a 10-min chat to see if we're a good fit?",
            translation: { cn: "看具体需求。你有空聊10分钟看看我们要不要合作吗？", vn: "Tùy thuộc vào phạm vi. Bạn có rảnh 10 phút để trao đổi xem chúng ta có hợp không?", ms: "Ia bergantung pada skop. Adakah anda lapang untuk bincang 10 minit untuk lihat kesesuaian?" },
            feedback: { en: "Perfect pivot to a call. Don't quote price over text.", cn: "完美的转向通话。不要在文字里报价。", vn: "Chuyển hướng sang cuộc gọi hoàn hảo. Đừng báo giá qua tin nhắn.", ms: "Peralihan sempurna ke panggilan. Jangan sebut harga dalam teks." },
            score: 10, next: 'success'
          },
          {
            text: "I can beat your current editor's price.",
            translation: { cn: "我能比你现在的剪辑师更便宜。", vn: "Tôi có thể rẻ hơn người chỉnh sửa hiện tại của bạn.", ms: "Saya boleh tawarkan harga lebih rendah dari penyunting semasa anda." },
            feedback: { en: "Desperate. You attract bad clients.", cn: "绝望。你会招来烂客户。", vn: "Tuyệt vọng. Bạn sẽ thu hút khách hàng tồi.", ms: "Terdesak. Anda menarik klien yang teruk." },
            score: 1, next: 'fail_desperate'
          }
        ]
      },
      { id: 'success', message: { en: "Sounds fair. I'm free Tuesday at 10am.", cn: "听起来不错。我周二上午10点有空。", vn: "Nghe hợp lý. Tôi rảnh thứ Ba lúc 10 giờ sáng.", ms: "Bunyi adil. Saya lapang Selasa pukul 10 pagi." }, conclusion: { en: "You got the call!", cn: "你拿到了电话会议！", vn: "Bạn đã có cuộc gọi!", ms: "Anda dapat panggilan itu!" }, isEnd: true },
      { id: 'fail_generic', isFailure: true, message: { en: "We need someone more specific.", cn: "我们需要更专业的人。", vn: "Chúng tôi cần người cụ thể hơn.", ms: "Kami memerlukan seseorang yang lebih spesifik." }, conclusion: { en: "Don't be a robot.", cn: "别做机器人。", vn: "Đừng làm robot.", ms: "Jangan jadi robot." }, isEnd: true },
      { id: 'fail_lazy', isFailure: true, message: { en: "I don't have time to look. Pass.", cn: "我没时间找。算了。", vn: "Tôi không có thời gian xem. Bỏ qua.", ms: "Saya tiada masa untuk melihat. Pas." }, conclusion: { en: "Make it easy for them.", cn: "给客户方便。", vn: "Hãy tạo sự thuận tiện cho họ.", ms: "Mudahkan urusan mereka." }, isEnd: true },
      { id: 'fail_lowball', isFailure: true, message: { en: "We found someone cheaper. Thanks.", cn: "我们找到了更便宜的。谢谢。", vn: "Chúng tôi tìm được người rẻ hơn. Cảm ơn.", ms: "Kami jumpa yang lebih murah. Terima kasih." }, conclusion: { en: "Competing on price is a race to the bottom.", cn: "拼价格是恶性竞争。", vn: "Cạnh tranh về giá là con đường cùng.", ms: "Bersaing harga adalah jalan buntu." }, isEnd: true },
      { id: 'fail_desperate', isFailure: true, message: { en: "Unprofessional. No thanks.", cn: "不专业。不用了。", vn: "Thiếu chuyên nghiệp. Không cảm ơn.", ms: "Tidak profesional. Tidak mengapa." }, conclusion: { en: "Value yourself first.", cn: "先尊重自己。", vn: "Hãy trân trọng bản thân trước.", ms: "Hargai diri anda dahulu." }, isEnd: true }
    ]
  },

  // --- MODULE 2: INTERVIEW ---
  'small-talk-1': {
    title: 'The First 2 Minutes (前两分钟)',
    clientName: 'Mike (CEO)',
    clientRole: 'Client',
    location: 'Zoom Call',
    context: {
      en: "You just joined the Zoom call. Mike is connecting audio. Break the ice.",
      cn: "你刚加入Zoom会议。Mike正在连接音频。打破僵局。"
    },
    initialMessage: {
      en: "Hey! Can you hear me? Sorry I'm a minute late, traffic was crazy.",
      cn: "嘿！听得到吗？抱歉晚了一分钟，交通太堵了。"
    },
    vocab: [
      { en: "No worries", cn: "没关系 (地道)" },
      { en: "Where are you based?", cn: "你在哪个城市？" }
    ],
    steps: [
      {
        id: 'start',
        options: [
          {
            text: "I am ready to start interview.",
            translation: "我准备好面试了。",
            feedback: { en: "Too rigid. Be human first.", cn: "太生硬了。先像个人一样交流。" },
            score: 4, next: 'business_only'
          },
          {
            text: "No worries at all, Mike. Hope you're having a good morning!",
            translation: "完全没关系Mike。希望你早上过得愉快！",
            feedback: { en: "Warm and professional.", cn: "温暖且专业。" },
            score: 10, next: 'location'
          }
        ]
      },
      {
        id: 'location',
        message: { en: "Thanks. Yeah, just busy. Where are you calling from today?", cn: "谢谢。是很忙。你今天在哪里接入？" },
        options: [
          { text: "Vietnam.", translation: "越南。", feedback: { en: "Too short. Kills the conversation.", cn: "太短了。把天聊死了。" }, score: 5, next: 'end_dry' },
          { text: "I'm in Ho Chi Minh City. It's evening here, but I love the energy. How about you?", translation: "我在胡志明市。这儿是晚上了，但我喜欢这里的活力。你呢？", feedback: { en: "Great interaction. Reciprocating questions builds rapport.", cn: "很好的互动。反问对方能建立关系。" }, score: 10, next: 'success' }
        ]
      },
      { id: 'success', message: { en: "I'm in New York. Cool, let's dive in.", cn: "我在纽约。酷，我们开始吧。" }, conclusion: { en: "Rapport established!", cn: "关系建立！" }, isEnd: true },
      { id: 'business_only', message: { en: "Uh, okay. Let's look at the project.", cn: "额，好吧。看项目。" }, conclusion: { en: "You missed a chance to connect.", cn: "你错过了建立联系的机会。" }, isEnd: true }
    ]
  },

  // --- MODULE 3: NEGOTIATION ---
  'price-objection': {
    title: { en: 'The "Too Expensive" Trap', cn: '嫌贵陷阱', vn: 'Bẫy "Quá đắt"', ms: 'Perangkap "Terlalu Mahal"' },
    clientName: 'David (Founder)',
    clientRole: { en: 'Client', cn: '客户', vn: 'Khách hàng', ms: 'Klien' },
    location: { en: 'Email / Chat', cn: '邮件 / 聊天', vn: 'Email / Trò chuyện', ms: 'Emel / Sembang' },
    context: {
      en: "You quoted $1000. David replies saying it's over budget.",
      cn: "你报价1000美元。David回复说超出了预算。",
      vn: "Bạn đã báo giá $1000. David trả lời rằng nó vượt quá ngân sách.",
      ms: "Anda tawarkan harga $1000. David membalas ia melebihi bajet."
    },
    vocab: [
      { en: "Steep", cn: "极高的/过分的", vn: "Quá cao (giá)", ms: "Terlalu tinggi (harga)" },
      { en: "Scope", cn: "范围", vn: "Phạm vi công việc", ms: "Skop kerja" },
      { en: "Net 45", cn: "45天账期", vn: "Thanh toán sau 45 ngày", ms: "Bayaran selepas 45 hari" }
    ],
    initialMessage: {
      en: "I really like your work, but $1000 is steep. We were thinking around $500.",
      cn: "我很喜欢你的作品，但1000太贵了。我们原本想的是500左右。",
      vn: "Tôi rất thích công việc của bạn, nhưng $1000 là quá cao. Chúng tôi đang nghĩ khoảng $500.",
      ms: "Saya suka kerja anda, tapi $1000 terlalu tinggi. Kami fikir dalam lingkungan $500."
    },
    steps: [
      {
        id: 'start',
        options: [
          {
            text: "Okay $500 is fine.",
            translation: { cn: "好的，500也行。", vn: "Được rồi, $500 cũng được.", ms: "Okay $500 pun boleh." },
            feedback: { en: "You lost all respect. Never cut price by 50% instantly.", cn: "你失去了尊严。永远不要瞬间降价50%。", vn: "Bạn mất hết sự tôn trọng. Đừng bao giờ giảm giá 50% ngay lập tức.", ms: "Anda hilang hormat. Jangan potong harga 50% serta-merta." },
            score: 1, next: 'fail_weak'
          },
          {
            text: "I understand. However, for $500, I can effectively do half the scope. We could remove the animations?",
            translation: { cn: "我理解。不过500的话，我只能做一半的工作量。我们可以去掉动画部分？", vn: "Tôi hiểu. Tuy nhiên với $500, tôi chỉ có thể làm một nửa phạm vi công việc. Chúng ta bỏ phần hiệu ứng động nhé?", ms: "Saya faham. Namun, untuk $500, saya hanya boleh buat separuh skop kerja. Kita buang animasi?" },
            feedback: { en: "Masterful. You held your rate, but reduced scope. Fair trade.", cn: "大师级。你坚持了单价，但减少了工作量。公平交易。", vn: "Tuyệt vời. Bạn giữ được mức giá nhưng giảm phạm vi. Trao đổi công bằng.", ms: "Hebat. Anda kekalkan kadar, tapi kurangkan skop. Pertukaran adil." },
            score: 10, next: 'negotiation_squeeze'
          },
          {
            text: "My quality is the best, trust me.",
            translation: { cn: "我的质量最好，信我。", vn: "Chất lượng của tôi là tốt nhất, tin tôi đi.", ms: "Kualiti saya terbaik, percayalah." },
            feedback: { en: "Arrogant without providing a solution.", cn: "傲慢且没提供解决方案。", vn: "Kiêu ngạo mà không đưa ra giải pháp.", ms: "Sombong tanpa berikan penyelesaian." },
            score: 3, next: 'fail_pushy'
          }
        ]
      },
      {
        id: 'negotiation_squeeze',
        message: {
          en: "That makes sense. But the animation is key intro. Can we do $600 including it?",
          cn: "有道理。但动画是关键开头。能600包含它吗？",
          vn: "Có lý. Nhưng hoạt hình mở đầu rất quan trọng. $600 bao gồm nó được không?",
          ms: "Masuk akal. Tapi animasi adalah intro penting. Boleh buat $600 termasuk animasi?"
        },
        options: [
          {
            text: "Okay deal.",
            translation: { cn: "好的成交。", vn: "Được chốt nhé.", ms: "Okay setuju." },
            feedback: { en: "You just did free work. Stand your ground.", cn: "你刚做了免费劳动。坚持立场。", vn: "Bạn vừa làm miễn phí đó. Hãy giữ vững lập trường.", ms: "Anda baru sahaja buat kerja percuma. Bertegaslah." },
            score: 4, next: 'fail_weak'
          },
          {
            text: "How about a simpler 5s intro? Keeps the impact, fits the $600 budget.",
            translation: { cn: "做一个简单的5秒开头如何？保持冲击力，符合600预算。", vn: "Kiểu mở đầu 5 giây đơn giản hơn thì sao? Vẫn ấn tượng, phù hợp ngân sách $600.", ms: "Macam mana dengan intro 5s ringkas? Kekal impak, sesuai bajet $600." },
            feedback: { en: "Excellent compromise. Creative problem solving.", cn: "极好的折衷方案。创造性解决问题。", vn: "Thỏa hiệp xuất sắc. Giải quyết vấn đề sáng tạo.", ms: "Kompromi cemerlang. Penyelesaian masalah kreatif." },
            score: 10, next: 'payment_terms'
          }
        ]
      },
      {
        id: 'payment_terms',
        message: {
          en: "Deal. Send the invoice. We pay Net 45 days.",
          cn: "成交。发发票。我们需要45天账期。",
          vn: "Chốt. Gửi hóa đơn đi. Chúng tôi thanh toán sau 45 ngày.",
          ms: "Setuju. Hantar invois. Kami bayar Net 45 hari."
        },
        options: [
          {
            text: "Sure, sending now.",
            translation: { cn: "好的，马上发。", vn: "Vâng, gửi ngay đây.", ms: "Baik, hantar sekarang." },
            feedback: { en: "Risky cash flow. Small projects need deposit.", cn: "现金流风险。小项目需要定金。", vn: "Rủi ro dòng tiền. Dự án nhỏ cần đặt cọc.", ms: "Risiko aliran tunai. Projek kecil perlu deposit." },
            score: 5, next: 'fail_cashflow'
          },
          {
            text: "For projects under $1k, I require 50% upfront to start. I can invoice the rest on delivery.",
            translation: { cn: "1千以下的单子，我需要50%定金开始。剩下的交付时结。", vn: "Với dự án dưới $1k, tôi cần 50% cọc để bắt đầu. Phần còn lại thanh toán khi bàn giao.", ms: "Untuk projek bawah $1k, saya perlukan 50% pendahuluan. Bakinya bila siap." },
            feedback: { en: "Perfect. Protect your downside.", cn: "完美。保护你的底线。", vn: "Hoàn hảo. Bảo vệ quyền lợi của bạn.", ms: "Sempurna. Lindungi hak anda." },
            score: 10, next: 'success'
          }
        ]
      },
      { id: 'success', message: { en: "Fair enough. Send the invoice.", cn: "很公平。发发票吧。", vn: "Công bằng thôi. Gửi hóa đơn đi.", ms: "Adil. Hantar invois." }, conclusion: { en: "Negotiation Mastered!", cn: "谈判大师！", vn: "Thương lượng thành công!", ms: "Rundingan Berjaya!" }, isEnd: true },
      { id: 'fail_weak', isFailure: true, message: { en: "Great, I'll send the contract for $500.", cn: "好，我发500的合同。", vn: "Tuyệt, tôi gửi hợp đồng $500.", ms: "Baik, saya hantar kontrak $500." }, conclusion: { en: "You work twice as hard for half the money now.", cn: "你现在得干双倍活，拿一半钱。", vn: "Bạn làm việc gấp đôi với nửa số tiền.", ms: "Anda kerja dua kali ganda untuk separuh bayaran." }, isEnd: true },
      { id: 'fail_pushy', isFailure: true, message: { en: "We'll find someone else.", cn: "我们会找别人。", vn: "Chúng tôi sẽ tìm người khác.", ms: "Kami akan cari orang lain." }, conclusion: { en: "Confidence is good, arrogance loses deals.", cn: "自信是好的，傲慢会丢单。", vn: "Tự tin là tốt, kiêu ngạo mất khách.", ms: "Yakin itu bagus, sombong hilang bisnes." }, isEnd: true },
      { id: 'fail_cashflow', isFailure: true, message: { en: "Received.", cn: "收到了。", vn: "Đã nhận.", ms: "Diterima." }, conclusion: { en: "You wait 2 months to get paid. Stressful.", cn: "你得等2个月才拿到钱。压力山大。", vn: "Bạn đợi 2 tháng mới được trả tiền. Rất áp lực.", ms: "Anda tunggu 2 bulan untuk bayaran. Tertekan." }, isEnd: true }
    ]
  },

  // --- MODULE 4: CRISIS ---
  'missed-deadline': {
    title: 'The Missed Deadline (错过死线)',
    clientName: 'Jessica (Project Manager)',
    clientRole: 'Manager',
    location: 'Slack',
    context: {
      en: "The project is due TODAY. You are only 50% done because you got sick.",
      cn: "项目今天截止。因为生病，你只做了50%。"
    },
    initialMessage: {
      en: "Hey, are we still on track to receive the files by 5 PM?",
      cn: "嘿，我们在今天下午5点能如期收到文件吗？"
    },
    steps: [
      {
        id: 'start',
        options: [
          {
            text: "Yes, don't worry.",
            translation: "是的，别担心。",
            feedback: { en: "Lying is the worst sin. You will miss it and they will fire you.", cn: "撒谎是最大的罪过。你会违约，然后被解雇。" },
            score: 0, next: 'fail_fire'
          },
          {
            text: "Sorry, I was sick.",
            translation: "抱歉，我病了。",
            feedback: { en: "An excuse without a plan. Unprofessional.", cn: "只有借口没有计划。不专业。" },
            score: 3, next: 'fail_unpro'
          },
          {
            text: "Hi Jessica. I'm afraid I've hit a delay due to a health issue. I have 50% ready now. I can send that for review, and have the rest by tomorrow morning. Will that work?",
            translation: "Jessica好。恐怕因为健康问题由于，我只有50%完成了。我可以现在发给你看，剩下的明早给。行吗？",
            feedback: { en: "Perfect crisis management. Early warning + Plan B.", cn: "完美的危机公关。提前预警 + 备选方案。" },
            score: 10, next: 'success'
          }
        ]
      },
      { id: 'success', message: { en: "Thanks for the heads up. Send what you have now.", cn: "谢谢告知。先把有的发来吧。" }, conclusion: { en: "Trust maintained.", cn: "信任维持住了。" }, isEnd: true },
      { id: 'fail_fire', message: { en: "Where are the files?? It's 5:30.", cn: "文件呢？？已经5点半了。" }, conclusion: { en: "Ghosting clients is career suicide.", cn: "玩消失就是职业自杀。" }, isEnd: true }
    ]
  }
};
