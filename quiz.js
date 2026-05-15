// ===== QUIZ 50 QUESTIONS =====
var quizData = [
  { q: "OpenCoder Paper ตีพิมพ์ที่ conference ใด?", o: ["NeurIPS 2024", "ACL 2025", "ICML 2025", "CVPR 2024"], a: 1, e: "ACL 2025 (63rd Annual Meeting of the Association for Computational Linguistics) ระดับ CORE Rank A*" },
  { q: "OpenCoder มีกี่ขนาด?", o: ["1 ขนาด (1.5B)", "2 ขนาด (1.5B และ 8B)", "3 ขนาด", "4 ขนาด"], a: 1, e: "มี 2 ขนาด: 1.5B และ 8B parameters" },
  { q: "Model Weights คืออะไร?", o: ["โค้ดที่ใช้ train", "ตัวเลขที่โมเดลเรียนรู้มา", "ชื่อ dataset", "ขนาดไฟล์โมเดล"], a: 1, e: "Model Weights = ตัวเลข (พารามิเตอร์) หลายพันล้านตัวที่โมเดลเรียนรู้มาระหว่าง training" },
  { q: "ปัญหาหลักที่ Paper นี้แก้คืออะไร?", o: ["LLM ช้าเกินไป", "LLM ปล่อยแค่ weights ไม่เปิดเผยวิธีทำ", "LLM ราคาแพง", "LLM ไม่รองรับภาษาไทย"], a: 1, e: "Code LLM ส่วนใหญ่ซ่อน data pipeline และ training protocol ทำให้ reproduce ไม่ได้" },
  { q: "RefineCode dataset มีขนาดเท่าใด?", o: ["100M tokens", "960B tokens", "10T tokens", "500B tokens"], a: 1, e: "960 พันล้าน (960B) tokens จาก 607 ภาษาโปรแกรม" },
  { q: "SFT ย่อมาจากอะไร?", o: ["Self-Fine-Tuning", "Supervised Fine-Tuning", "Simple Feature Training", "Standard Format Token"], a: 1, e: "Supervised Fine-Tuning = ฝึกต่อด้วยคู่ คำถาม-คำตอบ ที่มนุษย์ตรวจสอบแล้ว" },
  { q: "SFT corpus ของ OpenCoder มีกี่ตัวอย่าง?", o: ["500K", "1M", "4.5M", "10M"], a: 2, e: "4.5 ล้านตัวอย่าง สำหรับสอนให้โมเดลตอบคำถามแบบ instruction-following" },
  { q: "Heuristic Rules คืออะไร?", o: ["กฎที่ AI เรียนรู้เอง", "กฎที่มนุษย์ออกแบบขึ้นมา", "กฎทางคณิตศาสตร์", "กฎของ Python"], a: 1, e: "กฎที่มนุษย์ออกแบบเพื่อกรองข้อมูลคุณภาพต่ำออก เช่น ลบไฟล์ที่มี comment เยอะเกิน" },
  { q: "Data Processing Pipeline ของ RefineCode มีกี่เส้นทาง?", o: ["1 เส้นทาง", "2 เส้นทาง", "3 เส้นทาง", "4 เส้นทาง"], a: 1, e: "2 เส้นทาง: (a) กรองโค้ดดิบจาก GitHub (b) ดึงข้อมูลเว็บเกี่ยวกับโค้ดจาก Common Crawl" },
  { q: "FastText Classifier ทำหน้าที่อะไรใน Pipeline?", o: ["สร้างโค้ด", "แยกว่าข้อความเกี่ยวกับโค้ดหรือไม่", "แปลภาษา", "ลบโค้ดซ้ำ"], a: 1, e: "ใช้แยกว่าข้อความจาก Common Crawl เกี่ยวกับโค้ดหรือไม่ โดยใช้ Code Seed จาก StackOverflow ฝึก" },
  { q: "OpenCoder-1.5B มีกี่ Layers?", o: ["12", "24", "32", "48"], a: 1, e: "24 layers ส่วน 8B มี 32 layers" },
  { q: "Context Window ของ OpenCoder-1.5B คือเท่าใด?", o: ["2048 tokens", "4096 tokens", "8192 tokens", "16384 tokens"], a: 1, e: "4096 tokens (prompt + output รวมกัน) ส่วน 8B รองรับ 8192 tokens" },
  { q: "RoPE ย่อมาจากอะไร?", o: ["Rotary Position Embedding", "Relative Position Encoding", "Random Position Embedding", "Recursive Position Extraction"], a: 0, e: "Rotary Position Embedding = วิธีบอกโมเดลว่า token อยู่ตำแหน่งไหนในลำดับ" },
  { q: "ทำไมเลือก OpenCoder-1.5B แทน 8B?", o: ["1.5B แม่นกว่า", "8B ไม่มีให้โหลด", "GPU RTX 4050 มี VRAM ไม่พอสำหรับ 8B", "1.5B เร็วกว่า 10 เท่า"], a: 2, e: "RTX 4050 มี VRAM 6.4GB — 8B ต้องการ ~16GB จึงรันไม่ได้ ส่วน 1.5B ใช้เพียง ~3GB (FP16)" },
  { q: "FP16 คืออะไร?", o: ["File Protocol 16", "Float Point 16 bits", "Full Precision 16", "Fast Processing 16"], a: 1, e: "Half-Precision Floating Point — ใช้ตัวเลข 16 บิตแทน 32 บิต ประหยัด VRAM ครึ่งหนึ่ง" },
  { q: "SwiGLU เป็นอะไร?", o: ["Optimizer", "Loss Function", "Activation Function", "Tokenizer"], a: 2, e: "SwiGLU = ฟังก์ชันกระตุ้น (Activation Function) ที่ดีกว่า ReLU สำหรับ LLM ยุคใหม่" },
  { q: "Vocab Size ของ OpenCoder คือเท่าใด?", o: ["32,000", "64,000", "96,640", "128,000"], a: 2, e: "96,640 คำศัพท์ที่ tokenizer รู้จัก" },
  { q: "METTO ย่อมาจากอะไร?", o: ["Media Technology Robot", "Mechanical Engineering Testing Tool", "Machine Education Training Toolkit", "Module Embedded Teaching Technology"], a: 0, e: "METTO = Media Technology Robot — หุ่นยนต์เพื่อการศึกษาแบบโมดูลาร์" },
  { q: "ระบบ METTO ปัจจุบันใช้ LLM ตัวใด?", o: ["OpenCoder", "GPT-4", "Gemini API", "Claude"], a: 2, e: "ใช้ Gemini API (Cloud) ในการวิเคราะห์โค้ดบล็อกของผู้เรียน" },
  { q: "Scaffolding คืออะไร?", o: ["เทคนิคเขียนโค้ด", "เทคนิคสอนที่ไม่เฉลยคำตอบ", "โครงสร้างข้อมูล", "Framework ของ Python"], a: 1, e: "เทคนิคการสอนที่ให้คำแนะนำทีละนิด ไม่เฉลยคำตอบ เพื่อให้ผู้เรียนคิดเอง" },
  { q: "PyTorch version ที่ใช้คือเท่าใด?", o: ["1.13.0", "2.0.0", "2.6.0+cu124", "3.0.0"], a: 2, e: "2.6.0+cu124 โดย cu124 = CUDA 12.4 ต้อง match กับ GPU driver" },
  { q: "Python version ที่ใช้คือเท่าใด?", o: ["3.8", "3.10", "3.11", "3.12"], a: 1, e: "Python 3.10 ผ่าน conda environment ชื่อ aiexam" },
  { q: "conda environment ที่ใช้ชื่ออะไร?", o: ["base", "opencoder", "aiexam", "llmtest"], a: 2, e: "conda environment ชื่อ aiexam สร้างด้วย conda create -n aiexam python=3.10 -y" },
  { q: "sentencepiece ทำหน้าที่อะไร?", o: ["สร้างกราฟ", "Tokenizer engine แบ่งข้อความเป็น tokens", "รัน GPU", "ดาวน์โหลดโมเดล"], a: 1, e: "SentencePiece = Tokenizer engine ที่ OpenCoder ใช้แบ่งข้อความเป็น tokens" },
  { q: "โปรเจคมีสคริปต์หลักกี่ไฟล์?", o: ["1 ไฟล์", "2 ไฟล์", "3 ไฟล์", "5 ไฟล์"], a: 1, e: "2 ไฟล์: test_opencoder.py (inference) และ evaluate.py (ตรวจผล)" },
  { q: "parameter temperature ตั้งค่าเท่าใด?", o: ["0", "0.2", "0.5", "1.0"], a: 1, e: "0.2 = เกือบ deterministic ลดความสุ่ม เน้นคำตอบที่น่าจะถูกที่สุด" },
  { q: "max_new_tokens ตั้งค่าเท่าใด?", o: ["100", "200", "400", "1000"], a: 2, e: "400 tokens ต่อ prompt เพื่อจำกัดไม่ให้โมเดล generate ไม่หยุด" },
  { q: "งานนี้มีการ train โมเดลเองหรือไม่?", o: ["ใช่ train ใหม่", "ไม่ ใช้ pre-trained model", "ใช่ fine-tune", "ใช่ ใช้ LoRA"], a: 1, e: "เป็นการทดสอบ (Inference) เท่านั้น ใช้ pre-trained model จาก HuggingFace โดยตรง" },
  { q: "ชุดทดสอบมีกี่ข้อ?", o: ["10 ข้อ", "15 ข้อ", "20 ข้อ", "50 ข้อ"], a: 1, e: "15 ข้อ แบ่ง 3 ระดับ: Easy 5, Medium 5, Hard 5" },
  { q: "ผลลัพธ์ pass@1 ของ OpenCoder-1.5B คือเท่าใด?", o: ["75%", "80%", "86.7%", "95%"], a: 2, e: "86.7% (13 จาก 15 ข้อ)" },
  { q: "ระดับ Easy ผ่านกี่ข้อ?", o: ["3/5", "4/5", "5/5", "2/5"], a: 2, e: "ผ่านทุกข้อ 5/5 = 100%" },
  { q: "ข้อใดไม่ผ่านในระดับ Medium?", o: ["ema_smooth", "fibonacci", "hysteresis_filter", "bubble_sort"], a: 2, e: "prompt_09 (hysteresis_filter) — โมเดลไม่เข้าใจ logic ของ consecutive count" },
  { q: "ข้อใดไม่ผ่านในระดับ Hard?", o: ["state_machine", "matrix_transpose", "binary_search", "tokenize_commands"], a: 3, e: "prompt_15 (tokenize_commands) — logic ถูกแต่ใส่ print() ทำให้ format ไม่ตรง" },
  { q: "prompt_09 ส่งคืนค่าอะไรผิด?", o: ["['A']", "['B']", "['A','B']", "Error"], a: 1, e: "ส่งคืน ['B'] เพราะโมเดลไม่เข้าใจว่า hysteresis ต้องรอนับ consecutive count ก่อนเปลี่ยน" },
  { q: "prompt_15 (tokenize_commands) มีปัญหาอะไร?", o: ["Logic ผิด", "Syntax Error", "ใส่ print() ซ้ำทำให้ output 2 บรรทัด", "ไม่มี return"], a: 2, e: "โค้ดถูกต้อง แต่ใส่ print() เพิ่ม ทำให้ output 2 บรรทัดแทนที่จะเป็น 1" },
  { q: "ข้อไหนใช้เวลา inference เร็วที่สุด?", o: ["sum_even (2.4s)", "reverse_words (1.6s)", "matrix_transpose (1.2s)", "count_vowels (2.6s)"], a: 2, e: "prompt_12 (matrix_transpose) 1.2s เพราะคำตอบสั้นเพียง 1 บรรทัด" },
  { q: "ข้อไหนใช้เวลา inference ช้าที่สุด?", o: ["hysteresis_filter (8.5s)", "bubble_sort (7s)", "tokenize_commands (11.9s)", "state_machine (6.8s)"], a: 2, e: "prompt_15 (tokenize_commands) 11.9s เพราะโมเดล generate โค้ดยาวมาก" },
  { q: "เวลา inference เฉลี่ยคือเท่าใด?", o: ["~2.0s", "~4.2s", "~7.5s", "~10s"], a: 1, e: "~4.2 วินาที ถือว่าเร็วพอสำหรับ GPU ระดับ Laptop" },
  { q: "เวลา inference ขึ้นกับอะไร?", o: ["ระดับความยาก", "จำนวน tokens ที่โมเดลต้องสร้าง", "ขนาด GPU", "จำนวน test case"], a: 1, e: "ขึ้นกับจำนวน tokens ที่ generate — ไม่ใช่ระดับความยาก (ข้อ Hard อาจเร็วกว่า Easy)" },
  { q: "evaluate.py ใช้เทคนิคอะไรดึงโค้ดจาก output?", o: ["String split", "JSON parse", "Regex", "AST parse"], a: 2, e: "ใช้ regex หา python code block จาก Markdown output ของโมเดล" },
  { q: "evaluate.py รันโค้ดที่โมเดลสร้างด้วยวิธีใด?", o: ["exec()", "eval()", "subprocess", "import"], a: 2, e: "ใช้ subprocess เพื่อรันโค้ดใน process แยก มีการจำกัด timeout ป้องกัน infinite loop" },
  { q: "EMA เกี่ยวข้องกับ METTO อย่างไร?", o: ["ใช้ควบคุมมอเตอร์", "ใช้กรอง Noise จาก Keypoints ใบหน้า", "ใช้แปลงบล็อกคำสั่ง", "ใช้สร้างกราฟ"], a: 1, e: "METTO ใช้ EMA (alpha=0.5) กรอง Noise จากค่า Keypoints ของใบหน้าเพื่อจำแนกอารมณ์" },
  { q: "prompt_12 ใช้เทคนิค Python ใดในการ transpose?", o: ["nested loop", "numpy", "zip(*matrix)", "pandas"], a: 2, e: "zip(*matrix) ใช้ unpacking operator (*) ร่วมกับ zip() เป็น Pythonic idiom ระดับสูง" },
  { q: "HumanEval benchmark มีกี่โจทย์?", o: ["50", "100", "164", "500"], a: 2, e: "164 โจทย์ Python จาก OpenAI — ให้ docstring แล้วให้โมเดลเขียนโค้ดให้ผ่าน test case" },
  { q: "Data Contamination คืออะไร?", o: ["ข้อมูลเสียหาย", "โมเดลเคยเห็นโจทย์ทดสอบตอน training", "ไวรัสในข้อมูล", "ข้อมูลซ้ำ"], a: 1, e: "ปัญหาที่โมเดลเคยเห็นโจทย์ทดสอบตอน training ทำให้คะแนนสูงเกินจริง" },
  { q: "Benchmark ใดแก้ปัญหา Data Contamination?", o: ["HumanEval", "MBPP", "LiveCodeBench", "BigCodeBench"], a: 2, e: "LiveCodeBench ใช้โจทย์ใหม่ที่เพิ่งสร้างหลังจากโมเดล train เสร็จ" },
  { q: "Attention Heads ของ 1.5B มีกี่ตัว?", o: ["8", "14", "24", "32"], a: 1, e: "14 heads — เหมือน 14 คนอ่านโค้ดพร้อมกัน แต่ละคนจับจุดต่างกัน" },
  { q: "Annealing ในการ train LLM คืออะไร?", o: ["เพิ่ม learning rate", "ลด learning rate ช่วงท้าย", "หยุด training", "เปลี่ยน dataset"], a: 1, e: "เทคนิคลด learning rate ช่วงท้ายของ training เหมือนค่อยๆ ลดไฟเตาอบ ให้สุกสม่ำเสมอ" },
  { q: "ข้อใดเป็นข้อได้เปรียบของการ deploy LLM แบบ offline?", o: ["แม่นยำกว่า Cloud", "ไม่ต้องใช้ internet ไม่มีค่า API", "รองรับภาษามากกว่า", "Update อัตโนมัติ"], a: 1, e: "ไม่ต้องใช้ internet ไม่มีค่า API — เหมาะกับโรงเรียนที่ internet ไม่เสถียร" },
  { q: "Block Coding ใน METTO ใช้เครื่องมือใด?", o: ["Scratch", "Blockly", "App Inventor", "MakeCode"], a: 1, e: "ใช้ Blockly บนเว็บ — ระบบแปลงเป็นสตริงคำสั่ง แล้วส่งไปยัง ESP32 ผ่าน HTTP" }
];

