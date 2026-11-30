// LỘ TRÌNH TỪ VỰNG – Cấp 5: Chuyên ngành (vật lý bán dẫn, quang học, khoa học cơ bản, nghiên cứu)
// Mỗi dòng: cụm tiếng Anh (CÁCH ĐỌC THÀNH LỜI) | nghĩa tiếng Việt | câu ví dụ (chứa cụm đó) | ký hiệu viết (tuỳ chọn)
// Với số, đơn vị, phương trình: cột 1 là cách người bản xứ ĐỌC, cột 4 là cách VIẾT trong paper/slide.
export const course3 = [
  { id: 'sci-numbers', level: 5, emoji: '🔢', title: 'Reading numbers in science', titleVi: 'Đọc số trong khoa học', items: `
point zero five|0,05 (tiếng Anh dùng dấu chấm thập phân, đọc từng chữ số sau dấu chấm)|The error is about point zero five volts.|0.05
one point five times ten to the fifteen|1,5 × 10¹⁵ (lũy thừa: "ten to the …")|The doping level is one point five times ten to the fifteen per cubic centimeter.|1.5 × 10¹⁵
ten to the minus six|10⁻⁶ (số mũ âm: "minus")|We pumped the chamber down to ten to the minus six torr.|10⁻⁶
x squared|x² (bình phương)|The energy scales with x squared.|x²
x cubed|x³ (lập phương)|The volume goes as x cubed.|x³
two thirds|2/3 (phân số: tử số + số thứ tự số nhiều)|About two thirds of the samples passed the test.|2/3
one half|1/2 (một nửa)|The current dropped to one half of its initial value.|1/2
three to one|3:1 (tỉ lệ)|We mixed the two solutions at a ratio of three to one.|3:1
fifty percent|50 %|The yield improved by fifty percent.|50%
roughly an order of magnitude|khoảng một bậc độ lớn (gấp ~10 lần)|The leakage current is roughly an order of magnitude lower.|~10×
two orders of magnitude|hai bậc độ lớn (gấp ~100 lần)|The on/off ratio increased by two orders of magnitude.|10²×
plus or minus|± (cộng trừ, sai số)|The thickness is fifty nanometers, plus or minus two.|50 ± 2 nm
less than or equal to|≤ (nhỏ hơn hoặc bằng)|The temperature must be less than or equal to four hundred degrees.|≤
approximately equal to|≈ (xấp xỉ)|The band gap is approximately equal to one point one electron volts.|≈ 1.1 eV
nineteen ninety-eight|1998 (năm: đọc theo cặp)|The first paper on this material was published in nineteen ninety-eight.|1998
the first decimal place|chữ số thập phân đầu tiên|Round the result to the first decimal place.|0.1
` },
  { id: 'sci-units', level: 5, emoji: '📏', title: 'Units & prefixes', titleVi: 'Đơn vị & tiền tố đo lường', items: `
nanometers|nm – nanomet (ˈnænəˌmiːtərz)|The oxide layer is ten nanometers thick.|nm
micrometers|µm – micromet, còn gọi "microns"|The channel length is five micrometers.|µm
angstroms|Å – angstrom (10⁻¹⁰ m), đọc /ˈæŋstrəmz/|The surface roughness is below three angstroms.|Å
electron volts|eV – electron vôn|Silicon has a band gap of one point one two electron volts.|eV
degrees Celsius|°C – độ C|We annealed the samples at four hundred degrees Celsius.|°C
kelvin|K – kelvin (KHÔNG nói "degrees kelvin")|The measurement was done at seventy-seven kelvin.|K
milli-torr|mTorr – mili torr (áp suất)|The process pressure was fifty milli-torr.|mTorr
standard cubic centimeters per minute|sccm – lưu lượng khí, thường đọc tắt "S-C-C-M"|The argon flow was twenty standard cubic centimeters per minute.|sccm
ohms per square|Ω/□ – điện trở tấm (sheet resistance)|The sheet resistance is about fifty ohms per square.|Ω/sq
ohm centimeters|Ω·cm – điện trở suất|The wafer resistivity is one to ten ohm centimeters.|Ω·cm
square centimeters per volt second|cm²/V·s – đơn vị độ linh động|The electron mobility is around fourteen hundred square centimeters per volt second.|cm²/V·s
per cubic centimeter|cm⁻³ – trên centimet khối (nồng độ)|The carrier concentration is ten to the eighteen per cubic centimeter.|cm⁻³
millivolts per decade|mV/dec – độ dốc dưới ngưỡng|The subthreshold swing is seventy millivolts per decade.|mV/dec
milliwatts|mW – miliwat|The laser power was set to five milliwatts.|mW
gigahertz|GHz – gigahec (đọc /ˈɡɪɡəhɜːts/)|The device works up to ten gigahertz.|GHz
revolutions per minute|rpm – vòng/phút (máy quay phủ)|Spin the resist at three thousand revolutions per minute.|rpm
` },
  { id: 'sci-math', level: 5, emoji: '➗', title: 'Math operations & equations', titleVi: 'Phép tính & cách đọc phương trình', items: `
equals|= (bằng)|E equals h nu, where h is Planck's constant.|E = hν
is proportional to|∝ (tỉ lệ với)|The current is proportional to the square of the gate voltage.|I ∝ V²
is inversely proportional to|tỉ lệ nghịch với|The capacitance is inversely proportional to the oxide thickness.|C ∝ 1/t
divided by|÷ hoặc / (chia cho)|The mobility equals the conductivity divided by q times n.|μ = σ/(qn)
times|× (nhân)|Multiply the slope times the area.|×
the square root of|√ (căn bậc hai)|The diffusion length is the square root of D times tau.|L = √(Dτ)
the natural log of|ln (logarit tự nhiên)|Plot the natural log of the current against one over T.|ln I
the derivative of|đạo hàm của|The transconductance is the derivative of the drain current with respect to the gate voltage.|dI/dV
with respect to|theo (biến nào) – dùng khi nói đạo hàm/tích phân|Take the derivative with respect to time.|d/dt
the integral of|tích phân của|The charge is the integral of the current over time.|∫ I dt
delta|Δ (độ biến thiên)|Delta V is the threshold voltage shift.|ΔV
sigma|σ (độ lệch chuẩn / độ dẫn điện)|The standard deviation, sigma, is less than two percent.|σ
V sub T-H|V_th – chỉ số dưới đọc là "sub" (hoặc nói "V threshold")|V sub T-H stands for the threshold voltage.|V_th
to the power of|mũ, lũy thừa|The intensity decays to the power of minus two.|x⁻²
exponential|hàm mũ e^x|The current increases exponentially, following an exponential of qV over kT.|e^(qV/kT)
on the order of|cỡ khoảng (độ lớn)|The lifetime is on the order of microseconds.|~µs
` },
  { id: 'sci-semiphys', level: 5, emoji: '⚛️', title: 'Semiconductor physics', titleVi: 'Vật lý bán dẫn', items: `
band gap|vùng cấm, độ rộng vùng cấm (đọc /ˈbænd ɡæp/)|Gallium nitride has a wide band gap.
conduction band|vùng dẫn|Electrons in the conduction band can move freely.
valence band|vùng hoá trị (/ˈveɪləns/)|A hole is an empty state in the valence band.
Fermi level|mức Fermi (/ˈfɜːmi/)|Doping shifts the Fermi level toward the conduction band.
electron-hole pair|cặp điện tử – lỗ trống|Each absorbed photon creates an electron-hole pair.
charge carriers|hạt tải điện|Holes are the majority charge carriers in p-type silicon.
carrier mobility|độ linh động hạt tải|Strain can improve carrier mobility.
n-type doping|pha tạp loại n|Phosphorus is used for n-type doping.
dopant concentration|nồng độ tạp chất|The dopant concentration near the surface is very high.
intrinsic semiconductor|bán dẫn thuần|An intrinsic semiconductor has very few free carriers at room temperature.
recombination|tái hợp|Defects act as centers for recombination.
diffusion length|chiều dài khuếch tán|A long diffusion length is good for solar cells.
depletion region|vùng nghèo|The depletion region widens under reverse bias.
direct band gap|vùng cấm thẳng|GaAs has a direct band gap, so it emits light efficiently.
effective mass|khối lượng hiệu dụng|Electrons have a smaller effective mass than holes in silicon.
work function|công thoát|We chose a metal with a high work function for the contact.
` },
  { id: 'sci-devices', level: 5, emoji: '🔌', title: 'Devices & electrical characteristics', titleVi: 'Linh kiện & đặc tính điện', items: `
threshold voltage|điện áp ngưỡng (V_th)|The threshold voltage shifted after the stress test.
gate oxide|lớp oxide cổng|A thinner gate oxide increases the capacitance.
leakage current|dòng rò|The leakage current is too high at high temperature.
on/off ratio|tỉ số dòng bật/tắt (đọc "on-off ratio")|Our transistor has an on/off ratio of ten to the seven.
subthreshold swing|độ dốc dưới ngưỡng|A low subthreshold swing means faster switching.
drain current|dòng máng (I_D)|The drain current saturates at high drain voltage.
source and drain|cực nguồn và cực máng|We deposited metal on the source and drain.
contact resistance|điện trở tiếp xúc|Annealing reduced the contact resistance.
forward bias|phân cực thuận|The diode conducts under forward bias.
reverse bias|phân cực ngược|Under reverse bias only a small current flows.
breakdown voltage|điện áp đánh thủng|The breakdown voltage is above one hundred volts.
thin-film transistor|transistor màng mỏng (TFT)|Thin-film transistors are used in display panels.
capacitance-voltage measurement|đo điện dung – điện áp (C-V)|We did a capacitance-voltage measurement to find the doping level.
hysteresis|độ trễ (/ˌhɪstəˈriːsɪs/)|The transfer curve shows almost no hysteresis.
bias stress|ứng suất phân cực (đặt điện áp lâu để thử độ ổn định)|The device was stable under positive bias stress.
` },
  { id: 'sci-fab', level: 5, emoji: '🏭', title: 'Fabrication processes', titleVi: 'Quy trình chế tạo', items: `
atomic layer deposition|lắng đọng lớp nguyên tử (ALD)|We grew the HfO2 by atomic layer deposition.
chemical vapor deposition|lắng đọng hơi hoá học (CVD)|Silicon nitride was deposited by chemical vapor deposition.
sputtering|phún xạ (/ˈspʌtərɪŋ/)|The metal contacts were made by sputtering.
thermal evaporation|bốc bay nhiệt|Gold was deposited by thermal evaporation.
photolithography|quang khắc (/ˌfoʊtoʊlɪˈθɑːɡrəfi/)|The pattern was defined by photolithography.
spin-coat the photoresist|quay phủ chất cản quang|First, spin-coat the photoresist at three thousand rpm.
soft bake|sấy mềm (sau khi phủ resist)|Do a soft bake at ninety degrees for one minute.
expose and develop|phơi sáng và hiện hình|Expose and develop the resist, then check it under the microscope.
dry etching|khắc khô|We used dry etching to get vertical sidewalls.
wet etching|khắc ướt|Wet etching is isotropic, so it causes undercut.
lift-off|lift-off (bóc lớp kim loại thừa cùng resist)|After lift-off, only the metal pads remained.
annealing|ủ nhiệt (/əˈniːlɪŋ/)|Annealing in nitrogen improved the film quality.
ion implantation|cấy ion|Ion implantation gives precise control of the doping profile.
chemical mechanical polishing|đánh bóng hoá cơ (CMP)|Chemical mechanical polishing makes the surface flat.
deposition rate|tốc độ lắng đọng|The deposition rate is about one angstrom per cycle.
uniformity across the wafer|độ đồng đều trên toàn wafer|We need better uniformity across the wafer.
` },
  { id: 'sci-equipment', level: 5, emoji: '🔬', title: 'Lab equipment & accessories', titleVi: 'Thiết bị & dụng cụ phòng lab', items: `
probe station|trạm đầu dò (đo điện)|I measured the I-V curves on the probe station.
semiconductor parameter analyzer|máy phân tích thông số bán dẫn|Connect the probes to the semiconductor parameter analyzer.
scanning electron microscope|kính hiển vi điện tử quét (SEM)|We checked the cross section with a scanning electron microscope.
atomic force microscope|kính hiển vi lực nguyên tử (AFM)|The atomic force microscope showed a smooth surface.
X-ray diffraction|nhiễu xạ tia X (XRD)|X-ray diffraction confirmed the crystal structure.
ellipsometer|máy đo elip (đo độ dày màng) /ˌiːlɪpˈsɒmɪtər/|Measure the film thickness with the ellipsometer.
glovebox|hộp găng (môi trường khí trơ)|The perovskite samples are stored in a glovebox.
fume hood|tủ hút khí độc|Always use acids inside the fume hood.
wet bench|bàn hoá ướt|Clean the wafers at the wet bench.
hot plate|bếp gia nhiệt|Put the sample on the hot plate at one hundred degrees.
tweezers|nhíp (luôn số nhiều: a pair of tweezers)|Hold the wafer edge with plastic tweezers.
wafer carrier|hộp/khay đựng wafer|Put the wafers back in the wafer carrier.
vacuum pump|bơm chân không|The vacuum pump makes a strange noise.
mass flow controller|bộ điều khiển lưu lượng khí|The mass flow controller for oxygen is not stable.
oscilloscope|máy hiện sóng (/əˈsɪləskoʊp/)|Check the pulse shape on the oscilloscope.
logbook|sổ nhật ký sử dụng máy|Please sign the logbook after using the tool.
` },
  { id: 'sci-optics', level: 5, emoji: '🌈', title: 'Optics & photonics', titleVi: 'Quang học & quang tử', items: `
wavelength|bước sóng (λ)|We used a laser with a wavelength of five hundred thirty-two nanometers.
refractive index|chiết suất (n)|The refractive index of silicon nitride is about two.
absorption coefficient|hệ số hấp thụ (α)|The absorption coefficient is high above the band gap.
photoluminescence|quang phát quang (PL) /ˌfoʊtoʊˌluːmɪˈnesəns/|The photoluminescence peak is at seven hundred nanometers.
transmittance|độ truyền qua|The film has a transmittance of over ninety percent.
reflectance|độ phản xạ|An anti-reflection coating reduces the reflectance.
beam splitter|bộ chia chùm tia|The beam splitter sends half of the light to the detector.
polarizer|kính phân cực|Rotate the polarizer by ninety degrees.
objective lens|vật kính|Use the fifty-times objective lens.
focal length|tiêu cự|The lens has a focal length of ten centimeters.
spot size|kích thước điểm sáng|The laser spot size is about one micrometer.
photodetector|bộ tách sóng quang|The photodetector responds in less than a microsecond.
waveguide|ống dẫn sóng|Light is confined in the silicon waveguide.
total internal reflection|phản xạ toàn phần|Optical fibers work by total internal reflection.
full width at half maximum|độ rộng tại nửa cực đại (FWHM)|The peak has a full width at half maximum of twenty nanometers.|FWHM
` },
  { id: 'sci-basic', level: 5, emoji: '🧲', title: 'Fundamental physics & chemistry', titleVi: 'Khoa học cơ bản', items: `
electric field|điện trường (E)|The electric field is strongest near the edge.
magnetic field|từ trường (B)|The sample was placed in a strong magnetic field.
potential energy|thế năng|The electron loses potential energy as it moves.
momentum|động lượng (p)|Phonons help conserve momentum in indirect transitions.
wave function|hàm sóng (ψ)|The wave function spreads into the barrier.
quantum tunneling|xuyên hầm lượng tử|Quantum tunneling causes leakage through very thin oxides.
thermal equilibrium|cân bằng nhiệt|At thermal equilibrium, the Fermi level is flat.
Boltzmann constant|hằng số Boltzmann (k) /ˈbɒltsmən/|kT is the Boltzmann constant times the temperature.
lattice constant|hằng số mạng|The two materials have a similar lattice constant.
crystal structure|cấu trúc tinh thể|Silicon has a diamond crystal structure.
amorphous|vô định hình (/əˈmɔːrfəs/)|The as-deposited film is amorphous.
polycrystalline|đa tinh thể|After annealing, the film became polycrystalline.
oxidation state|số oxi hoá|XPS can tell us the oxidation state of the metal.
activation energy|năng lượng kích hoạt|We extracted the activation energy from an Arrhenius plot.
stoichiometry|tỉ lượng (/ˌstɔɪkiˈɒmətri/)|The stoichiometry of the film is close to Hf O two.
` },
  { id: 'sci-data', level: 5, emoji: '📈', title: 'Measurement & data analysis', titleVi: 'Đo đạc & phân tích dữ liệu', items: `
I-V curve|đường đặc trưng dòng – áp (đọc "I-V curve")|The I-V curve shows good ohmic contact.
on a log scale|trên thang logarit|Plot the current on a log scale.
linear fit|khớp tuyến tính|A linear fit gives a slope of two point three.
the slope|độ dốc|The slope of the line gives the mobility.
the intercept|giao điểm (với trục)|The intercept with the x-axis is the threshold voltage.
error bars|thanh sai số|The error bars show one standard deviation.
signal-to-noise ratio|tỉ số tín hiệu/nhiễu (SNR)|Averaging more scans improves the signal-to-noise ratio.
a sharp peak|một đỉnh nhọn|There is a sharp peak at twenty-eight degrees.
the x-axis|trục hoành (đọc "ex axis")|The x-axis shows the gate voltage.
reproducible|lặp lại được (/ˌriːprəˈdjuːsəbəl/)|The results were reproducible across five devices.
outlier|giá trị ngoại lai|We removed one outlier from the data.
calibrate|hiệu chuẩn|We calibrate the ellipsometer every month.
baseline|đường nền|Subtract the baseline before fitting the peaks.
as a function of|theo (biến thiên theo)|We measured the resistance as a function of temperature.
statistically significant|có ý nghĩa thống kê|The difference is statistically significant.
` },
  { id: 'sci-paper', level: 5, emoji: '📝', title: 'Research & academic phrases', titleVi: 'Ngôn ngữ nghiên cứu & viết paper', items: `
as shown in Figure 2|như thể hiện ở Hình 2|As shown in Figure 2, the current increases with temperature.
we attribute this to|chúng tôi cho rằng nguyên nhân là|We attribute this to oxygen vacancies.
is consistent with|phù hợp với|This result is consistent with previous reports.
in contrast to|trái ngược với|In contrast to silicon, GaN can work at high temperature.
to the best of our knowledge|theo hiểu biết của chúng tôi|To the best of our knowledge, this is the first report.
a possible explanation is|một cách giải thích khả dĩ là|A possible explanation is the trapping of charges at the interface.
further work is needed|cần nghiên cứu thêm|Further work is needed to understand the mechanism.
the trade-off between|sự đánh đổi giữa|There is a trade-off between speed and power.
compared with the control sample|so với mẫu đối chứng|Compared with the control sample, the leakage dropped by half.
the underlying mechanism|cơ chế bên trong|The underlying mechanism is still unclear.
we propose|chúng tôi đề xuất|We propose a simple model to explain the data.
state-of-the-art|tiên tiến nhất hiện nay|Our device performs better than the state-of-the-art.
in this work|trong nghiên cứu này|In this work, we study ALD-grown HfO2.
the reviewer pointed out|phản biện đã chỉ ra|The reviewer pointed out a mistake in Table 1.
` },
]
