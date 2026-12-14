// KIẾN THỨC SÁCH – Chương 6–10 (quy ước xem book1.js)
// Lưu ý: file PDF của bạn bị thiếu phần cuối chương 6, 9, 10 → chỉ soạn từ phần có trong file (ghi ở trường gap).

export const book2 = [
  {
    id: 'xiao-06', ch: 6, emoji: '🟡', title: 'Photolithography', titleVi: 'Quang khắc',
    gap: 'File PDF chỉ có đến mục 6.3.8 (hard bake). Thiếu phần kiểm tra mẫu, độ phân giải và độ sâu tiêu cự (DOF), quang khắc thế hệ mới.',
    points: [
      { en: 'Photolithography is a patterning process that transfers a designed pattern from a mask or reticle to the photoresist on a wafer’s surface.', vi: 'Quang khắc là quá trình tạo hình, chuyển mẫu thiết kế từ mask hoặc reticle sang lớp cản quang trên bề mặt wafer.', src: '6.1', q: true },
      { en: 'The photolithography process takes about 40 to 50% of total wafer processing time.', vi: 'Quang khắc chiếm khoảng 40–50% tổng thời gian xử lý wafer.', src: '6.1', q: true },
      { en: 'Photoresist has four basic components: polymer, sensitizer, solvent, and additives.', vi: 'Chất cản quang có bốn thành phần cơ bản: polymer, chất nhạy sáng, dung môi và phụ gia.', src: '6.2', q: true },
      { en: 'With positive resist the exposed area dissolves in the developer, so the image is the same as the mask; with negative resist the exposed area cross-links and stays, so the image is reversed.', vi: 'Cản quang dương: vùng bị chiếu tan trong dung dịch hiện, ảnh giống mask; cản quang âm: vùng bị chiếu liên kết chéo và ở lại, ảnh bị đảo ngược.', src: '6.2' },
      { en: 'Negative resist absorbs developer and swells, which limits resolution, so advanced fabs use positive resist.', vi: 'Cản quang âm hút dung dịch hiện và bị phồng, làm giới hạn độ phân giải, nên fab hiện đại dùng cản quang dương.', src: '6.2' },
      { en: 'Fabs use yellow light in the photo bay because photoresists are insensitive to yellow light.', vi: 'Fab dùng đèn vàng ở khu quang khắc vì chất cản quang không nhạy với ánh sáng vàng.', src: '6.2' },
      { en: 'The basic flow is: wafer clean, prebake and priming (HMDS), spin coating, soft bake, alignment and exposure, post-exposure bake, development, and hard bake.', vi: 'Quy trình cơ bản: làm sạch wafer, sấy khử ẩm và phủ lót (HMDS), quay phủ, sấy mềm, căn chỉnh và phơi sáng, sấy sau phơi sáng (PEB), hiện, sấy cứng.', src: '6.3' },
      { en: 'The higher the spin rate, the thinner the photoresist layer, and the better the thickness uniformity.', vi: 'Tốc độ quay càng cao thì lớp cản quang càng mỏng và độ đồng đều chiều dày càng tốt.', src: '6.3.3', q: true },
      { en: 'The shorter the wavelength, the better the patterning resolution.', vi: 'Bước sóng càng ngắn thì độ phân giải tạo hình càng tốt.', src: '6.3.5.4', q: true },
    ],
    terms: `
photoresist|chất cản quang|Spin the photoresist at three thousand rpm.
positive photoresist|cản quang dương (vùng chiếu bị tan)|Advanced fabs use positive photoresist for high resolution.
negative photoresist|cản quang âm (vùng chiếu ở lại)|Negative photoresist swells in the developer.
sensitizer|chất nhạy sáng (trong cản quang)|The sensitizer controls the photochemical reaction.
priming|phủ lớp lót tăng bám dính|HMDS priming improves photoresist adhesion.
HMDS|hexamethyldisilazane – chất lót phổ biến|We coat HMDS right after the dehydration bake.
spin coating|quay phủ|Spin coating gives a uniform resist layer.
soft bake|sấy mềm (đuổi dung môi trước phơi sáng)|Underbaking in the soft bake can make the resist peel off.
alignment and exposure|căn chỉnh và phơi sáng|Alignment and exposure are the most critical steps.
stepper|máy phơi bước lặp (thu nhỏ ảnh reticle)|The stepper shrinks the reticle image four times.
post-exposure bake|sấy sau phơi sáng (PEB)|The post-exposure bake reduces the standing wave effect.
standing wave effect|hiệu ứng sóng đứng (vân trên thành cản quang)|Reflection from the substrate causes the standing wave effect.
developer|dung dịch hiện|TMAH is the most common developer for positive resist.
hard bake|sấy cứng (sau khi hiện)|The hard bake strengthens the resist before etching.
critical dimension|kích thước tới hạn (CD)|Overdevelopment makes the critical dimension smaller.
`,
    quiz: [
      { q: 'What are the four basic components of photoresist?', vi: 'Bốn thành phần cơ bản của chất cản quang là gì?', options: [['Polymer, sensitizer, solvent, additives', 'Polymer, chất nhạy sáng, dung môi, phụ gia'], ['Polymer, acid, base, water', 'Polymer, axit, bazơ, nước'], ['Silicon, oxygen, nitrogen, carbon', 'Silic, oxy, nitơ, cacbon'], ['Primer, resist, developer, rinse', 'Chất lót, cản quang, dung dịch hiện, nước rửa']], a: 0, why: 'Sách: polymer, sensitizer, solvent, additives.', src: '6.2' },
      { q: 'With positive photoresist, the exposed area…', vi: 'Với cản quang dương, vùng bị chiếu sáng…', options: [['dissolves in the developer', 'tan trong dung dịch hiện'], ['becomes cross-linked and stays', 'liên kết chéo và ở lại'], ['turns into oxide', 'biến thành oxit'], ['is not affected', 'không bị ảnh hưởng']], a: 0, why: 'Dương: vùng chiếu tan, ảnh giống mask. Âm: vùng chiếu ở lại, ảnh đảo.', src: '6.2' },
      { q: 'Why do photo bays use yellow light?', vi: 'Vì sao khu quang khắc dùng đèn vàng?', options: [['Photoresists are insensitive to yellow light', 'Chất cản quang không nhạy với ánh sáng vàng'], ['Yellow light is brighter', 'Đèn vàng sáng hơn'], ['It kills bacteria', 'Nó diệt vi khuẩn'], ['It cools the wafers', 'Nó làm mát wafer']], a: 0, why: 'Cản quang nhạy với UV, không nhạy ánh sáng vàng.', src: '6.2' },
      { q: 'If you increase the spin rate, the resist becomes…', vi: 'Tăng tốc độ quay thì lớp cản quang…', options: [['thinner and more uniform', 'mỏng hơn và đều hơn'], ['thicker and more uniform', 'dày hơn và đều hơn'], ['thinner but less uniform', 'mỏng hơn nhưng kém đều'], ['unchanged', 'không đổi']], a: 0, why: 'Chiều dày tỉ lệ nghịch với căn bậc hai tốc độ quay; quay nhanh hơn thì mỏng và đều hơn.', src: '6.3.3' },
      { q: 'Roughly what share of wafer processing time is photolithography?', vi: 'Quang khắc chiếm khoảng bao nhiêu thời gian xử lý wafer?', options: [['40–50%', '40–50%'], ['5–10%', '5–10%'], ['80–90%', '80–90%'], ['About 1%', 'Khoảng 1%']], a: 0, why: 'Sách: khoảng 40–50%.', src: '6.1' },
      { q: 'Type the most common primer used before photoresist coating (abbreviation).', vi: 'Gõ tên viết tắt của chất lót phổ biến nhất trước khi phủ cản quang.', answer: 'HMDS', accept: ['hexamethyldisilazane'], why: 'HMDS (hexamethyldisilazane), thường phủ dạng hơi ngay sau sấy khử ẩm.', src: '6.3.2' },
    ],
    recall: [
      { vi: 'Giải thích cho bạn mới sự khác nhau giữa cản quang dương và âm, và vì sao lab dùng loại dương.', context: 'Bạn khóa dưới hỏi ở khu đèn vàng: "What\'s the difference between positive and negative resist?"', chunks: [{ en: 'the exposed area', vi: 'vùng bị chiếu sáng' }, { en: 'dissolves in the developer', vi: 'tan trong dung dịch hiện' }, { en: 'higher resolution', vi: 'độ phân giải cao hơn' }], model: 'With positive resist, the exposed area dissolves in the developer, so you get the same image as the mask. With negative resist, the exposed area stays. We use positive resist because it gives higher resolution.' },
      { vi: 'Báo với giáo sư: lớp cản quang bị bong, có thể do sấy mềm chưa đủ hoặc bề mặt chưa khử ẩm, em sẽ sấy lâu hơn và phủ HMDS lại.', context: 'Sau khi hiện, bạn thấy cản quang bong ở mép wafer.', chunks: [{ en: 'peeled off', vi: 'bị bong ra' }, { en: 'underbaked', vi: 'sấy chưa đủ' }, { en: 'adhesion', vi: 'độ bám dính' }], model: 'The resist peeled off near the edge. I think it was underbaked, or the surface was not fully dehydrated. I will extend the bake and redo the HMDS priming to improve adhesion.' },
    ],
    listening: {
      speakers: { A: 'Senior', B: 'Minh' },
      gistVi: 'Anh khóa trên chỉ Minh quy trình quang khắc: sấy khử ẩm và phủ HMDS, làm nguội rồi mới quay phủ; quay nhanh thì màng mỏng và đều hơn.',
      keyPoints: ['Sấy khử ẩm rồi phủ HMDS để tăng bám dính', 'Phải làm nguội wafer trước khi quay phủ', 'Quay nhanh hơn → màng cản quang mỏng hơn, đều hơn'],
      chunks: [{ en: 'cool it down', vi: 'làm nguội nó' }, { en: 'otherwise', vi: 'nếu không thì' }, { en: 'the faster you spin', vi: 'quay càng nhanh' }],
      lines: [
        { s: 'A', t: "*First* we do the *dehydration* *bake*, and then the *HMDS* *priming*." },
        { s: 'B', t: "[[Can I|kanai,can i|can I: /n/ nối sang 'I']] coat the *resist* *right* after?" },
        { s: 'A', t: "*Not* yet. [[You've got to|you gotta,you've gotta,you've got to|got to → gotta]] *cool* it *down* first, *otherwise* the *thickness* won't be *uniform*." },
        { s: 'B', t: "And [[what if|whadif,what if|what if: /t/ đọc như /d/ nhẹ trước nguyên âm]] I want a *thinner* *layer*?" },
        { s: 'A', t: "The *faster* you *spin*, the *thinner* [[it gets|idgets,it gets|it gets: /t/ cuối 'it' gần như mất]]." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'What is photolithography, in one sentence?', hint: ['patterning process', 'mask or reticle', 'photoresist'], model: 'It is a patterning process that transfers a pattern from a mask or reticle to the photoresist on the wafer.' },
        { ai: 'What are the four components of photoresist?', hint: ['polymer', 'sensitizer', 'solvent', 'additives'], model: 'Polymer, sensitizer, solvent and additives.' },
        { ai: 'Why do advanced fabs use positive resist?', hint: ['negative resist swells', 'higher resolution'], model: 'Negative resist absorbs developer and swells, which limits resolution, so fabs use positive resist for higher resolution.' },
        { ai: 'Walk me through the main steps of the process.', hint: ['prebake and priming', 'spin coating', 'exposure', 'development'], model: 'We clean the wafer, do the prebake and HMDS priming, spin coat the resist, soft bake, align and expose, do the post-exposure bake, develop, and hard bake.' },
      ],
    },
  },
  {
    id: 'xiao-07', ch: 7, emoji: '🌌', title: 'Plasma basics', titleVi: 'Cơ bản về plasma',
    points: [
      { en: 'Plasma consists of ions, electrons, and neutrals.', vi: 'Plasma gồm ion, electron và các hạt trung hòa.', src: '7.11', q: true },
      { en: 'Plasmas in IC processing have very low ionization rates: below 0.0001% in a parallel-plate PECVD reactor and only about 1–5% even in ICP or ECR sources.', vi: 'Plasma trong sản xuất IC có tỉ lệ ion hóa rất thấp: dưới 0,0001% ở lò PECVD bản song song, và chỉ khoảng 1–5% kể cả với nguồn ICP hay ECR.', src: '7.2' },
      { en: 'Three important collisions are ionization, excitation-relaxation, and disassociation.', vi: 'Ba loại va chạm quan trọng: ion hóa, kích thích – hồi phục, và phân ly.', src: '7.11', q: true },
      { en: 'MFP is the average distance a particle can travel before it collides with another particle. It is inversely proportional to pressure.', vi: 'Quãng đường tự do trung bình (MFP) là khoảng cách trung bình một hạt đi được trước khi va chạm; nó tỉ lệ nghịch với áp suất.', src: '7.11', q: true },
      { en: 'Free radicals from dissociation make chemical reactions much faster in CVD, etch and dry clean processes.', vi: 'Gốc tự do sinh ra từ va chạm phân ly làm phản ứng hóa học nhanh hơn nhiều trong CVD, khắc và làm sạch khô.', src: '7.11' },
      { en: 'Plasma always has a higher potential than the electrodes, and this causes ion bombardment; more RF power gives both more ion flux and more ion energy.', vi: 'Plasma luôn có điện thế cao hơn điện cực, gây ra bắn phá ion; tăng công suất RF làm tăng cả thông lượng lẫn năng lượng ion.', src: '7.11' },
      { en: 'Capacitively coupled sources cannot generate high-density plasma; ICP and ECR are the two most common HDP sources, and both can control ion flux and energy independently.', vi: 'Nguồn ghép điện dung không tạo được plasma mật độ cao; ICP và ECR là hai nguồn HDP phổ biến nhất, đều điều khiển riêng được thông lượng và năng lượng ion.', src: '7.11' },
    ],
    terms: `
plasma|plasma (khí bị ion hóa một phần)|We strike the plasma with RF power.
ionization|ion hóa|Ionization creates ions and free electrons.
excitation-relaxation|kích thích – hồi phục (phát ra ánh sáng plasma)|Excitation-relaxation collisions make the plasma glow.
dissociation|phân ly (tách phân tử thành gốc tự do)|Dissociation produces reactive free radicals.
free radical|gốc tự do|Free radicals do most of the chemical etching.
neutral|hạt trung hòa|Most particles in the plasma are neutrals.
mean free path|quãng đường tự do trung bình (MFP)|The mean free path gets longer at lower pressure.
ion bombardment|bắn phá ion|Ion bombardment helps etch vertical sidewalls.
sheath|lớp vỏ plasma (vùng tối gần điện cực)|Ions are accelerated across the sheath.
DC bias|thiên áp một chiều|The DC bias increases when we raise the RF power.
capacitively coupled plasma|plasma ghép điện dung (CCP)|A capacitively coupled plasma cannot reach high density.
inductively coupled plasma|plasma ghép cảm ứng (ICP)|An inductively coupled plasma gives high density at low pressure.
electron cyclotron resonance|cộng hưởng cyclotron electron (ECR)|Electron cyclotron resonance is another high-density plasma source.
PECVD|lắng đọng hơi hóa học tăng cường plasma|PECVD deposits films at lower temperature.
`,
    quiz: [
      { q: 'What are the three components of plasma?', vi: 'Ba thành phần của plasma là?', options: [['Ions, electrons, neutrals', 'Ion, electron, hạt trung hòa'], ['Protons, neutrons, electrons', 'Proton, neutron, electron'], ['Ions, photons, phonons', 'Ion, photon, phonon'], ['Atoms, molecules, crystals', 'Nguyên tử, phân tử, tinh thể']], a: 0, why: 'Sách: ions, electrons, and neutrals.', src: '7.11' },
      { q: 'True or false: the ionization rate of a conventional PECVD chamber is about 100%.', vi: 'Đúng hay sai: tỉ lệ ion hóa của buồng PECVD thông thường khoảng 100%.', options: [['False', 'Sai'], ['True', 'Đúng']], a: 0, why: 'Sai: khoảng 1 phần triệu đến 1 phần 10 triệu (dưới 0,0001%).', src: '7.2, 7.13 (câu 3)' },
      { q: 'How does mean free path change when pressure goes down?', vi: 'Khi áp suất giảm, quãng đường tự do trung bình thay đổi thế nào?', options: [['It gets longer', 'Dài ra'], ['It gets shorter', 'Ngắn lại'], ['It stays the same', 'Không đổi'], ['It becomes zero', 'Bằng 0']], a: 0, why: 'MFP tỉ lệ nghịch với áp suất.', src: '7.11' },
      { q: 'Which collision produces free radicals?', vi: 'Va chạm nào tạo ra gốc tự do?', options: [['Dissociation', 'Phân ly'], ['Ionization', 'Ion hóa'], ['Excitation-relaxation', 'Kích thích – hồi phục'], ['Recombination only', 'Chỉ tái hợp']], a: 0, why: 'Phân ly tách phân tử thành gốc tự do, giúp tăng phản ứng.', src: '7.11' },
      { q: 'Which two are the most common high-density plasma sources?', vi: 'Hai nguồn plasma mật độ cao phổ biến nhất?', options: [['ICP and ECR', 'ICP và ECR'], ['CCP and DC', 'CCP và DC'], ['LPCVD and APCVD', 'LPCVD và APCVD'], ['RTP and RTA', 'RTP và RTA']], a: 0, why: 'ICP và ECR; nguồn ghép điện dung không tạo được HDP.', src: '7.11' },
      { q: 'Type the abbreviation: average distance a particle travels before a collision.', vi: 'Gõ chữ viết tắt: khoảng cách trung bình hạt đi được trước khi va chạm.', answer: 'MFP', accept: ['mean free path'], why: 'MFP = mean free path.', src: '7.11' },
    ],
    recall: [
      { vi: 'Giải thích vì sao buồng khắc chạy ở áp suất thấp: quãng đường tự do dài hơn, ion bắn phá mạnh hơn và sản phẩm phụ dễ bị hút ra.', context: 'Kỹ thuật viên hỏi: "Why do you keep the pressure so low in the etch chamber?"', chunks: [{ en: 'mean free path', vi: 'quãng đường tự do trung bình' }, { en: 'ion bombardment', vi: 'bắn phá ion' }, { en: 'pumped out', vi: 'được hút ra' }], model: 'At low pressure the mean free path is longer, so ion bombardment is stronger and the byproducts are pumped out more easily.' },
      { vi: 'Báo cáo: khi tăng công suất RF thì thiên áp DC tăng, ion bắn phá mạnh hơn nên tốc độ khắc tăng.', context: 'Bạn trình bày kết quả thí nghiệm thay đổi công suất RF.', chunks: [{ en: 'as we increased', vi: 'khi chúng em tăng' }, { en: 'DC bias', vi: 'thiên áp một chiều' }, { en: 'which led to', vi: 'dẫn đến' }], model: 'As we increased the RF power, the DC bias went up, so both ion flux and ion energy increased, which led to a higher etch rate.' },
    ],
    listening: {
      speakers: { A: 'Technician', B: 'Minh' },
      gistVi: 'Tốc độ khắc bất thường; kỹ thuật viên nói luôn kiểm tra hệ RF trước vì công suất RF quyết định thông lượng và năng lượng ion.',
      keyPoints: ['Tốc độ khắc lệch → kiểm tra hệ RF trước', 'Công suất RF tăng → thông lượng và năng lượng ion đều tăng', 'Plasma trong fab có tỉ lệ ion hóa rất thấp'],
      chunks: [{ en: 'way off', vi: 'lệch nhiều' }, { en: 'check the RF first', vi: 'kiểm tra RF trước' }, { en: 'it turns out', vi: 'hóa ra là' }],
      lines: [
        { s: 'B', t: "The *etch* *rate* is [[way off|wayoff,way off|way off: /eɪ/ nối /ɒ/, chèn nhẹ /j/]] today." },
        { s: 'A', t: "*Okay*. We always [[check the|checkthe,check the|check the: /k/ không bật hơi, 'the' đọc lướt]] *RF* *system* *first*." },
        { s: 'B', t: "*Why* the RF?" },
        { s: 'A', t: "RF *power* controls *both* the ion *flux* and the ion *energy*. [[If it's|ifts,if it's,if its|if it's: 'it' gần như mất, còn /ɪfts/]] *unstable*, the *rate* *jumps* around." },
        { s: 'B', t: "[[Let me|lemme,let me|let me → lemme]] *look* at the *reflected* *power*, then." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'What is plasma made of?', hint: ['ions', 'electrons', 'neutrals'], model: 'Plasma is made of ions, electrons and neutrals.' },
        { ai: 'Name the three important collisions and why they matter.', hint: ['ionization', 'excitation-relaxation', 'dissociation', 'free radicals'], model: 'Ionization keeps the plasma going, excitation-relaxation makes it glow, and dissociation creates free radicals that speed up reactions.' },
        { ai: 'What happens when we increase the RF power in a capacitively coupled plasma?', hint: ['ion flux', 'ion energy', 'both increase'], model: 'Both the ion bombardment flux and the ion bombardment energy increase.' },
        { ai: 'Why do we need ICP or ECR sources?', hint: ['high-density plasma', 'low pressure', 'independent control'], model: 'Capacitively coupled sources cannot make high-density plasma. ICP and ECR give high density at low pressure and control ion flux and energy independently.' },
      ],
    },
  },
  {
    id: 'xiao-08', ch: 8, emoji: '🎯', title: 'Ion implantation', titleVi: 'Cấy ion',
    points: [
      { en: 'Dopants commonly used in IC chip fabrication are boron for p-type and phosphorus, arsenic, and antimony for n-type.', vi: 'Tạp chất thường dùng trong sản xuất IC: bo cho loại p; phốt pho, asen và antimon cho loại n.', src: '8.7', q: true },
      { en: 'Ion implantation can control junction depth and dopant concentration precisely and independently, and it is anisotropic, which submicron processes require.', vi: 'Cấy ion điều khiển chính xác và độc lập độ sâu tiếp giáp lẫn nồng độ tạp chất, và có tính dị hướng, điều mà công nghệ dưới micromet bắt buộc.', src: '8.7' },
      { en: 'An ion implanter consists of gas, electrical, vacuum, control, and beam line systems.', vi: 'Máy cấy ion gồm các hệ thống: khí, điện, chân không, điều khiển và đường dẫn chùm tia.', src: '8.7', q: true },
      { en: 'The beam line has an ion source, extraction electrodes, mass analyzer, post-acceleration, charge neutralization, wafer handler and beam stop.', vi: 'Đường chùm tia gồm nguồn ion, điện cực trích xuất, bộ phân tích khối lượng, gia tốc sau, trung hòa điện tích, bộ giữ wafer và bộ chặn chùm.', src: '8.7' },
      { en: 'Abnormally deep junctions from ions traveling along crystal channels are called the channeling effect; wafer tilt and screen oxide reduce it.', vi: 'Tiếp giáp sâu bất thường do ion đi theo các kênh tinh thể gọi là hiệu ứng kênh; nghiêng wafer và lớp oxit chắn giúp giảm nó.', src: '8.7' },
      { en: 'For the same ion species, the higher the ion energy, the longer the ion range. At the same energy level, the lighter the ion, the longer the ion range.', vi: 'Cùng loại ion: năng lượng càng cao thì ion đi càng sâu. Cùng năng lượng: ion càng nhẹ thì đi càng sâu.', src: '8.7', q: true },
      { en: 'Implantation damages the crystal, so a post-implant anneal is needed to recover the structure and activate the dopant.', vi: 'Cấy ion làm hỏng mạng tinh thể, nên cần ủ sau cấy để phục hồi cấu trúc và kích hoạt tạp chất.', src: '8.7' },
      { en: 'Implantation uses many toxic, flammable, explosive or corrosive solids and gases; other hazards are high voltage, x-ray radiation and moving parts.', vi: 'Cấy ion dùng nhiều chất rắn và khí độc, dễ cháy, dễ nổ hoặc ăn mòn; nguy hiểm khác gồm điện áp cao, tia X và bộ phận chuyển động.', src: '8.7' },
    ],
    terms: `
ion implantation|cấy ion|Ion implantation replaced diffusion for most doping steps.
implanter|máy cấy ion|The implanter needs a high-voltage power supply.
ion source|nguồn ion|The ion source ionizes the dopant gas.
mass analyzer|bộ phân tích khối lượng (lọc đúng loại ion)|The mass analyzer selects only the ions we want.
beam line|đường dẫn chùm tia|The beam line must be under high vacuum.
projected range|độ sâu chiếu (quãng đường ion đi được)|Higher energy gives a longer projected range.
channeling effect|hiệu ứng kênh (ion đi sâu bất thường)|We tilt the wafer to reduce the channeling effect.
wafer tilt|nghiêng wafer|A seven-degree wafer tilt is common.
screen oxide|oxit chắn (lớp mỏng trước khi cấy)|A thin screen oxide also reduces channeling.
dose|liều cấy (số ion/cm²)|The source/drain implant uses a high dose.
dopant activation|kích hoạt tạp chất|Annealing is needed for dopant activation.
lightly doped drain|cực máng pha tạp nhẹ (LDD)|A lightly doped drain reduces the hot electron effect.
four-point probe|phép đo bốn mũi dò (điện trở tấm)|We check the sheet resistance with a four-point probe.
arsenic|asen (tạp chất loại n)|Arsenic is a heavy n-type dopant.
`,
    quiz: [
      { q: 'At the same energy, which ion travels deeper into silicon?', vi: 'Cùng năng lượng, ion nào đi sâu hơn vào silicon?', options: [['The lighter ion', 'Ion nhẹ hơn'], ['The heavier ion', 'Ion nặng hơn'], ['They stop at the same depth', 'Dừng cùng độ sâu'], ['Neither enters silicon', 'Không ion nào vào được']], a: 0, why: 'Cùng năng lượng, ion càng nhẹ thì quãng đường càng dài (vd. bo đi sâu hơn asen).', src: '8.7' },
      { q: 'What are two common ways to reduce the channeling effect?', vi: 'Hai cách phổ biến để giảm hiệu ứng kênh?', options: [['Wafer tilt and screen oxide', 'Nghiêng wafer và oxit chắn'], ['Higher energy and higher dose', 'Năng lượng cao hơn và liều cao hơn'], ['Wet etch and CMP', 'Khắc ướt và CMP'], ['Hard bake and PEB', 'Sấy cứng và PEB']], a: 0, why: 'Sách: wafer tilt và screen oxide.', src: '8.7' },
      { q: 'What is the main advantage of ion implantation over diffusion?', vi: 'Ưu điểm chính của cấy ion so với khuếch tán?', options: [['Independent, precise control of depth and concentration', 'Điều khiển độc lập, chính xác độ sâu và nồng độ'], ['No vacuum needed', 'Không cần chân không'], ['No annealing needed', 'Không cần ủ'], ['It is isotropic', 'Nó đẳng hướng']], a: 0, why: 'Cấy ion: độc lập và chính xác, lại dị hướng.', src: '8.7' },
      { q: 'Why does a wafer need annealing after implantation?', vi: 'Vì sao wafer cần ủ sau khi cấy?', options: [['To repair crystal damage and activate dopants', 'Sửa hư hại mạng tinh thể và kích hoạt tạp chất'], ['To remove photoresist', 'Để bóc cản quang'], ['To grow a thick oxide', 'Để mọc oxit dày'], ['To clean particles', 'Để làm sạch hạt bụi']], a: 0, why: 'Ion năng lượng cao phá mạng tinh thể; ủ để phục hồi và kích hoạt.', src: '8.7' },
      { q: 'Which part of the beam line selects the correct ion species?', vi: 'Bộ phận nào của đường chùm tia chọn đúng loại ion?', options: [['Mass analyzer', 'Bộ phân tích khối lượng'], ['Beam stop', 'Bộ chặn chùm'], ['Wafer handler', 'Bộ giữ wafer'], ['Gas cabinet', 'Tủ khí']], a: 0, why: 'Mass analyzer dùng từ trường để lọc ion theo khối lượng.', src: '8.7' },
      { q: 'Type the effect: abnormally deep junctions caused by ions traveling along crystal channels.', vi: 'Gõ tên hiệu ứng: tiếp giáp sâu bất thường do ion đi theo kênh tinh thể.', answer: 'channeling effect', accept: ['channeling', 'the channeling effect', 'channelling effect', 'channelling'], why: 'Hiệu ứng kênh (channeling effect).', src: '8.7' },
    ],
    recall: [
      { vi: 'Giải thích vì sao phải nghiêng wafer khi cấy ion.', context: 'Bạn mới hỏi khi xem công thức cấy: "Why is the tilt angle set to seven degrees?"', chunks: [{ en: 'channeling effect', vi: 'hiệu ứng kênh' }, { en: 'crystal channels', vi: 'các kênh tinh thể' }, { en: 'deeper than expected', vi: 'sâu hơn dự kiến' }], model: 'We tilt the wafer to reduce the channeling effect. Otherwise some ions travel along the crystal channels and go much deeper than expected.' },
      { vi: 'So sánh cấy ion với khuếch tán: cấy ion điều khiển độc lập được nồng độ và độ sâu, lại dị hướng.', context: 'Câu hỏi trong buổi thi vấn đáp môn quy trình.', chunks: [{ en: 'independently', vi: 'một cách độc lập' }, { en: 'junction depth', vi: 'độ sâu tiếp giáp' }, { en: 'anisotropic', vi: 'dị hướng' }], model: 'Ion implantation can control the dopant concentration and the junction depth independently and precisely. It is also anisotropic, so it does not spread under the mask like diffusion.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Kết quả cấy bị sâu hơn mô phỏng; giáo sư hỏi có nghiêng wafer không, Minh quên đặt góc nghiêng nên bị hiệu ứng kênh, sẽ thêm oxit chắn và làm lại.',
      keyPoints: ['Tiếp giáp sâu hơn mô phỏng', 'Nguyên nhân: quên nghiêng wafer → hiệu ứng kênh', 'Làm lại với góc nghiêng và lớp oxit chắn'],
      chunks: [{ en: 'deeper than', vi: 'sâu hơn' }, { en: 'forgot to', vi: 'quên' }, { en: 'redo it', vi: 'làm lại' }],
      lines: [
        { s: 'A', t: "The *junction* looks *deeper* than the *simulation*. [[Did you|didja,did you|did you → didja /ˈdɪdʒə/]] *tilt* the *wafer*?" },
        { s: 'B', t: "*Oh*, no. I [[forgot to|forgotta,forgot to|forgot to: hai /t/ gộp làm một, 'to' đọc /tə/]] set the *angle*." },
        { s: 'A', t: "*That's* the *channeling* *effect*, then. Some ions went [[straight down|straydown,straight down|straight down: /t/ cuối mất trước /d/]] the *channels*." },
        { s: 'B', t: "I'll *add* a *screen* *oxide* and [[redo it|reduit,redo it|redo it: nguyên âm nối nguyên âm, chèn nhẹ /w/]] with a *tilt*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Which dopants do we use for p-type and n-type silicon?', hint: ['boron', 'phosphorus', 'arsenic', 'antimony'], model: 'Boron for p-type, and phosphorus, arsenic and antimony for n-type.' },
        { ai: 'Why did ion implantation replace diffusion?', hint: ['independent control', 'depth and concentration', 'anisotropic'], model: 'Because it controls depth and concentration independently and precisely, and it is anisotropic.' },
        { ai: 'What controls how deep the ions go?', hint: ['ion energy', 'lighter ions', 'longer range'], model: 'Higher energy gives a longer range, and at the same energy, lighter ions go deeper.' },
        { ai: 'What is the channeling effect and how do you reduce it?', hint: ['crystal channels', 'wafer tilt', 'screen oxide'], model: 'Ions travel along crystal channels and form abnormally deep junctions. We reduce it with wafer tilt and a screen oxide.' },
      ],
    },
  },
  {
    id: 'xiao-09', ch: 9, emoji: '⚡', title: 'Etch', titleVi: 'Khắc (etch)',
    gap: 'File PDF chỉ có đến mục 9.4.5 (buồng khắc plasma). Thiếu các quy trình khắc cụ thể cho từng vật liệu bằng plasma và phần tóm tắt chương.',
    points: [
      { en: 'Etch is a process that removes materials from a wafer surface to achieve the requirements of IC design.', vi: 'Khắc là quá trình loại bỏ vật liệu khỏi bề mặt wafer để đạt yêu cầu thiết kế IC.', src: '9.1', q: true },
      { en: 'Pattern etch transfers the resist pattern to the film underneath; blanket etch removes all or part of a film everywhere.', vi: 'Khắc theo mẫu chuyển hình cản quang xuống màng bên dưới; khắc toàn phần (blanket) loại bỏ toàn bộ hoặc một phần màng trên khắp bề mặt.', src: '9.1' },
      { en: 'Etch rate is the thickness change divided by etch time; selectivity is the ratio of the etch rates of different materials.', vi: 'Tốc độ khắc = độ thay đổi chiều dày chia cho thời gian khắc; độ chọn lọc là tỉ số tốc độ khắc giữa các vật liệu khác nhau.', src: '9.2.1, 9.2.3' },
      { en: 'Wet etch always has an isotropic profile, which causes undercut and CD loss, so after 1980 pattern etching moved to plasma etch.', vi: 'Khắc ướt luôn có biên dạng đẳng hướng, gây khắc lẹm và mất CD, nên sau 1980 khắc theo mẫu chuyển sang khắc plasma.', src: '9.1, 9.3.1' },
      { en: 'Wet etch is still widely used for film stripping because of its high selectivity, for example HF etches oxide quickly but hardly etches silicon.', vi: 'Khắc ướt vẫn được dùng nhiều để bóc màng vì độ chọn lọc cao, ví dụ HF khắc oxit rất nhanh nhưng hầu như không khắc silicon.', src: '9.3.1' },
      { en: 'Pure chemical etch is isotropic with good selectivity; pure physical etch (argon sputtering) is anisotropic with poor selectivity; RIE combines both.', vi: 'Khắc hóa học thuần: đẳng hướng, chọn lọc tốt; khắc vật lý thuần (phún xạ argon): dị hướng, chọn lọc kém; RIE kết hợp cả hai.', src: '9.4.3' },
      { en: 'Almost all pattern etch processes in advanced semiconductor fabs are RIE processes.', vi: 'Gần như mọi quy trình khắc theo mẫu ở fab hiện đại đều là RIE.', src: '9.4.3', q: true },
      { en: 'HF contact with skin or eyes may not be noticed for up to 24 hours, until severe pain starts as HF attacks the bone, so treat every clear liquid in a fab as HF.', vi: 'Khi HF dính vào da hoặc mắt, có thể đến 24 giờ sau mới thấy đau dữ dội vì lúc đó HF đã tấn công xương; vì vậy hãy coi mọi chất lỏng trong suốt trong fab là HF.', src: '9.3.2' },
    ],
    terms: `
etch rate|tốc độ khắc|The etch rate is about two thousand angstroms per minute.
selectivity|độ chọn lọc (tỉ số tốc độ khắc)|We need high poly-to-oxide selectivity.
uniformity|độ đồng đều|Within-wafer uniformity should be better than three percent.
etch profile|biên dạng khắc|We check the etch profile with a cross-section SEM.
isotropic|đẳng hướng (khắc mọi hướng như nhau)|Wet etch is isotropic.
anisotropic|dị hướng (khắc chủ yếu theo chiều đứng)|RIE gives an anisotropic profile.
undercut|khắc lẹm dưới mặt nạ|Isotropic etching causes undercut under the resist.
CD loss|mất kích thước tới hạn|Undercut leads to CD loss.
wet etch|khắc ướt|Wet etch is still used for stripping nitride.
dry etch|khắc khô (plasma)|Dry etch replaced wet etch for patterning.
reactive ion etch|khắc ion phản ứng (RIE)|Reactive ion etch combines chemical and physical etching.
hydrofluoric acid|axit flohiđric (HF)|Hydrofluoric acid etches silicon dioxide very quickly.
buffered oxide etch|dung dịch khắc oxit có đệm (BOE)|We dipped the wafer in six-to-one buffered oxide etch.
endpoint|điểm kết thúc khắc|The endpoint is detected from the plasma emission.
strip|bóc (lớp cản quang, màng)|After etching, we strip the photoresist.
`,
    quiz: [
      { q: 'Why did plasma etch replace wet etch for patterning?', vi: 'Vì sao khắc plasma thay khắc ướt trong tạo hình?', options: [['Wet etch is isotropic and causes CD loss', 'Khắc ướt đẳng hướng, gây mất CD'], ['Wet etch has poor selectivity', 'Khắc ướt chọn lọc kém'], ['Wet etch is too slow', 'Khắc ướt quá chậm'], ['Wet etch needs vacuum', 'Khắc ướt cần chân không']], a: 0, why: 'Khắc ướt luôn đẳng hướng → lẹm, mất CD; không dùng được dưới 3 µm.', src: '9.1, 9.3.1' },
      { q: 'A film is 5000 Å thick. After 0.5 min of etching it is 2400 Å. What is the etch rate?', vi: 'Màng dày 5000 Å, sau 0,5 phút khắc còn 2400 Å. Tốc độ khắc là?', options: [['5200 Å/min', '5200 Å/phút'], ['2600 Å/min', '2600 Å/phút'], ['2400 Å/min', '2400 Å/phút'], ['10,400 Å/min', '10.400 Å/phút']], a: 0, why: '(5000 − 2400)/0,5 = 2600/0,5 = 5200 Å/phút.', src: '9.2.1' },
      { q: 'Which etch is purely physical?', vi: 'Kiểu khắc nào là vật lý thuần?', options: [['Argon sputtering', 'Phún xạ argon'], ['HF wet etch', 'Khắc ướt HF'], ['Remote plasma strip', 'Bóc bằng plasma từ xa'], ['XeF₂ dry etch', 'Khắc khô XeF₂']], a: 0, why: 'Argon trơ, chỉ đập bật vật liệu ra → dị hướng, chọn lọc kém.', src: '9.4.3' },
      { q: 'Which process is used for almost all pattern etching in advanced fabs?', vi: 'Quy trình nào dùng cho gần như mọi bước khắc theo mẫu ở fab hiện đại?', options: [['RIE', 'RIE (khắc ion phản ứng)'], ['Wet etch', 'Khắc ướt'], ['Pure argon sputtering', 'Phún xạ argon thuần'], ['CMP', 'CMP']], a: 0, why: 'RIE có tốc độ, độ chọn lọc và biên dạng điều khiển được.', src: '9.4.3' },
      { q: 'Why is wet etch still used for film stripping?', vi: 'Vì sao khắc ướt vẫn dùng để bóc màng?', options: [['High selectivity', 'Độ chọn lọc cao'], ['Anisotropic profile', 'Biên dạng dị hướng'], ['Needs RF power', 'Cần công suất RF'], ['Low chemical usage', 'Dùng ít hóa chất']], a: 0, why: 'Khắc ướt chọn lọc rất tốt, thiết bị rẻ.', src: '9.3.1' },
      { q: 'Type the term: the ratio of etch rates between two different materials.', vi: 'Gõ thuật ngữ: tỉ số tốc độ khắc giữa hai vật liệu khác nhau.', answer: 'selectivity', accept: ['etch selectivity'], why: 'Selectivity (độ chọn lọc).', src: '9.2.3' },
    ],
    recall: [
      { vi: 'Giải thích vì sao bước khắc cổng poly cần độ chọn lọc poly/oxit rất cao.', context: 'Giáo sư hỏi khi xem công thức khắc: "Why do you care so much about selectivity here?"', chunks: [{ en: 'selectivity', vi: 'độ chọn lọc' }, { en: 'etch through', vi: 'khắc xuyên qua' }, { en: 'gate oxide', vi: 'oxit cổng' }], model: 'The gate oxide under the poly is very thin, so we need a very high poly-to-oxide selectivity. Otherwise we might etch through the gate oxide.' },
      { vi: 'Nhắc bạn mới: coi mọi chất lỏng trong suốt là HF, và HF có thể tấn công xương mà không đau ngay.', context: 'Ở wet bench, bạn mới định lau giọt chất lỏng bằng tay.', chunks: [{ en: 'treat it as', vi: 'hãy coi nó là' }, { en: 'attack your bone', vi: 'tấn công xương' }, { en: 'right away', vi: 'ngay lập tức' }], model: 'Stop, never touch it. Treat every clear liquid here as HF. HF can attack your bone, and you might not feel any pain for up to a day.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Ảnh SEM cho thấy thành bên bị lẹm; giáo sư giải thích đó là thành phần khắc hóa học quá mạnh, cần tăng bắn phá ion để biên dạng dị hướng hơn.',
      keyPoints: ['Thành bên bị khắc lẹm (undercut)', 'Do phần khắc hóa học (đẳng hướng) quá mạnh', 'Tăng bắn phá ion để có biên dạng dị hướng'],
      chunks: [{ en: 'kind of', vi: 'hơi / kiểu như' }, { en: 'too much', vi: 'quá nhiều' }, { en: 'more vertical', vi: 'thẳng đứng hơn' }],
      lines: [
        { s: 'B', t: "*Professor*, the *sidewalls* look [[kind of|kinda,kind of|kind of → kinda]] *undercut* in the *SEM*." },
        { s: 'A', t: "*Right*. There's [[too much|toomuch,too much|too much: hai từ nối liền, nhấn 'much']] *chemical* *etching*. That part is *isotropic*." },
        { s: 'B', t: "[[So what|sowhat,so what|so what: /oʊ/ nối /w/]] should I *change*?" },
        { s: 'A', t: "*Increase* the *ion* *bombardment* a [[little bit|liddle bit,little bit|little → /ˈlɪdl/: /t/ thành âm vỗ]]. You'll get a *more* *vertical* *profile*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Define etch rate and selectivity.', hint: ['thickness change', 'divided by time', 'ratio of etch rates'], model: 'Etch rate is the thickness change divided by the etch time, and selectivity is the ratio of the etch rates of two materials.' },
        { ai: 'Why is wet etch no longer used for patterning small features?', hint: ['isotropic', 'undercut', 'CD loss'], model: 'Wet etch is isotropic, so it undercuts the resist and causes CD loss, which is a problem below about three microns.' },
        { ai: 'Then why do fabs still use wet etch?', hint: ['film stripping', 'high selectivity', 'cheap'], model: 'For film stripping, because it has very high selectivity and the equipment is cheap.' },
        { ai: 'Compare chemical, physical and reactive ion etch.', hint: ['isotropic', 'anisotropic', 'poor selectivity', 'combines both'], model: 'Chemical etch is isotropic with good selectivity, physical etch is anisotropic with poor selectivity, and RIE combines both to get a controllable anisotropic profile.' },
      ],
    },
  },
  {
    id: 'xiao-10', ch: 10, emoji: '🧪', title: 'CVD and dielectric thin films', titleVi: 'CVD và màng điện môi',
    gap: 'File PDF chỉ có đến mục 10.4.2 (đo chiều dày). Thiếu phần còn lại về đặc tính màng, CVD điện môi cụ thể và tóm tắt chương.',
    points: [
      { en: 'CVD is a sequence: precursors enter, diffuse across the boundary layer, adsorb, migrate, react on the surface, then form nuclei that grow into islands and merge into a continuous film.', vi: 'CVD là một chuỗi bước: tiền chất vào buồng, khuếch tán qua lớp biên, hấp phụ, di chuyển trên bề mặt, phản ứng, rồi tạo mầm, mầm lớn thành đảo và các đảo nhập thành màng liên tục.', src: '10.2.1' },
      { en: 'At low temperature the deposition is surface-reaction-limited and very sensitive to temperature; at higher temperature it becomes mass-transport-limited and much less sensitive.', vi: 'Ở nhiệt độ thấp, lắng đọng bị giới hạn bởi phản ứng bề mặt và rất nhạy với nhiệt độ; ở nhiệt độ cao hơn nó bị giới hạn bởi truyền khối và ít nhạy hơn nhiều.', src: '10.2.6' },
      { en: 'The most commonly used silicon source gases for dielectric CVD processes are silane (SiH4) and TEOS [Si(OC2H5)4].', vi: 'Hai khí nguồn silic phổ biến nhất cho CVD điện môi là silane (SiH₄) và TEOS.', src: '10.2.5', q: true },
      { en: 'Silane is very reactive, pyrophoric (ignites itself), explosive, and toxic.', vi: 'Silane rất hoạt động, tự bốc cháy, dễ nổ và độc.', src: '10.2.5', q: true },
      { en: 'Oxide has a lower dielectric constant than nitride, so it is used between metal lines; nitride is a much better barrier to moisture and mobile ions, so it is used for final passivation.', vi: 'Oxit có hằng số điện môi thấp hơn nitride nên dùng giữa các đường kim loại; nitride chắn ẩm và ion di động tốt hơn nhiều nên dùng cho lớp thụ động hóa cuối.', src: '10.3' },
      { en: 'STI uses undoped oxide to fill trenches without voids; sidewall spacers are used to form LDD and suppress hot-carrier effects.', vi: 'STI dùng oxit không pha tạp để lấp rãnh không có lỗ rỗng; spacer thành bên dùng để tạo LDD và chống hiệu ứng hạt tải nóng.', src: '10.3.1, 10.3.2' },
      { en: 'Refractive index tells the composition: SiO₂ is about 1.46 and nitride about 2.01; a chamber leak adds oxygen and lowers the nitride index.', vi: 'Chiết suất cho biết thành phần màng: SiO₂ khoảng 1,46, nitride khoảng 2,01; buồng bị rò khí đưa oxy vào làm chiết suất nitride giảm.', src: '10.4.1' },
      { en: 'Ellipsometry and prism couplers are two of the most common metrology tools used to measure refractive index in semiconductor processing fabs.', vi: 'Elipsomet và bộ ghép lăng kính là hai thiết bị đo phổ biến nhất để đo chiết suất trong fab.', src: '10.4.1', q: true },
    ],
    terms: `
chemical vapor deposition|lắng đọng hơi hóa học (CVD)|Chemical vapor deposition forms a solid film from gas precursors.
precursor|tiền chất|TEOS is a liquid precursor for oxide CVD.
boundary layer|lớp biên (sát bề mặt)|Precursors diffuse across the boundary layer.
adsorption|sự hấp phụ (bám lên bề mặt)|Adsorption is the first step on the surface.
nucleation|sự tạo mầm|Nucleation starts the film growth.
surface-reaction-limited|bị giới hạn bởi phản ứng bề mặt|At low temperature the process is surface-reaction-limited.
mass-transport-limited|bị giới hạn bởi truyền khối|At high temperature the deposition is mass-transport-limited.
step coverage|độ phủ bậc|CVD gives better step coverage than PVD.
gap fill|lấp khe|The STI trench needs void-free gap fill.
silane|silane (SiH₄)|Silane is pyrophoric, so the gas line must be purged.
TEOS|TEOS – tetraethyl orthosilicate|PE-TEOS oxide is widely used for interlayer dielectric.
dielectric constant|hằng số điện môi (k)|Oxide has a lower dielectric constant than nitride.
low-k dielectric|điện môi hằng số thấp|Low-k dielectrics reduce RC delay.
refractive index|chiết suất|The refractive index of thermal oxide is about one point four six.
ellipsometry|phép đo elip (elipsomet)|We measure film thickness by ellipsometry.
`,
    quiz: [
      { q: 'At low temperature, CVD deposition is…', vi: 'Ở nhiệt độ thấp, lắng đọng CVD…', options: [['surface-reaction-limited and very temperature-sensitive', 'bị giới hạn bởi phản ứng bề mặt, rất nhạy nhiệt'], ['mass-transport-limited', 'bị giới hạn bởi truyền khối'], ['in the gas-phase nucleation regime', 'ở chế độ tạo mầm pha khí'], ['independent of temperature', 'không phụ thuộc nhiệt độ']], a: 0, why: 'Nhiệt thấp → phản ứng chậm → giới hạn bởi phản ứng bề mặt.', src: '10.2.6' },
      { q: 'Which are the two most common silicon sources for dielectric CVD?', vi: 'Hai nguồn silic phổ biến nhất cho CVD điện môi?', options: [['Silane and TEOS', 'Silane và TEOS'], ['WF₆ and TiCl₄', 'WF₆ và TiCl₄'], ['HF and HNO₃', 'HF và HNO₃'], ['Argon and nitrogen', 'Argon và nitơ']], a: 0, why: 'SiH₄ và TEOS.', src: '10.2.5' },
      { q: 'Why is nitride used for the final passivation layer?', vi: 'Vì sao dùng nitride cho lớp thụ động hóa cuối?', options: [['It is a better barrier to moisture and mobile ions', 'Chắn ẩm và ion di động tốt hơn'], ['It has a lower dielectric constant', 'Hằng số điện môi thấp hơn'], ['It is transparent to UV', 'Trong suốt với UV'], ['It can be doped with boron', 'Pha bo được']], a: 0, why: 'Nitride chắn ẩm và Na⁺ tốt; oxit có k thấp hơn nên dùng giữa kim loại.', src: '10.3' },
      { q: 'If a chamber leaks during nitride deposition, the refractive index will…', vi: 'Nếu buồng bị rò khi lắng đọng nitride, chiết suất sẽ…', options: [['decrease', 'giảm'], ['increase', 'tăng'], ['stay at 2.01', 'giữ ở 2,01'], ['become 3.9', 'thành 3,9']], a: 0, why: 'Oxy lọt vào tạo nitride giàu oxy/oxynitride → chiết suất giảm.', src: '10.4.1' },
      { q: 'Why does ILD mainly use oxide instead of nitride?', vi: 'Vì sao điện môi giữa lớp (ILD) chủ yếu dùng oxit thay vì nitride?', options: [['Lower dielectric constant, so less RC delay', 'Hằng số điện môi thấp hơn nên ít trễ RC'], ['Better moisture barrier', 'Chắn ẩm tốt hơn'], ['Higher refractive index', 'Chiết suất cao hơn'], ['It is opaque to UV', 'Không cho UV đi qua']], a: 0, why: 'k oxit ≈ 3,9 < nitride ≈ 7,0 → điện dung ký sinh nhỏ hơn.', src: '10.3' },
      { q: 'Type the metrology method that measures refractive index and thickness from the change in polarization of reflected light.', vi: 'Gõ tên phép đo dùng sự thay đổi phân cực ánh sáng phản xạ để đo chiết suất và chiều dày.', answer: 'ellipsometry', accept: ['ellipsometer', 'spectroscopic ellipsometry'], why: 'Ellipsometry (phép đo elipsomet).', src: '10.4.1.1' },
    ],
    recall: [
      { vi: 'Báo cáo: chiết suất màng nitride đo được thấp hơn 2,01, em nghi buồng bị rò khí làm màng giàu oxy, đề xuất kiểm tra rò.', context: 'Họp nhóm, bạn trình bày kết quả đo elipsomet.', chunks: [{ en: 'refractive index', vi: 'chiết suất' }, { en: 'oxygen-rich', vi: 'giàu oxy' }, { en: 'leak check', vi: 'kiểm tra rò' }], model: 'The refractive index of our nitride is lower than 2.01. I suspect a chamber leak, which makes the film oxygen-rich, so I suggest we do a leak check first.' },
      { vi: 'Giải thích vì sao giữa các đường kim loại dùng oxit, còn lớp phủ cuối lại dùng nitride.', context: 'Người phỏng vấn kỹ thuật hỏi: "Why oxide for ILD but nitride for passivation?"', chunks: [{ en: 'lower dielectric constant', vi: 'hằng số điện môi thấp hơn' }, { en: 'RC delay', vi: 'trễ RC' }, { en: 'barrier to moisture', vi: 'lớp chắn ẩm' }], model: 'Oxide has a lower dielectric constant, so it reduces RC delay between metal lines. Nitride is a much better barrier to moisture and mobile ions, so it is used for the final passivation.' },
    ],
    listening: {
      speakers: { A: 'Prof. Lin', B: 'Minh' },
      gistVi: 'Minh thấy chiết suất nitride chỉ khoảng 1,9; giáo sư cho rằng buồng có thể bị rò, oxy lọt vào làm màng giàu oxy, bảo Minh kiểm tra rò trước khi chạy lại.',
      keyPoints: ['Chiết suất nitride đo được ~1,9 (thấp hơn 2,01)', 'Có thể do rò khí, oxy lọt vào màng', 'Kiểm tra rò trước khi chạy lại'],
      chunks: [{ en: 'came out', vi: 'cho ra (kết quả)' }, { en: 'a bit low', vi: 'hơi thấp' }, { en: 'leak check', vi: 'kiểm tra rò' }],
      lines: [
        { s: 'B', t: "The *nitride* index [[came out|kameout,came out|came out: /m/ nối sang 'out']] around *one* point *nine*." },
        { s: 'A', t: "*Hmm*, that's [[a bit|abit,a bit|a bit: /ə/ nối liền 'bit', /t/ cuối không bật]] *low*. It should be about *two*." },
        { s: 'B', t: "[[Could it be|couldit be,could it be|could it: /d/ nối sang 'it']] the *gas* *ratio*?" },
        { s: 'A', t: "*Maybe*, but I'd *suspect* a *leak*. *Oxygen* gets *in* and makes the film *oxygen*-*rich*." },
        { s: 'B', t: "*Okay*, I'll [[run a|runna,run a|run a: /n/ nối vào 'a']] *leak* *check* *first*." },
      ],
    },
    roleplay: {
      turns: [
        { ai: 'Describe the CVD process sequence briefly.', hint: ['diffuse', 'adsorb', 'react on the surface', 'nuclei', 'islands'], model: 'Precursors diffuse to the surface, adsorb, migrate and react. Then nuclei form, grow into islands and merge into a continuous film.' },
        { ai: 'What are the two deposition regimes and how do they depend on temperature?', hint: ['surface-reaction-limited', 'mass-transport-limited', 'sensitive to temperature'], model: 'At low temperature it is surface-reaction-limited and very sensitive to temperature. At higher temperature it is mass-transport-limited and much less sensitive.' },
        { ai: 'Why must we be careful with silane?', hint: ['pyrophoric', 'explosive', 'toxic', 'purge'], model: 'Silane is pyrophoric, explosive and toxic, so the gas line must be purged before it is opened.' },
        { ai: 'How can refractive index help us check a nitride film?', hint: ['about 2.01', 'oxygen-rich', 'lower'], model: 'Good nitride is about 2.01. If it is lower, the film may be oxygen-rich, for example because of a chamber leak.' },
      ],
    },
  },
]