var quizAnswered = {};

function renderQuiz() {
  var c = document.getElementById('quizContainer');
  if (!c) return;
  var html = '';
  for (var i = 0; i < quizData.length; i++) {
    var q = quizData[i];
    var answered = quizAnswered[i] !== undefined;
    var chosen = quizAnswered[i];
    html += '<div class="quiz-q" id="qq' + i + '" style="border-bottom:1px solid rgba(255,255,255,0.06);padding:1rem 0">';
    html += '<p style="color:var(--text-primary);font-weight:600;font-size:0.9rem;margin-bottom:0.6rem">' + (i + 1) + '. ' + q.q + '</p>';
    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem">';
    for (var j = 0; j < q.o.length; j++) {
      var letter = String.fromCharCode(65 + j);
      var bg = 'rgba(255,255,255,0.03)';
      if (answered && j === q.a) bg = 'rgba(16,185,129,0.15)';
      else if (answered && j === chosen && chosen !== q.a) bg = 'rgba(239,68,68,0.15)';
      var cur = answered ? 'default' : 'pointer';
      html += '<button ' + (answered ? 'disabled' : '') + ' onclick="answerQuiz(' + i + ',' + j + ')" style="text-align:left;padding:0.5rem 0.8rem;border-radius:6px;border:1px solid rgba(255,255,255,0.1);background:' + bg + ';color:var(--text-secondary);cursor:' + cur + ';font-size:0.82rem;transition:all 0.2s">' + letter + '. ' + q.o[j] + '</button>';
    }
    html += '</div>';
    if (answered) {
      var color = chosen === q.a ? 'var(--accent-green)' : 'var(--accent-red)';
      var msg = chosen === q.a ? '&#10004; ถูกต้อง!' : '&#10008; ผิด — คำตอบคือ ' + String.fromCharCode(65 + q.a);
      html += '<p style="color:' + color + ';font-size:0.82rem;margin-top:0.5rem">' + msg + ' — ' + q.e + '</p>';
    }
    html += '</div>';
  }
  c.innerHTML = html;
  // Update score
  var score = 0;
  for (var k in quizAnswered) {
    if (quizAnswered[k] === quizData[k].a) score++;
  }
  document.getElementById('quizScore').textContent = score;
  var totalEl = document.getElementById('quizTotal');
  if (totalEl) totalEl.textContent = quizData.length;
}

function answerQuiz(qi, oi) {
  if (quizAnswered[qi] !== undefined) return;
  quizAnswered[qi] = oi;
  renderQuiz();
  document.getElementById('qq' + qi).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetQuiz() {
  quizAnswered = {};
  renderQuiz();
}

// Run immediately
renderQuiz();
