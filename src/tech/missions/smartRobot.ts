import type { Text } from "@/i18n/config";
import type { LabMission } from "./types";

const t = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

// AI NEXUS · Explorer · Level 3 — features are [yellowness, length, roundness], each 0–10.
export const smartRobot: LabMission = {
  id: "train-smart-robot",
  zone: "ai",
  stage: 0,
  level: 3,
  emoji: "🤖",
  title: t("Train the Smart Robot", "Latih Robot Pintar", "训练聪明机器人"),
  story: t(
    "The AI Nexus fruit-sorting robot is brand new and knows nothing. Prof. Mei Lin gives you 12 fruits to teach it with. Whatever you label, it will believe — so label carefully.",
    "Robot pengasing buah di Nexus AI masih baharu dan tidak tahu apa-apa. Prof. Mei Lin memberi anda 12 buah untuk mengajarnya. Apa sahaja yang anda labelkan, ia akan percaya — jadi labelkan dengan teliti.",
    "AI 枢纽的水果分拣机器人是全新的，什么都不懂。Mei Lin 教授给你 12 个水果来教它。你贴什么标签它都会相信——所以要仔细。",
  ),
  objectives: [
    t("Label 12 training items as A or B", "Labelkan 12 item latihan sebagai A atau B", "把 12 个训练物品标为 A 或 B"),
    t("Train a k-nearest-neighbours model and test it on 6 new items", "Latih model k-jiran terdekat dan uji pada 6 item baharu", "训练 k 近邻模型并在 6 个新物品上测试"),
    t("Reach at least 80% test accuracy", "Capai sekurang-kurangnya 80% ketepatan ujian", "测试准确率至少达到 80%"),
  ],
  minutes: 12,
  learn: {
    points: [
      t("Machine learning = learning patterns from labelled examples instead of writing every rule by hand.", "Pembelajaran mesin = belajar corak daripada contoh berlabel, bukannya menulis setiap peraturan sendiri.", "机器学习 = 从带标签的例子中学习规律，而不是手写每条规则。"),
      t("Each fruit is described by features (numbers): yellowness, length, roundness. The label is the answer: A or B.", "Setiap buah diterangkan oleh ciri (nombor): kekuningan, panjang, kebulatan. Label ialah jawapan: A atau B.", "每个水果用特征（数字）描述：黄色程度、长度、圆度。标签就是答案：A 或 B。"),
      t("k-NN looks at the k most similar training fruits and copies the majority label. Test on new fruits to see if it really learned.", "k-NN melihat k buah latihan paling serupa dan menyalin label majoriti. Uji pada buah baharu untuk melihat sama ada ia benar-benar belajar.", "k-NN 找出 k 个最相似的训练水果，按多数标签决定。用新水果测试，才知道它是否真的学会了。"),
    ],
    example: { label: t("Predicting one new fruit with k = 3", "Meramal satu buah baharu dengan k = 3", "用 k = 3 预测一个新水果"), body: "new fruit: yellow 8, length 8, round 2\nnearest 3: 🍌 B  🍌 B  🍎 A\nmajority → B (banana)", note: t("Two of the three closest examples are B, so the robot says B. Wrong labels in training would flip that vote.", "Dua daripada tiga contoh terdekat ialah B, jadi robot kata B. Label latihan yang salah akan menukar undian itu.", "最近的三个里有两个是 B，所以机器人说 B。训练标签错了就会改变投票结果。") },
  },
  prerequisites: [],
  difficulty: 2,
  xp: 130,
  points: 15,
  validator: "knn",
  steps: [
    {
      title: t("Teach, train, test", "Ajar, latih, uji", "教、练、测"),
      goal: t("Label the data, pick k, train the robot and get 80%+ on the test items.", "Labelkan data, pilih k, latih robot dan dapatkan 80%+ pada item ujian.", "标注数据、选择 k、训练机器人，测试物品准确率达到 80% 以上。"),
      game: {
        type: "knn",
        train: [
          { id: "t1", f: [2, 3, 9], truth: "A" },
          { id: "t2", f: [1, 4, 8], truth: "A" },
          { id: "t3", f: [4, 3, 9], truth: "A" },
          { id: "t4", f: [2, 5, 8], truth: "A" },
          { id: "t5", f: [6, 4, 7], truth: "A" },
          { id: "t6", f: [3, 2, 9], truth: "A" },
          { id: "t7", f: [9, 8, 2], truth: "B" },
          { id: "t8", f: [8, 9, 2], truth: "B" },
          { id: "t9", f: [4, 8, 3], truth: "B" },
          { id: "t10", f: [9, 7, 3], truth: "B" },
          { id: "t11", f: [8, 5, 5], truth: "B" },
          { id: "t12", f: [7, 9, 1], truth: "B" },
        ],
        test: [
          { id: "x1", f: [2, 4, 8], label: "A" },
          { id: "x2", f: [6, 5, 6], label: "A" },
          { id: "x3", f: [3, 3, 8], label: "A" },
          { id: "x4", f: [8, 8, 2], label: "B" },
          { id: "x5", f: [5, 7, 3], label: "B" },
          { id: "x6", f: [9, 6, 4], label: "B" },
        ],
        noisy: ["t2", "t4", "t10"],
        pass: 80,
      },
      hints: [
        t("Apples (A) are round and short. Bananas (B) are long and not very round — colour alone can fool you (green bananas exist!).", "Epal (A) bulat dan pendek. Pisang (B) panjang dan kurang bulat — warna sahaja boleh menipu (pisang hijau wujud!).", "苹果（A）又圆又短，香蕉（B）又长又不太圆——只看颜色会被骗（也有青香蕉！）。"),
        t("Look at the Roundness bar: high roundness → A, low roundness → B.", "Lihat bar Kebulatan: kebulatan tinggi → A, rendah → B.", "看圆度条：圆度高 → A，圆度低 → B。"),
        t("Items #1–#6 are A, items #7–#12 are B. Then try k = 5 and press Train.", "Item #1–#6 ialah A, item #7–#12 ialah B. Kemudian cuba k = 5 dan tekan Latih.", "第 1–6 个是 A，第 7–12 个是 B。然后选 k = 5 再按训练。"),
      ],
    },
  ],
  quiz: [
    {
      prompt: t("A model scores 100% on its training data but 50% on new data. What is happening?", "Model dapat 100% pada data latihan tetapi 50% pada data baharu. Apa yang berlaku?", "模型在训练数据上 100%，在新数据上只有 50%。发生了什么？"),
      options: [t("Overfitting — it memorised instead of learning", "Overfitting — ia menghafal bukannya belajar", "过拟合——它在死记硬背而不是学习"), t("It's a perfect model", "Ia model yang sempurna", "这是完美模型"), t("The computer is too slow", "Komputer terlalu perlahan", "电脑太慢了")],
      answer: 0,
      why: t("Only performance on unseen data tells you if a model learned the real pattern.", "Hanya prestasi pada data yang belum dilihat menunjukkan sama ada model belajar corak sebenar.", "只有在没见过的数据上的表现，才能说明模型学到了真正的规律。"),
    },
    {
      prompt: t("Three training labels were wrong and test accuracy dropped. This shows…", "Tiga label latihan salah dan ketepatan ujian jatuh. Ini menunjukkan…", "三个训练标签错了，测试准确率下降。这说明…"),
      options: [t("Garbage in, garbage out — AI is only as good as its data", "Sampah masuk, sampah keluar — AI hanya sebaik datanya", "垃圾进，垃圾出——AI 的好坏取决于数据"), t("AI fixes wrong labels by itself", "AI membetulkan label salah sendiri", "AI 会自己修正错误标签"), t("More wrong labels make AI smarter", "Lebih banyak label salah menjadikan AI lebih pintar", "错误标签越多 AI 越聪明")],
      answer: 0,
      why: t("A model copies the patterns in its labels, mistakes included. Clean, fair data matters more than fancy algorithms.", "Model menyalin corak dalam labelnya, termasuk kesilapan. Data yang bersih dan adil lebih penting daripada algoritma canggih.", "模型会照搬标签里的规律，连错误一起。干净、公平的数据比花哨的算法更重要。"),
    },
    {
      prompt: t("With k = 5, how does k-NN decide the label of a new fruit?", "Dengan k = 5, bagaimana k-NN menentukan label buah baharu?", "k = 5 时，k-NN 怎样决定新水果的标签？"),
      options: [t("It looks at the 5 most similar training fruits and takes the majority", "Ia melihat 5 buah latihan paling serupa dan ambil majoriti", "看 5 个最相似的训练水果，按多数决定"), t("It picks a random label", "Ia memilih label secara rawak", "随机选一个标签"), t("It always says A", "Ia sentiasa kata A", "总是说 A")],
      answer: 0,
      why: t("k-NN compares feature distances. More neighbours make it less sensitive to a single odd example.", "k-NN membandingkan jarak ciri. Lebih banyak jiran menjadikannya kurang sensitif kepada satu contoh pelik.", "k-NN 比较特征距离。邻居越多，越不容易被单个怪例子带偏。"),
    },
  ],
};
