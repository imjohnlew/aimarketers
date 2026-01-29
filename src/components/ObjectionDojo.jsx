import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Sword, Heart, Zap, RefreshCw, Trophy, Skull, Globe } from 'lucide-react';
import confetti from 'canvas-confetti';

const ObjectionDojo = () => {
    // --- GAME STATE ---
    const [gameState, setGameState] = useState('start'); // start, playing, won, lost
    const [playerHp, setPlayerHp] = useState(100);
    const [clientHp, setClientHp] = useState(100);
    const [currentRound, setCurrentRound] = useState(0);
    const [feedback, setFeedback] = useState(null); // { type: 'hit' | 'miss', msg: string }
    const [lang, setLang] = useState('vn'); // vn, cn, ms, en

    // Helper to get translation
    const getTrans = (obj) => {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        return obj[lang] || obj['ms'] || obj['cn'] || obj['en'];
    };

    // --- DATA: BOSS MOVES (With Translations) ---
    const rounds = [
        {
            id: 1,
            clientMove: { en: "Heavy Strike", cn: "重击", vn: "Đòn đánh mạnh", ms: "Serangan Kuat" },
            clientSays: {
                en: "I can get this done for $5 on Fiverr. Why should I pay you $500?",
                cn: "我在Fiverr上花5块钱就能搞定。凭什么给你500？",
                vn: "Tôi có thể làm cái này với giá $5 trên Fiverr. Tại sao tôi phải trả bạn $500?",
                ms: "Saya boleh dapatkan ini dengan harga $5 di Fiverr. Kenapa saya perlu bayar awak $500?"
            },
            damage: 20,
            options: [
                {
                    text: { en: "Then go to Fiverr. Good luck.", cn: "那去Fiverr吧。祝好运。", vn: "Vậy thì qua Fiverr đi. Chúc may mắn.", ms: "Pergilah ke Fiverr. Semoga berjaya." },
                    type: 'aggressive', damage: 0, selfDamage: 30,
                    feedback: { en: "Too arrogant! You lost the relationship.", cn: "太傲慢了！你搞砸了关系。", vn: "Quá kiêu ngạo! Bạn đã mất mối quan hệ.", ms: "Terlalu sombong! Anda kehilangan hubungan." }
                },
                {
                    text: { en: "My price includes strategy, not just execution. Fiverr is for tasks, I provide solutions.", cn: "我的价格包含策略，不仅是执行。Fiverr是做任务的，我提供解决方案。", vn: "Giá của tôi bao gồm chiến lược, không chỉ thực thi. Fiverr là để giao việc, tôi cung cấp giải pháp.", ms: "Harga saya termasuk strategi, bukan sekadar pelaksanaan. Fiverr untuk tugasan, saya sediakan penyelesaian." },
                    type: 'perfect', damage: 35, selfDamage: 0,
                    feedback: { en: "CRITICAL HIT! You reframed value perfectly.", cn: "暴击！你完美重塑了价值。", vn: "ĐÒN CHÍ MẠNG! Bạn tái định vị giá trị hoàn hảo.", ms: "SERANGAN KRITIKAL! Anda membingkai semula nilai dengan sempurna." }
                },
                {
                    text: { en: "Okay, I can match $5.", cn: "好吧，我也收5块。", vn: "Được rồi, tôi có thể lấy giá $5.", ms: "Baiklah, saya boleh tawarkan $5." },
                    type: 'weak', damage: 0, selfDamage: 50,
                    feedback: { en: "You destroyed your own value. Never compete on price.", cn: "你摧毁了自己的价值。永远别打价格战。", vn: "Bạn đã tự hủy hoại giá trị của mình. Đừng bao giờ cạnh tranh về giá.", ms: "Anda memusnahkan nilai anda sendiri. Jangan sesekali bersaing harga." }
                }
            ]
        },
        {
            id: 2,
            clientMove: { en: "Speed Attack", cn: "急速攻击", vn: "Đòn tốc độ", ms: "Serangan Pantas" },
            clientSays: {
                en: "I need this done by tomorrow morning or I'm cancelling.",
                cn: "明天早上必须做完，否则取消订单。",
                vn: "Tôi cần xong vào sáng mai hoặc tôi sẽ hủy.",
                ms: "Saya perlukan ini siap pagi esok atau saya batalkan."
            },
            damage: 25,
            options: [
                {
                    text: { en: "I can do it if you pay a 50% rush fee.", cn: "可以，加付50%加急费。", vn: "Tôi có thể làm nếu bạn trả thêm 50% phí gấp.", ms: "Saya boleh buat jika anda bayar 50% yuran segera." },
                    type: 'perfect', damage: 35, selfDamage: 0,
                    feedback: { en: "Perfect! Boundaries + Profit.", cn: "完美！界限 + 利润。", vn: "Hoàn hảo! Ranh giới + Lợi nhuận.", ms: "Sempurna! Sempadan + Keuntungan." }
                },
                {
                    text: { en: "Yes sir! I will work all night.", cn: "遵命！我通宵做。", vn: "Vâng thưa sếp! Tôi sẽ làm cả đêm.", ms: "Baik tuan! Saya akan kerja sepanjang malam." },
                    type: 'weak', damage: 0, selfDamage: 40,
                    feedback: { en: "You just volunteered for burnout.", cn: "你自愿过度劳累。", vn: "Bạn vừa tự đăng ký kiệt sức đấy.", ms: "Anda baru sahaja menempah kepenatan." }
                },
                {
                    text: { en: "Impossible. Bye.", cn: "不可能。拜拜。", vn: "Không thể. Tạm biệt.", ms: "Mustahil. Bye." },
                    type: 'aggressive', damage: 10, selfDamage: 10,
                    feedback: { en: "You saved yourself, but lost the deal.", cn: "保全了自己，但丢了单。", vn: "Bạn cứu được mình, nhưng mất hợp đồng.", ms: "Anda selamatkan diri, tapi hilang urus niaga." }
                }
            ]
        },
        {
            id: 3,
            clientMove: { en: "Scope Creep", cn: "范围蔓延", vn: "Việc phát sinh", ms: "Tugasan Tambahan" },
            clientSays: {
                en: "Since you're doing the logo, can you just quickly do the business cards too? Free?",
                cn: "既然做了Logo，顺便把名片也免费做了吧？",
                vn: "Tiện làm logo, bạn làm luôn danh thiếp miễn phí nhé?",
                ms: "Alang-alang buat logo, boleh buatkan kad bisnes sekali? Percuma?"
            },
            damage: 15,
            options: [
                {
                    text: { en: "Sure, no problem.", cn: "好啊没问题。", vn: "Được, không vấn đề.", ms: "Boleh, tiada masalah." },
                    type: 'weak', damage: 0, selfDamage: 25,
                    feedback: { en: "You missed a chance to upsell.", cn: "你错过了加售的机会。", vn: "Bạn đã bỏ lỡ cơ hội bán thêm.", ms: "Anda terlepas peluang 'upsell'." }
                },
                {
                    text: { en: "I'd love to! That adds $150 to the invoice. Should I add it?", cn: "乐意效劳！这需要加$150。加上去吗？", vn: "Rất sẵn lòng! Phí thêm là $150. Tôi thêm vào nhé?", ms: "Berbesar hati! Tambahan $150. Boleh saya masukkan?" },
                    type: 'perfect', damage: 30, selfDamage: 0,
                    feedback: { en: "Excellent upselling!", cn: "极好的加售！", vn: "Bán thêm xuất sắc!", ms: "Upselling yang mantap!" }
                },
                {
                    text: { en: "No, that wasn't in the deal.", cn: "不行，不在合同里。", vn: "Không, cái đó không có trong thỏa thuận.", ms: "Tak, itu tiada dalam perjanjian." },
                    type: 'neutral', damage: 10, selfDamage: 5,
                    feedback: { en: "A bit stiff, but protects boundaries.", cn: "有点生硬，但守住了界限。", vn: "Hơi cứng nhắc, nhưng bảo vệ được ranh giới.", ms: "Agak kaku, tapi menjaga sempadan." }
                }
            ]
        }
    ];

    const resetGame = () => {
        setPlayerHp(100);
        setClientHp(100);
        setCurrentRound(0);
        setGameState('start');
        setFeedback(null);
    };

    const handleOptionClick = (option) => {
        // Resolve turn
        let pDamage = option.selfDamage;
        let cDamage = option.damage;

        // Update HP
        const newPlayerHp = Math.max(0, playerHp - pDamage);
        const newClientHp = Math.max(0, clientHp - cDamage);

        setPlayerHp(newPlayerHp);
        setClientHp(newClientHp);

        setFeedback({
            type: cDamage > 0 ? 'hit' : 'miss',
            msg: option.feedback,
            dmg: cDamage > 0 ? cDamage : pDamage
        });

        // Check Win/Loss
        if (newPlayerHp <= 0) {
            setTimeout(() => setGameState('lost'), 1500);
        } else if (newClientHp <= 0 || currentRound >= rounds.length - 1) {
            // If client dead OR ran out of rounds
            if (newClientHp <= 0) {
                setTimeout(() => {
                    setGameState('won');
                    confetti({ particleCount: 200, spread: 100 });
                }, 1500);
            } else {
                // Check who has more health
                setTimeout(() => {
                    if (newPlayerHp > newClientHp) {
                        setGameState('won');
                        confetti({ particleCount: 200, spread: 100 });
                    } else {
                        setGameState('lost');
                    }
                }, 1500);
            }
        } else {
            // Next round
            setTimeout(() => {
                setFeedback(null);
                setCurrentRound(prev => prev + 1);
            }, 2000);
        }
    };

    // --- RENDER HELPERS ---
    const getHealthColor = (hp) => hp > 50 ? 'bg-green-500' : hp > 20 ? 'bg-yellow-500' : 'bg-red-500';

    return (
        <div className="max-w-5xl mx-auto p-4 md:p-8 pt-12 animate-fade-in h-[calc(100vh-2rem)] flex flex-col items-center justify-center relative">

            {/* Language Toggle (Floating Top Right) */}
            <div className="absolute top-4 right-4 z-50 flex bg-slate-800 rounded-lg p-1 border border-slate-700 shadow-lg">
                {['vn', 'ms', 'cn'].map((l) => (
                    <button
                        key={l}
                        onClick={() => setLang(l)}
                        className={`px-3 py-1 rounded-md text-sm font-bold transition-all uppercase ${lang === l ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        {l}
                    </button>
                ))}
            </div>


            {gameState === 'start' && (
                <div className="text-center max-w-lg">
                    <div className="w-24 h-24 bg-red-600 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white shadow-[0_0_40px_rgba(220,38,38,0.4)]">
                        <Sword size={48} />
                    </div>
                    <h1 className="text-5xl font-black text-white mb-4">OBJECTION DOJO</h1>
                    <div className="mb-8">
                        <p className="text-xl text-slate-400">
                            The Client Boss is attacking your value! <br /> Choose the right response to defend your price.
                        </p>
                        {lang !== 'en' && (
                            <p className="text-lg text-blue-400 mt-2 font-medium">
                                {lang === 'vn' ? 'Khách hàng đang tấn công giá trị của bạn! Chọn phản hồi đúng để bảo vệ giá trị.' :
                                    lang === 'ms' ? 'Klien sedang menyerang nilai anda! Pilih respon yang betul untuk pertahankan harga.' :
                                        '客户正在攻击你的价值！选择正确的反击来捍卫你的报价。'}
                            </p>
                        )}
                    </div>

                    <button
                        onClick={() => setGameState('playing')}
                        className="bg-white text-black px-12 py-4 rounded-full font-bold text-xl hover:scale-105 transition shadow-xl"
                    >
                        Enter the Arena
                        {lang !== 'en' && (
                            <span className="block text-sm font-normal text-slate-600 mt-1">
                                {lang === 'vn' ? '(Vào đấu trường)' : lang === 'ms' ? '(Masuk Gelanggang)' : '(进入竞技场)'}
                            </span>
                        )}
                    </button>
                </div>
            )}

            {gameState === 'playing' && (
                <div className="w-full max-w-4xl flex flex-col h-full max-h-[600px] relative">

                    {/* BATTLEFIELD HEADER (HUD) */}
                    <div className="flex justify-between items-center mb-8 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
                        {/* PLAYER HUD */}
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="font-bold text-white">YOU</span>
                                <Heart size={16} className="text-red-500 fill-red-500" />
                                <span className="text-sm text-slate-400">{playerHp}/100</span>
                            </div>
                            <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                                <motion.div
                                    className={`h-full ${getHealthColor(playerHp)}`}
                                    initial={{ width: '100%' }}
                                    animate={{ width: `${playerHp}%` }}
                                ></motion.div>
                            </div>
                        </div>

                        {/* VS LOGO */}
                        <div className="mx-6 font-black text-slate-600 italic text-2xl">VS</div>

                        {/* CLIENT HUD */}
                        <div className="flex-1 text-right">
                            <div className="flex items-center justify-end gap-2 mb-2">
                                <span className="text-sm text-slate-400">{clientHp > 0 ? clientHp : 0}/100</span>
                                <Skull size={16} className="text-slate-400" />
                                <span className="font-bold text-red-500">BOSS</span>
                            </div>
                            <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700 relative">
                                <motion.div
                                    className="h-full bg-red-600 absolute right-0 top-0 bottom-0"
                                    initial={{ width: '100%' }}
                                    animate={{ width: `${clientHp}%` }}
                                ></motion.div>
                            </div>
                        </div>
                    </div>

                    {/* ACTION AREA */}
                    <div className="flex-1 relative flex flex-col">

                        {/* CLIENT ATTACK BUBBLE */}
                        <div className="flex justify-end mb-8 relative z-10">
                            <motion.div
                                key={currentRound}
                                initial={{ scale: 0, opacity: 0, x: 50 }}
                                animate={{ scale: 1, opacity: 1, x: 0 }}
                                className="bg-white text-slate-900 p-6 rounded-3xl rounded-tr-none border-4 border-slate-200 shadow-2xl max-w-lg relative"
                            >
                                <div className="absolute -top-6 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded">
                                    {rounds[currentRound].clientMove.en}
                                </div>
                                <h3 className="text-2xl font-bold leading-snug">
                                    "{rounds[currentRound].clientSays.en}"
                                </h3>
                                {/* Translation Subtitle */}
                                {lang !== 'en' && (
                                    <div className="text-slate-500 mt-2 font-medium border-t border-slate-200 pt-2 text-lg">
                                        "{getTrans(rounds[currentRound].clientSays)}"
                                    </div>
                                )}
                            </motion.div>
                            {/* CLIENT AVATAR (Simplified) */}
                            <div className="ml-4 w-16 h-16 bg-slate-700 rounded-full shrink-0 border-4 border-slate-600"></div>
                        </div>

                        {/* FEEDBACK OVERLAY */}
                        <AnimatePresence>
                            {feedback && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.5, y: 50 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
                                >
                                    <div className={`
                                        p-6 rounded-2xl border-4 shadow-2xl text-center backdrop-blur-md max-w-xl
                                        ${feedback.type === 'hit' ? 'bg-green-900/90 border-green-500 text-green-100' : 'bg-red-900/90 border-red-500 text-red-100'}
                                    `}>
                                        <div className="text-4xl font-black italic mb-2">
                                            {feedback.type === 'hit' ? `HIT! -${feedback.dmg}` : `OUCH! -${feedback.dmg}`}
                                        </div>
                                        <div className="text-xl font-bold">{feedback.msg.en}</div>
                                        {lang !== 'en' && (
                                            <div className="text-lg opacity-90 mt-1 font-medium border-t border-white/20 pt-2">
                                                {getTrans(feedback.msg)}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* PLAYER OPTIONS */}
                        {!feedback && (
                            <div className="mt-auto grid gap-3">
                                {rounds[currentRound].options.map((option, i) => (
                                    <motion.button
                                        key={i}
                                        initial={{ y: 50, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1, transition: { delay: i * 0.1 } }}
                                        onClick={() => handleOptionClick(option)}
                                        className="p-4 rounded-xl bg-slate-800 border-2 border-slate-700 hover:border-blue-500 hover:bg-slate-700 text-left transition group"
                                    >
                                        <div className="text-lg font-bold group-hover:text-blue-200 text-white">
                                            {option.text.en}
                                        </div>
                                        {lang !== 'en' && (
                                            <div className="text-sm text-slate-400 mt-1 group-hover:text-slate-300">
                                                {getTrans(option.text)}
                                            </div>
                                        )}
                                    </motion.button>
                                ))}
                            </div>
                        )}

                    </div>
                </div>
            )}

            {gameState === 'won' && (
                <div className="text-center animate-in fade-in zoom-in duration-500">
                    <Trophy size={80} className="text-yellow-400 mx-auto mb-6" />
                    <h2 className="text-4xl font-black text-white mb-2">VICTORY at the DOJO!</h2>
                    {lang !== 'en' && (
                        <h3 className="text-2xl font-bold text-yellow-500 mb-2">
                            {lang === 'vn' ? 'CHIẾN THẮNG!' : lang === 'ms' ? 'KEMENANGAN!' : '胜利！'}
                        </h3>
                    )}
                    <p className="text-slate-400 mb-2 text-lg">You defended your value and closed the deal.</p>
                    {lang !== 'en' && (
                        <p className="text-slate-500 mb-8">
                            {lang === 'vn' ? 'Bạn đã bảo vệ được giá trị của mình.' : lang === 'ms' ? 'Anda berjaya pertahankan nilai anda.' : '你捍卫了自己的价值并拿下了订单。'}
                        </p>
                    )}
                    <button onClick={resetGame} className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 mx-auto">
                        <RefreshCw size={20} /> Play Again
                    </button>
                </div>
            )}

            {gameState === 'lost' && (
                <div className="text-center animate-in fade-in zoom-in duration-500">
                    <Skull size={80} className="text-red-500 mx-auto mb-6" />
                    <h2 className="text-4xl font-black text-white mb-2">DEFEAT!</h2>
                    {lang !== 'en' && (
                        <h3 className="text-2xl font-bold text-red-400 mb-2">
                            {lang === 'vn' ? 'THẤT BẠI!' : lang === 'ms' ? 'KEKALAHAN!' : '失败！'}
                        </h3>
                    )}
                    <p className="text-slate-400 mb-2 text-lg">You lost the negotiation. Don't give up.</p>
                    {lang !== 'en' && (
                        <p className="text-slate-500 mb-8">
                            {lang === 'vn' ? 'Bạn đã mất hợp đồng. Đừng bỏ cuộc.' : lang === 'ms' ? 'Anda kehilangan urus niaga. Jangan putus asa.' : '你输掉了谈判。不要放弃你的价值。'}
                        </p>
                    )}
                    <button onClick={resetGame} className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 mx-auto">
                        <RefreshCw size={20} /> Try Again
                    </button>
                </div>
            )}

        </div>
    );
};

export default ObjectionDojo;
