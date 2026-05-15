// ===== QUIZ PART 2: 100 Professor-style Questions =====
// Questions a professor would ask pointing at the report/code

var quiz2 = [
    // --- CODE: test_opencoder.py ---
    { q: "บรรทัด os.environ['HF_HUB_DISABLE_SYMLINKS_WARNING']='1' ทำอะไร?", o: ["ปิด GPU", "ปิด warning เรื่อง symlink ของ HuggingFace", "ตั้งค่า model path", "เปิด debug mode"], a: 1, e: "ปิด warning ที่ HuggingFace Hub แจ้งเรื่อง symlink บน Windows ซึ่งไม่กระทบการทำงาน" },
    { q: "ทำไมต้อง redirect stderr ไป devnull ในโค้ด?", o: ["ป้องกัน virus", "PowerShell ตัด process เมื่อเห็น stderr", "ประหยัด memory", "เพิ่มความเร็ว"], a: 1, e: "PowerShell จะตัด process ทันทีเมื่อเจอ output ใน stderr ต้อง redirect ไป devnull ก่อน import" },
    { q: "sys.stderr = open(os.devnull, 'w') คำว่า devnull คืออะไร?", o: ["ไฟล์ log", "ถังขยะของ OS ที่เขียนแล้วหายไป", "temp folder", "error file"], a: 1, e: "os.devnull = /dev/null (Linux) หรือ NUL (Windows) คือ 'หลุมดำ' ที่เขียนอะไรลงไปก็หายไป" },
    { q: "AutoModelForCausalLM คืออะไร?", o: ["โมเดลจำแนกรูป", "โมเดลสร้างข้อความแบบ left-to-right", "โมเดลแปลภาษา", "โมเดลสรุปข้อความ"], a: 1, e: "Causal LM = โมเดลที่สร้างข้อความทีละ token จากซ้ายไปขวา (auto-regressive)" },
    { q: "AutoTokenizer ทำหน้าที่อะไร?", o: ["โหลด weights", "แปลงข้อความเป็นตัวเลข (tokens)", "สร้างกราฟ", "ตรวจ syntax"], a: 1, e: "Tokenizer แปลงข้อความภาษามนุษย์เป็นตัวเลข (token IDs) ที่โมเดลเข้าใจ" },
    { q: "trust_remote_code=True หมายความว่าอะไร?", o: ["ดาวน์โหลดเร็วขึ้น", "อนุญาตให้รันโค้ดจาก HuggingFace repo", "เปิด encryption", "ปิด firewall"], a: 1, e: "อนุญาตให้ transformers รันโค้ด Python ที่อยู่ใน model repo เพราะบาง model มี custom code" },
    { q: "torch.device('cuda' if torch.cuda.is_available() else 'cpu') ทำอะไร?", o: ["สร้าง GPU ใหม่", "เช็คว่ามี GPU ใช้ไหม ถ้ามีใช้ GPU ถ้าไม่มีใช้ CPU", "ดาวน์โหลด CUDA", "ติดตั้ง driver"], a: 1, e: "ตรวจว่าเครื่องมี NVIDIA GPU + CUDA พร้อมหรือไม่ ถ้ามีก็ใช้ GPU (เร็วกว่า) ถ้าไม่ก็ fallback เป็น CPU" },
    { q: "model.to(device) ทำอะไร?", o: ["บันทึกโมเดล", "ย้ายโมเดลทั้งหมดไปอยู่บน GPU หรือ CPU", "ลบโมเดล", "compress โมเดล"], a: 1, e: "ย้าย weights ทั้งหมดของโมเดลไปไว้บน device ที่เลือก (cuda:0 = GPU)" },
    { q: "apply_chat_template ทำหน้าที่อะไร?", o: ["สร้าง GUI", "จัดรูปแบบ prompt ตาม chat format ของโมเดล", "แปลภาษา", "สร้างกราฟ"], a: 1, e: "แปลง messages list ให้เป็น format ที่โมเดลนั้นๆ คาดหวัง เช่น เพิ่ม special tokens" },
    { q: "add_generation_prompt=True คืออะไร?", o: ["เพิ่ม prompt ให้ยาวขึ้น", "เพิ่ม token บอกโมเดลว่าถึงตาตอบแล้ว", "เพิ่มคำถามใหม่", "ซ่อน prompt"], a: 1, e: "เพิ่ม token พิเศษท้าย input เพื่อบอกโมเดลว่าถึงเวลาเริ่มสร้างคำตอบ" },
    { q: "torch.no_grad() ทำอะไร?", o: ["ปิดโมเดล", "ปิดการคำนวณ gradient เพื่อประหยัด memory", "เพิ่ม learning rate", "reset weights"], a: 1, e: "ปิด gradient computation เพราะไม่ได้ train — ประหยัด VRAM และเร็วขึ้น" },
    { q: "model.generate() คืออะไร?", o: ["train โมเดล", "สั่งให้โมเดลสร้าง tokens ใหม่จาก input", "ดาวน์โหลดโมเดล", "ลบ output เก่า"], a: 1, e: "สั่งให้โมเดลสร้าง output tokens ทีละตัว (auto-regressive generation) จนครบ max_new_tokens" },
    { q: "do_sample=True ต่างจาก False อย่างไร?", o: ["True = เร็วกว่า", "True = สุ่มตาม probability, False = เลือกตัวที่น่าจะที่สุดเสมอ", "True = ใช้ GPU", "ไม่ต่างกัน"], a: 1, e: "True = sampling (สุ่มตาม probability distribution), False = greedy (เลือก token ที่มี probability สูงสุดเสมอ)" },
    { q: "out[0][inputs.shape[1]:] หมายความว่าอะไร?", o: ["เอา output ทั้งหมด", "ตัดส่วน input ออก เหลือแค่ส่วนที่โมเดลสร้างใหม่", "เอาแค่ input", "สลับ input กับ output"], a: 1, e: "output ของ generate รวม input+output ดังนั้นต้อง slice ตัด input ออก เหลือแค่ generated tokens" },
    { q: "skip_special_tokens=True ใน decode ทำอะไร?", o: ["ข้าม error", "ลบ special tokens เช่น [EOS] [PAD] ออกจากผลลัพธ์", "เพิ่ม tokens", "แปลเป็นไทย"], a: 1, e: "ลบ special tokens (เช่น <|endoftext|>) ที่มนุษย์ไม่ต้องเห็น ออกจากข้อความผลลัพธ์" },
    { q: "ทำไมต้อง sys.stdout.flush()?", o: ["ลบ output", "บังคับให้ print แสดงผลทันที ไม่ buffer", "reset terminal", "เปลี่ยนสี"], a: 1, e: "Python อาจ buffer stdout ทำให้ print ไม่ออกทันที flush() บังคับให้แสดงผลทันที" },
    { q: "json.dump(results, f, indent=2) ทำอะไร?", o: ["อ่าน JSON", "เขียน dict/list เป็นไฟล์ JSON แบบจัดย่อหน้า", "ลบไฟล์", "compress ไฟล์"], a: 1, e: "เขียน results ลงไฟล์เป็น JSON format โดย indent=2 ทำให้อ่านง่าย (pretty print)" },
    // --- CODE: evaluate.py ---
    { q: "re.search() ต่างจาก re.match() อย่างไร?", o: ["เหมือนกัน", "search หาทั้ง string, match หาแค่ต้น string", "search เร็วกว่า", "match หาทั้ง string"], a: 1, e: "re.search() หา pattern ที่ไหนก็ได้ใน string, re.match() หาเฉพาะตั้งแต่ต้น string" },
    { q: "re.DOTALL flag ทำอะไร?", o: ["ค้นหาเร็วขึ้น", "ให้ . (dot) match กับ newline ด้วย", "เปลี่ยนเป็น case insensitive", "ลบ whitespace"], a: 1, e: "ปกติ . ไม่ match newline แต่ re.DOTALL ทำให้ . match ทุกตัวอักษรรวม newline" },
    { q: "subprocess.run() ทำอะไรใน evaluate.py?", o: ["import โค้ด", "รันโค้ด Python ใน process ใหม่แยกต่างหาก", "แก้โค้ด", "ส่ง email"], a: 1, e: "สร้าง Python process ใหม่เพื่อรันโค้ดที่โมเดลสร้าง แยกจาก process หลัก ป้องกัน crash" },
    { q: "timeout=10 ใน subprocess หมายความว่าอะไร?", o: ["รอ 10 นาที", "ถ้าโค้ดรันเกิน 10 วินาทีจะถูกหยุดอัตโนมัติ", "ลอง 10 ครั้ง", "หน่วง 10 วิ"], a: 1, e: "ถ้าโค้ดรันนานเกิน 10 วินาที (เช่น infinite loop) จะถูก kill อัตโนมัติ" },
    { q: "capture_output=True ทำอะไร?", o: ["ปิด output", "จับ stdout และ stderr ของ subprocess ไว้ในตัวแปร", "บันทึกไฟล์", "แสดงผลทันที"], a: 1, e: "จับ stdout + stderr ของ child process เก็บไว้ใน result.stdout และ result.stderr" },
    { q: "sys.executable คืออะไร?", o: ["ชื่อไฟล์ script", "path ไปยัง Python interpreter ที่กำลังรันอยู่", "ชื่อ OS", "version ของ Python"], a: 1, e: "path เต็มของ Python interpreter เช่น C:/conda/envs/aiexam/python.exe ใช้เพื่อให้ subprocess ใช้ Python ตัวเดียวกัน" },
    { q: "matplotlib.use('Agg') คืออะไร?", o: ["เปิดหน้าต่างกราฟ", "ใช้ backend ที่สร้างภาพโดยไม่ต้องเปิดหน้าต่าง", "เปลี่ยนสีกราฟ", "เพิ่มความละเอียด"], a: 1, e: "Agg = Anti-Grain Geometry backend ที่ render กราฟเป็นไฟล์ภาพโดยไม่ต้องเปิด GUI window" },
    { q: "ax.bar_label(bars1, padding=3) ทำอะไร?", o: ["เปลี่ยนสี bar", "แสดงตัวเลขบนหัว bar chart", "ซ่อน bar", "เพิ่ม bar ใหม่"], a: 1, e: "แสดง data label (ตัวเลข) บนหัวของแต่ละ bar โดยเว้นระยะ 3 pixel" },
    { q: "dpi=150 ใน savefig หมายความว่าอะไร?", o: ["ขนาดไฟล์ 150KB", "ความละเอียด 150 dots per inch", "150 สี", "150 pixel"], a: 1, e: "Dots Per Inch = ความละเอียดของภาพที่บันทึก 150 dpi เหมาะสำหรับรายงาน" },
    { q: "plt.tight_layout() ทำอะไร?", o: ["ลบกราฟ", "ปรับ margins อัตโนมัติไม่ให้ label ถูกตัด", "เปลี่ยนขนาด", "เพิ่ม grid"], a: 1, e: "ปรับ padding/margins ของกราฟอัตโนมัติ ป้องกัน axis label หรือ title ถูกตัดออกจากภาพ" },
    // --- COMMANDS / ENVIRONMENT ---
    { q: "คำสั่ง conda create -n aiexam python=3.10 -y แต่ละส่วนคืออะไร?", o: ["create = ลบ env", "-n = ตั้งชื่อ env, python=3.10 = กำหนด version, -y = ตอบ yes อัตโนมัติ", "-y = ปิด env", "python=3.10 = ใช้ pip 3.10"], a: 1, e: "conda create สร้าง env ใหม่, -n aiexam ตั้งชื่อ, python=3.10 ระบุ version, -y ข้ามคำถาม yes/no" },
    { q: "conda activate aiexam ทำอะไร?", o: ["ลบ environment", "เปลี่ยนไปใช้ environment ชื่อ aiexam", "ดาวน์โหลด Python", "สร้าง env ใหม่"], a: 1, e: "สลับ shell ให้ใช้ Python และ packages ที่ติดตั้งใน env aiexam แทน base" },
    { q: "pip install transformers accelerate torch คือติดตั้งอะไรบ้าง?", o: ["3 เกม", "transformers=HuggingFace lib, accelerate=เครื่องมือเร่ง, torch=PyTorch", "3 ภาษา", "3 OS"], a: 1, e: "transformers = โหลด/รัน LLM, accelerate = จัดการ GPU/multi-device, torch = PyTorch framework สำหรับ deep learning" },
    { q: "infly/OpenCoder-1.5B-Instruct หมายความว่าอะไร?", o: ["URL ของเว็บ", "HuggingFace repo: infly=องค์กร, OpenCoder-1.5B-Instruct=ชื่อโมเดล", "ชื่อไฟล์", "ชื่อ conda env"], a: 1, e: "infly = ชื่อองค์กรบน HuggingFace, OpenCoder-1.5B-Instruct = ชื่อ model ที่ผ่าน SFT แล้ว" },
    { q: "Instruct ต่อท้ายชื่อโมเดลหมายความว่าอะไร?", o: ["version ล่าสุด", "ผ่าน instruction tuning แล้ว ตอบคำถามได้", "ยังไม่ train เสร็จ", "สำหรับ mobile"], a: 1, e: "Instruct = ผ่าน SFT (Supervised Fine-Tuning) แล้ว ทำให้ตอบคำถามเป็น chat ได้ ต่างจาก Base ที่แค่ต่อข้อความ" },
    // --- REPORT GRAPHS ---
    { q: "กราฟ Pass/Fail แท่งสีเขียวหมายถึงอะไร?", o: ["เวลาที่ใช้", "จำนวนข้อที่ผ่าน (Pass)", "จำนวน error", "ขนาดโค้ด"], a: 1, e: "แท่งสีเขียว = จำนวน prompt ที่โมเดลสร้างโค้ดผ่าน test case (Pass)" },
    { q: "กราฟ Inference Time สีเขียว/ส้ม/แดง แบ่งตามอะไร?", o: ["ระดับความยาก", "เวลา: เขียว<5s, ส้ม 5-10s, แดง>10s", "Pass/Fail", "ขนาดโค้ด"], a: 1, e: "แบ่งตามเวลา: เขียว = เร็ว (<5s), ส้ม = ปานกลาง (5-10s), แดง = ช้า (>10s)" },
    { q: "เส้นประสีน้ำเงินในกราฟ Inference Time คืออะไร?", o: ["Median", "ค่าเฉลี่ย (Average) ของเวลาทั้งหมด", "Maximum", "Minimum"], a: 1, e: "เส้น Average ~4.2s แสดงค่าเฉลี่ยเวลา inference ของ 15 prompts ทั้งหมด" },
    { q: "Donut chart 86.7% แสดงอะไร?", o: ["ความเร็ว", "อัตราส่วน Pass(13) ต่อ Fail(2) ของ pass@1", "accuracy ของ training", "ขนาดโมเดล"], a: 1, e: "แสดงสัดส่วน 13 ข้อผ่าน (สีเขียว) ต่อ 2 ข้อไม่ผ่าน (สีแดง) จากทั้งหมด 15 ข้อ" },
    // --- DIRECTORY STRUCTURE ---
    { q: "โฟลเดอร์ input/ เก็บอะไร?", o: ["โค้ดโมเดล", "ไฟล์ .txt ที่เป็นโจทย์ prompt 15 ข้อ", "ผลลัพธ์", "กราฟ"], a: 1, e: "เก็บ 15 ไฟล์ .txt เช่น prompt_01_sum_even.txt แต่ละไฟล์คือโจทย์ที่ส่งให้โมเดล" },
    { q: "โฟลเดอร์ output/ เก็บอะไร?", o: ["โจทย์", "โค้ดที่โมเดลสร้าง + summary.json + กราฟ", "model weights", "log files"], a: 1, e: "เก็บ output 15 ไฟล์ (โค้ดที่โมเดลสร้าง), summary.json (เวลา), eval_results.json (ผลตรวจ), กราฟ PNG" },
    { q: "summary.json เก็บข้อมูลอะไร?", o: ["โค้ดทั้งหมด", "ชื่อ prompt file + เวลา inference แต่ละข้อ", "คะแนนสอบ", "model config"], a: 1, e: "เก็บ array ของ {prompt_file, time_sec} บันทึกเวลา inference ของแต่ละ prompt" },
    { q: "eval_results.json เก็บข้อมูลอะไร?", o: ["เวลา inference", "ผลตรวจแต่ละข้อ: prompt, level, status, expected, actual, error", "model weights", "input prompts"], a: 1, e: "เก็บผลการประเมินทุกข้อ รวม expected vs actual output และ error message ถ้ามี" },
    // --- CONCEPTS ---
    { q: "pass@1 หมายความว่าอะไร?", o: ["ผ่านรอบแรก ลองครั้งเดียว", "ผ่านอย่างน้อย 1 ใน 10 ครั้ง", "คะแนน 1%", "pass เพราะมี 1 test case"], a: 0, e: "pass@1 = ลองสร้างคำตอบ 1 ครั้ง แล้วผ่าน test case ทันที ไม่ให้โอกาสลองใหม่" },
    { q: "ถ้า pass@1 = 86.7% หมายความว่าอะไร?", o: ["ใช้เวลา 86.7% ของ timeout", "โมเดลสร้างโค้ดผ่าน test 13 จาก 15 ข้อ ในการลองครั้งเดียว", "VRAM ใช้ 86.7%", "accuracy ตอน training"], a: 1, e: "13/15 = 86.7% ของโจทย์ โมเดลสร้างโค้ดที่ผ่าน test case ได้ในครั้งแรก" },
    { q: "Tokenizer ใน LLM ทำหน้าที่อะไร?", o: ["สร้างกราฟ", "แบ่งข้อความเป็นชิ้นเล็กๆ (tokens) แล้วแปลงเป็นตัวเลข", "train โมเดล", "ตรวจ grammar"], a: 1, e: "แปลง 'Hello world' เป็น [15496, 995] (token IDs) ที่โมเดลเข้าใจ แต่ละโมเดลมี tokenizer ต่างกัน" },
    { q: "Chat Template คืออะไร?", o: ["Template สร้างเว็บ", "รูปแบบจัดเรียง message ที่โมเดลนั้นๆ คาดหวัง", "Template อีเมล", "UI framework"], a: 1, e: "แต่ละโมเดลคาดหวัง format ต่างกัน เช่น <|user|> ... <|assistant|> apply_chat_template จัดให้อัตโนมัติ" },
    { q: "Token คืออะไรในบริบท LLM?", o: ["เหรียญ", "ชิ้นส่วนเล็กๆ ของข้อความ อาจเป็นคำ ส่วนของคำ หรือตัวอักษร", "รหัสผ่าน", "API key"], a: 1, e: "ชิ้นส่วนข้อความ เช่น 'function' อาจเป็น 1 token, 'hysteresis' อาจถูกแบ่งเป็น 3 tokens" },
    { q: "Auto-regressive generation คืออะไร?", o: ["สร้างทุก token พร้อมกัน", "สร้าง token ทีละตัว ใช้ตัวก่อนหน้าเป็น context", "สร้างแบบสุ่ม", "copy จาก training data"], a: 1, e: "สร้าง token ทีละตัวตามลำดับ โดยใช้ input + tokens ที่สร้างไปแล้ว เป็น context สำหรับตัวถัดไป" },
    // --- SPECIFIC TEST CASES ---
    { q: "sum_even([1,2,3,4,5,6]) ควรได้คำตอบเท่าไร?", o: ["21", "12", "6", "9"], a: 1, e: "เลขคู่คือ 2+4+6 = 12" },
    { q: "count_vowels('Hello World') ควรได้เท่าไร?", o: ["2", "3", "4", "5"], a: 1, e: "สระคือ e, o, o = 3 ตัว (case insensitive)" },
    { q: "fizzbuzz(5) ควรได้ผลลัพธ์อะไร?", o: ["[1,2,3,4,5]", "['1','2','Fizz','4','Buzz']", "['Fizz','Buzz']", "[1,2,'Fizz',4,'Buzz']"], a: 1, e: "3 หาร 3 ลงตัว=Fizz, 5 หาร 5 ลงตัว=Buzz ที่เหลือเป็นตัวเลข string" },
    { q: "binary_search([1,3,5,7,9], 5) ควรคืนค่าอะไร?", o: ["5", "3", "2", "1"], a: 2, e: "ค่า 5 อยู่ที่ index 2 (นับจาก 0) ในอาร์เรย์ [1,3,5,7,9]" },
    { q: "bubble_sort ใช้อัลกอริทึมแบบไหน?", o: ["แบ่งครึ่งแล้วเรียง", "เปรียบเทียบคู่ที่ติดกันแล้วสลับ ทำซ้ำจนเรียงเสร็จ", "ใส่ทีละตัวในตำแหน่งที่ถูก", "เลือกตัวน้อยสุดมาก่อน"], a: 1, e: "เปรียบเทียบสมาชิกที่อยู่ติดกัน สลับถ้าไม่เรียง ทำซ้ำหลายรอบจนไม่มีการสลับ" },
];

// Push to main quizData
quizData.push.apply(quizData, quiz2);
