// CÁCH ĐỌC: các cách đọc khác (đúng), cách đọc SAI hay gặp + vì sao, và thêm ví dụ đọc ký hiệu.
// ok: [cách đọc, ghi chú khi nào dùng]  ·  no: [cách đọc sai, vì sao sai]  ·  more: [ký hiệu, cách đọc]
// Cụm không có ở đây → nút "✨ AI giải thích cách đọc" (lưu lại, lần sau hiện ngay).
const N = (ok = [], no = [], more = []) => ({ ok, no, more })

export const READ_NOTES = {
  // ───── Số ─────
  'point zero five': N(
    [['zero point zero five', 'Trang trọng, rõ ràng hơn; hay dùng khi trình bày'], ['nought point nought five', 'Kiểu Anh-Anh'], ['oh point oh five', 'Văn nói, nhanh']],
    [['zero comma zero five', 'Tiếng Anh dùng DẤU CHẤM cho phần thập phân, không dùng dấu phẩy như tiếng Việt'], ['point five', 'Mất số 0: 0.5 khác 0.05 tới 10 lần'], ['point zero fifty', 'Sau dấu chấm phải đọc TỪNG CHỮ SỐ một (zero, five), không đọc gộp thành số']],
    [['3.14', 'three point one four'], ['0.001', 'point zero zero one / zero point zero zero one'], ['12.75', 'twelve point seven five']]),
  'one point five times ten to the fifteen': N(
    [['one point five times ten to the fifteenth', 'Dùng số thứ tự (fifteenth) – rất phổ biến'], ['one point five times ten to the power of fifteen', 'Đầy đủ, trang trọng nhất'], ['one point five E fifteen', 'Kiểu đọc trên máy tính/code: 1.5E15']],
    [['one point five times ten fifteen', 'Thiếu "to the": nghe thành 1,5 × 10 × 15'], ['one point five multiply ten to the fifteen', '"multiply" là động từ; khi đọc biểu thức dùng "times"']],
    [['3 × 10⁸ m/s', 'three times ten to the eighth meters per second'], ['6.02 × 10²³', 'six point oh two times ten to the twenty-third'], ['2 × 10¹⁸ cm⁻³', 'two times ten to the eighteen per cubic centimeter']]),
  'ten to the minus six': N(
    [['ten to the negative six', 'Kiểu Mỹ, rất phổ biến'], ['ten to the minus sixth', 'Dùng số thứ tự'], ['ten to the power of minus six', 'Đầy đủ']],
    [['ten minus six', 'Nghe thành phép trừ 10 − 6 = 4'], ['ten to the six', 'Mất dấu âm: 10⁶ khác 10⁻⁶ tới 10¹² lần']],
    [['10⁻³ Torr', 'ten to the minus three torr'], ['1 × 10⁻⁹ A', 'one times ten to the minus nine amps (= one nanoamp)']]),
  'x squared': N(
    [['x to the second', 'Ít dùng, nhưng đúng'], ['x to the power of two', 'Đầy đủ'], ['x two', 'Chỉ trong văn nói rất nhanh khi ai cũng hiểu – nên tránh']],
    [['x two times', 'Nghe thành 2x (x nhân 2)'], ['x double', 'Không có cách đọc này']],
    [['r²', 'r squared (vd: R-squared của đường fit)'], ['(a + b)²', 'a plus b, all squared'], ['V²', 'V squared']]),
  'x cubed': N(
    [['x to the third', 'Dùng số thứ tự'], ['x to the power of three', 'Đầy đủ']],
    [['x triple', 'Không có cách đọc này'], ['x three times', 'Nghe thành 3x']],
    [['m³', 'cubic meters (với đơn vị đọc "cubic" đặt TRƯỚC)'], ['x⁴', 'x to the fourth']]),
  'two thirds': N(
    [['two-thirds', 'Viết có gạch nối khi làm tính từ: a two-thirds majority'], ['two over three', 'Dùng khi đọc biểu thức toán (phân số như phép chia)']],
    [['two three', 'Không phải phân số – nghe như đọc hai con số'], ['two third', 'Tử số > 1 thì mẫu số phải SỐ NHIỀU: thirds'], ['two per three', '"per" = "cho mỗi", dùng cho tỉ lệ/đơn vị (km per hour), không đọc phân số']],
    [['3/4', 'three quarters / three fourths'], ['1/3', 'one third / a third'], ['5/8', 'five eighths'], ['a/b', 'a over b']]),
  'one half': N(
    [['a half', 'Tự nhiên nhất trong văn nói'], ['half', 'Khi đứng trước danh từ: half of the samples'], ['one over two', 'Khi đọc biểu thức toán']],
    [['one second', 'Phân số 1/2 có tên riêng là "half", không dùng số thứ tự "second" (dễ nhầm với "1 giây")'], ['one per two', '"per" nghĩa là "cho mỗi": one per two students = 1 cái cho mỗi 2 học sinh – là tỉ lệ, không phải phân số'], ['one two', 'Nghe như đọc hai con số 1 và 2']],
    [['1/4', 'one quarter / a quarter / one fourth'], ['1½', 'one and a half'], ['½ λ', 'half a wavelength / lambda over two']]),
  'three to one': N(
    [['three-to-one', 'Gạch nối khi làm tính từ: a three-to-one ratio'], ['a ratio of three to one', 'Đầy đủ']],
    [['three one', 'Thiếu "to": không ai hiểu là tỉ lệ'], ['three per one', '"per" dùng cho đơn vị, không đọc dấu ":"'], ['three over one', 'Đó là phân số 3/1 (= 3), không phải tỉ lệ']],
    [['1:1', 'one to one'], ['10:1 dilution', 'a ten-to-one dilution'], ['16:9', 'sixteen by nine (màn hình) / sixteen to nine']]),
  'fifty percent': N(
    [['fifty per cent', 'Cách viết Anh-Anh, đọc y hệt']],
    [['fifty percents', '"percent" KHÔNG thêm s sau số'], ['fifty percentage', '"percentage" là danh từ "tỉ lệ phần trăm" (the percentage of…), không đặt sau số']],
    [['0.5%', 'point five percent / half a percent'], ['5 percentage points', 'five percentage points (chênh lệch giữa hai tỉ lệ %, khác với "5 percent")']]),
  'roughly an order of magnitude': N(
    [['about ten times', 'Văn nói thường ngày'], ['about one order of magnitude', 'Đúng, hơi trang trọng'], ['by a factor of ten', 'Trong bài báo, chính xác hơn']],
    [['one order magnitude', 'Thiếu "of": order OF magnitude'], ['ten times order', 'Không có cụm này']],
    [['~100×', 'about two orders of magnitude / about a hundred times'], ['×1000', 'three orders of magnitude / a thousandfold']]),
  'two orders of magnitude': N(
    [['a hundred times', 'Văn nói'], ['a hundredfold', 'Trang trọng'], ['by a factor of a hundred', 'Trong bài báo']],
    [['two order of magnitudes', 'Số nhiều ở "orders", không phải "magnitudes"'], ['two magnitude orders', 'Sai trật tự từ']],
    [['10⁷ on/off', 'an on-off ratio of ten to the seven (seven orders of magnitude)']]),
  'plus or minus': N(
    [['give or take', 'Văn nói: fifty nanometers, give or take two'], ['with an uncertainty of', 'Trang trọng, khi viết báo']],
    [['plus minus', 'Thiếu "or" – nghe rất "Việt"'], ['more or less two', '"more or less" = "khoảng chừng", không chỉ rõ sai số']],
    [['3.2 ± 0.1 eV', 'three point two plus or minus point one electron volts'], ['±5%', 'plus or minus five percent']]),
  'less than or equal to': N(
    [['at most', 'Văn nói/viết tự nhiên: at most 400 degrees'], ['no more than', 'Tự nhiên'], ['does not exceed', 'Trang trọng']],
    [['less or equal', 'Thiếu "than" và "to"'], ['smaller equal', 'Không có cách đọc này']],
    [['≥', 'greater than or equal to / at least'], ['<', 'less than'], ['≫', 'much greater than'], ['≠', 'is not equal to']]),
  'approximately equal to': N(
    [['approximately', 'Ngắn gọn: approximately one point one eV'], ['about / around', 'Văn nói'], ['roughly', 'Văn nói']],
    [['equal about', 'Sai trật tự'], ['approximate', 'Là tính từ/động từ; khi đọc dấu ≈ dùng trạng từ "approximately"']],
    [['~300 K', 'around three hundred kelvin'], ['≈ 1.42 eV', 'approximately one point four two electron volts']]),
  'nineteen ninety-eight': N(
    [['nineteen hundred and ninety-eight', 'Rất trang trọng, hiếm']],
    [['one thousand nine hundred ninety-eight', 'Đó là cách đọc SỐ LƯỢNG 1998, không phải NĂM'], ['one nine nine eight', 'Đọc từng số chỉ dùng cho số điện thoại/mã']],
    [['2005', 'two thousand five / twenty oh five'], ['2023', 'twenty twenty-three'], ['1900', 'nineteen hundred'], ['the 1990s', 'the nineteen nineties']]),
  'the first decimal place': N(
    [['one decimal place', 'Round to one decimal place'], ['the nearest tenth', 'Kiểu Mỹ, sách toán']],
    [['the first decimal number', '"decimal number" là cả số thập phân, không phải vị trí chữ số'], ['the first point', 'Không có cách nói này']],
    [['two decimal places', 'làm tròn 2 chữ số: 3.14'], ['three significant figures', 'ba chữ số có nghĩa: 0.00123']]),
  // ───── Đơn vị ─────
  'nanometers': N(
    [['nanometres', 'Chính tả Anh-Anh, đọc y hệt'], ['nanometer', 'Số ít khi đi với 1 hoặc làm tính từ: a ten-nanometer layer']],
    [['N-M', 'Đọc tên chữ cái "en-em" thay vì đơn vị – người nghe dễ không hiểu'], ['nano', 'Cắt cụt, chỉ dùng trong lab thân mật']],
    [['5 nm', 'five nanometers'], ['a 7-nm node', 'a seven-nanometer node (tính từ: không có s)']]),
  'micrometers': N(
    [['microns', 'Rất phổ biến trong lab'], ['um', 'Viết tắt khi gõ máy (thay cho µm), vẫn đọc là micrometers/microns']],
    [['micrometer (/maɪˈkrɒmɪtər/)', 'Nhấn âm thứ 2 là TÊN DỤNG CỤ "thước panme"; đơn vị đọc nhấn đầu /ˈmaɪkroʊˌmiːtər/'], ['mu-m', 'Không đọc tên chữ Hy Lạp + m']],
    [['10 µm', 'ten microns / ten micrometers']]),
  'angstroms': N(
    [['angstrom', 'Số ít: one angstrom'], ['A', 'Gõ tắt thay cho Å, vẫn đọc angstroms']],
    [['ang-strom /ɑːŋ/', 'Âm đầu là /æ/ như "apple": /ˈæŋstrəm/'], ['A-ring', 'Không đọc tên ký hiệu']],
    [['3 Å', 'three angstroms (= 0.3 nm)']]),
  'electron volts': N(
    [['E-V', 'Đọc tên chữ cái "ee-vee" – cực kỳ phổ biến'], ['electronvolts', 'Viết liền, đọc như nhau']],
    [['electrons volts', 'Chỉ "volts" ở số nhiều'], ['electron volt', 'Sau số > 1 cần số nhiều: 1.12 electron volts']],
    [['1.12 eV', 'one point one two E-V / electron volts'], ['meV', 'milli-electron volts / M-E-V']]),
  'degrees Celsius': N(
    [['degrees C', 'Văn nói lab'], ['degrees', 'Khi ngữ cảnh rõ: anneal at 400 degrees']],
    [['Celsius degrees', 'Sai trật tự: degrees đứng trước'], ['degree Celsius', 'Sau số khác 1 phải số nhiều: degrees']],
    [['−20 °C', 'minus twenty degrees Celsius'], ['RT', 'room temperature']]),
  'kelvin': N(
    [['K', 'Đọc "kay" khi văn nói nhanh: seventy-seven K']],
    [['degrees kelvin', 'Từ 1967 kelvin KHÔNG dùng "degrees"'], ['kelvins', 'Số nhiều "kelvins" đúng chuẩn SI nhưng trong lab gần như luôn nói "kelvin"']],
    [['300 K', 'three hundred kelvin (≈ room temperature)'], ['4.2 K', 'four point two kelvin']]),
  'milli-torr': N(
    [['millitorr', 'Viết liền, đọc như nhau'], ['mil-torr', 'Văn nói lab']],
    [['M-torr', 'Đọc chữ "em" thay vì "milli"'], ['milli-torrs', 'Torr thường không thêm s']],
    [['760 Torr', 'seven hundred sixty torr (= 1 atm)'], ['5 × 10⁻⁶ Torr', 'five times ten to the minus six torr']]),
  'standard cubic centimeters per minute': N(
    [['S-C-C-M', 'Đọc tên chữ cái – phổ biến nhất trong lab'], ['sccm /skʌm/', 'Một số người đọc liền như "scum" (thân mật)']],
    [['cubic centimeters per minute', 'Thiếu "standard": sccm là lưu lượng ở điều kiện chuẩn, khác cc/min thường'], ['S-C-C-Ms', 'Không thêm s']],
    [['slm', 'standard liters per minute / S-L-M']]),
  'ohms per square': N(
    [['ohms per sq', 'Đọc y như "ohms per square"'], ['ohm per square', 'Số ít khi = 1']],
    [['ohms square', 'Thiếu "per": Ω/□ là trên một ô vuông'], ['ohms per square meter', 'Sai: điện trở tấm không phụ thuộc diện tích, "square" ở đây là một ô vuông bất kỳ']],
    [['50 Ω/□', 'fifty ohms per square'], ['kΩ/□', 'kilo-ohms per square']]),
  'ohm centimeters': N(
    [['ohm-centimeters', 'Viết có gạch nối'], ['ohm-cm', 'Văn nói nhanh: ohm-C-M']],
    [['ohms per centimeter', 'Ω·cm là NHÂN (ohm × cm), không phải chia'], ['ohms centimeters', 'Chỉ đơn vị cuối số nhiều']],
    [['10 Ω·cm', 'ten ohm centimeters']]),
  'square centimeters per volt second': N(
    [['centimeters squared per volt second', 'Cũng rất phổ biến'], ['C-M squared per V-S', 'Văn nói nhanh']],
    [['square centimeters per volt per second', 'cm²/(V·s): V·s đi chung ở mẫu, đọc liền "per volt second"'], ['centimeters two per volt second', '² đọc là squared/square']],
    [['1400 cm²/V·s', 'fourteen hundred square centimeters per volt second']]),
  'per cubic centimeter': N(
    [['per centimeter cubed', 'Đọc đúng ký hiệu cm³'], ['centimeters to the minus three', 'Đọc thẳng cm⁻³']],
    [['per centimeter three', '³ đọc cubed/cubic'], ['cubic per centimeter', 'Sai trật tự']],
    [['10¹⁸ cm⁻³', 'ten to the eighteen per cubic centimeter'], ['m⁻²', 'per square meter']]),
  'millivolts per decade': N(
    [['mil-vee per decade', 'Văn nói lab'], ['millivolts per dec', 'Viết tắt dec vẫn đọc decade']],
    [['millivolts per ten', '"decade" = một bậc 10 lần của dòng, không đọc "ten"'], ['millivolts per decimal', 'Sai từ']],
    [['60 mV/dec', 'sixty millivolts per decade (giới hạn lý thuyết ở nhiệt độ phòng)']]),
  'milliwatts': N(
    [['milliwatt', 'Số ít khi = 1'], ['M-W', 'Đọc tên chữ cái, ít dùng']],
    [['mega watts', 'MW (M hoa) = megawatt, lớn hơn 10⁹ lần'], ['milli watt', 'Sau số >1 cần s: five milliwatts']],
    [['5 mW', 'five milliwatts'], ['1 kW', 'one kilowatt']]),
  'gigahertz': N(
    [['gigs', 'Văn nói thân mật'], ['G-H-z', 'Hiếm']],
    [['/ˈdʒɪɡəhɜːts/ (jiga)', 'Âm g đầu thường đọc cứng /ɡ/ như "go" (giga-)'], ['gigahertzs', 'hertz không thêm s – số ít số nhiều giống nhau']],
    [['2.4 GHz', 'two point four gigahertz'], ['THz', 'terahertz']]),
  'revolutions per minute': N(
    [['R-P-M', 'Đọc tên chữ cái – phổ biến nhất'], ['rpm', 'Viết tắt, đọc R-P-M']],
    [['rounds per minute', 'Sai từ: revolutions'], ['circles per minute', 'Sai từ']],
    [['3000 rpm', 'three thousand R-P-M'], ['500 rpm for 5 s', 'five hundred R-P-M for five seconds']]),
  // ───── Phép tính ─────
  'equals': N(
    [['is equal to', 'Trang trọng'], ['is', 'Văn nói: E is h nu'], ['equal', 'Sau chủ ngữ số nhiều: x and y equal…']],
    [['equal to', 'Thiếu "is"'], ['same', 'Không đọc dấu = là "same"']],
    [['F = ma', 'F equals m a'], ['y = 2x + 1', 'y equals two x plus one']]),
  'is proportional to': N(
    [['scales with', 'Văn nói khoa học rất hay dùng'], ['goes as', 'Văn nói: I goes as V squared'], ['varies as', 'Trang trọng']],
    [['is proportion to', 'Thiếu "-al": proportional'], ['is ratio to', 'Sai từ']],
    [['I ∝ V²', 'I is proportional to V squared'], ['R ∝ 1/A', 'R is inversely proportional to A']]),
  'is inversely proportional to': N(
    [['scales inversely with', 'Văn nói khoa học'], ['goes as one over', 'Văn nói: C goes as one over t']],
    [['is opposite proportional to', 'Sai: inversely'], ['is reverse proportional', 'Sai từ']],
    [['C ∝ 1/d', 'C is inversely proportional to d']]),
  'divided by': N(
    [['over', 'Rất phổ biến khi đọc phân số/biểu thức: sigma over q n'], ['into', 'Kiểu cũ ngược chiều: two into six = 6/2, tránh dùng']],
    [['divide', 'Khi đọc biểu thức phải là "divided by"'], ['per', 'Chỉ dùng cho đơn vị (m per s), không đọc phép chia giữa các đại lượng']],
    [['σ/(qn)', 'sigma over q n / sigma divided by q times n'], ['a/b', 'a over b']]),
  'times': N(
    [['multiplied by', 'Trang trọng'], ['(không đọc)', 'Hai biến đứng cạnh nhau: q n đọc "q n"'], ['by', 'Kích thước: 2 × 3 mm = two by three millimeters']],
    [['multiply', 'Khi đọc biểu thức dùng "times"'], ['x (ex)', 'Không đọc tên chữ x cho dấu nhân']],
    [['2 × 3', 'two times three'], ['10 × 10 µm²', 'ten by ten square microns']]),
  'the square root of': N(
    [['root', 'Văn nói: root two'], ['square root', 'Bỏ "the" khi nói nhanh']],
    [['the square of', 'Đó là BÌNH PHƯƠNG, ngược hẳn với căn'], ['the root square of', 'Sai trật tự']],
    [['√2', 'root two / the square root of two'], ['∛x', 'the cube root of x'], ['√(Dτ)', 'the square root of D tau']]),
  'the natural log of': N(
    [['l-n of', 'Đọc tên chữ cái "el-en"'], ['log', 'Nhiều người nói "log" cho ln khi ngữ cảnh rõ']],
    [['the natural logarithm', 'Đúng nhưng dài; khi đọc nhanh dùng "natural log"'], ['lin', 'Không đọc "ln" như một từ']],
    [['ln I', 'the natural log of I / L-N of I'], ['log₁₀', 'log base ten']]),
  'the derivative of': N(
    [['d I d V', 'Đọc thẳng ký hiệu dI/dV'], ['d I by d V', 'Kiểu Anh-Anh']],
    [['the derive of', 'Danh từ là derivative'], ['d I divided d V', 'Không đọc dI/dV như phép chia']],
    [['dI/dV', 'd I d V'], ['∂n/∂t', 'partial n partial t / del n del t'], ['f′(x)', 'f prime of x']]),
  'with respect to': N(
    [['W-R-T', 'Viết tắt wrt, văn nói lab'], ['versus (vs.)', 'Khi vẽ đồ thị: current versus voltage']],
    [['with respect of', 'Giới từ đúng là "to"'], ['respect with', 'Sai trật tự']],
    [['d/dt', 'd by d t / the derivative with respect to time']]),
  'the integral of': N(
    [['integrate … over', 'Động từ: integrate the current over time']],
    [['the integration of', 'Đúng ngữ pháp nhưng khi đọc ký hiệu ∫ dùng "the integral of"'], ['the sum of', 'Σ mới là sum']],
    [['∫ I dt', 'the integral of I d t'], ['∫₀^∞', 'the integral from zero to infinity']]),
  'delta': N(
    [['change in', 'Diễn giải: change in V'], ['the shift in', 'Khi nói về dịch chuyển: shift in V-T-H']],
    [['triangle', 'Không đọc hình dạng ký hiệu'], ['/ˈdeɪltə/', 'Âm đầu là /e/: /ˈdeltə/']],
    [['ΔV_th', 'delta V T-H'], ['Δt', 'delta t']]),
  'sigma': N(
    [['standard deviation', 'Khi σ là độ lệch chuẩn'], ['conductivity', 'Khi σ là độ dẫn']],
    [['/ˈsiːɡmə/ (xích-ma)', 'Âm đầu /ɪ/ ngắn: /ˈsɪɡmə/'], ['sum', 'Σ hoa mới đọc là sum']],
    [['3σ', 'three sigma'], ['Σ', 'capital sigma / the sum over']]),
  'V sub T-H': N(
    [['V threshold', 'Văn nói, rất phổ biến'], ['V T-H', 'Bỏ "sub" khi nói nhanh'], ['the threshold voltage', 'Đầy đủ']],
    [['V T H as one word "vith"', 'Không đọc ghép thành từ'], ['V under T-H', 'Chỉ số dưới đọc là "sub"']],
    [['I_D', 'I sub D / I D / the drain current'], ['x₀', 'x naught / x zero / x sub zero'], ['V_GS', 'V G-S']]),
  'to the power of': N(
    [['to the', 'Ngắn: x to the n'], ['raised to', 'Trang trọng: raised to the third power']],
    [['power of', 'Thiếu "to the"'], ['multiplied by itself', 'Diễn giải, không phải cách đọc']],
    [['xⁿ', 'x to the n'], ['r⁻²', 'r to the minus two / one over r squared'], ['e^x', 'e to the x']]),
  'exponential': N(
    [['e to the', 'Đọc thẳng: e to the q V over k T'], ['exp of', 'Đọc hàm exp(…)']],
    [['exponent', 'Exponent là SỐ MŨ, không phải hàm mũ'], ['exponentially (khi đọc ký hiệu)', 'Trạng từ chỉ dùng để mô tả: increases exponentially']],
    [['e^(qV/kT)', 'e to the q V over k T'], ['exp(−t/τ)', 'e to the minus t over tau']]),
  'on the order of': N(
    [['around', 'Văn nói'], ['of the order of', 'Kiểu Anh-Anh']],
    [['in the order of', 'Khá phổ biến ở Anh, nhưng trong bài báo Mỹ dùng "on the order of"'], ['on order of', 'Thiếu "the"']],
    [['~µs', 'on the order of microseconds'], ['~10⁻⁹ A', 'on the order of a nanoamp']]),
}

export function readNotesFor(en) {
  return READ_NOTES[String(en || '').trim()] || null
}
