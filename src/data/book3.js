// KIẾN THỨC SÁCH – Chương 11–15 (quy ước xem book1.js)
// Lưu ý: file PDF của bạn thiếu phần cuối chương 13 → chỉ soạn từ phần có trong file (ghi ở trường gap).

export const book3 = [
  {
    id: 'xiao-11', ch: 11, emoji: '🔌', title: 'Metallization', titleVi: 'Kim loại hóa',
    points: [
      { en: 'Metallization processes are mainly used in the formation of metal interconnections.', vi: 'Kim loại hóa chủ yếu dùng để tạo các đường nối kim loại.', src: '11.8', q: true },
      { en: 'For mature Al–Cu interconnections the common metals are Al, W, Ti and TiN; for advanced copper metallization they are Cu, Ta and/or TaN.', vi: 'Với đường nối Al–Cu (công nghệ cũ), kim loại phổ biến là Al, W, Ti, TiN; với kim loại hóa đồng tiên tiến là Cu, Ta và/hoặc TaN.', src: '11.8' },
      { en: 'Adding a small amount of copper to aluminum greatly improves electromigration resistance, because copper acts like glue between the aluminum grains.', vi: 'Thêm một lượng nhỏ đồng vào nhôm làm tăng mạnh khả năng chống điện di (electromigration), vì đồng như keo giữa các hạt nhôm.', src: '11.2' },
      { en: 'CVD tungsten can fill high-aspect-ratio contact and via holes and is commonly used as metal plugs in interconnection processes.', vi: 'Vonfram CVD lấp được lỗ tiếp xúc và lỗ via có tỉ lệ khía cao, nên thường dùng làm nút kim loại (plug) trong đường nối.', src: '11.8', q: true },
      { en: 'Titanium is used to reduce contact resistance.', vi: 'Titan được dùng để giảm điện trở tiếp xúc.', src: '11.8', q: true },
      { en: 'TiN is used as a tungsten barrier and adhesion layer, as an anti-reflective coating for metal patterning, as a hard mask for ULK etch, and as a metal gate in HKMG.', vi: 'TiN dùng làm lớp chắn và bám dính cho vonfram, lớp chống phản xạ khi tạo hình kim loại, mặt nạ cứng khi khắc ULK, và cổng kim loại trong HKMG.', src: '11.8' },
      { en: 'In sputtering, argon ions knock metal atoms off a target, and the atoms travel to the wafer and deposit as a thin film; DC magnetron sputtering is the most common system.', vi: 'Khi phún xạ, ion argon đánh bật nguyên tử kim loại khỏi bia, các nguyên tử bay tới wafer và lắng thành màng mỏng; phún xạ magnetron DC là hệ phổ biến nhất.', src: '11.8' },
      { en: 'Before the 1990s, copper was held back by poor adhesion to oxide, fast diffusion into silicon and oxide, device damage, and the lack of an easy dry etch; better barriers, deposition and copper CMP solved this.', vi: 'Trước thập niên 1990, đồng bị cản trở vì bám kém lên oxit, khuếch tán nhanh vào silicon và oxit, làm hỏng linh kiện, và khó khắc khô; lớp chắn, cách lắng đọng tốt hơn và CMP đồng đã giải quyết điều đó.', src: '11.8' },
    ],
    terms: `
metallization|kim loại hóa|Metallization forms the wiring that connects the transistors.
interconnection|đường nối (kim loại)|Copper interconnections have lower resistance.
electromigration|điện di (nguyên tử kim loại bị dòng electron đẩy đi)|Electromigration can break an aluminum line.
contact resistance|điện trở tiếp xúc|A titanium layer reduces contact resistance.
tungsten plug|nút vonfram (lấp lỗ tiếp xúc/via)|Tungsten plugs connect the metal layers.
via|lỗ via (nối giữa hai lớp kim loại)|The via hole is filled with tungsten.
aspect ratio|tỉ lệ khía (sâu/rộng)|High-aspect-ratio holes are hard to fill.
barrier layer|lớp chắn khuếch tán|TaN is used as a copper barrier layer.
adhesion layer|lớp bám dính|TiN also works as an adhesion layer.
silicide|silicide (hợp chất kim loại–silic)|Silicide reduces the resistance of the gate.
sputtering|phún xạ|Argon ions are used in sputtering.
target|bia phún xạ|The target slowly erodes during sputtering.
magnetron|magnetron (nam châm tăng mật độ plasma)|A DC magnetron system is common for metal PVD.
sheet resistance|điện trở tấm (Ω/□)|We measure sheet resistance with a four-point probe.
dual damascene|quy trình damascene kép (khắc rãnh và via, phủ đồng, CMP)|Copper lines are made by the dual damascene process.
`,
    quiz: [
      { q: 'Why is aluminum alloyed with a little copper?', vi: 'Vì sao nhôm được pha thêm một ít đồng?', options: [['To improve electromigration resistance', 'Tăng khả năng chống điện di'], ['To lower its melting point', 'Hạ nhiệt độ nóng chảy'], ['To make it transparent', 'Làm nó trong suốt'], ['To make it easier to oxidize', 'Dễ oxy hóa hơn']], a: 0, why: 'Đồng như keo giữa các hạt nhôm, chống bị dòng electron đẩy đi.', src: '11.2' },
      { q: 'Which metal is commonly used as plugs in contact and via holes?', vi: 'Kim loại nào thường dùng làm nút trong lỗ tiếp xúc và via?', options: [['CVD tungsten', 'Vonfram CVD'], ['PVD gold', 'Vàng PVD'], ['Silver', 'Bạc'], ['Platinum', 'Bạch kim']], a: 0, why: 'Vonfram CVD lấp được lỗ tỉ lệ khía cao.', src: '11.8' },
      { q: 'What is the most common sputtering system for metal PVD?', vi: 'Hệ phún xạ phổ biến nhất cho PVD kim loại?', options: [['DC magnetron', 'Magnetron DC'], ['E-beam evaporator', 'Bốc bay chùm điện tử'], ['ICP etcher', 'Máy khắc ICP'], ['LPCVD furnace', 'Lò LPCVD']], a: 0, why: 'Sách: DC magnetron sputtering là phổ biến nhất.', src: '11.8' },
      { q: 'If deposition temperature increases, metal grain size and resistivity…', vi: 'Tăng nhiệt độ lắng đọng thì kích thước hạt kim loại và điện trở suất…', options: [['grain size increases, resistivity decreases', 'hạt to hơn, điện trở suất giảm'], ['grain size decreases, resistivity increases', 'hạt nhỏ hơn, điện trở suất tăng'], ['both increase', 'cả hai tăng'], ['nothing changes', 'không đổi']], a: 0, why: 'Nhiệt cao → hạt lớn → điện trở suất màng giảm.', src: '11.8' },
      { q: 'Which metals are most used with advanced copper metallization?', vi: 'Kim loại nào dùng nhiều nhất trong kim loại hóa đồng tiên tiến?', options: [['Cu, Ta and/or TaN', 'Cu, Ta và/hoặc TaN'], ['Al, W, Ti, TiN', 'Al, W, Ti, TiN'], ['Au, Ag, Pt', 'Au, Ag, Pt'], ['Ni, Co, Fe', 'Ni, Co, Fe']], a: 0, why: 'Al, W, Ti, TiN là bộ của công nghệ Al–Cu cũ.', src: '11.8' },
      { q: 'Type the term: metal atoms being pushed along by the electron current until the line breaks.', vi: 'Gõ thuật ngữ: nguyên tử kim loại bị dòng electron đẩy đi đến mức đường dây đứt.', answer: 'electromigration', accept: ['electro-migration', 'electro migration'], why: 'Electromigration (điện di).', src: '11.2' },
    ],
    recall: [
      { vi: 'Giải thích vì sao trước đây người ta dùng hợp kim Al–Cu chứ không dùng nhôm nguyên chất.', context: 'Bạn thuyết trình về lịch sử đường nối kim loại, có người hỏi: "Why not pure aluminum?"', chunks: [{ en: 'electromigration', vi: 'điện di' }, { en: 'acts like glue', vi: 'hoạt động như keo' }, { en: 'grains', vi: 'các hạt (tinh thể)' }], model: 'Pure aluminum suffers from electromigration, which can break the line. Adding a little copper helps because it acts like glue between the aluminum grains.' },
      { vi: 'Tóm tắt vì sao đồng khó dùng trước những năm 1990 và điều gì đã thay đổi.', context: 'Hỏi đáp trong group meeting: "So why did copper take so long?"', chunks: [{ en: 'poor adhesion', vi: 'bám dính kém' }, { en: 'diffuses quickly', vi: 'khuếch tán nhanh' }, { en: 'paved the way', vi: 'mở đường' }], model: 'Copper had poor adhesion to oxide, diffused quickly into silicon, and was hard to dry etch. Better barrier layers, copper plating and especially copper CMP paved the way.' },
    ],
    listening: {
      speakers: { A: 'Technician', B: 'Minh' },
      gistVi: 'Màng nhôm vừa phún xạ có điện trở tấm cao; kỹ thuật viên nghi đường khí argon rò hoặc áp suất nền chưa đủ thấp vì phún xạ nhôm cần chân không siêu cao.',
      keyPoints: ['Điện trở tấm của màng nhôm cao bất thường', 'Phún xạ nhôm cần chân không nền siêu cao để giảm hơi ẩm', 'Kiểm tra áp suất nền và rò ở đường khí argon'],
      chunks: [{ en: 'higher than usual', vi: 'cao hơn bình thường' }, { en: 'base pressure', vi: 'áp suất nền' }, { en: 'a small leak', vi: 'một chỗ rò nhỏ' }],
      lines: [
        { s: 'B', t: "The *sheet* *resistance* of the *aluminum* is *higher* than *usual*." },
        { s: 'A', t: "[[What was the|whatwuz the,what was the|what was the: 'was' rút còn /wəz/, 'the' đọc lướt]] *base* *pressure* before you *started*?" },
        { s: 'B', t: "I *didn't* [[check it|checkit,check it|check it: /k/ nối sang 'it']], *actually*." },
        { s: 'A', t: "Aluminum needs *ultra*-*high* *vacuum*. Even a *small* *leak* in the *argon* line [[can make it|kn make it,can make it|can → /kən/ khi không nhấn]] *worse*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Which metals are used in Al–Cu interconnections and in copper interconnections?', hint: ['Al, W, Ti, TiN', 'Cu, Ta, TaN'], model: 'Al–Cu interconnections use Al, W, Ti and TiN, while copper interconnections use Cu, Ta and TaN.' },
        { ai: 'Why do we use tungsten plugs?', hint: ['CVD tungsten', 'fill', 'high-aspect-ratio holes'], model: 'Because CVD tungsten can fill high-aspect-ratio contact and via holes.' },
        { ai: 'Describe the sputtering process.', hint: ['argon ions', 'target', 'deposit', 'thin film'], model: 'Argon ions bombard a metal target and knock atoms off. The atoms travel to the wafer and deposit as a thin film.' },
        { ai: 'Give me two applications of titanium nitride.', hint: ['barrier', 'adhesion layer', 'anti-reflective coating', 'metal gate'], model: 'It is used as a barrier and adhesion layer for tungsten, and as an anti-reflective coating for metal patterning. It is also a metal gate in HKMG.' },
      ],
    },
  },
  {
    id: 'xiao-12', ch: 12, emoji: '🪞', title: 'Chemical mechanical polishing', titleVi: 'Đánh bóng hóa cơ (CMP)',
    points: [
      { en: 'The main applications of CMP are dielectric planarization and bulk film removal for STI, tungsten plugs, and dual damascene copper interconnections.', vi: 'Ứng dụng chính của CMP là làm phẳng lớp điện môi và loại bỏ màng dày cho STI, nút vonfram và đường nối đồng damascene kép.', src: '12.7' },
      { en: 'Features of 0.25 µm and below need CMP, because high-resolution lithography has a very small depth of focus and needs a flat surface.', vi: 'Kích thước 0,25 µm trở xuống cần CMP, vì quang khắc độ phân giải cao có độ sâu tiêu cự rất nhỏ và cần bề mặt phẳng.', src: '12.7' },
      { en: 'A basic CMP system consists of a rotating wafer carrier, a polishing pad on a rotating platen, a pad conditioner, and a slurry delivery system.', vi: 'Hệ CMP cơ bản gồm đầu giữ wafer quay, đệm đánh bóng trên bàn quay, bộ phục hồi đệm và hệ cấp slurry.', src: '12.7', q: true },
      { en: 'Oxide slurries are alkaline (pH 10–12) with silica abrasives; metal slurries are acidic (pH 4–7) with alumina abrasives.', vi: 'Slurry cho oxit có tính kiềm (pH 10–12) với hạt mài silica; slurry cho kim loại có tính axit (pH 4–7) với hạt mài alumina.', src: '12.7' },
      { en: 'Polishing rate depends on downforce, pad stiffness and condition, the relative speed of pad and wafer, and slurry type; selectivity is set by slurry chemistry.', vi: 'Tốc độ đánh bóng phụ thuộc lực ép, độ cứng và tình trạng đệm, tốc độ tương đối giữa đệm và wafer, và loại slurry; độ chọn lọc do hóa học slurry quyết định.', src: '12.7' },
      { en: 'Metal CMP has two competing mechanisms: wet etch, where the oxidized metal dissolves, and passivation/abrasion, where a passivating oxide forms and is scraped away by the abrasive.', vi: 'CMP kim loại có hai cơ chế cạnh tranh: khắc ướt (oxit kim loại tan vào slurry) và thụ động hóa/mài mòn (tạo lớp oxit thụ động rồi bị hạt mài cạo đi).', src: '12.7' },
      { en: 'Post-CMP cleaning is a very important step for reducing defects and improving yield.', vi: 'Làm sạch sau CMP là bước rất quan trọng để giảm khuyết tật và tăng yield.', src: '12.7', q: true },
      { en: 'If pattern density varies across the chip, dishing and erosion can happen during CMP.', vi: 'Nếu mật độ mẫu trên chip không đều, có thể xảy ra hiện tượng lõm (dishing) và mòn (erosion) khi CMP.', src: '12.1' },
    ],
    terms: `
chemical mechanical polishing|đánh bóng hóa cơ (CMP)|Chemical mechanical polishing makes the surface flat.
planarization|làm phẳng|CMP gives global planarization.
slurry|dung dịch mài (huyền phù hạt mài)|Oxide slurry contains silica particles.
abrasive|hạt mài|Alumina abrasives are used in metal slurry.
polishing pad|đệm đánh bóng|The polishing pad needs regular conditioning.
pad conditioner|bộ phục hồi bề mặt đệm|The pad conditioner keeps the pad surface rough.
platen|bàn quay (gắn đệm)|The platen rotates under the wafer carrier.
downforce|lực ép xuống|Higher downforce increases the polish rate.
removal rate|tốc độ loại bỏ vật liệu|The removal rate dropped after two hundred wafers.
dishing|hiện tượng lõm (ở đường kim loại rộng)|Wide copper lines often show dishing.
erosion|hiện tượng mòn (vùng mẫu dày đặc)|Dense areas suffer from oxide erosion.
post-CMP clean|làm sạch sau CMP|Post-CMP clean removes slurry residues.
depth of focus|độ sâu tiêu cự (DOF)|A small depth of focus needs a flat surface.
delamination|bong tách lớp|Too much downforce can cause delamination.
`,
    quiz: [
      { q: 'Why do features of 0.25 µm and below need CMP?', vi: 'Vì sao kích thước từ 0,25 µm trở xuống cần CMP?', options: [['Lithography has a small depth of focus and needs a flat surface', 'Quang khắc có DOF nhỏ, cần bề mặt phẳng'], ['To grow oxide faster', 'Để mọc oxit nhanh hơn'], ['To dope the wafer', 'Để pha tạp wafer'], ['To remove sodium', 'Để loại bỏ natri']], a: 0, why: 'DOF nhỏ → bề mặt phải phẳng toàn cục.', src: '12.7' },
      { q: 'What abrasive is used in oxide CMP slurry?', vi: 'Hạt mài nào dùng trong slurry CMP oxit?', options: [['Silica', 'Silica'], ['Alumina', 'Alumina'], ['Diamond', 'Kim cương'], ['Copper', 'Đồng']], a: 0, why: 'Oxit: silica, pH 10–12. Kim loại: alumina, pH 4–7.', src: '12.7' },
      { q: 'What determines CMP removal selectivity?', vi: 'Điều gì quyết định độ chọn lọc của CMP?', options: [['Slurry chemistry', 'Hóa học của slurry'], ['Platen color', 'Màu bàn quay'], ['Wafer diameter', 'Đường kính wafer'], ['Room temperature', 'Nhiệt độ phòng']], a: 0, why: 'Sách: removal selectivity is determined by slurry chemistry.', src: '12.7' },
      { q: 'Why do polishing pads need reconditioning?', vi: 'Vì sao đệm đánh bóng cần được phục hồi?', options: [['The pad surface condition affects polish rate and uniformity', 'Tình trạng bề mặt đệm ảnh hưởng tốc độ và độ đồng đều'], ['To change the slurry pH', 'Để đổi pH slurry'], ['To heat the wafer', 'Để làm nóng wafer'], ['To measure thickness', 'Để đo chiều dày']], a: 0, why: 'Tốc độ và độ đồng đều phụ thuộc tình trạng bề mặt đệm.', src: '12.7, 12.9 (câu 6)' },
      { q: 'What is commonly used in DI water for post-CMP cleaning?', vi: 'Chất gì thường pha vào nước DI để làm sạch sau CMP?', options: [['Ammonium hydroxide (NH₄OH)', 'Amoni hydroxit (NH₄OH)'], ['Sulfuric acid', 'Axit sunfuric'], ['Silane', 'Silane'], ['Photoresist', 'Chất cản quang']], a: 0, why: 'NH₄OH; với oxit còn dùng HF cho hạt silica bám chặt.', src: '12.7' },
      { q: 'Type the defect: a wide metal line polished lower in the middle, like a dish.', vi: 'Gõ tên khuyết tật: đường kim loại rộng bị mài lõm ở giữa như cái đĩa.', answer: 'dishing', accept: ['dishing effect'], why: 'Dishing (lõm); erosion là mòn ở vùng mẫu dày đặc.', src: '12.1' },
    ],
    recall: [
      { vi: 'Báo cáo: tốc độ CMP giảm sau khoảng 200 wafer, có thể do đệm bị trơn, đề xuất phục hồi đệm.', context: 'Họp ca với kỹ sư thiết bị.', chunks: [{ en: 'removal rate', vi: 'tốc độ loại bỏ' }, { en: 'glazed', vi: 'bị trơn bóng (đệm)' }, { en: 'recondition the pad', vi: 'phục hồi đệm' }], model: 'The removal rate dropped after about two hundred wafers. I think the pad surface is glazed, so we should recondition the pad.' },
      { vi: 'Giải thích vì sao làm sạch sau CMP quan trọng.', context: 'Người phỏng vấn hỏi: "Why is post-CMP cleaning such a big deal?"', chunks: [{ en: 'slurry residues', vi: 'cặn slurry' }, { en: 'reduce defects', vi: 'giảm khuyết tật' }, { en: 'improve yield', vi: 'tăng yield' }], model: 'Because slurry residues and particles stay on the wafer after polishing. A good post-CMP clean removes them, which reduces defects and improves yield.' },
    ],
    listening: {
      speakers: { A: 'Engineer', B: 'Minh' },
      gistVi: 'Kỹ sư chỉ cho Minh hệ CMP: đầu giữ wafer, đệm trên bàn quay, bộ phục hồi đệm và hệ cấp slurry; slurry oxit có tính kiềm, chứa hạt silica.',
      keyPoints: ['Bốn bộ phận: đầu giữ wafer, đệm trên bàn quay, bộ phục hồi đệm, cấp slurry', 'Slurry oxit có tính kiềm, hạt silica', 'Slurry kim loại có tính axit, hạt alumina'],
      chunks: [{ en: 'over here', vi: 'ở đằng này' }, { en: 'keeps it rough', vi: 'giữ cho nó nhám' }, { en: 'on the other hand', vi: 'ngược lại' }],
      lines: [
        { s: 'A', t: "The *wafer* *carrier* holds the wafer *face* *down* on the *pad*." },
        { s: 'B', t: "[[And what's|n whats,and what's|and → /ən/ khi nói nhanh]] *that* *arm* over *there*?" },
        { s: 'A', t: "The *pad* *conditioner*. It [[keeps it|keepsit,keeps it|keeps it: /s/ nối sang 'it']] *rough*, so the *rate* stays *stable*." },
        { s: 'B', t: "Is the *slurry* the *same* for *metal*?" },
        { s: 'A', t: "*No*. Oxide slurry is *alkaline* with *silica*. Metal slurry, [[on the other hand|onthe other hand,on the other hand|on the other: 'the' đọc lướt /ðə/, các từ nối liền]], is *acidic* with *alumina*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'What are the main applications of CMP?', hint: ['dielectric planarization', 'STI', 'tungsten plugs', 'copper'], model: 'Dielectric planarization and bulk film removal for STI, tungsten plugs and dual damascene copper.' },
        { ai: 'What are the main parts of a CMP system?', hint: ['wafer carrier', 'pad on a platen', 'pad conditioner', 'slurry'], model: 'A rotating wafer carrier, a polishing pad on a rotating platen, a pad conditioner and a slurry delivery system.' },
        { ai: 'How are oxide and metal slurries different?', hint: ['alkaline', 'silica', 'acidic', 'alumina'], model: 'Oxide slurry is alkaline with silica abrasives, and metal slurry is acidic with alumina abrasives.' },
        { ai: 'What are dishing and erosion, and why do they happen?', hint: ['pattern density', 'wide lines', 'dense areas'], model: 'They are CMP defects where the surface is polished too low. They happen when pattern density varies across the chip.' },
      ],
    },
  },
  {
    id: 'xiao-13', ch: 13, emoji: '🧩', title: 'Process integration', titleVi: 'Tích hợp quy trình',
    gap: 'File PDF chỉ có đến mục 13.5.3 (LDD). Thiếu phần silicide, đường nối, thụ động hóa và tóm tắt chương 13.',
    points: [
      { en: 'An advanced CMOS chip needs more than 30 masks and several hundred processing steps.', vi: 'Một chip CMOS tiên tiến cần hơn 30 mask và vài trăm bước xử lý.', src: '13.1' },
      { en: 'FEoL forms the transistors, MEoL forms silicide and contacts, and BEoL forms the interconnections and passivation.', vi: 'FEoL tạo transistor, MEoL tạo silicide và tiếp xúc, BEoL tạo đường nối và lớp thụ động hóa.', src: '13.1' },
      { en: 'Blanket field oxide, local oxidation of silicon (LOCOS), and STI are the three isolation techniques that can be used in IC fabrication.', vi: 'Ba kỹ thuật cách ly dùng trong sản xuất IC: oxit trường toàn phần, LOCOS và STI.', src: '13.3', q: true },
      { en: 'LOCOS uses LPCVD nitride as an oxidation mask, but its bird’s beak takes too much space, so STI replaced it below about 0.35 µm.', vi: 'LOCOS dùng nitride LPCVD làm mặt nạ oxy hóa, nhưng “mỏ chim” chiếm quá nhiều diện tích, nên STI thay thế nó khi kích thước dưới khoảng 0,35 µm.', src: '13.3.2, 13.3.3' },
      { en: 'Wells are formed by high-energy, low-current ion implantation followed by anneal and drive-in; a self-aligned twin well saves one mask.', vi: 'Giếng được tạo bằng cấy ion năng lượng cao, dòng thấp rồi ủ và đẩy sâu; giếng đôi tự căn chỉnh tiết kiệm được một mask.', src: '13.4' },
      { en: 'With ion implantation, the self-aligned source/drain process uses the gate as the mask, and polysilicon replaced aluminum gates because aluminum cannot survive the post-implant anneal.', vi: 'Nhờ cấy ion, quy trình nguồn/máng tự căn chỉnh dùng chính cổng làm mặt nạ; poly thay cổng nhôm vì nhôm không chịu được nhiệt ủ sau cấy.', src: '13.5.2' },
      { en: 'The most widely used method to suppress the hot electron effect is called a lightly doped drain (LDD) or source-drain extension (SDE).', vi: 'Cách phổ biến nhất để chống hiệu ứng electron nóng là cực máng pha tạp nhẹ (LDD), còn gọi là phần mở rộng nguồn–máng (SDE).', src: '13.5.3', q: true },
    ],
    terms: `
process integration|tích hợp quy trình|Process integration links hundreds of steps together.
front-end of line|giai đoạn đầu (tạo transistor, FEoL)|Well implants are part of the front-end of line.
back-end of line|giai đoạn cuối (đường nối, BEoL)|Copper CMP is a back-end-of-line step.
isolation|cách ly (giữa các transistor)|STI provides isolation between neighboring transistors.
LOCOS|oxy hóa silic cục bộ|LOCOS was used from the 1970s to the mid-1990s.
bird's beak|“mỏ chim” (oxit lấn vào vùng hoạt động)|The bird's beak wastes active area.
shallow trench isolation|cách ly rãnh nông (STI)|Shallow trench isolation replaced LOCOS.
active area|vùng hoạt động (nơi đặt transistor)|The nitride covers the active area during oxidation.
channel stop implant|cấy chặn kênh|The channel stop implant raises the field threshold voltage.
twin well|giếng đôi (n và p)|A twin-well process gives designers more flexibility.
self-aligned source/drain|nguồn/máng tự căn chỉnh|The self-aligned source/drain uses the gate as a mask.
hot electron effect|hiệu ứng electron nóng|LDD suppresses the hot electron effect.
sidewall spacer|spacer thành bên (cạnh cổng)|Sidewall spacers keep the heavy S/D implant away from the gate.
threshold voltage|điện áp ngưỡng|The threshold adjustment implant sets the threshold voltage.
`,
    quiz: [
      { q: 'What are the three isolation techniques?', vi: 'Ba kỹ thuật cách ly là gì?', options: [['Blanket field oxide, LOCOS, STI', 'Oxit trường toàn phần, LOCOS, STI'], ['CVD, PVD, ALD', 'CVD, PVD, ALD'], ['Wet, dry, RIE', 'Ướt, khô, RIE'], ['Gate, source, drain', 'Cổng, nguồn, máng']], a: 0, why: 'Sách 13.3.', src: '13.3' },
      { q: 'Why did STI replace LOCOS?', vi: 'Vì sao STI thay LOCOS?', options: [["The bird's beak took too much space", '“Mỏ chim” chiếm quá nhiều diện tích'], ['LOCOS needs no nitride', 'LOCOS không cần nitride'], ['STI uses no oxide', 'STI không dùng oxit'], ['LOCOS is too cheap', 'LOCOS quá rẻ']], a: 0, why: 'Dưới ~0,35 µm, mỏ chim không còn chấp nhận được.', src: '13.3.3' },
      { q: 'Why did polysilicon replace aluminum as the gate material?', vi: 'Vì sao poly thay nhôm làm vật liệu cổng?', options: [['Aluminum cannot withstand the post-implant anneal', 'Nhôm không chịu được nhiệt ủ sau cấy'], ['Poly has lower resistivity than Al', 'Poly có điện trở suất thấp hơn Al'], ['Aluminum is too expensive', 'Nhôm quá đắt'], ['Poly is transparent', 'Poly trong suốt']], a: 0, why: 'Quy trình tự căn chỉnh cần ủ nhiệt độ cao sau cấy ion.', src: '13.5.2' },
      { q: 'Which ion implantation is used to form wells?', vi: 'Kiểu cấy ion nào dùng để tạo giếng?', options: [['High energy, low current', 'Năng lượng cao, dòng thấp'], ['Low energy, high current', 'Năng lượng thấp, dòng cao'], ['Low energy, low current', 'Năng lượng thấp, dòng thấp'], ['No implantation needed', 'Không cần cấy']], a: 0, why: 'Giếng cần sâu → năng lượng cao; liều không lớn → dòng thấp.', src: '13.4.1' },
      { q: 'Which part of the process forms the interconnections and passivation?', vi: 'Giai đoạn nào tạo đường nối và lớp thụ động hóa?', options: [['BEoL', 'BEoL (giai đoạn cuối)'], ['FEoL', 'FEoL (giai đoạn đầu)'], ['MEoL', 'MEoL (giai đoạn giữa)'], ['Wafer preparation', 'Chuẩn bị wafer']], a: 0, why: 'FEoL: transistor; MEoL: silicide, tiếp xúc; BEoL: đường nối, thụ động hóa.', src: '13.1' },
      { q: 'Type the abbreviation of the structure used to suppress the hot electron effect.', vi: 'Gõ chữ viết tắt của cấu trúc dùng để chống hiệu ứng electron nóng.', answer: 'LDD', accept: ['lightly doped drain', 'SDE', 'source-drain extension'], why: 'LDD (lightly doped drain) hay SDE.', src: '13.5.3' },
    ],
    recall: [
      { vi: 'Giải thích ngắn quy trình nguồn/máng tự căn chỉnh và vì sao cổng phải là poly.', context: 'Thi vấn đáp: "Explain the self-aligned source/drain process."', chunks: [{ en: 'uses the gate as a mask', vi: 'dùng cổng làm mặt nạ' }, { en: 'post-implant anneal', vi: 'ủ sau cấy' }, { en: 'cannot withstand', vi: 'không chịu được' }], model: 'The gate is patterned first, and then the source and drain are implanted using the gate as a mask, so they line up automatically. The gate is polysilicon because aluminum cannot withstand the post-implant anneal.' },
      { vi: 'So sánh LOCOS và STI cho người mới.', context: 'Bạn khóa dưới hỏi khi đọc paper: "What\'s the problem with LOCOS?"', chunks: [{ en: "bird's beak", vi: 'mỏ chim' }, { en: 'takes up too much space', vi: 'chiếm quá nhiều chỗ' }, { en: 'narrow trench', vi: 'rãnh hẹp' }], model: "LOCOS has a bird's beak that takes up too much space on the silicon. STI uses a narrow trench filled with oxide instead, so it saves area for transistors." },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Giáo sư hỏi Minh về hiệu ứng electron nóng; Minh trả lời dùng LDD với spacer thành bên để giữ vùng nguồn/máng pha tạp nặng tránh xa cổng.',
      keyPoints: ['Cổng ngắn → điện trường cao → electron nóng', 'Giải pháp: LDD (SDE) pha tạp nhẹ, nông, ngay dưới mép cổng', 'Spacer thành bên giữ vùng pha tạp nặng tránh xa cổng'],
      chunks: [{ en: 'get rid of', vi: 'loại bỏ' }, { en: 'right under', vi: 'ngay bên dưới' }, { en: 'keeps it away from', vi: 'giữ nó tránh xa' }],
      lines: [
        { s: 'A', t: "*How* do we [[get rid of|gedrid of,get rid of,getridof|get rid of: /t/ thành âm vỗ /d/, 'of' rút còn /əv/]] the *hot* *electron* *effect*?" },
        { s: 'B', t: "With an *LDD*, a *lightly* *doped* *drain*." },
        { s: 'A', t: "[[And where is it|n where's it,and where is it|and → /ən/, 'where is it' nói nhanh thành /werzɪt/]]?" },
        { s: 'B', t: "A *shallow*, *lightly* doped junction [[right under|rideunder,right under|right under: /t/ thành âm vỗ trước nguyên âm]] the *edge* of the *gate*." },
        { s: 'A', t: "And the *spacer*?" },
        { s: 'B', t: "It [[keeps the|keepsthe,keeps the|keeps the: 'the' đọc lướt /ðə/]] *heavy* *source*/*drain* implant *away* from the *gate*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'What are FEoL, MEoL and BEoL?', hint: ['transistors', 'silicide and contacts', 'interconnections'], model: 'FEoL forms the transistors, MEoL forms the silicide and contacts, and BEoL forms the interconnections and passivation.' },
        { ai: 'Why did the industry move from LOCOS to STI?', hint: ["bird's beak", 'space', 'below 0.35 micron'], model: "LOCOS has a bird's beak that wastes too much area. When features went below about 0.35 microns, STI replaced it." },
        { ai: 'How are wells formed?', hint: ['high-energy', 'low-current implantation', 'drive-in'], model: 'By high-energy, low-current ion implantation, followed by annealing and drive-in.' },
        { ai: 'What is LDD for?', hint: ['hot electron effect', 'lightly doped', 'sidewall spacer'], model: 'LDD suppresses the hot electron effect. It is a shallow, lightly doped junction under the gate edge, and the sidewall spacer keeps the heavy implant away from the gate.' },
      ],
    },
  },
  {
    id: 'xiao-14', ch: 14, emoji: '🧠', title: 'IC processing technologies: CMOS, DRAM, NAND', titleVi: 'Công nghệ CMOS, DRAM và NAND flash',
    points: [
      { en: 'CMOS IC chips have dominated the semiconductor industry since the 1980s, when minimum feature size shrank from 3 µm to submicron levels.', vi: 'Chip CMOS thống trị ngành bán dẫn từ thập niên 1980, khi kích thước nhỏ nhất giảm từ 3 µm xuống dưới micromet.', src: '14.7', q: true },
      { en: 'The 1980s brought tungsten CVD, dielectric PECVD, sidewall spacers, plasma etch, steppers and projection systems.', vi: 'Thập niên 1980 xuất hiện CVD vonfram, PECVD điện môi, spacer thành bên, khắc plasma, stepper và hệ chiếu.', src: '14.7' },
      { en: 'In the 1990s, feature size went from 0.8 to 0.18 µm, and RTP, silicides, CMP, HDP CVD, O₃-TEOS CVD and copper plating were introduced or improved.', vi: 'Thập niên 1990, kích thước giảm từ 0,8 xuống 0,18 µm; RTP, silicide, CMP, HDP CVD, CVD O₃-TEOS và mạ đồng được đưa vào hoặc cải tiến.', src: '14.7' },
      { en: 'Immersion 193-nm lithography, double patterning, nickel silicide and SEG SiGe drove progress in the 2000s.', vi: 'Quang khắc nhúng 193 nm, tạo mẫu kép, nickel silicide và SiGe mọc chọn lọc thúc đẩy tiến bộ trong thập niên 2000.', src: '14.7' },
      { en: 'Nickel silicide replaced cobalt silicide from about the 65-nm node because NiSi forms below 500 °C, while CoSi₂ needs about 750 °C, too much for the thermal budget.', vi: 'Nickel silicide thay cobalt silicide từ khoảng nút 65 nm vì NiSi tạo được dưới 500 °C, còn CoSi₂ cần khoảng 750 °C, quá cao so với ngân sách nhiệt.', src: '14.2' },
      { en: 'High-k dielectrics with metal gates are used in high-end logic, and copper with porous low-k dielectrics is used in high-volume production.', vi: 'Điện môi high-k kết hợp cổng kim loại dùng cho chip logic cao cấp; đồng với điện môi low-k xốp được dùng trong sản xuất số lượng lớn.', src: '14.7' },
      { en: 'DRAM and NAND flash devices are the most important memory devices in IC production.', vi: 'DRAM và NAND flash là hai loại bộ nhớ quan trọng nhất trong sản xuất IC.', src: '14.7', q: true },
    ],
    terms: `
DRAM|bộ nhớ truy cập ngẫu nhiên động|A DRAM cell stores data as charge in a capacitor.
NAND flash|bộ nhớ flash NAND|NAND flash is used in SSDs and phones.
stacked capacitor|tụ xếp chồng (DRAM)|Stacked capacitor DRAM dominates the market.
deep trench capacitor|tụ rãnh sâu (DRAM)|Deep trench capacitors are used for embedded DRAM.
buried wordline|đường từ chôn (bWL)|Buried wordline technology is used in advanced DRAM.
floating gate|cổng nổi (flash)|Charge stored in the floating gate shifts the threshold voltage.
high-k dielectric|điện môi hằng số cao|Hafnium oxide is a common high-k dielectric.
metal gate|cổng kim loại|High-k metal gate reduces gate leakage.
gate-last|cổng làm sau (thay cổng giả)|The gate-last approach uses a dummy poly gate.
nickel silicide|silicide niken (NiSi)|Nickel silicide forms below five hundred degrees.
immersion lithography|quang khắc nhúng (thấu kính trong nước)|Immersion lithography uses water between the lens and the wafer.
double patterning|tạo mẫu kép|Double patterning extends 193-nanometer lithography.
lead-free bump|bump không chì|Customers require lead-free bumps.
passivation layer|lớp thụ động hóa (bảo vệ cuối)|The final passivation layer is usually nitride over oxide.
`,
    quiz: [
      { q: 'Why did nickel silicide replace cobalt silicide?', vi: 'Vì sao nickel silicide thay cobalt silicide?', options: [['NiSi forms at a lower temperature (below 500 °C)', 'NiSi tạo được ở nhiệt độ thấp hơn (dưới 500 °C)'], ['NiSi is cheaper only', 'NiSi chỉ rẻ hơn'], ['CoSi₂ cannot conduct', 'CoSi₂ không dẫn điện'], ['NiSi is transparent', 'NiSi trong suốt']], a: 0, why: 'CoSi₂ cần ~750 °C, quá cao cho ngân sách nhiệt của MOSFET nhỏ.', src: '14.2' },
      { q: 'Which DRAM capacitor technology dominates the DRAM market?', vi: 'Công nghệ tụ DRAM nào chiếm ưu thế trên thị trường?', options: [['Stacked capacitor', 'Tụ xếp chồng'], ['Deep trench capacitor', 'Tụ rãnh sâu'], ['Floating gate', 'Cổng nổi'], ['Ferroelectric capacitor', 'Tụ sắt điện']], a: 0, why: 'Stacked thống trị; deep trench hay dùng cho DRAM nhúng.', src: '13.1, 14.9 (câu 15)' },
      { q: 'What are the two most important memory devices?', vi: 'Hai loại bộ nhớ quan trọng nhất?', options: [['DRAM and NAND flash', 'DRAM và NAND flash'], ['SRAM and ROM', 'SRAM và ROM'], ['EPROM and PROM', 'EPROM và PROM'], ['MRAM and PCM', 'MRAM và PCM']], a: 0, why: 'Sách 14.7.', src: '14.7' },
      { q: 'In which decade did CMP, silicides and RTP become common?', vi: 'CMP, silicide, RTP phổ biến trong thập niên nào?', options: [['The 1990s', 'Thập niên 1990'], ['The 1960s', 'Thập niên 1960'], ['The 1970s', 'Thập niên 1970'], ['The 2010s', 'Thập niên 2010']], a: 0, why: 'Thập niên 1990 (0,8 → 0,18 µm).', src: '14.7' },
      { q: 'What did the 2000s add?', vi: 'Thập niên 2000 bổ sung những gì?', options: [['Immersion 193-nm lithography and double patterning', 'Quang khắc nhúng 193 nm và tạo mẫu kép'], ['The first transistor', 'Transistor đầu tiên'], ['Contact printers', 'Máy in tiếp xúc'], ['Germanium bars', 'Thanh germani']], a: 0, why: 'Cùng với NiSi và SEG SiGe.', src: '14.7' },
      { q: 'Type the abbreviation for high-k dielectric with metal gate.', vi: 'Gõ chữ viết tắt của điện môi high-k với cổng kim loại.', answer: 'HKMG', accept: ['high-k metal gate', 'high k metal gate'], why: 'HKMG.', src: '14.7' },
    ],
    recall: [
      { vi: 'Giải thích vì sao từ nút 65 nm người ta chuyển từ cobalt silicide sang nickel silicide.', context: 'Phỏng vấn kỹ sư quy trình: "Why NiSi instead of CoSi₂?"', chunks: [{ en: 'forms at', vi: 'hình thành ở' }, { en: 'thermal budget', vi: 'ngân sách nhiệt' }, { en: 'too high for', vi: 'quá cao đối với' }], model: 'Cobalt silicide needs about 750 degrees, which is too high for the thermal budget of very small transistors. Nickel silicide forms below 500 degrees, so it replaced cobalt silicide from about the 65-nanometer node.' },
      { vi: 'So sánh hai kiểu tụ DRAM: xếp chồng phổ biến nhất, rãnh sâu dùng cho DRAM nhúng.', context: 'Thảo luận trong group meeting về paper DRAM.', chunks: [{ en: 'dominates the market', vi: 'chiếm ưu thế thị trường' }, { en: 'embedded DRAM', vi: 'DRAM nhúng' }, { en: 'more compatible with', vi: 'tương thích hơn với' }], model: 'Stacked capacitor DRAM dominates the market, while deep trench capacitors are mostly used in embedded DRAM because they are more compatible with logic processes.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Giáo sư tóm tắt lịch sử CMOS theo thập niên: 1980 có CVD vonfram và stepper, 1990 có CMP và silicide, 2000 có quang khắc nhúng, tạo mẫu kép và HKMG.',
      keyPoints: ['1980s: CVD vonfram, PECVD, stepper', '1990s: RTP, silicide, CMP, mạ đồng', '2000s: quang khắc nhúng, tạo mẫu kép, NiSi, HKMG'],
      chunks: [{ en: 'back in the', vi: 'hồi những năm' }, { en: 'came along', vi: 'xuất hiện' }, { en: 'on top of that', vi: 'ngoài ra' }],
      lines: [
        { s: 'A', t: "[[Back in the|backinthe,back in the|back in the: /k/ nối sang 'in', 'the' đọc lướt]] *eighties*, we got *tungsten* *CVD* and *steppers*." },
        { s: 'B', t: "And *CMP* [[came along|kamealong,came along|came along: /m/ nối sang /ə/]] in the *nineties*?" },
        { s: 'A', t: "*Right*, together with *silicides* and *RTP*. Then in the *two*-*thousands*, *immersion* *lithography* and *double* *patterning*." },
        { s: 'B', t: "[[What about|whadabout,what about|what about → /wʌdəˈbaʊt/]] *high*-*k* *metal* *gates*?" },
        { s: 'A', t: "*Those* went into *high*-*end* *logic*. [[On top of that|ontopa that,on top of that|top of → /tɒpə/: 'of' rút còn /ə/]], copper with *low*-*k* became *standard*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Since when has CMOS dominated the industry?', hint: ['since the 1980s', 'submicron'], model: 'Since the 1980s, when feature size shrank from 3 microns to submicron levels.' },
        { ai: 'Name some key technologies introduced in the 1990s.', hint: ['RTP', 'silicides', 'CMP', 'copper plating'], model: 'RTP, silicides, CMP, HDP CVD and copper electroplating were introduced or improved in the 1990s.' },
        { ai: 'Why did fabs switch to nickel silicide?', hint: ['below 500 degrees', 'cobalt silicide', '750 degrees', 'thermal budget'], model: 'Nickel silicide forms below 500 degrees, while cobalt silicide needs about 750, which is too high for the thermal budget.' },
        { ai: 'What are the most important memory devices?', hint: ['DRAM', 'NAND flash'], model: 'DRAM and NAND flash.' },
      ],
    },
  },
  {
    id: 'xiao-15', ch: 15, emoji: '🔮', title: 'Future trends and summary', titleVi: 'Xu hướng tương lai',
    points: [
      { en: 'Copper replaced Al–Cu and tungsten for interconnection lines in advanced logic chips because of its lower resistivity and high electromigration resistance.', vi: 'Đồng thay Al–Cu và vonfram làm đường nối ở chip logic tiên tiến vì điện trở suất thấp hơn và chống điện di tốt.', src: '15' },
      { en: 'Silver has a bulk resistivity of 1.6 µΩ·cm, only slightly lower than the 1.7 µΩ·cm of copper, so switching to silver is unlikely to be worth the cost.', vi: 'Bạc có điện trở suất khối 1,6 µΩ·cm, chỉ thấp hơn đồng (1,7 µΩ·cm) một chút, nên chuyển sang bạc khó đáng chi phí.', src: '15' },
      { en: 'As gate oxide gets thinner, leakage rises, so high-k dielectrics such as HfO₂ (k ≈ 25) were introduced from the 45-nm node.', vi: 'Oxit cổng càng mỏng thì dòng rò càng tăng, nên điện môi high-k như HfO₂ (k ≈ 25) được dùng từ nút 45 nm.', src: '15' },
      { en: 'Folding the active area into a fin gives 3D multigate transistors: a trigate has the gate on three sides, and a finFET keeps the hard mask so the gate is on two sides.', vi: 'Gấp vùng hoạt động thành dạng vây tạo transistor đa cổng 3D: trigate có cổng ở ba mặt, còn finFET giữ lớp mặt nạ cứng nên cổng chỉ ở hai mặt.', src: '15' },
      { en: 'Intel’s 22-nm IC chips are built with trigate devices.', vi: 'Chip 22 nm của Intel được làm bằng linh kiện trigate.', src: '15', q: true },
      { en: 'Ge has much higher hole mobility and GaAs much higher electron mobility than silicon, so they could be used for pMOS and nMOS channels.', vi: 'Ge có độ linh động lỗ trống và GaAs có độ linh động electron cao hơn silicon nhiều, nên có thể dùng làm kênh pMOS và nMOS.', src: '15' },
      { en: 'At the time of writing (2012), EUV was still in development and might compete with quadruple patterning at the 10-nm node.', vi: 'Vào thời điểm sách viết (2012), EUV vẫn đang phát triển và có thể cạnh tranh với tạo mẫu bốn lần ở nút 10 nm. (Ghi chú ngoài sách: nay EUV đã được dùng trong sản xuất hàng loạt.)', src: '15' },
    ],
    terms: `
RC delay|trễ RC (điện trở × điện dung)|Low-k dielectrics reduce RC delay.
resistivity|điện trở suất|Copper has lower resistivity than aluminum.
air gap|khe không khí (giảm điện dung)|Air gaps can further reduce the k value.
carbon nanotube|ống nano cacbon (CNT)|Carbon nanotubes have been studied for interconnects.
gate leakage|dòng rò qua cổng|Thinner gate oxide means more gate leakage.
hafnium dioxide|hafni đioxit (HfO₂), điện môi high-k|Hafnium dioxide has a k value of about twenty-five.
FinFET|transistor dạng vây|A FinFET has the gate on two sides of the fin.
trigate|transistor ba cổng|Intel used trigate devices at the 22-nanometer node.
carrier mobility|độ linh động hạt dẫn|Higher carrier mobility gives a higher drive current.
graphene|graphene|Graphene has received a lot of research attention.
EUV lithography|quang khắc cực tím xa (EUV)|EUV lithography uses a wavelength of thirteen point five nanometers.
quadruple patterning|tạo mẫu bốn lần|Quadruple patterning could stretch optical lithography to ten nanometers.
technology scaling|thu nhỏ công nghệ|Traditional technology scaling is approaching its physical limit.
`,
    quiz: [
      { q: 'Why is silver not an attractive replacement for copper?', vi: 'Vì sao bạc không hấp dẫn để thay đồng?', options: [['Its resistivity is only slightly lower, not worth the cost', 'Điện trở suất chỉ thấp hơn chút, không đáng chi phí'], ['Silver does not conduct', 'Bạc không dẫn điện'], ['Silver is a dielectric', 'Bạc là điện môi'], ['Silver is too cheap', 'Bạc quá rẻ']], a: 0, why: 'Ag 1,6 so với Cu 1,7 µΩ·cm.', src: '15' },
      { q: 'From which node were high-k dielectrics used in HKMG CMOS?', vi: 'Điện môi high-k được dùng trong HKMG CMOS từ nút nào?', options: [['45 nm', '45 nm'], ['0.18 µm', '0,18 µm'], ['3 µm', '3 µm'], ['1 µm', '1 µm']], a: 0, why: 'Sách: bắt đầu từ nút 45 nm.', src: '15' },
      { q: 'What is the difference between a trigate and a finFET?', vi: 'Trigate và finFET khác nhau thế nào?', options: [['Trigate has gates on three sides; finFET on two sides', 'Trigate có cổng ở 3 mặt; finFET ở 2 mặt'], ['FinFET is planar', 'FinFET là phẳng'], ['Trigate has no gate', 'Trigate không có cổng'], ['They are identical', 'Giống hệt nhau']], a: 0, why: 'FinFET giữ mặt nạ cứng trên đỉnh vây → cổng chỉ ở hai bên.', src: '15' },
      { q: 'Which material has much higher hole mobility than silicon?', vi: 'Vật liệu nào có độ linh động lỗ trống cao hơn silicon nhiều?', options: [['Germanium', 'Germani'], ['Silicon dioxide', 'SiO₂'], ['Silicon nitride', 'Silicon nitride'], ['Aluminum', 'Nhôm']], a: 0, why: 'Ge ~1900 so với Si ~430 cm²/V·s (lỗ trống).', src: '15' },
      { q: 'What is HfO₂ used for?', vi: 'HfO₂ dùng để làm gì?', options: [['High-k gate dielectric', 'Điện môi cổng high-k'], ['Copper barrier', 'Lớp chắn đồng'], ['CMP abrasive', 'Hạt mài CMP'], ['Photoresist solvent', 'Dung môi cản quang']], a: 0, why: 'HfO₂ (k ~25) trong HKMG.', src: '15' },
      { q: 'Type the abbreviation: delay set by resistance times capacitance.', vi: 'Gõ chữ viết tắt: độ trễ do điện trở nhân điện dung.', answer: 'RC delay', accept: ['rc', 'r c delay', 'rc delay'], why: 'RC delay.', src: '15' },
    ],
    recall: [
      { vi: 'Giải thích vì sao cần điện môi high-k khi thu nhỏ transistor.', context: 'Câu hỏi trong buổi bảo vệ đề cương: "Why do we need high-k dielectrics?"', chunks: [{ en: 'gate capacitance', vi: 'điện dung cổng' }, { en: 'gate leakage', vi: 'dòng rò cổng' }, { en: 'thicker physical layer', vi: 'lớp vật lý dày hơn' }], model: 'When transistors shrink, we need enough gate capacitance, but thinning the oxide increases gate leakage. A high-k dielectric like hafnium oxide gives the same capacitance with a thicker physical layer.' },
      { vi: 'Giải thích khác biệt giữa trigate và finFET.', context: 'Bạn cùng lab hỏi khi đọc paper về FinFET.', chunks: [{ en: 'folded into a fin', vi: 'gấp thành vây' }, { en: 'on three sides', vi: 'ở ba mặt' }, { en: 'hard mask', vi: 'mặt nạ cứng' }], model: 'Both fold the active area into a fin. In a trigate the gate wraps three sides, while a finFET keeps the hard mask on top, so the gate is only on two sides.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Minh hỏi vì sao không thay đồng bằng bạc; giáo sư nói bạc chỉ tốt hơn chút nên không đáng, muốn giảm trễ RC thì giảm điện dung bằng low-k hoặc khe không khí.',
      keyPoints: ['Bạc 1,6 so với đồng 1,7 µΩ·cm, chênh không đáng kể', 'Chuyển sang bạc không đáng chi phí', 'Giảm điện dung bằng low-k hoặc khe không khí'],
      chunks: [{ en: 'not worth it', vi: 'không đáng' }, { en: 'go after', vi: 'nhắm vào' }, { en: 'instead', vi: 'thay vào đó' }],
      lines: [
        { s: 'B', t: "[[Why don't we|whydon we,why don't we|don't we: /t/ mất, còn /doʊn wi/]] just use *silver* instead of *copper*?" },
        { s: 'A', t: "Silver is *only* a *little* *better*. One point *six* versus one point *seven*." },
        { s: 'B', t: "So it's [[not worth it|nodworthit,not worth it|not worth it: /t/ cuối 'not' không bật, 'worth it' nối liền]]?" },
        { s: 'A', t: "*Not* for the *cost*. To *cut* the *RC* *delay*, we [[go after|goafter,go after|go after: chèn nhẹ /w/ giữa hai nguyên âm]] the *capacitance* *instead*: *low*-*k* or *air* *gaps*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Why did copper replace aluminum alloys in advanced chips?', hint: ['lower resistivity', 'electromigration resistance', 'speed'], model: 'Copper has lower resistivity and high electromigration resistance, so chips are faster, use less power and are more reliable.' },
        { ai: 'Why do we need high-k dielectrics?', hint: ['thin oxide', 'leakage', 'capacitance'], model: 'Very thin oxide leaks too much. High-k dielectrics keep the capacitance high with a thicker layer, so leakage goes down.' },
        { ai: "What's the difference between a trigate and a finFET?", hint: ['three sides', 'two sides', 'hard mask'], model: 'A trigate has the gate on three sides of the fin, and a finFET keeps the hard mask on top, so the gate is on two sides.' },
        { ai: 'Besides scaling, how else can we improve performance?', hint: ['higher mobility', 'germanium', 'gallium arsenide'], model: 'We can use materials with higher mobility, like germanium for pMOS channels and gallium arsenide for nMOS channels.' },
      ],
    },
  },
]
