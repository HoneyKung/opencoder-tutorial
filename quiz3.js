// ===== QUIZ PART 3: 50 more Professor-style Questions =====

var quiz3 = [
    // --- MORE CODE DETAILS ---
    { q: "ANSWERS dict ใน evaluate.py เก็บอะไร?", o: ["model weights", "เฉลย test case + expected output + level ของทุก prompt", "input prompts", "inference time"], a: 1, e: "เก็บ test code, expected output, และระดับความยาก สำหรับเทียบกับโค้ดที่โมเดลสร้าง" },
    { q: "full_code = code + '\\n' + answer['test'] ทำอะไร?", o: ["ลบโค้ด", "รวมโค้ดที่โมเดลสร้าง + test case เข้าด้วยกัน แล้วรันทั้งก้อน", "แก้ syntax", "เพิ่ม comment"], a: 1, e: "ต่อโค้ดที่โมเดลสร้าง (เช่น def sum_even) กับ test (เช่น print(sum_even([1,2,3,4,5,6]))) แล้วรันเป็นสคริปต์เดียว" },
    { q: "result.stdout.strip() คืออะไร?", o: ["error message", "ผลลัพธ์ที่ print ออกมาจาก subprocess โดยตัด whitespace หัวท้าย", "input ของ user", "file path"], a: 1, e: "stdout = standard output ที่ subprocess print ออกมา, strip() ตัด newline/space หัวท้ายออก" },
    { q: "actual == answer['expected'] เช็คอะไร?", o: ["เช็ค syntax", "เปรียบเทียบ output จริง กับ expected output ว่าตรงกันไหม (Pass/Fail)", "เช็คเวลา", "เช็ค file size"], a: 1, e: "ถ้า string ที่ print ออกมา ตรงกับ expected = Pass ถ้าไม่ตรง = Fail" },
    { q: "[:100] ใน error[:100] หมายความว่าอะไร?", o: ["เอา 100 ตัวแรก", "ตัด string เก็บแค่ 100 ตัวอักษรแรก กัน error message ยาวเกิน", "เอา 100 ตัวสุดท้าย", "ลบ 100 ตัวแรก"], a: 1, e: "Slice เก็บแค่ 100 characters แรกของ error message ป้องกันข้อความยาวเกินไป" },
    { q: "os.makedirs(output_dir, exist_ok=True) ทำอะไร?", o: ["ลบโฟลเดอร์", "สร้างโฟลเดอร์ ถ้ามีอยู่แล้วก็ไม่ error", "ย้ายไฟล์", "rename โฟลเดอร์"], a: 1, e: "สร้าง directory ถ้ายังไม่มี, exist_ok=True = ถ้ามีอยู่แล้วก็ไม่ raise error" },
    { q: "sorted(os.listdir(input_dir)) ทำอะไร?", o: ["ลบไฟล์", "แสดงรายชื่อไฟล์ในโฟลเดอร์เรียงตามตัวอักษร", "สร้างไฟล์ใหม่", "ย้ายไฟล์"], a: 1, e: "os.listdir = list ชื่อไฟล์, sorted = เรียงตาม alphabet เพื่อให้รัน prompt_01 ก่อน prompt_02" },
    { q: "fname.endswith('.txt') เช็คอะไร?", o: ["เช็คขนาดไฟล์", "เช็คว่าชื่อไฟล์ลงท้ายด้วย .txt หรือไม่", "เช็ค encoding", "เช็ค permission"], a: 1, e: "กรองเฉพาะไฟล์ .txt ข้ามไฟล์อื่นเช่น .json หรือ __pycache__" },
    { q: "time.time() คืนค่าอะไร?", o: ["วันที่", "จำนวนวินาทีตั้งแต่ 1 มกราคม 1970 (Unix timestamp)", "เวลาปัจจุบัน string", "timezone"], a: 1, e: "Unix timestamp เป็นตัวเลขทศนิยม ใช้ลบกัน 2 ค่าเพื่อวัดเวลาที่ผ่านไป" },
    { q: "elapsed = time.time() - start คำนวณอะไร?", o: ["เวลาปัจจุบัน", "เวลาที่ใช้ในการ inference (วินาที)", "เวลา download", "เวลา compile"], a: 1, e: "ลบ timestamp ก่อนรัน กับหลังรัน ได้เวลาที่ใช้รัน inference เป็นวินาที" },
    // --- MODEL ARCHITECTURE ---
    { q: "1.5B parameters มีขนาดเท่าไรบนดิสก์ (FP16)?", o: ["500MB", "~3GB", "10GB", "500GB"], a: 1, e: "1.5B x 2 bytes (FP16) = ~3GB บนดิสก์ + overhead จาก model config" },
    { q: "Hidden Size ของ OpenCoder-1.5B คือเท่าใด?", o: ["512", "1024", "1536", "2048"], a: 2, e: "1536 = ขนาด vector ที่แทน token แต่ละตัวในโมเดล" },
    { q: "Self-Attention ทำหน้าที่อะไร?", o: ["จำข้อมูลเก่า", "ให้แต่ละ token มองเห็นและสัมพันธ์กับ token อื่นทุกตัว", "ลบ token ซ้ำ", "แปลภาษา"], a: 1, e: "ทุก token คำนวณ attention weight กับ token อื่นทุกตัวใน context เพื่อเข้าใจความสัมพันธ์" },
    { q: "Causal Masking คืออะไร?", o: ["ซ่อนข้อมูลส่วนตัว", "ป้องกันไม่ให้โมเดลมองเห็น token ในอนาคต", "mask หน้าจอ", "ลบ noise"], a: 1, e: "ใน Causal LM token ที่ตำแหน่ง i มองเห็นได้เฉพาะ token 1..i ไม่เห็นตำแหน่ง i+1 เป็นต้นไป" },
    { q: "Layer Normalization ทำอะไร?", o: ["เพิ่ม layer", "ปรับค่าใน layer ให้มี mean=0, std=1 ช่วยให้ train เสถียร", "ลบ layer", "เปลี่ยนสี layer"], a: 1, e: "Normalize ค่าในแต่ละ layer เพื่อป้องกัน gradient exploding/vanishing ช่วยให้ training เสถียร" },
    // --- PRACTICAL / REPORT ---
    { q: "ทำไมเลือกใช้ HuggingFace ไม่ใช้ ONNX?", o: ["เร็วกว่า", "HuggingFace ให้ API ง่าย โหลดโมเดลแค่ 2 บรรทัด", "ฟรี", "รองรับภาษาไทย"], a: 1, e: "HuggingFace transformers ใช้ง่าย: AutoTokenizer + AutoModel โหลดโมเดลพร้อมใช้แค่ 2-3 บรรทัด" },
    { q: "requirements.txt ใช้ทำอะไร?", o: ["เก็บโค้ด", "ระบุ library + version ที่ต้องติดตั้ง ให้คนอื่น reproduce ได้", "เก็บผลลัพธ์", "เก็บ password"], a: 1, e: "ไฟล์ที่ระบุ dependencies เช่น torch>=2.0, transformers ใช้ pip install -r requirements.txt" },
    { q: "README.md ในโปรเจคมีไว้ทำอะไร?", o: ["เก็บโค้ด", "อธิบายวิธีใช้โปรเจค ขั้นตอนติดตั้ง และวิธีรัน", "เก็บ model weights", "เก็บข้อสอบ"], a: 1, e: "เอกสารหลักอธิบายโปรเจค: วิธีติดตั้ง, วิธีรัน, โครงสร้างไฟล์, ผลลัพธ์ที่คาดหวัง" },
    { q: "ทำไมถึงใส่ try-except รอบการโหลดโมเดล?", o: ["ไม่จำเป็น", "จับ error ได้ เช่น VRAM ไม่พอ หรือ download ล้มเหลว แล้วแสดงข้อความที่เข้าใจง่าย", "เพิ่มความเร็ว", "ลด memory"], a: 1, e: "ป้องกัน crash กรณี VRAM ไม่พอ, internet หลุด, หรือ model file เสียหาย แสดง error ชัดเจน" },
    { q: "traceback.print_exc() ทำอะไร?", o: ["ลบ error", "แสดง stack trace เต็มของ error ว่าพังที่บรรทัดไหน", "restart program", "แก้ error อัตโนมัติ"], a: 1, e: "แสดง full stack trace: ชื่อ error, message, และบรรทัดที่เกิดปัญหา ช่วยให้ debug ได้ง่าย" },
    { q: "sys.exit(1) เลข 1 หมายความว่าอะไร?", o: ["exit ปกติ", "exit code 1 = จบโปรแกรมแบบ error (0 = สำเร็จ)", "รอ 1 วินาที", "restart"], a: 1, e: "exit code 0 = สำเร็จ, 1 = error ใช้บอก OS/script อื่นว่าโปรแกรมจบแบบไม่สำเร็จ" },
    { q: "ensure_ascii=False ใน json.dump ทำอะไร?", o: ["ปิด ASCII", "อนุญาตให้เขียนภาษาไทย/unicode ลง JSON ได้โดยตรง", "เข้ารหัส", "ลบ unicode"], a: 1, e: "ถ้าไม่ใส่ ภาษาไทยจะถูกแปลงเป็น \\uXXXX ใส่ False ให้เขียนภาษาไทยตรงๆ อ่านง่าย" },
    // --- GRAPH INTERPRETATION ---
    { q: "กราฟ Inference Time ข้อ 15 (tokenize_cmd) สูงมากเพราะอะไร?", o: ["GPU ร้อน", "โมเดล generate โค้ดยาวมาก (~400 tokens) จึงใช้เวลานาน", "ข้อนี้ยากสุด", "error timeout"], a: 1, e: "โมเดลสร้างโค้ด+comment ยาวมากเกือบเต็ม max_new_tokens=400 จึงใช้เวลา 11.9s" },
    { q: "ข้อ 12 (matrix_transpose) เร็วสุด 1.2s เพราะอะไร?", o: ["ข้อง่ายสุด", "โมเดลตอบสั้นมากแค่ 1 บรรทัด zip(*matrix) จึงสร้าง token น้อย", "GPU เร็วขึ้น", "cache ช่วย"], a: 1, e: "คำตอบแค่ return [list(row) for row in zip(*matrix)] สั้นมาก สร้าง token น้อย = เร็ว" },
    { q: "ทำไม prompt_09 (Easy กว่า prompt_15) ใช้เวลามากกว่าบาง Hard?", o: ["GPU lag", "เพราะ inference time ขึ้นกับความยาว output ไม่ใช่ความยาก", "ข้อ 9 ยากกว่าจริง", "random"], a: 1, e: "prompt_09 สร้างโค้ดยาว (8.5s) แม้เป็น Medium ส่วนบาง Hard ตอบสั้น — เวลาขึ้นกับ output length" },
    { q: "axhline ในโค้ดสร้างกราฟคืออะไร?", o: ["แท่งกราฟ", "เส้นแนวนอน (horizontal line) ข้าม chart ทั้งอัน", "จุดบนกราฟ", "title ของกราฟ"], a: 1, e: "ax.axhline วาดเส้นแนวนอนข้ามกราฟ ใช้แสดงค่าเฉลี่ย (average line)" },
    // --- LIBRARY SPECIFICS ---
    { q: "Chart.js คืออะไร?", o: ["Python library", "JavaScript library สร้าง interactive chart บนเว็บ", "CSS framework", "Database"], a: 1, e: "JavaScript library สำหรับสร้าง responsive interactive charts บนเว็บ ใช้ canvas element" },
    { q: "CDN ที่โหลด Chart.js คืออะไร?", o: ["Cloud server", "Content Delivery Network = เครือข่ายเซิร์ฟเวอร์กระจายทั่วโลกส่งไฟล์เร็ว", "ชื่อ library", "Database"], a: 1, e: "Content Delivery Network — โหลด library จากเซิร์ฟเวอร์ที่ใกล้ผู้ใช้ที่สุด ไม่ต้องเก็บไฟล์เอง" },
    { q: "accelerate library ทำอะไร?", o: ["เร่งอินเทอร์เน็ต", "ช่วยจัดการ GPU memory และ multi-device loading", "accelerate Python", "เร่ง download"], a: 1, e: "ช่วยโหลดโมเดลขนาดใหญ่ จัดสรร memory อัตโนมัติ รองรับ multi-GPU และ mixed precision" },
    // --- EDGE CASES & ERRORS ---
    { q: "ถ้า GPU VRAM ไม่พอจะเกิดอะไร?", o: ["รันช้าลง", "CUDA out of memory error โมเดลโหลดไม่ได้", "ใช้ CPU อัตโนมัติ", "ไม่มีผลอะไร"], a: 1, e: "PyTorch จะ raise CUDA out of memory error ต้องลดขนาดโมเดล ใช้ quantization หรือเปลี่ยนเป็น CPU" },
    { q: "ถ้า internet หลุดระหว่างโหลดโมเดลจะเกิดอะไร?", o: ["ใช้ cache อัตโนมัติ", "ดาวน์โหลดล้มเหลว error หรือใช้ cache ถ้าเคยโหลดแล้ว", "ไม่มีผล", "switch เป็น offline mode"], a: 1, e: "ถ้าเคยโหลดแล้ว HuggingFace จะใช้ cache ถ้าไม่เคย จะ error connection" },
    { q: "ถ้าโค้ดที่โมเดลสร้างมี infinite loop จะเกิดอะไร?", o: ["รันไม่จบ", "subprocess ถูก kill หลัง timeout 10 วินาที", "crash ทั้งระบบ", "ข้าม error"], a: 1, e: "subprocess.run มี timeout=10 ถ้าโค้ดรันเกิน 10 วินาทีจะถูก kill อัตโนมัติ ป้องกัน hang" },
    { q: "ทำไมรันโค้ดของโมเดลใน subprocess แทนที่จะใช้ exec()?", o: ["เร็วกว่า", "ปลอดภัยกว่า — ถ้าโค้ดพังจะพังแค่ subprocess ไม่กระทบ main script", "ง่ายกว่า", "ไม่ต่างกัน"], a: 1, e: "exec() รันใน process เดียวกัน ถ้าโค้ดพัง/วนลูป main script พังด้วย subprocess แยก process ปลอดภัยกว่า" },
    // --- PIPELINE STEPS ---
    { q: "ขั้นตอนแรกของ pipeline คืออะไร?", o: ["โหลดโมเดล", "เขียน prompts 15 ข้อ ใส่โฟลเดอร์ input/", "สร้างกราฟ", "ตรวจผล"], a: 1, e: "เตรียม prompt 15 ข้อเป็นไฟล์ .txt แบ่ง 3 ระดับ (Easy/Medium/Hard) 5 ข้อต่อระดับ" },
    { q: "ขั้นตอนสุดท้ายของ pipeline คืออะไร?", o: ["โหลดโมเดล", "สร้าง prompt", "รัน evaluate.py สร้างกราฟ + JSON ผลลัพธ์", "ดาวน์โหลดโมเดล"], a: 2, e: "evaluate.py ตรวจโค้ด เทียบผลลัพธ์ สร้าง JSON + กราฟ Pass/Fail และ Inference Time" },
    { q: "ทำไมต้องแบ่งโจทย์ 3 ระดับ?", o: ["ตาม requirement", "เพื่อวัดว่าโมเดลรับมือกับความยากต่างกันได้แค่ไหน", "สุ่ม", "ไม่มีเหตุผล"], a: 1, e: "แบ่ง Easy/Medium/Hard เพื่อวิเคราะห์ว่า performance ลดลงตามความยากหรือไม่ และจุดอ่อนอยู่ตรงไหน" },
    { q: "Open Cookbook หมายความว่าอะไรในบริบท Paper นี้?", o: ["หนังสือทำอาหาร", "เปิดเผยสูตร (วิธีทำ) ทุกขั้นตอนของการสร้าง LLM", "ชื่อ dataset", "ชื่อ library"], a: 1, e: "เปรียบเหมือนตำราทำอาหารที่เปิดเผยสูตรทุกขั้นตอน: data pipeline, training protocol, ablation results" },
    // --- HARDWARE ---
    { q: "RTX 4050 มี VRAM เท่าไร?", o: ["4GB", "6GB", "8GB", "12GB"], a: 1, e: "NVIDIA GeForce RTX 4050 (Laptop) มี VRAM 6GB (6144MB) ใช้งาน LLM ขนาดเล็กได้" },
    { q: "CUDA คืออะไร?", o: ["ชื่อ GPU", "แพลตฟอร์มของ NVIDIA สำหรับรัน computation บน GPU", "ภาษาโปรแกรม", "OS"], a: 1, e: "Compute Unified Device Architecture = แพลตฟอร์มที่ให้เขียนโค้ดรันบน NVIDIA GPU ได้" },
    { q: "cu124 ใน PyTorch 2.6.0+cu124 หมายความว่าอะไร?", o: ["version 124", "CUDA version 12.4 ที่ PyTorch build มา", "GPU model 124", "124 cores"], a: 1, e: "cu124 = compiled กับ CUDA 12.4 ต้อง match กับ CUDA driver ที่ติดตั้งบนเครื่อง" },
    { q: "GPU เร็วกว่า CPU กี่เท่าสำหรับ LLM inference?", o: ["2-3 เท่า", "10-50 เท่า", "100-1000 เท่า", "ไม่ต่างกัน"], a: 1, e: "GPU เร็วกว่า 10-50 เท่าสำหรับ LLM inference เพราะมี parallel cores หลายพันตัว" },
    // --- EVALUATION DETAILS ---
    { q: "ทำไม prompt_15 logic ถูกแต่ยังไม่ผ่าน?", o: ["Syntax error", "โค้ดใส่ print() เพิ่มทำให้ stdout มี 2 บรรทัดแทน 1", "Runtime error", "Timeout"], a: 1, e: "โค้ด return ค่าถูก แต่ใส่ print() ด้านบนด้วย ทำให้ actual output มี 2 บรรทัด ไม่ตรงกับ expected 1 บรรทัด" },
    { q: "Hysteresis Filter ทำงานอย่างไร?", o: ["กรองเลข", "ต้องเห็นค่าใหม่ติดต่อกัน N ครั้งก่อนจึงยอมเปลี่ยนสถานะ", "เฉลี่ยค่า", "ลบ outlier"], a: 1, e: "ป้องกันการเปลี่ยนสถานะกระพริบ: ต้องเห็นค่าใหม่ติดต่อกันครบ threshold ก่อนจึงเปลี่ยน" },
    { q: "State Machine ใน prompt_11 เกี่ยวข้องกับ METTO อย่างไร?", o: ["ควบคุมมอเตอร์", "จัดการสถานะอารมณ์ของหุ่นยนต์ (เช่น Happy, Sad, Neutral)", "แปลภาษา", "สร้างเว็บ"], a: 1, e: "METTO ใช้ FSM จัดการสถานะอารมณ์: Neutral -> Happy -> Sad ตามผลจำแนกใบหน้า" },
    { q: "Adaptive Baseline ใน prompt_13 ใช้ทำอะไร?", o: ["ปรับเสียง", "ปรับค่า baseline ตามข้อมูลใหม่ที่เข้ามา ใช้กับ sensor calibration", "ปรับสี", "ปรับขนาด"], a: 1, e: "ปรับ baseline ค่อยๆ ตามข้อมูลใหม่ เช่น sensor drift ใน METTO ใช้กับ Hall Effect sensors" },
    { q: "ema_smooth([10, 20, 30], 0.5) ให้ผลอะไร?", o: ["[10, 20, 30]", "[10, 15.0, 22.5]", "[20, 25, 30]", "[10, 10, 10]"], a: 1, e: "EMA: ค่าแรก=10, ค่าที่ 2=0.5*20+0.5*10=15, ค่าที่ 3=0.5*30+0.5*15=22.5" },
    { q: "สูตร EMA คือ smoothed = alpha*new + (1-alpha)*old ค่า alpha=0.5 หมายความว่าอะไร?", o: ["ให้น้ำหนักค่าเก่ามากกว่า", "ให้น้ำหนักค่าใหม่และค่าเก่าเท่ากัน", "ใช้แค่ค่าใหม่", "ใช้แค่ค่าเก่า"], a: 1, e: "alpha=0.5 = ค่าใหม่มีน้ำหนัก 50% ค่าเก่ามีน้ำหนัก 50% เท่ากัน" },
    { q: "transpose([[1,2],[3,4],[5,6]]) ให้ผลอะไร?", o: ["[[1,2],[3,4],[5,6]]", "[[1,3,5],[2,4,6]]", "[[6,5],[4,3],[2,1]]", "Error"], a: 1, e: "สลับแถวเป็นคอลัมน์: row 1=[1,2] กลายเป็น col 1=[1,3,5], col 2=[2,4,6]" },
];

// Push to main quizData
quizData.push.apply(quizData, quiz3);

// Re-render quiz to show new questions
renderQuiz();
