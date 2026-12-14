// KIẾN THỨC SÁCH – Chương 1–5
// Nguồn: H. Xiao, Introduction to Semiconductor Manufacturing Technology, 2nd ed. (SPIE Press, 2012).
// Quy ước: points[].q = true → câu TRÍCH NGUYÊN VĂN từ sách (hiện dấu * và ghi nguồn mục). Còn lại là diễn giải sát nội dung.
// Chỉ trích câu ngắn để học cá nhân; không chép nguyên đoạn dài.
// quiz: { q, vi, options: [[en, vi]...], a: chỉ số đáp án đúng, why: giải thích tiếng Việt, src }  hoặc  { q, vi, answer, accept: [...], why, src } (gõ thuật ngữ)

export const book1 = [
  {
    id: 'xiao-01', ch: 1, emoji: '📜', title: 'Introduction: history of the IC', titleVi: 'Mở đầu: lịch sử vi mạch',
    points: [
      { en: 'Three scientists who invented the first transistor are William Shockley, John Bardeen, and Walter Brattain.', vi: 'Ba nhà khoa học phát minh ra transistor đầu tiên là William Shockley, John Bardeen và Walter Brattain.', src: '1.3', q: true },
      { en: 'The first transistor was demonstrated at AT&T Bell Laboratories in December 1947, and it was made from germanium.', vi: 'Transistor đầu tiên được trình diễn ở Bell Labs (AT&T) vào tháng 12/1947, làm từ germani.', src: '1.1.1' },
      { en: 'Jack Kilby and Robert Noyce are the coinventors of the IC.', vi: 'Jack Kilby và Robert Noyce là đồng phát minh ra vi mạch tích hợp (IC).', src: '1.3', q: true },
      { en: "Kilby's first IC at TI used a germanium bar and real metal wires; Noyce's chip at Fairchild used silicon, planar technology and etched aluminum lines, so it is closer to a modern IC.", vi: 'IC đầu tiên của Kilby (TI) dùng thanh germani và dây kim loại thật; chip của Noyce (Fairchild) dùng silicon, công nghệ planar và đường nhôm được khắc, nên giống IC hiện đại hơn.', src: '1.1.2' },
      { en: 'A discrete device contains only one device per piece, while an IC is a functional circuit built on a single piece of substrate.', vi: 'Linh kiện rời chỉ có một linh kiện trên một mảnh, còn IC là cả một mạch chức năng xây trên một đế duy nhất.', src: '1.1.1, 1.3' },
      { en: "Moore's law predicts that the number of components on a chip doubles every 12 to 18 months, while the price stays the same.", vi: 'Định luật Moore dự đoán số linh kiện trên một chip tăng gấp đôi sau mỗi 12–18 tháng trong khi giá giữ nguyên.', src: '1.3', q: true },
      { en: 'Shrinking the feature size puts more dies on a wafer, and a larger wafer also gives more chips per wafer; both raise the fab’s profit.', vi: 'Thu nhỏ kích thước đặc trưng giúp có nhiều die hơn trên wafer, wafer lớn hơn cũng cho nhiều chip hơn; cả hai đều tăng lợi nhuận cho fab.', src: '1.1.4, 1.3' },
    ],
    terms: `
transistor|bóng bán dẫn (transfer + resistor)|The first transistor was made from germanium.
integrated circuit|mạch tích hợp, vi mạch (IC)|An integrated circuit is a whole circuit on one piece of silicon.
discrete device|linh kiện rời (mỗi mảnh một linh kiện)|You can find discrete devices on almost every circuit board.
coinventor|đồng phát minh|Kilby and Noyce are considered coinventors of the IC.
Moore's law|định luật Moore|Moore's law says the number of components doubles every eighteen months or so.
feature size|kích thước đặc trưng (nhỏ nhất) của linh kiện|Reducing the feature size lets us put more dies on a wafer.
technology node|nút công nghệ (ví dụ 32 nm)|Our fab is moving to a smaller technology node next year.
die|một chip trên wafer (chưa đóng gói), số nhiều: dies|Each wafer contains hundreds of dies.
wafer|tấm wafer (đĩa bán dẫn)|We process twenty-five wafers in one lot.
planar technology|công nghệ phẳng (planar)|Noyce used planar technology to build junction transistors.
mask|mặt nạ quang khắc (phủ cả wafer)|A mask exposes the whole wafer at once.
reticle|reticle – mặt nạ chỉ phơi một phần wafer, dùng với stepper|A stepper uses a reticle and repeats the exposure across the wafer.
`,
    quiz: [
      { q: 'Where was the first transistor demonstrated?', vi: 'Transistor đầu tiên được trình diễn ở đâu?', options: [['AT&T Bell Laboratories', 'Phòng thí nghiệm Bell của AT&T'], ['Texas Instruments', 'Texas Instruments'], ['Fairchild Semiconductor', 'Fairchild Semiconductor'], ['Intel', 'Intel']], a: 0, why: 'Bardeen và Brattain trình diễn transistor tiếp điểm điểm (point contact) ở Bell Labs, tháng 12/1947.', src: '1.1.1' },
      { q: 'Which first IC is closer to a modern IC chip?', vi: 'IC đầu tiên nào giống chip IC hiện đại hơn?', options: [["Noyce's silicon chip at Fairchild", 'Chip silicon của Noyce ở Fairchild'], ["Kilby's germanium bar at TI", 'Thanh germani của Kilby ở TI'], ['Both are the same', 'Cả hai như nhau'], ['Neither', 'Không cái nào']], a: 0, why: 'Chip của Noyce dùng silicon, công nghệ planar và đường nối nhôm được khắc từ màng mỏng, đúng kiểu IC hiện đại.', src: '1.1.2' },
      { q: "In 1975, Moore changed the doubling period from 12 months to…", vi: 'Năm 1975, Moore đổi chu kỳ tăng gấp đôi từ 12 tháng thành…', options: [['18 months', '18 tháng'], ['6 months', '6 tháng'], ['24 months', '24 tháng'], ['36 months', '36 tháng']], a: 0, why: 'Sách ghi Moore điều chỉnh nhẹ năm 1975: từ 12 tháng thành 18 tháng.', src: '1.1.3' },
      { q: 'Which pattern holder is used with a stepper for higher-resolution lithography?', vi: 'Loại nào được dùng với stepper để quang khắc độ phân giải cao hơn?', options: [['Reticle', 'Reticle (phơi từng phần)'], ['Mask', 'Mask (phơi cả wafer)'], ['Photoresist', 'Chất cản quang'], ['Wafer carrier', 'Hộp đựng wafer']], a: 0, why: 'Stepper thu nhỏ ảnh từ reticle và phơi lặp lại từng vùng; mask phơi cả wafer một lần.', src: '1.5 (câu 6), 6.3.5.3' },
      { q: 'Type the term: an electronic device such as a resistor, capacitor, diode or transistor that contains only one device per piece.', vi: 'Gõ thuật ngữ: linh kiện điện tử như điện trở, tụ, diode hay transistor mà mỗi mảnh chỉ chứa một linh kiện.', answer: 'discrete device', accept: ['discrete devices', 'a discrete device'], why: 'Linh kiện rời (discrete device), đối lập với IC.', src: '1.1.1' },
      { q: "Type the term: the prediction that the number of components on a chip doubles every 12 to 18 months.", vi: 'Gõ thuật ngữ: dự đoán số linh kiện trên chip tăng gấp đôi sau 12–18 tháng.', answer: "Moore's law", accept: ['moores law', 'moore law', 'moore’s law'], why: 'Định luật Moore (Gordon Moore, đồng sáng lập Intel).', src: '1.1.3' },
    ],
    recall: [
      { vi: 'Giải thích cho một người bạn ngoài ngành sự khác nhau giữa linh kiện rời (discrete device) và vi mạch (IC).', context: 'Bạn cùng phòng học kinh tế hỏi: "So what exactly is a chip?"', chunks: [{ en: 'a discrete device', vi: 'một linh kiện rời' }, { en: 'on a single piece of', vi: 'trên một mảnh … duy nhất' }, { en: 'whole circuit', vi: 'cả một mạch' }], model: 'A discrete device is just one component, like a single transistor, but an IC puts a whole circuit on a single piece of silicon.' },
      { vi: 'Tóm tắt định luật Moore và vì sao thu nhỏ kích thước đặc trưng giúp fab có lời.', context: 'Giáo sư hỏi trong buổi học nhóm: "Why does the industry keep shrinking feature size?"', chunks: [{ en: "Moore's law", vi: 'định luật Moore' }, { en: 'doubles every', vi: 'tăng gấp đôi sau mỗi' }, { en: 'more dies per wafer', vi: 'nhiều die hơn trên mỗi wafer' }], model: "Moore's law says the number of components on a chip doubles every 12 to 18 months. Smaller feature size means more dies per wafer, so the fab makes more profit." },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Giáo sư hỏi về lịch sử IC; Minh kể transistor đầu tiên ở Bell Labs năm 1947 bằng germani, rồi Kilby và Noyce cùng phát minh IC, chip của Noyce dùng silicon.',
      keyPoints: ['Transistor đầu tiên: Bell Labs, 1947, làm từ germani', 'Kilby (TI) và Noyce (Fairchild) là đồng phát minh IC', 'Chip của Noyce dùng silicon và đường nối nhôm, giống IC hiện đại hơn'],
      chunks: [{ en: 'was made from', vi: 'được làm từ' }, { en: 'came up with', vi: 'nghĩ ra' }, { en: 'closer to', vi: 'gần với / giống hơn' }],
      lines: [
        { s: 'A', t: "So Minh, [[do you|d'you,do you,dyou|do you → /dʒə/ khi nói nhanh]] *know* where the *first* *transistor* was *made*?" },
        { s: 'B', t: "At *Bell* *Labs*, in nineteen forty-*seven*. It was made [[out of|outta,out of|out of → outta: /t/ thành âm vỗ, 'of' rút còn /ə/]] *germanium*." },
        { s: 'A', t: "*Right*. And *who* came [[up with|uppwith,up with|up with: /p/ nối thẳng sang 'with', không ngắt]] the *integrated* *circuit*?" },
        { s: 'B', t: "Jack *Kilby* at *TI* and Robert *Noyce* at *Fairchild*, [[at about|ada-bout,at about|at about → /ədəˈbaʊt/: /t/ giữa hai nguyên âm đọc như /d/ nhẹ]] the same *time*." },
        { s: 'A', t: "And *which* chip [[looks more|looksmore,looks more|looks more: /s/ nối liền /m/]] like a *modern* IC?" },
        { s: 'B', t: "*Noyce's*. He used *silicon* and *aluminum* lines instead of real *wires*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: "Let's warm up with some history. Where and when was the first transistor made?", hint: ['Bell Labs', '1947', 'germanium'], model: 'It was made at AT&T Bell Labs in December 1947, and it was made from germanium.' },
        { ai: 'Who are the coinventors of the integrated circuit?', hint: ['Kilby', 'Noyce', 'coinventors'], model: 'Jack Kilby at Texas Instruments and Robert Noyce at Fairchild are the coinventors of the IC.' },
        { ai: "Good. What's the difference between a discrete device and an IC?", hint: ['one device per piece', 'whole circuit', 'single substrate'], model: 'A discrete device has only one device per piece, while an IC is a functional circuit built on a single substrate.' },
        { ai: "Finally, what does Moore's law say, and why does feature size matter?", hint: ['doubles', '12 to 18 months', 'more dies'], model: "It says the number of components doubles every 12 to 18 months at the same price. A smaller feature size gives more dies per wafer, which means more profit." },
      ],
    },
  },
  {
    id: 'xiao-02', ch: 2, emoji: '🏭', title: 'IC fabrication: yield & cleanroom', titleVi: 'Nhà máy IC: yield, phòng sạch, đóng gói',
    points: [
      { en: 'Overall yield is the ratio between the total number of good chips after the final test and total number of dies on all of the wafers used to manufacture this chip.', vi: 'Yield tổng là tỉ lệ giữa tổng số chip tốt sau bài test cuối và tổng số die trên tất cả các wafer dùng để làm chip đó.', src: '2.7', q: true },
      { en: 'Yield determines whether IC chip fabrication is losing money or making a profit.', vi: 'Yield quyết định việc sản xuất chip đang lỗ hay có lãi.', src: '2.7', q: true },
      { en: 'If every step has 99% die yield and there are 500 steps, the overall die yield is only 0.99^500 ≈ 0.66%, so most steps must be almost perfect.', vi: 'Nếu mỗi bước có yield 99% và có 500 bước thì yield tổng chỉ còn 0,99^500 ≈ 0,66%, nên hầu hết các bước phải gần như hoàn hảo.', src: '2.2.1' },
      { en: 'A class-10 cleanroom allows fewer than 10 particles larger than 0.5 µm per cubic foot; class 1 allows fewer than 1.', vi: 'Phòng sạch class 10 cho phép dưới 10 hạt lớn hơn 0,5 µm trên mỗi foot khối; class 1 cho phép dưới 1 hạt.', src: '2.3' },
      { en: 'To achieve better than a class-100 cleanroom, laminar flow is required. Turbulent airflow can be used for a class-1000 cleanroom.', vi: 'Muốn sạch hơn class 100 thì bắt buộc dòng khí tầng (laminar); phòng class 1000 có thể dùng dòng khí rối.', src: '2.7', q: true },
      { en: 'The human body is a sodium carrier, so gloves that touch the face must be replaced, because sodium is a mobile ion that damages devices.', vi: 'Cơ thể người mang natri (NaCl), nên găng tay chạm vào mặt phải thay ngay, vì natri là ion di động làm hỏng linh kiện.', src: '2.3' },
      { en: 'Packaging protects the chip, connects it to the lead pins and helps remove heat; plastic is much cheaper, while ceramic protects better and conducts heat better.', vi: 'Đóng gói bảo vệ chip, nối chip ra chân và giúp tản nhiệt; nhựa rẻ hơn nhiều, gốm bảo vệ và dẫn nhiệt tốt hơn.', src: '2.7' },
      { en: 'In the final test, packaged chips are stressed at higher temperature, acceleration and humidity on purpose, so weak chips fail before reaching customers.', vi: 'Ở bài test cuối, chip đã đóng gói bị thử ở nhiệt độ, gia tốc, độ ẩm cao một cách cố ý để chip yếu hỏng trước khi đến tay khách hàng.', src: '2.7' },
    ],
    terms: `
yield|hiệu suất thu chip tốt (tỉ lệ chip tốt)|Our die yield dropped to sixty percent last week.
die yield|yield theo die (die tốt / tổng die trên wafer)|Die yield depends on defect density and die size.
defect density|mật độ khuyết tật|A lower defect density gives a higher yield.
cleanroom class|cấp độ phòng sạch|The processing area needs a class-1 cleanroom.
particle|hạt bụi|Even a tiny particle can kill a die.
laminar flow|dòng khí tầng (thổi thẳng một chiều)|Laminar flow keeps particles moving down and away from the wafers.
mobile ion|ion di động (vd. Na⁺)|Sodium is a mobile ion that can damage the gate oxide.
gowning|mặc đồ phòng sạch|Gowning takes about ten minutes before you enter the fab.
photo bay|khu quang khắc (đèn vàng)|The steppers and tracks are in the photo bay.
DI water|nước khử ion|We rinse the wafers with DI water after the wet clean.
wire bonding|hàn dây (nối pad chip ra chân)|Standard wire bonding uses fine gold wire.
flip-chip|chip lật (nối bằng bump)|Flip-chip packaging uses solder bumps instead of wires.
through-silicon via|lỗ xuyên silicon (TSV) cho đóng gói 3D|A through-silicon via enables 3D packaging.
burn-in|thử nung (kiểm tra độ tin cậy)|The chips go through burn-in before shipping.
`,
    quiz: [
      { q: 'If die yield is 99% for every step and there are 500 steps, the overall die yield is about…', vi: 'Nếu mỗi bước có yield 99% và có 500 bước, yield tổng khoảng…', options: [['0.66%', '0,66%'], ['99%', '99%'], ['50%', '50%'], ['5%', '5%']], a: 0, why: '0,99 mũ 500 ≈ 0,0066 = 0,66%. Vì vậy hầu hết các bước phải gần 100%.', src: '2.2.1' },
      { q: 'Which cleanroom needs laminar flow?', vi: 'Phòng sạch nào cần dòng khí tầng?', options: [['Better than class 100 (e.g. class 1)', 'Sạch hơn class 100 (vd. class 1)'], ['Class 1000', 'Class 1000'], ['Class 10,000', 'Class 10.000'], ['Any office room', 'Phòng làm việc bình thường']], a: 0, why: 'Muốn sạch hơn class 100 phải dùng laminar flow; class 1000 dùng dòng rối được.', src: '2.7' },
      { q: 'What is the main source of sodium contamination in a fab?', vi: 'Nguồn nhiễm natri chính trong fab là gì?', options: [['The human body', 'Cơ thể người'], ['DI water', 'Nước khử ion'], ['Silicon wafers', 'Wafer silicon'], ['Argon gas', 'Khí argon']], a: 0, why: 'Cơ thể người mang NaCl; vì thế găng tay chạm mặt phải thay ngay.', src: '2.3' },
      { q: 'What is the main advantage of plastic packaging over ceramic packaging?', vi: 'Ưu điểm chính của đóng gói nhựa so với gốm là gì?', options: [['Much lower cost', 'Rẻ hơn nhiều'], ['Better heat conduction', 'Dẫn nhiệt tốt hơn'], ['Better moisture protection', 'Chống ẩm tốt hơn'], ['Better thermal stability', 'Ổn định nhiệt hơn']], a: 0, why: 'Gốm tốt hơn về bảo vệ và nhiệt, nhưng nhựa rẻ hơn nhiều nên hầu hết chip dùng nhựa.', src: '2.7' },
      { q: 'CMP is a _____ process.', vi: 'CMP là quá trình _____.', options: [['removing', 'loại bỏ'], ['adding', 'thêm vào'], ['patterning', 'tạo hình'], ['heating', 'gia nhiệt']], a: 0, why: 'Bốn nhóm quá trình cơ bản: thêm (CVD, PVD), loại bỏ (etch, CMP), tạo hình (quang khắc), gia nhiệt (ủ).', src: '2.9 (câu 13)' },
      { q: 'Type the term: packaging that connects the chip to the lead pins with bumps instead of wires.', vi: 'Gõ thuật ngữ: kiểu đóng gói nối chip ra chân bằng bump thay vì dây.', answer: 'flip-chip', accept: ['flip chip', 'flipchip'], why: 'Flip-chip dùng bump bonding; wire bonding dùng dây vàng mảnh.', src: '2.7' },
    ],
    recall: [
      { vi: 'Nhắc bạn mới vào lab: nếu găng tay chạm vào mặt thì phải thay ngay, vì cơ thể người mang natri và natri làm hỏng linh kiện.', context: 'Một bạn mới vào phòng sạch đang chỉnh khẩu trang bằng tay đeo găng.', chunks: [{ en: 'touch your face', vi: 'chạm vào mặt' }, { en: 'change your gloves', vi: 'thay găng tay' }, { en: 'sodium', vi: 'natri' }], model: 'Hey, if you touch your face, you need to change your gloves right away. Our skin carries sodium, and sodium ions can damage the devices.' },
      { vi: 'Giải thích vì sao yield quan trọng: 500 bước mà mỗi bước 99% thì yield tổng chưa tới 1%.', context: 'Trong buổi phỏng vấn thực tập, người phỏng vấn hỏi: "Why do fabs care so much about yield?"', chunks: [{ en: 'determines whether', vi: 'quyết định liệu' }, { en: 'making a profit', vi: 'có lãi' }, { en: 'less than one percent', vi: 'chưa tới 1%' }], model: 'Yield determines whether the fab is making a profit. If each of 500 steps has a 99 percent yield, the overall yield is less than one percent, so every step has to be almost perfect.' },
    ],
    listening: {
      speakers: { A: 'Technician', B: 'Minh' },
      gistVi: 'Kỹ thuật viên dặn Minh trước khi vào phòng sạch: mặc đồ đúng, không chạm mặt khi đeo găng, phòng thiết bị chỉ là class 1000 còn khu quy trình là class 1.',
      keyPoints: ['Không chạm vào mặt khi đang đeo găng, nếu chạm thì thay găng', 'Khu quy trình là class 1, khu thiết bị là class 1000', 'Natri từ cơ thể người là ion di động gây hỏng linh kiện'],
      chunks: [{ en: 'make sure', vi: 'nhớ đảm bảo' }, { en: 'swap them out', vi: 'thay ra' }, { en: 'equipment area', vi: 'khu thiết bị' }],
      lines: [
        { s: 'A', t: "*Before* you go *in*, [[make sure|makesure,make sure|make sure: /k/ không bật hơi, nối thẳng sang /ʃ/]] your *hood* covers *all* your *hair*." },
        { s: 'B', t: "*Got* it. [[What about|whadabout,what about|what about → /wʌdəˈbaʊt/: /t/ đọc như /d/ nhẹ]] the *gloves*?" },
        { s: 'A', t: "*Never* touch your *face* with them. If you *do*, [[swap them out|swapem out,swap them out,swapemout|them → 'em /əm/: rút gọn khi nói nhanh]] *right* away." },
        { s: 'B', t: "Is the *whole* fab *class* *one*?" },
        { s: 'A', t: "*No*, just the *processing* area. The *equipment* area [[is only|izonly,is only|is only: /z/ nối sang 'only']] class one *thousand*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Let me check your basics. How is overall yield defined?', hint: ['good chips', 'final test', 'total dies'], model: 'Overall yield is the number of good chips after the final test divided by the total number of dies on all the wafers.' },
        { ai: 'Why do we need laminar flow in some cleanrooms?', hint: ['better than class 100', 'particles', 'one direction'], model: 'To get better than class 100, we need laminar flow so the air moves in one direction and carries particles away.' },
        { ai: 'What happens if you touch your face with your gloves?', hint: ['sodium', 'mobile ions', 'change gloves'], model: 'I have to change my gloves, because the human body carries sodium, and sodium ions can damage devices.' },
        { ai: 'Last one: compare plastic and ceramic packaging.', hint: ['cheaper', 'better protection', 'heat'], model: 'Plastic is much cheaper, while ceramic gives better protection against moisture and conducts heat better.' },
      ],
    },
  },
  {
    id: 'xiao-03', ch: 3, emoji: '🧲', title: 'Semiconductor basics', titleVi: 'Cơ bản về bán dẫn và CMOS',
    points: [
      { en: 'Semiconductors are materials with conductivity between the conductor and dielectric. Their conductivity can be controlled by dopant concentration and applied voltage.', vi: 'Bán dẫn là vật liệu có độ dẫn điện nằm giữa chất dẫn điện và chất điện môi; độ dẫn điện điều khiển được bằng nồng độ tạp chất và điện áp đặt vào.', src: '3.7', q: true },
      { en: 'p-type silicon is doped mainly with boron (group IIIA) and its majority carriers are holes; n-type is doped with P, As or Sb (group VA) and its majority carriers are electrons.', vi: 'Silicon loại p pha chủ yếu bằng bo (nhóm IIIA), hạt dẫn đa số là lỗ trống; loại n pha P, As hoặc Sb (nhóm VA), hạt dẫn đa số là electron.', src: '3.7' },
      { en: 'The higher the dopant concentration, the lower the semiconductor resistivity.', vi: 'Nồng độ tạp chất càng cao thì điện trở suất của bán dẫn càng thấp.', src: '3.7', q: true },
      { en: 'Electrons move faster than holes, so at the same doping, n-type silicon has lower resistivity than p-type silicon.', vi: 'Electron di chuyển nhanh hơn lỗ trống, nên cùng nồng độ pha tạp thì silicon loại n có điện trở suất thấp hơn loại p.', src: '3.7' },
      { en: 'A MOSFET is turned on and off by biasing the gate at different voltages, and MOSFET-based chips have dominated since 1980.', vi: 'MOSFET được bật/tắt bằng cách đặt các điện áp khác nhau lên cổng; chip dựa trên MOSFET thống trị từ năm 1980.', src: '3.7' },
      { en: 'The advantages of CMOSs are low power consumption, low heat generation, noise immunity, and clocking simplicity.', vi: 'Ưu điểm của CMOS: tiêu thụ điện thấp, sinh nhiệt ít, chống nhiễu tốt và đơn giản về xung nhịp.', src: '3.7', q: true },
      { en: 'The basic semiconductor processes are adding, removing, heating, and patterning.', vi: 'Các quá trình bán dẫn cơ bản là: thêm vật liệu, loại bỏ, gia nhiệt và tạo hình.', src: '3.7', q: true },
    ],
    terms: `
conductivity|độ dẫn điện|The conductivity of silicon depends on the doping level.
resistivity|điện trở suất|Higher doping gives lower resistivity.
dopant|tạp chất pha vào|Boron is the main p-type dopant.
majority carrier|hạt dẫn đa số|Holes are the majority carriers in p-type silicon.
hole|lỗ trống|A hole behaves like a positive charge.
n-type|loại n (pha P, As, Sb)|Phosphorus makes silicon n-type.
p-type|loại p (pha B)|The substrate is p-type silicon.
MOSFET|transistor hiệu ứng trường kim loại–oxit–bán dẫn|A MOSFET is switched by the gate voltage.
bipolar transistor|transistor lưỡng cực|Bipolar transistors can amplify current.
CMOS|CMOS – kết hợp nMOS và pMOS|CMOS circuits have very low power consumption.
noise immunity|khả năng chống nhiễu|CMOS logic has good noise immunity.
interconnection|đường nối kim loại giữa các linh kiện|Advanced chips use many layers of metal interconnection.
passivation|lớp thụ động hóa (bảo vệ cuối)|Passivation is the last step before packaging.
self-aligned|tự căn chỉnh|The self-aligned source/drain process uses the gate as the mask.
`,
    quiz: [
      { q: 'What is the majority carrier in p-type silicon?', vi: 'Hạt dẫn đa số trong silicon loại p là gì?', options: [['Holes', 'Lỗ trống'], ['Electrons', 'Electron'], ['Ions', 'Ion'], ['Photons', 'Photon']], a: 0, why: 'Loại p pha bo (nhóm IIIA) → hạt dẫn đa số là lỗ trống.', src: '3.7' },
      { q: 'At the same dopant concentration, which has higher conductivity?', vi: 'Cùng nồng độ pha tạp, loại nào dẫn điện tốt hơn?', options: [['Phosphorus-doped silicon', 'Silicon pha phốt pho'], ['Boron-doped silicon', 'Silicon pha bo'], ['They are equal', 'Bằng nhau'], ['Undoped silicon', 'Silicon không pha tạp']], a: 0, why: 'Electron nhanh hơn lỗ trống nên silicon loại n (pha P) có điện trở suất thấp hơn.', src: '3.7, 3.9 (câu 5)' },
      { q: 'Which is NOT one of the four basic IC processes?', vi: 'Cái nào KHÔNG thuộc 4 quá trình IC cơ bản?', options: [['Packaging', 'Đóng gói'], ['Adding', 'Thêm vật liệu'], ['Removing', 'Loại bỏ'], ['Patterning', 'Tạo hình']], a: 0, why: 'Bốn quá trình: adding, removing, heating, patterning.', src: '3.7' },
      { q: 'Which is an advantage of CMOS?', vi: 'Đâu là một ưu điểm của CMOS?', options: [['Low power consumption', 'Tiêu thụ điện thấp'], ['High heat generation', 'Sinh nhiệt nhiều'], ['Needs no wells', 'Không cần giếng'], ['Uses only holes', 'Chỉ dùng lỗ trống']], a: 0, why: 'CMOS: tiêu thụ điện thấp, ít nhiệt, chống nhiễu, xung nhịp đơn giản.', src: '3.7' },
      { q: 'Ion implantation and postimplant RTA represent which basic processes?', vi: 'Cấy ion và ủ RTA sau cấy thuộc những quá trình cơ bản nào?', options: [['Adding and heating', 'Thêm vào và gia nhiệt'], ['Removing and patterning', 'Loại bỏ và tạo hình'], ['Patterning and heating', 'Tạo hình và gia nhiệt'], ['Removing and heating', 'Loại bỏ và gia nhiệt']], a: 0, why: 'Cấy ion là thêm tạp chất vào (adding), RTA là gia nhiệt (heating).', src: '3.9 (câu 10)' },
      { q: 'Type the main p-type dopant.', vi: 'Gõ tên tạp chất loại p chính.', answer: 'boron', accept: [], why: 'Bo (boron), nhóm IIIA.', src: '3.7' },
    ],
    recall: [
      { vi: 'Giải thích ngắn gọn bán dẫn loại n và loại p khác nhau thế nào (tạp chất, hạt dẫn đa số).', context: 'Bạn dạy kèm một sinh viên năm nhất, bạn ấy hỏi: "What does n-type actually mean?"', chunks: [{ en: 'is doped with', vi: 'được pha tạp bằng' }, { en: 'majority carriers', vi: 'hạt dẫn đa số' }, { en: 'whereas', vi: 'trong khi đó' }], model: 'N-type silicon is doped with phosphorus or arsenic, so the majority carriers are electrons, whereas p-type is doped with boron and the majority carriers are holes.' },
      { vi: 'Nêu vì sao chip ngày nay dùng CMOS: tiêu thụ điện thấp, ít sinh nhiệt, chống nhiễu tốt.', context: 'Hỏi đáp sau bài thuyết trình: "Why is almost everything CMOS today?"', chunks: [{ en: 'low power consumption', vi: 'tiêu thụ điện thấp' }, { en: 'generates less heat', vi: 'sinh ít nhiệt hơn' }, { en: 'noise immunity', vi: 'chống nhiễu' }], model: 'Mainly because of its low power consumption. CMOS also generates less heat and has good noise immunity.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Giáo sư hỏi về điện trở suất; Minh trả lời pha tạp càng nhiều thì điện trở suất càng thấp, và cùng nồng độ thì loại n dẫn tốt hơn loại p vì electron nhanh hơn lỗ trống.',
      keyPoints: ['Pha tạp càng cao → điện trở suất càng thấp', 'Cùng nồng độ: loại n điện trở suất thấp hơn loại p', 'Lý do: electron di chuyển nhanh hơn lỗ trống'],
      chunks: [{ en: 'goes down', vi: 'giảm xuống' }, { en: 'the same doping', vi: 'cùng mức pha tạp' }, { en: 'move faster than', vi: 'di chuyển nhanh hơn' }],
      lines: [
        { s: 'A', t: "What happens to *resistivity* when you *increase* the *doping*?" },
        { s: 'B', t: "It [[goes down|gozdown,goes down|goes down: /z/ nối liền /d/]]. *More* dopants, *more* *carriers*." },
        { s: 'A', t: "*Okay*. And [[at the same|atthesame,at the same|at the same: /t/ không bật hơi, 'the' đọc lướt]] *doping*, which one has *lower* resistivity?" },
        { s: 'B', t: "*N*-type. Electrons [[move faster than|movefaster thn,move faster than|than → /ðən/: nguyên âm yếu]] *holes*." },
        { s: 'A', t: "*Exactly*. [[That's why|thats why,thatswhy|that's why: /ts/ nối sang /w/]] we *care* about *carrier* *mobility*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'In your own words, what is a semiconductor?', hint: ['between a conductor', 'dielectric', 'controlled by doping'], model: 'A semiconductor has a conductivity between a conductor and a dielectric, and we can control it with doping and applied voltage.' },
        { ai: 'What are the dopants for n-type and p-type silicon?', hint: ['phosphorus', 'arsenic', 'boron'], model: 'N-type uses phosphorus, arsenic or antimony, and p-type uses mainly boron.' },
        { ai: 'Why does n-type silicon have lower resistivity at the same doping?', hint: ['electrons', 'move faster', 'holes'], model: 'Because electrons move faster than holes, so n-type conducts better at the same doping level.' },
        { ai: 'Name the four basic IC processes.', hint: ['adding', 'removing', 'heating', 'patterning'], model: 'They are adding, removing, heating and patterning.' },
      ],
    },
  },
  {
    id: 'xiao-04', ch: 4, emoji: '💿', title: 'Wafer manufacturing, epitaxy & substrate engineering', titleVi: 'Chế tạo wafer, epitaxy, SOI',
    points: [
      { en: 'Silicon is an inexpensive semiconductor material, and silicon dioxide is a strong and stable dielectric that can be easily grown on silicon surfaces in a thermal process.', vi: 'Silicon là vật liệu bán dẫn rẻ, và SiO₂ là điện môi bền, ổn định, dễ mọc trên bề mặt silicon bằng quá trình nhiệt.', src: '4.7', q: true },
      { en: 'The wafer process converts sand (SiO₂) to metallurgical-grade silicon, then to trichlorosilane, then to electronic-grade silicon, then to a single-crystal ingot, and finally to wafers.', vi: 'Quy trình làm wafer: cát (SiO₂) → silicon cấp luyện kim (MGS) → trichlorosilane (TCS) → silicon cấp điện tử (EGS) → thỏi đơn tinh thể → wafer.', src: '4.7' },
      { en: 'The CZ method is cheaper and can produce larger-sized wafers.', vi: 'Phương pháp CZ rẻ hơn và làm được wafer kích thước lớn hơn.', src: '4.7', q: true },
      { en: 'The floating zone method can produce wafers with higher purity.', vi: 'Phương pháp vùng nổi (floating zone) cho wafer có độ tinh khiết cao hơn.', src: '4.7', q: true },
      { en: 'An epitaxial silicon layer is needed for bipolar devices and improves the performance of CMOS and DRAM; it is grown by high-temperature CVD.', vi: 'Lớp silicon epitaxy cần cho linh kiện lưỡng cực và cải thiện hiệu năng CMOS, DRAM; nó được mọc bằng CVD nhiệt độ cao.', src: '4.7' },
      { en: 'Most SOI wafers are made by bonded SOI technology.', vi: 'Phần lớn wafer SOI được làm bằng công nghệ SOI ghép (bonded).', src: '4.7', q: true },
      { en: 'Strained silicon techniques are widely applied in IC devices in the nanometer technology node.', vi: 'Kỹ thuật silicon chịu ứng suất (strained silicon) được dùng rộng rãi ở các nút công nghệ nanomet.', src: '4.7', q: true },
    ],
    terms: `
single crystal|đơn tinh thể|IC chips need single-crystal silicon wafers.
crystal orientation|hướng tinh thể (vd. <100>, <111>)|Most CMOS wafers have a <100> crystal orientation.
ingot|thỏi (silicon)|The ingot is sliced into thin wafers.
Czochralski method|phương pháp kéo tinh thể Czochralski (CZ)|Most wafers are grown with the Czochralski method.
floating zone|phương pháp vùng nổi (FZ)|Floating zone wafers have higher purity.
quartz crucible|nồi nấu bằng thạch anh|The molten silicon sits in a rotating quartz crucible.
electronic-grade silicon|silicon cấp điện tử (EGS)|Electronic-grade silicon is extremely pure.
epitaxy|epitaxy – mọc lớp đơn tinh thể trên đế|We grew a thin epitaxy layer before the device process.
autodoping|tự pha tạp (tạp chất từ đế lẫn vào lớp epi)|Autodoping can change the doping of the epi layer.
silicon-on-insulator|silicon trên lớp cách điện (SOI)|Silicon-on-insulator wafers reduce parasitic capacitance.
bonded SOI|SOI ghép wafer|Most SOI wafers are made by bonded SOI technology.
strained silicon|silicon chịu ứng suất (tăng độ linh động)|Strained silicon improves carrier mobility.
selective epitaxial growth|mọc epitaxy chọn lọc (SEG)|Selective epitaxial growth of SiGe is used in the source and drain of pMOS.
`,
    quiz: [
      { q: 'Which wafer growth method is cheaper and gives larger wafers?', vi: 'Phương pháp mọc nào rẻ hơn và cho wafer lớn hơn?', options: [['Czochralski (CZ)', 'Czochralski (CZ)'], ['Floating zone', 'Vùng nổi'], ['Epitaxy', 'Epitaxy'], ['Sputtering', 'Phún xạ']], a: 0, why: 'CZ rẻ và cho wafer lớn hơn; FZ cho độ tinh khiết cao hơn.', src: '4.7' },
      { q: 'Which method gives wafers with higher purity?', vi: 'Phương pháp nào cho wafer tinh khiết hơn?', options: [['Floating zone', 'Vùng nổi'], ['Czochralski (CZ)', 'Czochralski (CZ)'], ['Bonded SOI', 'SOI ghép'], ['CMP', 'CMP']], a: 0, why: 'CZ dùng nồi thạch anh nên có nhiều oxy hơn; FZ tinh khiết hơn.', src: '4.7, 4.9 (câu 5)' },
      { q: 'What is the correct order of the wafer process?', vi: 'Thứ tự đúng của quy trình làm wafer là?', options: [['Sand → MGS → TCS → EGS → ingot → wafer', 'Cát → MGS → TCS → EGS → thỏi → wafer'], ['Sand → EGS → MGS → TCS → wafer', 'Cát → EGS → MGS → TCS → wafer'], ['Sand → ingot → EGS → wafer', 'Cát → thỏi → EGS → wafer'], ['TCS → sand → MGS → wafer', 'TCS → cát → MGS → wafer']], a: 0, why: 'Cát → MGS → TCS → EGS → thỏi đơn tinh thể → wafer.', src: '4.7' },
      { q: 'How are most SOI wafers made?', vi: 'Phần lớn wafer SOI được làm thế nào?', options: [['Bonded SOI technology', 'Công nghệ SOI ghép'], ['Floating zone', 'Vùng nổi'], ['Wet oxidation', 'Oxy hóa ướt'], ['Wire bonding', 'Hàn dây']], a: 0, why: 'Sách: phần lớn SOI dùng bonded SOI.', src: '4.7' },
      { q: 'Type the term: dopants from the substrate unintentionally getting into the epitaxial layer.', vi: 'Gõ thuật ngữ: tạp chất từ đế vô tình lẫn vào lớp epitaxy.', answer: 'autodoping', accept: ['auto-doping', 'auto doping'], why: 'Hiện tượng tự pha tạp (autodoping), câu hỏi ôn 4.9 (câu 7).', src: '4.9 (câu 7)' },
      { q: 'Type the two most common silicon crystal orientations (e.g. 100 and ___).', vi: 'Gõ hướng tinh thể còn lại thường dùng nhất (100 và ___).', answer: '111', accept: ['<111>', '(111)'], why: 'Hai hướng phổ biến nhất là <100> và <111>.', src: '4.7' },
    ],
    recall: [
      { vi: 'So sánh hai phương pháp CZ và vùng nổi (floating zone): cái nào rẻ, cái nào tinh khiết hơn.', context: 'Một bạn trong nhóm hỏi khi đặt mua wafer: "Should we get CZ or FZ wafers?"', chunks: [{ en: 'is cheaper', vi: 'rẻ hơn' }, { en: 'higher purity', vi: 'độ tinh khiết cao hơn' }, { en: 'it depends on', vi: 'còn tùy vào' }], model: 'CZ wafers are cheaper and come in larger sizes, but floating zone wafers have higher purity. It depends on what we need for the experiment.' },
      { vi: 'Tóm tắt quy trình từ cát đến wafer theo đúng thứ tự.', context: 'Bạn thuyết trình nhóm về vật liệu, giáo sư hỏi: "Can you walk us through how a wafer is made?"', chunks: [{ en: 'is converted to', vi: 'được chuyển thành' }, { en: 'then', vi: 'sau đó' }, { en: 'is sliced into', vi: 'được cắt thành' }], model: 'Sand is converted to metallurgical-grade silicon, then to trichlorosilane, then to electronic-grade silicon. That is grown into a single-crystal ingot, which is sliced into wafers.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Minh hỏi vì sao lab dùng wafer CZ; giáo sư giải thích CZ rẻ và lớn, FZ tinh khiết hơn, còn SOI chủ yếu làm bằng cách ghép wafer.',
      keyPoints: ['Wafer CZ rẻ hơn và kích thước lớn hơn', 'Wafer FZ tinh khiết hơn (ít oxy hơn)', 'Phần lớn wafer SOI làm bằng công nghệ ghép'],
      chunks: [{ en: 'a lot cheaper', vi: 'rẻ hơn nhiều' }, { en: 'come in', vi: 'có (kích cỡ…)' }, { en: 'most of them', vi: 'phần lớn chúng' }],
      lines: [
        { s: 'B', t: "*Professor*, [[why do we|whyd'we,why do we|why do we → /waɪdəwi/: 'do' rút còn /də/]] use *CZ* wafers in our *lab*?" },
        { s: 'A', t: "*Mainly* cost. They're a [[lot cheaper|lotcheaper,lot cheaper|lot cheaper: /t/ không bật hơi trước /tʃ/]], and they *come* in *bigger* sizes." },
        { s: 'B', t: "And *floating* *zone* wafers?" },
        { s: 'A', t: "*Higher* *purity*. CZ wafers [[pick up|pickup,pick up|pick up: /k/ nối thẳng vào 'up']] *oxygen* from the *quartz* *crucible*." },
        { s: 'B', t: "What about *SOI*?" },
        { s: 'A', t: "[[Most of them|mosta them,most of them,mostathem|most of → mosta: /t/ nối vào 'of' rút gọn]] are made by *bonding* two *wafers*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Why is silicon so popular in the IC industry?', hint: ['inexpensive', 'silicon dioxide', 'stable dielectric'], model: 'Silicon is inexpensive, and its oxide, silicon dioxide, is a strong and stable dielectric that grows easily on the surface.' },
        { ai: 'Compare the CZ and floating zone methods.', hint: ['cheaper', 'larger wafers', 'higher purity'], model: 'The CZ method is cheaper and gives larger wafers, while the floating zone method gives higher purity.' },
        { ai: 'Why do we need an epitaxial layer?', hint: ['bipolar devices', 'improves performance', 'CMOS and DRAM'], model: 'It is needed for bipolar devices, and it improves the performance of CMOS and DRAM.' },
        { ai: 'How are most SOI wafers made?', hint: ['bonded SOI', 'two wafers'], model: 'Most SOI wafers are made with bonded SOI technology.' },
      ],
    },
  },
  {
    id: 'xiao-05', ch: 5, emoji: '🔥', title: 'Thermal processes', titleVi: 'Quy trình nhiệt: oxy hóa, khuếch tán, ủ, RTP',
    points: [
      { en: 'Oxidation, annealing, and deposition are the three most important thermal processes.', vi: 'Oxy hóa, ủ nhiệt và lắng đọng là ba quá trình nhiệt quan trọng nhất.', src: '5.9', q: true },
      { en: 'In oxidation, oxygen or water vapor reacts with silicon to form SiO₂, and the wafer must be cleaned first, because contamination gives poor-quality polycrystalline oxide.', vi: 'Khi oxy hóa, oxy hoặc hơi nước phản ứng với silicon tạo SiO₂; phải làm sạch wafer trước vì bề mặt bẩn tạo oxit đa tinh thể kém chất lượng.', src: '5.9' },
      { en: 'Dry oxidation has a lower growth rate than wet oxidation. Dry oxide film quality is better than that of wet oxide.', vi: 'Oxy hóa khô mọc chậm hơn oxy hóa ướt, nhưng màng oxit khô có chất lượng tốt hơn.', src: '5.9', q: true },
      { en: 'Thick films such as field oxide usually use wet oxidation, while most thin oxides use dry oxidation.', vi: 'Màng dày như field oxide thường dùng oxy hóa ướt, còn đa số màng mỏng dùng oxy hóa khô.', src: '5.9' },
      { en: 'Diffusion doping cannot control dopant concentration and junction depth independently, and it is isotropic, so it was replaced by ion implantation from the mid-1970s.', vi: 'Pha tạp bằng khuếch tán không điều khiển riêng được nồng độ và độ sâu tiếp giáp, lại đẳng hướng, nên bị cấy ion thay thế từ giữa thập niên 1970.', src: '5.9' },
      { en: 'After ion implantation, wafers need annealing to repair the crystal damage and activate the dopants.', vi: 'Sau cấy ion, wafer cần ủ nhiệt để sửa hư hại mạng tinh thể và kích hoạt tạp chất.', src: '5.9' },
      { en: 'RTP can ramp up temperatures at 50 to 250 °C/sec, compared to 5 to 10 °C/min in a furnace process.', vi: 'RTP tăng nhiệt với tốc độ 50–250 °C/giây, so với 5–10 °C/phút ở lò thường.', src: '5.9', q: true },
      { en: 'Furnaces will continue to be used for noncritical thermal processes because of their high throughput and low cost.', vi: 'Lò vẫn sẽ được dùng cho các bước nhiệt không quan trọng vì năng suất cao và chi phí thấp.', src: '5.9' },
    ],
    terms: `
thermal oxidation|oxy hóa nhiệt|Thermal oxidation grows silicon dioxide on the wafer.
dry oxidation|oxy hóa khô (dùng O₂)|Gate oxide is grown by dry oxidation.
wet oxidation|oxy hóa ướt (dùng hơi nước)|Wet oxidation is faster, so we use it for thick field oxide.
field oxide|oxit trường (oxit cách ly dày)|The field oxide isolates neighboring transistors.
gate oxide|oxit cổng|The gate oxide must be thin and very clean.
pyrogenic steam|hơi nước sinh ra bằng đốt H₂ và O₂|Pyrogenic steam is made by burning hydrogen in oxygen.
drive-in|bước đẩy sâu tạp chất (khuếch tán)|After deposition, a drive-in step pushes the dopant deeper.
junction depth|độ sâu tiếp giáp|Ion implantation gives better control of junction depth.
annealing|ủ nhiệt|Annealing activates the dopants.
thermal budget|ngân sách nhiệt (tổng nhiệt độ × thời gian)|RTP gives better control of the thermal budget.
rapid thermal processing|xử lý nhiệt nhanh (RTP)|Rapid thermal processing ramps up in seconds.
ramp rate|tốc độ tăng/giảm nhiệt|The ramp rate of RTP is much higher than a furnace.
LPCVD|lắng đọng hơi hóa học áp suất thấp|Polysilicon is deposited by LPCVD in a furnace.
spike annealing|ủ xung nhọn (thời gian giữ cực ngắn)|Spike annealing minimizes dopant diffusion.
`,
    quiz: [
      { q: 'Which oxidation is faster?', vi: 'Kiểu oxy hóa nào nhanh hơn?', options: [['Wet oxidation', 'Oxy hóa ướt'], ['Dry oxidation', 'Oxy hóa khô'], ['They are equal', 'Như nhau'], ['Neither grows oxide', 'Không cái nào mọc oxit']], a: 0, why: 'Ướt nhanh hơn; khô chậm nhưng chất lượng tốt hơn.', src: '5.9' },
      { q: 'For field oxide formation, which oxidation is usually preferred?', vi: 'Để tạo field oxide thường chọn kiểu oxy hóa nào?', options: [['Wet', 'Ướt'], ['Dry', 'Khô'], ['RTO only', 'Chỉ RTO'], ['None, it is deposited by PVD', 'Không, nó được phủ bằng PVD']], a: 0, why: 'Field oxide dày → dùng oxy hóa ướt cho nhanh.', src: '5.9, 5.11 (câu 3)' },
      { q: 'Why was diffusion doping replaced by ion implantation?', vi: 'Vì sao pha tạp khuếch tán bị cấy ion thay thế?', options: [['It cannot control concentration and depth independently', 'Không điều khiển riêng được nồng độ và độ sâu'], ['It is too anisotropic', 'Quá dị hướng'], ['It needs no mask', 'Không cần mặt nạ'], ['It is too cold', 'Nhiệt độ quá thấp']], a: 0, why: 'Khuếch tán không độc lập về nồng độ/độ sâu và đẳng hướng (lan dưới mặt nạ).', src: '5.9' },
      { q: 'Typical ramp rate of an RTP system?', vi: 'Tốc độ tăng nhiệt điển hình của RTP?', options: [['50–250 °C per second', '50–250 °C mỗi giây'], ['5–10 °C per minute', '5–10 °C mỗi phút'], ['1 °C per hour', '1 °C mỗi giờ'], ['1000 °C per second', '1000 °C mỗi giây']], a: 0, why: 'RTP 50–250 °C/s; lò thường chỉ 5–10 °C/phút.', src: '5.9' },
      { q: 'What are the three steps of diffusion doping?', vi: 'Ba bước của pha tạp khuếch tán?', options: [['Dopant oxide deposition, oxidation, drive-in', 'Lắng đọng oxit tạp chất, oxy hóa, đẩy sâu'], ['Coat, expose, develop', 'Phủ, phơi sáng, hiện'], ['Etch, rinse, dry', 'Khắc, rửa, sấy'], ['Implant, anneal, strip', 'Cấy, ủ, bóc']], a: 0, why: 'Ba bước: dopant oxide deposition, oxidation, drive-in.', src: '5.9' },
      { q: 'Type the term: the total amount of heat (temperature × time) a wafer receives.', vi: 'Gõ thuật ngữ: tổng lượng nhiệt (nhiệt độ × thời gian) wafer nhận.', answer: 'thermal budget', accept: ['the thermal budget'], why: 'RTP kiểm soát thermal budget tốt hơn lò.', src: '5.9' },
    ],
    recall: [
      { vi: 'Giải thích vì sao oxit cổng dùng oxy hóa khô còn field oxide dùng oxy hóa ướt.', context: 'Bạn mới vào lab hỏi: "Why don\'t we just use wet oxidation for everything? It\'s faster."', chunks: [{ en: 'grows faster', vi: 'mọc nhanh hơn' }, { en: 'better quality', vi: 'chất lượng tốt hơn' }, { en: 'thin gate oxide', vi: 'oxit cổng mỏng' }], model: 'Wet oxidation grows faster, so we use it for thick field oxide. But dry oxide has better quality, so we use dry oxidation for the thin gate oxide.' },
      { vi: 'Đề xuất dùng RTA thay vì lò sau khi cấy ion, vì RTA nhanh và hạn chế tạp chất khuếch tán.', context: 'Họp nhóm, giáo sư hỏi: "How should we anneal after the implant?"', chunks: [{ en: 'I would suggest', vi: 'em đề xuất' }, { en: 'minimize dopant diffusion', vi: 'hạn chế tạp chất khuếch tán' }, { en: 'thermal budget', vi: 'ngân sách nhiệt' }], model: 'I would suggest RTA instead of the furnace. It is much faster, so it can activate the dopants and minimize dopant diffusion, and it gives better control of the thermal budget.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Minh định ủ mẫu trong lò sau cấy ion; giáo sư bảo dùng RTA vì lò tăng nhiệt chậm làm tạp chất khuếch tán quá nhiều.',
      keyPoints: ['Sau cấy ion phải ủ để sửa hư hại và kích hoạt tạp chất', 'Lò chỉ tăng 5–10 °C/phút nên tạp chất khuếch tán nhiều', 'RTA nhanh, kiểm soát ngân sách nhiệt tốt hơn'],
      chunks: [{ en: 'I was going to', vi: 'em định' }, { en: 'way too slow', vi: 'chậm quá mức' }, { en: 'spread out', vi: 'lan rộng ra' }],
      lines: [
        { s: 'B', t: "I [[was going to|wuz gonna,was gonna,was going to|was going to → wuz gonna]] *anneal* the *implanted* samples in the *furnace*." },
        { s: 'A', t: "[[I'd rather|ahd rather,i'd rather,id rather|I'd rather: 'I would' rút còn /aɪd/]] you use the *RTA*. The furnace is [[way too slow|waytoo slow,way too slow|way too: nhấn mạnh 'way', 'too' đọc nhanh]]." },
        { s: 'B', t: "*Because* of the *ramp* *rate*?" },
        { s: 'A', t: "*Yes*. Five to ten *degrees* a *minute*. The *dopants* will [[spread out|spreadout,spread out|spread out: /d/ nối thẳng vào 'out']] too *much*." },
        { s: 'B', t: "*Okay*, I'll [[book it|bookit,book it|book it: /k/ nối sang 'it']] for *tomorrow* *morning*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'What are the three most important thermal processes?', hint: ['oxidation', 'annealing', 'deposition'], model: 'Oxidation, annealing and deposition.' },
        { ai: 'Compare dry and wet oxidation.', hint: ['slower', 'better quality', 'thick field oxide'], model: 'Dry oxidation is slower but gives better oxide quality. Wet oxidation is faster, so it is used for thick films like field oxide.' },
        { ai: 'Why do we anneal after ion implantation?', hint: ['crystal damage', 'activate dopants'], model: 'Implantation damages the crystal, so we anneal to recover the single-crystal structure and activate the dopants.' },
        { ai: 'Why is RTA better than a furnace for that step?', hint: ['50 to 250 degrees per second', 'less diffusion', 'thermal budget'], model: 'RTA ramps up at 50 to 250 degrees per second, so there is less dopant diffusion and better thermal budget control.' },
      ],
    },
  },
]
