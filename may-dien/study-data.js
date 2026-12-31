// Generated & validated SCB Study Mode + Formula Drawer dataset for 185 Máy Điện questions
window.STUDY_CHAPTERS = [
  {
    "id": "mdmc",
    "examId": "wczd3t",
    "code": "Chương 1",
    "title": "Máy Điện Một Chiều (MĐMC)",
    "color": "#0f766e",
    "summary": "Cấu tạo, dây quấn phần ứng, sđđ – mô-men, 4 kiểu kích từ (MF vs ĐC), giản đồ công suất, phản ứng phần ứng & đặc tính."
  },
  {
    "id": "mba",
    "examId": "4bcddd",
    "code": "Chương 2",
    "title": "Máy Biến Áp (MBA)",
    "color": "#b45309",
    "summary": "Tỉ số biến đổi, tổ nối dây Y/Δ & góc giờ, thí nghiệm không tải/ngắn mạch, ΔU%, hiệu suất η & ghép song song."
  },
  {
    "id": "dqac",
    "examId": "jsja88",
    "code": "Chương 3",
    "title": "Lý Luận & Dây Quấn MĐXC",
    "color": "#7c3aed",
    "summary": "Dây quấn 1 lớp/2 lớp, phân bố rãnh q, góc lệch α, cực thật vs cực giả, hệ số k<sub>r</sub> · k<sub>n</sub> · k<sub>dq</sub> & s.đ.đ dây quấn AC."
  },
  {
    "id": "kdb",
    "examId": "dwapon",
    "code": "Chương 4",
    "title": "Máy Điện Không Đồng Bộ (KĐB)",
    "color": "#be123c",
    "summary": "Tốc độ đồng bộ n₁, hệ số trượt s, giản đồ công suất P₁ → P<sub>đt</sub> → P<sub>cơ</sub> → P₂, mô-men, đọc nhãn Y/Δ, mở máy & Dahlander."
  },
  {
    "id": "db",
    "examId": "i0krsw",
    "code": "Chương 5",
    "title": "Máy Điện Đồng Bộ (Trọng tâm CK)",
    "color": "#0369a1",
    "summary": "Trọng tâm ~8–10 câu trắc nghiệm cuối kỳ: cấu tạo stator/rotor, phản ứng phần ứng, hòa đồng bộ & điều chỉnh P, Q."
  }
];

window.STUDY_TOPICS = [
  {
    "id": "mdmc_dai_cuong",
    "chapterId": "mdmc",
    "title": "Đại cương, Cấp cách điện & Cấu tạo Stator MĐMC",
    "scbTag": "SCB · Lý thuyết đại cương",
    "drawerTab": "formulas",
    "drawerSection": "mdmc",
    "essence": "Máy điện biến đổi năng lượng theo nguyên lý cảm ứng điện từ (gồm máy tĩnh là MBA và máy quay là MĐMC/KĐB/ĐB). Cấp cách điện xếp theo nhiệt độ tăng dần quyết định độ bền máy; Stator MĐMC là phần cảm tạo từ trường chính.",
    "formulaHtml": "Cấp cách điện tăng dần: <b>Y</b> (90°C) → <b>A</b> (105°C) → <b>E</b> (120°C) → <b>B</b> (130°C) → <b>F</b> (155°C) → <b>H</b> (180°C) → <b>C</b> (&gt;180°C)",
    "mnemonic": "Mẹo nhớ thứ tự 7 cấp cách điện: <b>\"Yêu Anh Em Biết Phải Hỏi Cưới\"</b> (Y – A – E – B – F – H – C). Stator MĐMC = Vỏ/Gông từ + Cực từ chính + Cực từ phụ + Chổi than + Nắp máy."
  },
  {
    "id": "mdmc_day_quan",
    "chapterId": "mdmc",
    "title": "Dây quấn phần ứng (a, y₁) & Quy tắc xác định chiều",
    "scbTag": "SCB Tr.6 · Số mạch nhánh a",
    "drawerTab": "formulas",
    "drawerSection": "mdmc",
    "essence": "Dây quấn phần ứng MĐMC chia làm 2 họ: <b>Xếp</b> (mắc song song nhiều nhánh → dòng lớn, áp thấp) và <b>Sóng</b> (mắc nối tiếp nhiều phần tử → áp cao, dòng nhỏ). Dùng bàn tay phải cho Máy phát (sinh E), bàn tay trái cho lực/mô-men.",
    "formulaHtml": "Xếp đơn: <b><i>a</i> = <i>p</i></b> · Xếp phức tạp: <b><i>a</i> = <i>m</i>·<i>p</i></b> · Sóng đơn: <b><i>a</i> = 1</b> · Sóng phức tạp: <b><i>a</i> = <i>m</i></b><br>Bước quấn: <b><i>y</i><sub>1</sub> = <span class=\"frac\"><span><i>Z</i></span><span>2<i>p</i></span></span> ± <i>ε</i></b>",
    "mnemonic": "<b>Phải Phát (E<sub>ư</sub>) – Trái Lực (F, M<sub>đt</sub>) – Nút chai / Nắm tay phải (Φ)</b>. Sóng luôn không có p (a = 1 hoặc m); Xếp luôn nhân thêm p (a = p hoặc m·p)!"
  },
  {
    "id": "mdmc_sdd_momen",
    "chapterId": "mdmc",
    "title": "Sức điện động E<sub>ư</sub>, Hệ số C<sub>E</sub> · C<sub>M</sub>, Từ thông Φ & Mô-men",
    "scbTag": "SCB Tr.4 · Đính chính C<sub>M</sub>",
    "drawerTab": "formulas",
    "drawerSection": "mdmc",
    "essence": "Sức điện động tỉ lệ với tốc độ quay n và từ thông Φ; còn mô-men điện từ tỉ lệ với dòng phần ứng I<sub>ư</sub> và từ thông Φ. Hằng số C<sub>M</sub> lớn gấp 30/π ≈ 9,55 lần C<sub>E</sub> để đảm bảo bảo toàn công suất P<sub>đt</sub> = E<sub>ư</sub>·I<sub>ư</sub> = M<sub>đt</sub>·ω.",
    "formulaHtml": "<i>E</i><sub>ư</sub> = <i>C</i><sub>E</sub><i>Φn</i> &nbsp;(<i>C</i><sub>E</sub> = <span class=\"frac\"><span><i>pN</i></span><span>60<i>a</i></span></span>) &nbsp;·&nbsp; <i>M</i><sub>đt</sub> = <i>C</i><sub>M</sub><i>ΦI</i><sub>ư</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i></span></span> &nbsp;(<b><i>C</i><sub>M</sub> = <span class=\"frac\"><span><i>pN</i></span><span>2π<i>a</i></span></span></b>) &nbsp;·&nbsp; <i>Φ</i> = <i>B</i><sub>δtb</sub>·<i>τ</i>·<i>l</i><sub>δ</sub>",
    "mnemonic": "<b>Cảnh báo bẫy SCB Tr.4:</b> Sách gốc in nhầm C<sub>M</sub> = pN/60a; công thức đúng bắt buộc phải là <b>C<sub>M</sub> = pN/(2πa)</b> (mẫu 2πa, còn C<sub>E</sub> mẫu 60a)!"
  },
  {
    "id": "mdmc_kich_tu",
    "chapterId": "mdmc",
    "title": "4 Kiểu kích từ & Phương trình điện áp – dòng (MF vs ĐC)",
    "scbTag": "SCB Tr.7–9 · Form 1 MĐMC",
    "drawerTab": "forms",
    "drawerSection": "form_mdmc",
    "essence": "Đây là xương sống của bài tập MĐMC: <b>Máy phát</b> sinh ra E<sub>ư</sub> lớn hơn U đầu cực (E<sub>ư</sub> > U) và dòng phần ứng phải cấp cho cả tải lẫn kích từ (I<sub>ư</sub> = I + I<sub>t</sub>). <b>Động cơ</b> nhận U lưới lớn hơn E<sub>ư</sub> (U > E<sub>ư</sub>) và dòng lưới tách ra phần ứng + kích từ (I<sub>ư</sub> = I − I<sub>t</sub>).",
    "formulaHtml": "<b>MF:</b> <i>E</i><sub>ư</sub> = <i>U</i> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> + 2Δ<i>U</i><sub>tx</sub>; &nbsp;<i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub> (//)<br><b>ĐC:</b> <i>E</i><sub>ư</sub> = <i>U</i> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> − 2Δ<i>U</i><sub>tx</sub>; &nbsp;<i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t</sub> (//) &nbsp;|&nbsp; Độc lập &amp; Nối tiếp: <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub>",
    "mnemonic": "Quy tắc dấu bất biến: <b>Phát (+) vì E > U</b> (máy phải tạo dư để bù sụt áp), <b>Động (−) vì U > E</b> (lưới phải thắng sức phản điện động)."
  },
  {
    "id": "mdmc_cong_suat",
    "chapterId": "mdmc",
    "title": "Công suất định mức, Giản đồ P<sub>đt</sub>, Tổn hao & Hiệu suất η",
    "scbTag": "SCB Tr.5–6 · Giản đồ năng lượng",
    "drawerTab": "formulas",
    "drawerSection": "mdmc",
    "essence": "<b>P<sub>đm</sub> luôn là công suất ĐẦU RA có ích (P₂)</b>: với Máy phát là công suất điện ở đầu cực (P<sub>đm</sub> = U<sub>đm</sub>·I<sub>đm</sub>); với Động cơ là công suất cơ trên đầu trục (P<sub>đm</sub> = η·U<sub>đm</sub>·I<sub>đm</sub>). Công suất điện từ P<sub>đt</sub> = E<sub>ư</sub>·I<sub>ư</sub> là cầu nối giữa phần điện và phần cơ.",
    "formulaHtml": "<b>MF:</b> <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub></span></span>; &nbsp;<i>P</i><sub>đt</sub> = <i>P</i><sub>2</sub> + Δ<i>P</i><sub>Cu.ư</sub><br><b>ĐC:</b> <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i>·<i>U</i><sub>đm</sub></span></span>; &nbsp;<i>P</i><sub>đt</sub> = <i>P</i><sub>1</sub> − Δ<i>P</i><sub>Cu.ư</sub> − Δ<i>P</i><sub>Cu.t</sub> = <i>P</i><sub>2</sub> + Δ<i>P</i><sub>Fe</sub> + Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub>",
    "mnemonic": "Nhìn công thức I<sub>đm</sub> có <b>η ở mẫu</b> ⇒ chắc chắn là <b>Động cơ</b>; không có η ⇒ là <b>Máy phát</b>. Hiệu suất luôn η = P₂/P₁ = 1 − ΣΔP/P₁."
  },
  {
    "id": "mdmc_pu_dac_tinh",
    "chapterId": "mdmc",
    "title": "Phản ứng phần ứng & Các đường đặc tính MĐMC",
    "scbTag": "SCB · Lý thuyết đặc tính",
    "drawerTab": "formulas",
    "drawerSection": "mdmc",
    "essence": "Dòng phần ứng sinh ra s.t.đ phản ứng phần ứng F<sub>ư</sub> làm méo (ngang trục F<sub>ưq</sub>) và khi dịch chổi than góc β sẽ khử/trợ từ (dọc trục F<sub>ưd</sub>). Các đường đặc tính giữ cố định các biến phụ để khảo sát quan hệ 2 đại lượng chính.",
    "formulaHtml": "<i>A</i> = <span class=\"frac\"><span><i>I</i><sub>ư</sub><i>N</i></span><span>2<i>a</i>·π<i>D</i><sub>ư</sub></span></span> &nbsp;·&nbsp; <i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span><i>Aτ</i></span><span>2</span></span> &nbsp;·&nbsp; <b><i>F</i><sub>ưd</sub> = <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span>·<i>F</i><sub>ưmax</sub></b>, &nbsp;<b><i>F</i><sub>ưq</sub> = (1 − <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span>)·<i>F</i><sub>ưmax</sub></b><br>Đặc tính cơ: <i>n</i> = <span class=\"frac\"><span><i>U</i></span><span><i>C</i><sub>E</sub><i>Φ</i></span></span> − <span class=\"frac\"><span><i>R</i><sub>ư</sub></span><span><i>C</i><sub>E</sub><i>C</i><sub>M</sub><i>Φ</i><sup>2</sup></span></span>·<i>M</i>",
    "mnemonic": "Nhớ nhanh 4 đặc tính MF: <b>Không tải</b> E₀(I<sub>t</sub>) khi I=0; <b>Ngoài</b> U(I) khi I<sub>t</sub>=const; <b>Tải</b> U(I<sub>t</sub>) khi I=const; <b>Điều chỉnh</b> I<sub>t</sub>(I) khi U=const. ĐC: Tốc độ n(I<sub>ư</sub>), Cơ n(M)."
  },
  {
    "id": "mdmc_van_hanh",
    "chapterId": "mdmc",
    "title": "Tự kích, Ghép song song, Mở máy & Điều chỉnh tốc độ MĐMC",
    "scbTag": "SCB · Vận hành MĐMC",
    "drawerTab": "formulas",
    "drawerSection": "mdmc",
    "essence": "Máy phát tự kích cần đủ từ dư + chiều kích từ trợ từ + R<sub>t</sub> < R<sub>th</sub>. Khi mở máy ĐC, lúc n = 0 nên E<sub>ư</sub> = 0 khiến I<sub>mm</sub> = U/R<sub>ư</sub> rất lớn → phải thêm R<sub>f</sub> hoặc giảm áp U. Điều chỉnh tốc độ suy thẳng từ phương trình n = (U − I<sub>ư</sub>·R<sub>ư</sub>)/(C<sub>E</sub>·Φ).",
    "formulaHtml": "<i>n</i> = <span class=\"frac\"><span><i>U</i> − <i>I</i><sub>ư</sub>(<i>R</i><sub>ư</sub> + <i>R</i><sub>f</sub>)</span><span><i>C</i><sub>E</sub><i>Φ</i></span></span> &nbsp;⇒&nbsp; <b>3 cách chỉnh tốc độ:</b> (1) Đổi <i>U</i>, (2) Đổi <i>Φ</i> (qua <i>R</i><sub>kt</sub>), (3) Thêm <i>R</i><sub>f</sub> nối tiếp phần ứng.",
    "mnemonic": "<b>Ghép // MF 1 chiều:</b> chỉ cần <b>cùng điện áp U</b> và <b>đúng cực tính (+ với +, − với −)</b> (không cần tần số/pha như xoay chiều!)."
  },
  {
    "id": "mdmc_tinh_toan",
    "chapterId": "mdmc",
    "title": "Bài tập tính toán Động cơ DC (Song song & Nối tiếp)",
    "scbTag": "SCB · Form 1 MĐMC",
    "drawerTab": "forms",
    "drawerSection": "form_mdmc",
    "essence": "Chỉ cần áp dụng đúng 2 bước của Form 1: xác định dòng phần ứng I<sub>ư</sub> theo kiểu kích từ (song song thì trừ I<sub>t</sub>, nối tiếp thì bằng I<sub>đm</sub>), sau đó trừ sụt áp khỏi U<sub>đm</sub> vì đây là Động cơ (E<sub>ư</sub> < U<sub>đm</sub>).",
    "formulaHtml": "<b>Song song:</b> <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t</sub> → <i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub><br><b>Nối tiếp:</b> <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> → <i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> − <i>I</i><sub>đm</sub>(<i>R</i><sub>ư</sub> + <i>R</i><sub>nt</sub>)",
    "mnemonic": "Động cơ luôn có <b>E<sub>ư</sub> &lt; U<sub>đm</sub></b>! Nếu bấm ra số lớn hơn 220V là bạn đã lộn dấu cộng của Máy phát."
  },
  {
    "id": "mba_co_ban",
    "chapterId": "mba",
    "title": "Tỉ số biến đổi k, Dòng I<sub>đm</sub> (1 pha / 3 pha) & Phương trình điện áp",
    "scbTag": "SCB Tr.10 · Công thức cơ bản MBA",
    "drawerTab": "formulas",
    "drawerSection": "mba",
    "essence": "Tỉ số biến đổi k là tỉ số pha (E₁/E₂ = W₁/W₂ ≈ U<sub>1p</sub>/U<sub>2p</sub>). Sơ cấp nhận năng lượng từ lưới (phương trình mang dấu <b>−E₁</b>), thứ cấp cấp năng lượng ra tải (U₂ = E₂ − sụt áp). Khi tính dòng dây I<sub>đm</sub>, nhớ chia thêm √3 cho MBA 3 pha.",
    "formulaHtml": "1 pha: <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>S</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub></span></span> &nbsp;·&nbsp; 3 pha: <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>S</i><sub>đm</sub></span><span>√3·<i>U</i><sub>đm</sub></span></span><br>Sơ cấp: <b><span class=\"dot\"><i>U</i></span><sub>1</sub> = −<span class=\"dot\"><i>E</i></span><sub>1</sub> + <span class=\"dot\"><i>I</i></span><sub>1</sub>(<i>r</i><sub>1</sub> + j<i>x</i><sub>1</sub>)</b> &nbsp;·&nbsp; Thứ cấp: <b><span class=\"dot\"><i>U</i></span><sub>2</sub> = <span class=\"dot\"><i>E</i></span><sub>2</sub> − <span class=\"dot\"><i>I</i></span><sub>2</sub>(<i>r</i><sub>2</sub> + j<i>x</i><sub>2</sub>)</b>",
    "mnemonic": "Bẫy kinh điển: Sơ cấp có <b>dấu trừ trước <span class=\"dot\">E</span>₁</b> (<span class=\"dot\">U</span>₁ = −<span class=\"dot\">E</span>₁ + <span class=\"dot\">I</span>₁Z₁) vì U₁ cân bằng với sức phản điện động −E₁."
  },
  {
    "id": "mba_to_noi_day",
    "chapterId": "mba",
    "title": "Kiểu đấu Y/Δ, Tổ nối dây 1 pha / 3 pha & Đọc nhãn MBA",
    "scbTag": "SCB Tr.17–18 · Form 3 Tổ nối dây",
    "drawerTab": "forms",
    "drawerSection": "form_tonoiday",
    "essence": "Tổ nối dây cho biết kiểu đấu sơ/thứ cấp và góc lệch pha giữa E<sub>AB</sub> (kim phút 12h) với E<sub>ab</sub> (kim giờ). Tổ nối dây phụ thuộc: chiều quấn dây, cách ký hiệu cực tính đầu dây và kiểu đấu Y/Δ. Lưu ý MBA 3 pha thường dùng tổ 12 và 11; 1 pha chỉ có I/I-12 hoặc I/I-6.",
    "formulaHtml": "Cùng kiểu (Y/Y, Δ/Δ) → <b>Giờ CHẴN</b> (12, 2, 4, 6, 8, 10)<br>Khác kiểu (Y/Δ, Δ/Y) → <b>Giờ LẺ</b> (11, 1, 3, 5, 7, 9)",
    "mnemonic": "<b>\"Sao thì I bằng, Tam giác thì U bằng\"</b>. Chữ <b>0</b> trong Δ/Y<sub>0</sub>-11 là có dây trung tính đưa ra ngoài; số <b>11</b> = E<sub>ab</sub> chậm 330° (sớm 30°) so với E<sub>AB</sub>."
  },
  {
    "id": "mba_thi_nghiem",
    "chapterId": "mba",
    "title": "Thí nghiệm Không tải (P₀) & Ngắn mạch (U<sub>n%</sub>, U<sub>nr%</sub>, U<sub>nx%</sub>)",
    "scbTag": "SCB Tr.11–12 · Không tải & Ngắn mạch",
    "drawerTab": "formulas",
    "drawerSection": "mba",
    "essence": "<b>Không tải</b> (U₁ = U<sub>đm</sub>, hở thứ cấp): dòng I₀ rất nhỏ → tổn hao đồng không đáng kể ⇒ <b>P₀ ≈ ΔP<sub>Fe</sub></b> (tổn hao sắt từ). <b>Ngắn mạch</b> (nối tắt thứ cấp, giảm U<sub>n</sub> nhỏ để I₁ = I<sub>1đm</sub>): từ thông nhỏ → ΔP<sub>Fe</sub> ≈ 0 ⇒ <b>P<sub>n</sub> ≈ ΔP<sub>Cu.đm</sub></b>.",
    "formulaHtml": "<i>u</i><sub>n</sub>% = √(<i>u</i><sub>nr</sub>%<sup>2</sup> + <i>u</i><sub>nx</sub>%<sup>2</sup>) &nbsp;·&nbsp; <i>u</i><sub>nr</sub>% = <span class=\"frac\"><span><i>I</i><sub>1p</sub><i>r</i><sub>n</sub></span><span><i>U</i><sub>1p</sub></span></span>×100% = <b><span class=\"frac\"><span><i>P</i><sub>n</sub></span><span><i>S</i><sub>đm</sub></span></span>×100%</b> &nbsp;·&nbsp; <i>u</i><sub>nx</sub>% = <span class=\"frac\"><span><i>I</i><sub>1p</sub><i>x</i><sub>n</sub></span><span><i>U</i><sub>1p</sub></span></span>×100%",
    "mnemonic": "Ghép nhanh cặp đôi: <b>P₀ ↔ Tổn hao sắt ΔP<sub>Fe</sub></b> (không phụ thuộc tải); <b>P<sub>n</sub> ↔ Tổn hao đồng ΔP<sub>Cu.đm</sub></b> (tỉ lệ β²). Giảm U<sub>n</sub> lúc ngắn mạch để bảo vệ không cháy dây quấn."
  },
  {
    "id": "mba_van_hanh",
    "chapterId": "mba",
    "title": "Độ thay đổi điện áp ΔU%, Tải cảm/dung, Công suất & Hiệu suất η",
    "scbTag": "SCB Tr.12–13 · ΔU% & Hiệu suất",
    "drawerTab": "formulas",
    "drawerSection": "mba",
    "essence": "ΔU% đo mức sụt áp thứ cấp khi mang tải: tải cảm (R–L) làm sụt áp (U₂ < E₂, ΔU% > 0), còn tải dung (R–C) có thể làm nâng áp (U₂ > E₂, ΔU% < 0). Hiệu suất đạt cực đại khi tổn hao không đổi bằng tổn hao biến đổi (P₀ = β²·P<sub>n</sub>).",
    "formulaHtml": "Δ<i>U</i>% = <i>β</i>(<i>u</i><sub>nr</sub>%·cos<i>φ</i><sub>2</sub> ± <i>u</i><sub>nx</sub>%·sin<i>φ</i><sub>2</sub>) &nbsp;·&nbsp; <b><i>β</i><sub>ηmax</sub> = √<span class=\"frac\"><span><i>P</i><sub>0</sub></span><span><i>P</i><sub>n</sub></span></span></b><br><i>η</i>% = (1 − <span class=\"frac\"><span><i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub></span><span><i>βS</i><sub>đm</sub>cos<i>φ</i><sub>2</sub> + <i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub></span></span>)×100%",
    "mnemonic": "Nhớ dấu trong ΔU%: <b>Tải CẢM dấu (+)</b> (sụt áp: U₂ &lt; E₂); <b>Tải DUNG dấu (−)</b> (có thể U₂ &gt; E₂). Luôn kiểm tra P₁ = P₂ + P₀ + β²P<sub>n</sub>."
  },
  {
    "id": "mba_song_song",
    "chapterId": "mba",
    "title": "Ghép các MBA làm việc song song & Phân bố tải theo U<sub>n%</sub>",
    "scbTag": "SCB Tr.13–14 · Form 2 MBA Song song",
    "drawerTab": "forms",
    "drawerSection": "form_mba",
    "essence": "Để ghép song song không sinh dòng cân bằng phá hủy, các MBA cần: (1) Cùng tổ nối dây (<b>TUYỆT ĐỐI</b> bắt buộc!), (2) Cùng tỉ số k (U₁/U₂), (3) Cùng điện áp ngắn mạch u<sub>n%</sub> (sai lệch ≤ 10%). Khi u<sub>n%</sub> khác nhau, hệ số tải β<sub>i</sub> tỉ lệ nghịch với u<sub>ni%</sub>.",
    "formulaHtml": "<span class=\"frac\"><span><i>β</i><sub>1</sub></span><span><i>β</i><sub>2</sub></span></span> = <span class=\"frac\"><span><i>u</i><sub>n2</sub>%</span><span><i>u</i><sub>n1</sub>%</span></span> &nbsp;|&nbsp; <i>a</i> = Σ<span class=\"frac\"><span><i>S</i><sub>đmi</sub></span><span><i>u</i><sub>ni</sub>%</span></span> &nbsp;|&nbsp; <i>S</i><sub>i</sub> = <span class=\"frac\"><span><i>S</i></span><span><i>a</i></span></span>·<span class=\"frac\"><span><i>S</i><sub>đmi</sub></span><span><i>u</i><sub>ni</sub>%</span></span>",
    "mnemonic": "<b>Bẫy siêu hay gặp:</b> Máy có <b>u<sub>n</sub>% NHỎ hơn</b> sẽ mang hệ số tải β <b>LỚN hơn</b> (gánh nặng hơn → quá tải trước)!"
  },
  {
    "id": "mba_tinh_toan",
    "chapterId": "mba",
    "title": "Bài tập tính toán MBA 3 pha (P₁, P₂, η% ở hệ số tải β)",
    "scbTag": "SCB · Form 2 MBA",
    "drawerTab": "forms",
    "drawerSection": "form_mba",
    "essence": "Tính tuần tự 4 dòng theo đúng Form 2: P₂ = β·S<sub>đm</sub>·cosφ₂ → tổng tổn hao ΔP = P₀ + β²·P<sub>n</sub> (đổi W sang kW chia 1000!) → P₁ = P₂ + ΔP → η% = (P₂/P₁)·100%.",
    "formulaHtml": "<i>P</i><sub>2</sub> = <i>β</i>·<i>S</i><sub>đm</sub>·cos<i>φ</i><sub>2</sub> &nbsp;·&nbsp; Δ<i>P</i> = <i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub> &nbsp;·&nbsp; <i>P</i><sub>1</sub> = <i>P</i><sub>2</sub> + Δ<i>P</i> &nbsp;·&nbsp; <i>η</i>% = <span class=\"frac\"><span><i>P</i><sub>2</sub></span><span><i>P</i><sub>1</sub></span></span>×100%",
    "mnemonic": "Đừng quên đổi <b>W → kW (chia 1000)</b> và bình phương hệ số tải <b>β²</b> khi nhân P<sub>n</sub>! Ở β = 0,5 thì tổn hao đồng chỉ còn 0,25·P<sub>n</sub>."
  },
  {
    "id": "dq_phan_loai",
    "chapterId": "dqac",
    "title": "Phân loại dây quấn 1 lớp / 2 lớp, rãnh q & bước dây quấn y",
    "scbTag": "SCB · Dây quấn MĐXC",
    "drawerTab": "formulas",
    "drawerSection": "dqac",
    "essence": "Phân biệt 1 lớp vs 2 lớp dựa vào <b>số cạnh tác dụng trong 1 rãnh</b> (1 lớp = 1 cạnh/rãnh nên tổng phần tử S = Z/2; 2 lớp = 2 cạnh/rãnh nên S = Z). Bước cực τ = Z/(2p); 1 lớp thường quấn đủ bước y = τ, 2 lớp thường rút ngắn y < τ.",
    "formulaHtml": "<i>q</i> = <span class=\"frac\"><span><i>Z</i></span><span>2<i>pm</i></span></span> = <i>b</i> + <span class=\"frac\"><span><i>c</i></span><span><i>d</i></span></span> &nbsp;·&nbsp; 1 lớp: <b><i>S</i> = <span class=\"frac\"><span><i>Z</i></span><span>2</span></span></b>, <i>y</i> = <i>τ</i> &nbsp;·&nbsp; 2 lớp: <b><i>S</i> = <i>Z</i></b>, <i>y</i> = <i>β</i>·<i>τ</i> (<i>y</i> &lt; <i>τ</i>)",
    "mnemonic": "<b>1 lớp → 1 cạnh/rãnh → S = Z/2</b>; <b>2 lớp → 2 cạnh/rãnh → S = Z</b>. Nhớ chữ q = số rãnh của <b>1 pha</b> dưới <b>1 cực</b>."
  },
  {
    "id": "dq_dau_pha",
    "chapterId": "dqac",
    "title": "Góc lệch rãnh α, Khoảng cách pha & Đấu cực thật vs Cực giả",
    "scbTag": "SCB · Đấu dây stator 3 pha",
    "drawerTab": "formulas",
    "drawerSection": "dqac",
    "essence": "Toàn bộ máy có p·360° điện chia cho Z rãnh nên góc lệch giữa 2 rãnh kề nhau α = p·360°/Z = 180°/τ. Các pha của máy 3 pha đặt lệch nhau 120° điện (tức 2τ/3 rãnh), còn dây quấn 1 pha chính–phụ lệch nhau 90° điện.",
    "formulaHtml": "<i>α</i> = <span class=\"frac\"><span>360°·<i>p</i></span><span><i>Z</i></span></span> = <span class=\"frac\"><span>180°</span><span><i>τ</i></span></span> &nbsp;·&nbsp; Cách pha (3 pha): <b>120° điện = <span class=\"frac\"><span>2<i>τ</i></span><span>3</span></span> rãnh</b> &nbsp;·&nbsp; Cực thật: <b><i>n</i> = 2<i>p</i></b> · Cực giả: <b><i>n</i> = <i>p</i></b>",
    "mnemonic": "<b>Cực THẬT n = 2p</b> (mỗi cực 1 nhóm bối → đủ 2p nhóm/pha); <b>Cực GIẢ n = p</b> (một nửa số cực là cực giả cảm ứng)."
  },
  {
    "id": "dq_he_so",
    "chapterId": "dqac",
    "title": "Hệ số dây quấn (k<sub>r</sub>, k<sub>n</sub>, k<sub>dq</sub>), Rút ngắn bước & Xẻ rãnh chéo",
    "scbTag": "SCB · Khử sóng hài bậc cao",
    "drawerTab": "formulas",
    "drawerSection": "dqac",
    "essence": "Vì các bối dây rải đều trên q rãnh và bước có thể rút ngắn β = y/τ < 1, sđđ tổng giảm đi theo hệ số dây quấn k<sub>dq</sub> = k<sub>r</sub>·k<sub>n</sub>. Rút ngắn bước β = 5/6 (giảm 1/6·τ) khử tốt cả hài bậc 5 & 7; còn <b>xẻ rãnh chéo</b> để triệt tiêu sóng điều hòa răng.",
    "formulaHtml": "<i>k</i><sub>r</sub> = <span class=\"frac\"><span>sin(<i>qα</i>/2)</span><span><i>q</i>·sin(<i>α</i>/2)</span></span> &nbsp;·&nbsp; <i>k</i><sub>n</sub> = sin(<i>β</i>·90°) = sin(<span class=\"frac\"><span><i>y</i></span><span><i>τ</i></span></span>·<span class=\"frac\"><span>π</span><span>2</span></span>) &nbsp;·&nbsp; <b><i>k</i><sub>dq</sub> = <i>k</i><sub>r</sub>·<i>k</i><sub>n</sub></b>",
    "mnemonic": "<b>Rút ngắn 1/5 τ (β = 4/5)</b> ⇒ triệt hoàn toàn hài <b>bậc 5</b>; <b>β = 5/6</b> ⇒ giảm mạnh cả <b>bậc 5 và bậc 7</b>; <b>Xẻ rãnh chéo</b> ⇒ triệt <b>sóng điều hòa răng</b>."
  },
  {
    "id": "dq_sdd",
    "chapterId": "dqac",
    "title": "Sức điện động 1 bối dây, 1 nhóm bối & 1 pha dây quấn MĐXC",
    "scbTag": "SCB · S.đ.đ dây quấn AC",
    "drawerTab": "formulas",
    "drawerSection": "dqac",
    "essence": "Sức điện động tăng dần theo 3 cấp: 1 bối dây có W<sub>s</sub> vòng (chỉ nhân k<sub>n</sub>) → 1 nhóm q bối dây (nhân thêm q·k<sub>r</sub> thành k<sub>dq</sub>) → cả 1 pha gồm W vòng (E<sub>pha</sub> = 4,44·f·W·k<sub>dq</sub>·Φ).",
    "formulaHtml": "1 bối: <i>E</i><sub>s</sub> = 4,44·<i>f</i>·<i>W</i><sub>s</sub>·<i>k</i><sub>n</sub>·<i>Φ</i> &nbsp;·&nbsp; 1 nhóm <i>q</i> bối: <i>E</i><sub>q</sub> = 4,44·<i>f</i>·<i>q</i>·<i>W</i><sub>s</sub>·<i>k</i><sub>dq</sub>·<i>Φ</i><br>1 pha: <b><i>E</i> = 4,44·<i>f</i>·<i>W</i>·<i>k</i><sub>dq</sub>·<i>Φ</i></b>",
    "mnemonic": "Cấp bậc hệ số: <b>1 bối → chỉ có k<sub>n</sub></b> (chưa rải); <b>1 nhóm hoặc 1 pha → có đủ k<sub>dq</sub> = k<sub>r</sub>·k<sub>n</sub></b>!"
  },
  {
    "id": "kdb_cau_tao",
    "chapterId": "kdb",
    "title": "Định nghĩa, Cấu tạo, Phân loại & 3 Chế độ làm việc (s)",
    "scbTag": "SCB · Tổng quan KĐB",
    "drawerTab": "formulas",
    "drawerSection": "kdb",
    "essence": "Gọi là \"không đồng bộ\" vì tốc độ rotor n luôn khác tốc độ từ trường quay n₁. Rotor dây quấn phải khép kín mạch ngoài (m₁ = m₂ = 3), còn rotor lồng sóc có số pha m₂ = Z₂/(2p) khác m₁. Giá trị hệ số trượt s quyết định chế độ làm việc của máy.",
    "formulaHtml": "<b>Động cơ:</b> 0 &lt; <i>s</i> &lt; 1 (0 &lt; <i>n</i> &lt; <i>n</i><sub>1</sub>) &nbsp;|&nbsp; <b>Máy phát:</b> <i>s</i> &lt; 0 (<i>n</i> &gt; <i>n</i><sub>1</sub>) &nbsp;|&nbsp; <b>Hãm điện từ:</b> <i>s</i> &gt; 1 (<i>n</i> &lt; 0)",
    "mnemonic": "Nhớ trục số của s: <b>Âm (&lt;0) = Phát</b> (kéo vượt n₁); <b>Giữa (0..1) = Động cơ</b>; <b>Lớn (&gt;1) = Hãm</b> (quay ngược chiều từ trường)."
  },
  {
    "id": "kdb_toc_do_truot",
    "chapterId": "kdb",
    "title": "Tốc độ đồng bộ n₁, Hệ số trượt s, Tần số f₂ & Hệ số biến đổi k<sub>e</sub>, k<sub>i</sub>",
    "scbTag": "SCB Tr.15 · Công thức cơ bản KĐB",
    "drawerTab": "formulas",
    "drawerSection": "kdb",
    "essence": "Từ trường stator quay với tốc độ n₁ = 60f₁/p. Khi rotor quay với tốc độ n, tốc độ cắt tương đối là (n₁ − n) = s·n₁ nên tần số dòng cảm ứng trong rotor chỉ còn f₂ = s·f₁ (khi mở máy s = 1 → f₂ = f₁; lúc chạy định mức s ≈ 2–5% → f₂ chỉ 1–2,5 Hz).",
    "formulaHtml": "<i>n</i><sub>1</sub> = <span class=\"frac\"><span>60<i>f</i><sub>1</sub></span><span><i>p</i></span></span> &nbsp;·&nbsp; <i>s</i> = <span class=\"frac\"><span><i>n</i><sub>1</sub> − <i>n</i></span><span><i>n</i><sub>1</sub></span></span> &nbsp;·&nbsp; <i>f</i><sub>2</sub> = <i>s</i>·<i>f</i><sub>1</sub><br><i>k</i><sub>e</sub> = <span class=\"frac\"><span><i>W</i><sub>1</sub><i>k</i><sub>dq1</sub></span><span><i>W</i><sub>2</sub><i>k</i><sub>dq2</sub></span></span> &nbsp;·&nbsp; <i>k</i><sub>i</sub> = <span class=\"frac\"><span><i>m</i><sub>1</sub><i>W</i><sub>1</sub><i>k</i><sub>dq1</sub></span><span><i>m</i><sub>2</sub><i>W</i><sub>2</sub><i>k</i><sub>dq2</sub></span></span>",
    "mnemonic": "<b>Bẫy số 1:</b> Đề cho <b>2p = 4 ⇒ p = 2</b> (n₁ = 1500 v/ph ở 50Hz), tuyệt đối không thay 4 vào mẫu! Và k<sub>i</sub> khác k<sub>e</sub> ở tỉ số <b>m₁/m₂</b>."
  },
  {
    "id": "kdb_nang_luong",
    "chapterId": "kdb",
    "title": "Giản đồ công suất P₁ → P<sub>đt</sub> → P<sub>cơ</sub> → P₂, Tổn hao & Dòng I<sub>đm</sub>",
    "scbTag": "SCB Tr.16 · Thần chú công suất KĐB",
    "drawerTab": "forms",
    "drawerSection": "form_kdb",
    "essence": "Năng lượng đi một chiều qua 4 trạm: Stator lấy P₁ từ lưới → trừ (ΔP<sub>Cu1</sub> + ΔP<sub>Fe</sub>) qua khe hở thành P<sub>đt</sub> → trừ ΔP<sub>Cu2</sub> (= s·P<sub>đt</sub>) thành P<sub>cơ</sub> (= (1−s)·P<sub>đt</sub>) → trừ (ΔP<sub>cơ</sub> + ΔP<sub>f</sub>) ra đầu trục là P₂ = P<sub>đm</sub>.",
    "formulaHtml": "<i>P</i><sub>1</sub> = √3<i>U</i><sub>đm</sub><i>I</i><sub>đm</sub>cos<i>φ</i> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i></span></span> &nbsp;·&nbsp; <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span>√3<i>U</i><sub>đm</sub>cos<i>φ</i>·<i>η</i></span></span><br><b><i>P</i><sub>đt</sub> = <i>P</i><sub>1</sub> − Δ<i>P</i><sub>Cu1</sub> − Δ<i>P</i><sub>Fe</sub> = <span class=\"frac\"><span>Δ<i>P</i><sub>Cu2</sub></span><span><i>s</i></span></span> = <span class=\"frac\"><span><i>P</i><sub>cơ</sub></span><span>1 − <i>s</i></span></span></b>",
    "mnemonic": "Thần chú SCB: <b>\"Một cục sắt (Cu1+Fe) → điện từ (P<sub>đt</sub>) → bán một củ hai (Cu2) được P<sub>cơ</sub> → bỏ cơ thừa với phụ (cơ+f) được P<sub>đm</sub>\"</b>!"
  },
  {
    "id": "kdb_momen",
    "chapterId": "kdb",
    "title": "Mô-men điện từ M<sub>đt</sub>, Mô-men mở máy M<sub>mm</sub> & Mô-men cực đại M<sub>max</sub>",
    "scbTag": "SCB Tr.16 · Quan hệ M ∝ U₁²",
    "drawerTab": "formulas",
    "drawerSection": "kdb",
    "essence": "Cả 3 mô-men (M<sub>đt</sub>, M<sub>mm</sub>, M<sub>max</sub>) đều <b>tỉ lệ thuận với bình phương điện áp stator U₁²</b>! Do đó giảm áp k lần để mở máy sẽ làm mô-men tụt k² lần. Đặc biệt: M<sub>max</sub> <b>KHÔNG phụ thuộc điện trở rotor r'₂</b>, chỉ độ trượt tới hạn s<sub>th</sub> tỉ lệ với r'₂.",
    "formulaHtml": "<i>M</i><sub>đt</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>1</sub></span></span> = 9,55·<span class=\"frac\"><span><i>P</i><sub>cơ</sub></span><span><i>n</i></span></span> &nbsp;·&nbsp; <i>M</i><sub>mm</sub>, <i>M</i><sub>max</sub>, <i>M</i><sub>đt</sub> <b>∝ <i>U</i><sub>1</sub><sup>2</sup></b> &nbsp;·&nbsp; <i>s</i><sub>th</sub> ≈ <span class=\"frac\"><span><i>r</i>'<sub>2</sub></span><span><i>x</i><sub>1</sub> + <i>x</i>'<sub>2</sub></span></span>",
    "mnemonic": "Nhớ nhanh: <b>M<sub>đt</sub> chia n₁ (với P<sub>đt</sub>)</b> hoặc chia n (với P<sub>cơ</sub>); <b>M<sub>đm</sub> chia n<sub>đm</sub> (với P<sub>đm</sub>)</b>. Giảm áp k = 0,6 → M giảm 0,6² = 0,36 lần!"
  },
  {
    "id": "kdb_nhan_mo_may",
    "chapterId": "kdb",
    "title": "Đọc nhãn Y/Δ, Phương pháp mở máy, Điều chỉnh tốc độ & Dahlander",
    "scbTag": "SCB · Đọc nhãn & Mở máy KĐB",
    "drawerTab": "forms",
    "drawerSection": "form_kdb",
    "essence": "Nhãn ghi <b>U<sub>Y</sub> / U<sub>Δ</sub></b> (số lớn đấu Y, số nhỏ đấu Δ — chính là điện áp định mức 1 pha dây quấn!). Muốn mở máy đổi nối Y → Δ thì khi làm việc bình thường máy BẮT BUỘC phải đấu <b>Δ</b> với lưới. Động cơ <b>Dahlander</b> có 1 bộ dây quấn stator duy nhất đổi cực tỉ số <b>2:1</b>.",
    "formulaHtml": "Lưới 380V: nhãn <b>380/220V (Y/Δ) → đấu Y</b> (không mở máy Y/Δ được!)<br>Nhãn <b>660/380V (Y/Δ) → đấu Δ</b> (mở máy Y/Δ được!)",
    "mnemonic": "Quy tắc vàng đọc nhãn: So <b>U<sub>dây</sub> lưới</b> với nhãn: trùng số lớn → đấu <b>Y</b>; trùng số nhỏ → đấu <b>Δ</b>. Chỉ máy chạy bình thường kiểu <b>Δ</b> mới dùng được khởi động Y–Δ!"
  },
  {
    "id": "kdb_tinh_toan",
    "chapterId": "kdb",
    "title": "Bài tập tính toán Động cơ KĐB 3 pha (n₁, s, f₂, P<sub>đt</sub>, M<sub>đt</sub>, M<sub>mm</sub>')",
    "scbTag": "SCB · Form 4 KĐB",
    "drawerTab": "forms",
    "drawerSection": "form_kdb",
    "essence": "Áp dụng Form 4 KĐB: đọc 2p → p và f₁ từ đề (chú ý u = U<sub>m</sub>·sin(100πt) ⇒ ω = 100π ⇒ f₁ = 50Hz) → tính n₁ → s → f₂ hoặc cộng ngược từ P₂ lên P<sub>đt</sub> theo giản đồ năng lượng.",
    "formulaHtml": "<i>ω</i> = 2π<i>f</i><sub>1</sub> → <i>n</i><sub>1</sub> = <span class=\"frac\"><span>60<i>f</i><sub>1</sub></span><span><i>p</i></span></span> → <i>s</i> = <span class=\"frac\"><span><i>n</i><sub>1</sub> − <i>n</i></span><span><i>n</i><sub>1</sub></span></span> → <i>f</i><sub>2</sub> = <i>s</i>·<i>f</i><sub>1</sub> &nbsp;·&nbsp; Giảm áp <i>k</i>: <b><i>M</i>'<sub>mm</sub> = <i>k</i><sup>2</sup>·<i>M</i><sub>mm</sub></b>",
    "mnemonic": "Mỗi câu tính toán KĐB chỉ mất 20 giây nếu kiểm tra 3 thứ: (1) p = 2p/2, (2) đơn vị W vs kW, (3) bình phương k² cho mô-men."
  },
  {
    "id": "db_cau_tao_pu",
    "chapterId": "db",
    "title": "Cấu tạo Stator/Rotor, Phân loại & Phản ứng phần ứng MĐĐB",
    "scbTag": "SCB Tr.41–42 · Trọng tâm 8–10 câu CK",
    "drawerTab": "forms",
    "drawerSection": "form_db",
    "essence": "Gọi là \"đồng bộ\" vì rotor quay đúng bằng tốc độ từ trường quay n = n₁ = 60f/p (s = 0). Ở máy công suất trung bình/lớn, thiết kế đảo ngược so với MĐMC: <b>Stator = Phần ứng</b> (đứng yên để dễ lấy áp cao/dòng lớn), <b>Rotor = Phần cảm</b> (cấp kích từ DC). Phản ứng phần ứng phụ thuộc cả <b>trị số lẫn tính chất (cosφ) của tải</b>.",
    "formulaHtml": "Stator = <b>Phần ứng (đứng yên)</b> · Rotor = <b>Phần cảm (quay)</b><br>Tải R → ngang trục · Tải L → dọc trục <b>khử từ</b> · Tải C → dọc trục <b>trợ từ</b>",
    "mnemonic": "3 loại theo chức năng: <b>Máy phát ĐB · Động cơ ĐB · Máy bù ĐB</b>. Nhớ đảo ngược với MĐMC: MĐĐB có <b>Stator = Phần ứng, Rotor = Phần cảm</b>!"
  },
  {
    "id": "db_pt_cs",
    "chapterId": "db",
    "title": "Phương trình cân bằng điện áp & Công suất điện từ MF vs ĐC Đồng bộ",
    "scbTag": "SCB Tr.41–42 · Phân biệt MF & ĐC ĐB",
    "drawerTab": "forms",
    "drawerSection": "form_db",
    "essence": "Máy phát đồng bộ cực ẩn không bão hòa phát sức điện động E₀ trừ đi sụt áp đồng bộ jIx<sub>đb</sub> và Ir<sub>ư</sub> ra điện áp đầu cực U. Công suất điện từ P<sub>đt</sub> của <b>Máy phát</b> đứng sau tổn hao cơ/kích từ/phụ (P₁ là cơ vào), còn của <b>Động cơ</b> đứng sau tổn hao đồng/sắt stator (P₁ là điện vào).",
    "formulaHtml": "MF cực ẩn: <b><span class=\"dot\"><i>U</i></span> = <span class=\"dot\"><i>E</i></span><sub>0</sub> − j<span class=\"dot\"><i>I</i></span><i>x</i><sub>đb</sub> − <span class=\"dot\"><i>I</i></span><i>r</i><sub>ư</sub></b><br><i>P</i><sub>đt</sub>(MF) = <i>P</i><sub>1</sub> − (Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>t</sub> + Δ<i>P</i><sub>f</sub>) &nbsp;·&nbsp; <i>P</i><sub>đt</sub>(ĐC) = <i>P</i><sub>1</sub> − (Δ<i>P</i><sub>Cu</sub> + Δ<i>P</i><sub>Fe</sub>)",
    "mnemonic": "Nhớ nhanh P<sub>đt</sub>: <b>Máy phát nhận CƠ</b> nên trừ phần cơ/kích từ trước (ΔP<sub>cơ</sub> + ΔP<sub>t</sub> + ΔP<sub>f</sub>); <b>Động cơ nhận ĐIỆN</b> nên trừ điện stator trước (ΔP<sub>Cu</sub> + ΔP<sub>Fe</sub>)!"
  },
  {
    "id": "db_hoa_dieu_chinh",
    "chapterId": "db",
    "title": "Hòa đồng bộ, Điều chỉnh P / Q & Mở máy Động cơ Đồng bộ",
    "scbTag": "SCB Tr.41–42 · Chắc chắn có trong đề CK",
    "drawerTab": "forms",
    "drawerSection": "form_db",
    "essence": "Hòa song song MF đồng bộ vào lưới cần đủ 4 điều kiện (áp, tần số, thứ tự pha, trùng pha). Khi đã nối lưới công suất vô cùng lớn (U, f = const): muốn đổi <b>P</b> thì đổi <b>công suất cơ</b> trên trục tuốc bin; muốn đổi <b>Q</b> (cả MF lẫn ĐC) thì đổi <b>dòng kích thích I<sub>t</sub></b>.",
    "formulaHtml": "<b>Chỉnh <i>P</i></b> ↔ Công suất cơ <i>P</i><sub>cơ</sub> &nbsp;|&nbsp; <b>Chỉnh <i>Q</i></b> ↔ Dòng kích thích <i>I</i><sub>t</sub><br><b>3 cách mở máy ĐC ĐB:</b> Không đồng bộ (phổ biến) · Hòa đồng bộ · Biến tần",
    "mnemonic": "<b>Cặp vàng ăn điểm tuyệt đối:</b> <b>P đi với Cơ</b> (mở van nước/hơi), <b>Q đi với Kích từ I<sub>t</sub></b>. Hòa không cần so sánh áp/tần/pha = <b>Tự đồng bộ</b>!"
  }
];

window.SCB_FORMULAS = [
  {
    "id": "mdmc",
    "title": "Chương 1 · Máy Điện Một Chiều (MĐMC)",
    "badge": "SCB K23 Tr.4–9",
    "items": [
      {
        "name": "Sức điện động, Mô-men & Công suất điện từ",
        "eq": "<i>E</i><sub>ư</sub> = <i>C</i><sub>E</sub><i>Φn</i> &nbsp;(<i>C</i><sub>E</sub> = <span class=\"frac\"><span><i>pN</i></span><span>60<i>a</i></span></span>) &nbsp;·&nbsp; <i>M</i><sub>đt</sub> = <i>C</i><sub>M</sub><i>ΦI</i><sub>ư</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i></span></span> &nbsp;(<i>C</i><sub>M</sub> = <span class=\"frac\"><span><i>pN</i></span><span>2π<i>a</i></span></span>)",
        "note": "Đính chính SCB Tr.4: Sách gốc in nhầm C<sub>M</sub> = pN/60a; công thức vật lý đúng là C<sub>M</sub> = pN/(2πa) ≈ 9,55·C<sub>E</sub>. P<sub>đt</sub> = E<sub>ư</sub>·I<sub>ư</sub> = M<sub>đt</sub>·ω."
      },
      {
        "name": "Số đôi mạch nhánh song song (a)",
        "eq": "Xếp đơn: <i>a</i> = <i>p</i> &nbsp;|&nbsp; Xếp phức tạp: <i>a</i> = <i>m</i>·<i>p</i> &nbsp;|&nbsp; Sóng đơn: <i>a</i> = 1 &nbsp;|&nbsp; Sóng phức tạp: <i>a</i> = <i>m</i>",
        "note": "Mẹo: Sóng không có p, Xếp luôn có p. Quy ước: 1 hp = 746 W."
      },
      {
        "name": "Bảng so sánh Máy Phát (MF) vs Động Cơ (ĐC)",
        "eq": "<b>MF:</b> <i>P</i><sub>đm</sub> = <i>U</i><sub>đm</sub>×<i>I</i><sub>đm</sub> &nbsp;·&nbsp; <i>E</i><sub>ư</sub> = <i>U</i> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> &nbsp;·&nbsp; <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub> (//)<br><b>ĐC:</b> <i>P</i><sub>đm</sub> = <i>η</i>·<i>U</i><sub>đm</sub>×<i>I</i><sub>đm</sub> &nbsp;·&nbsp; <i>E</i><sub>ư</sub> = <i>U</i> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> &nbsp;·&nbsp; <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t</sub> (//)",
        "note": "Tổng tổn hao ΣΔP = P<sub>1</sub> − P<sub>2</sub>. Với MF: P<sub>1</sub> = P<sub>cơ</sub> = P<sub>đm</sub>/η; với ĐC: P<sub>1</sub> = U<sub>đm</sub>·I<sub>đm</sub> = P<sub>đm</sub>/η."
      },
      {
        "name": "Mở máy & Điều chỉnh tốc độ Động cơ DC",
        "eq": "<i>I</i><sub>mm</sub> = <span class=\"frac\"><span><i>U</i></span><span><i>R</i><sub>ư</sub></span></span> &nbsp;·&nbsp; <i>R</i><sub>f</sub> = <span class=\"frac\"><span><i>U</i></span><span><i>k</i>·<i>I</i><sub>đm</sub></span></span> − <i>R</i><sub>ư</sub> &nbsp;·&nbsp; <span class=\"frac\"><span><i>n</i><sub>2</sub></span><span><i>n</i><sub>1</sub></span></span> = <span class=\"frac\"><span><i>E</i><sub>ư2</sub></span><span><i>E</i><sub>ư1</sub></span></span>·<span class=\"frac\"><span><i>Φ</i><sub>1</sub></span><span><i>Φ</i><sub>2</sub></span></span>",
        "note": "Hệ số từ thông khi thiếu thông số hình học: KΦ<sub>đm</sub> = E<sub>ư</sub> / ω = 9,55·E<sub>ư</sub> / n<sub>đm</sub>."
      },
      {
        "name": "Phản ứng phần ứng & Cấp cách điện",
        "eq": "<i>A</i> = <span class=\"frac\"><span><i>I</i><sub>ư</sub><i>N</i></span><span>2<i>a</i>·π<i>D</i><sub>ư</sub></span></span> &nbsp;·&nbsp; <i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span><i>Aτ</i></span><span>2</span></span> &nbsp;·&nbsp; <i>F</i><sub>ưd</sub> = <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span><i>F</i><sub>ưmax</sub> &nbsp;·&nbsp; <i>F</i><sub>ưq</sub> = (1 − <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span>)<i>F</i><sub>ưmax</sub>",
        "note": "7 cấp cách điện tăng dần: Y (90°) – A (105°) – E (120°) – B (130°) – F (155°) – H (180°) – C (>180°)."
      }
    ]
  },
  {
    "id": "mba",
    "title": "Chương 2 · Máy Biến Áp (MBA)",
    "badge": "SCB K23 Tr.10–14",
    "items": [
      {
        "name": "Thần chú Sao (Y) vs Tam giác (Δ) & Công suất định mức",
        "eq": "Đấu Y: <i>I</i><sub>d</sub> = <i>I</i><sub>p</sub>, &nbsp;<i>U</i><sub>d</sub> = √3·<i>U</i><sub>p</sub> &nbsp;|&nbsp; Đấu Δ: <i>U</i><sub>d</sub> = <i>U</i><sub>p</sub>, &nbsp;<i>I</i><sub>d</sub> = √3·<i>I</i><sub>p</sub><br><i>S</i><sub>đm</sub> = √3·<i>U</i><sub>1d</sub><i>I</i><sub>1d</sub> = √3·<i>U</i><sub>2d</sub><i>I</i><sub>2d</sub> (3 pha) &nbsp;|&nbsp; <i>S</i><sub>đm</sub> = <i>U</i><sub>1</sub><i>I</i><sub>1</sub> (1 pha)",
        "note": "SCB: \"Đấu hình sao thì I bằng, còn đấu hình tam giác thì U bằng\". Từ thông Φ<sub>m</sub> = B<sub>m</sub>·S (đổi cm² → m² nhân 10⁻⁴); W₁ = U<sub>1p</sub> / (4,44·f·Φ<sub>m</sub>)."
      },
      {
        "name": "Thí nghiệm Không tải (P₀) & Ngắn mạch (P<sub>n</sub>) — tính theo 1 PHA",
        "eq": "<i>z</i><sub>0</sub> = <span class=\"frac\"><span><i>U</i><sub>1p</sub></span><span><i>I</i><sub>0p</sub></span></span>, &nbsp;<i>r</i><sub>0</sub> = <span class=\"frac\"><span><i>P</i><sub>0</sub></span><span>3<i>I</i><sub>0p</sub><sup>2</sup></span></span>, &nbsp;<i>x</i><sub>0</sub> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>r</i><sub>0</sub><sup>2</sup>)<br><i>z</i><sub>n</sub> = <span class=\"frac\"><span><i>U</i><sub>1np</sub></span><span><i>I</i><sub>1p</sub></span></span>, &nbsp;<i>r</i><sub>n</sub> = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span>3<i>I</i><sub>1p</sub><sup>2</sup></span></span>, &nbsp;<i>x</i><sub>n</sub> = √(<i>z</i><sub>n</sub><sup>2</sup> − <i>r</i><sub>n</sub><sup>2</sup>)",
        "note": "Đính chính SCB Tr.11: Bảng ngắn mạch in nhầm chữ r₀ thay vì r<sub>n</sub>; đúng là r<sub>n</sub> = P<sub>n</sub> / (3·I<sub>1p</sub>²). P₀ ≈ ΔP<sub>Fe</sub>; P<sub>n</sub> ≈ ΔP<sub>Cu.đm</sub>."
      },
      {
        "name": "Điện áp ngắn mạch %, ΔU% & Hiệu suất η",
        "eq": "<i>u</i><sub>nr</sub>% = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span><i>S</i><sub>đm</sub></span></span>×100% = <span class=\"frac\"><span><i>P</i><sub>n</sub>(W)</span><span>10·<i>S</i><sub>đm</sub>(kVA)</span></span> &nbsp;·&nbsp; <i>u</i><sub>nx</sub>% = √(<i>u</i><sub>n</sub>%<sup>2</sup> − <i>u</i><sub>nr</sub>%<sup>2</sup>)<br>Δ<i>U</i>% = <i>β</i>(<i>u</i><sub>nr</sub>%cos<i>φ</i><sub>2</sub> ± <i>u</i><sub>nx</sub>%sin<i>φ</i><sub>2</sub>) &nbsp;·&nbsp; <i>β</i><sub>ηmax</sub> = √<span class=\"frac\"><span><i>P</i><sub>0</sub></span><span><i>P</i><sub>n</sub></span></span>",
        "note": "ΔU%: dấu (+) cho tải cảm (U₂ < E₂), dấu (−) cho tải dung (U₂ > E₂). P₁ = P₂ + P₀ + β²P<sub>n</sub>."
      },
      {
        "name": "Nhiều MBA làm việc song song (Dạng tủ CK)",
        "eq": "<i>a</i> = Σ<span class=\"frac\"><span><i>S</i><sub>đmi</sub></span><span><i>u</i><sub>ni</sub>%</span></span> &nbsp;·&nbsp; <i>S</i><sub>i</sub> = <span class=\"frac\"><span><i>S</i></span><span><i>a</i></span></span>·<span class=\"frac\"><span><i>S</i><sub>đmi</sub></span><span><i>u</i><sub>ni</sub>%</span></span> &nbsp;·&nbsp; <i>S</i><sub>max</sub> = <i>β</i><sub>max</sub>·<i>u</i><sub>n,min</sub>%·<i>a</i>",
        "note": "Máy có u<sub>n%</sub> NHỎ nhất có β<sub>i</sub> LỚN nhất → chạm giới hạn trước! Cho phép quá tải p% thì β<sub>max</sub> = 1 + p/100."
      }
    ]
  },
  {
    "id": "dqac",
    "title": "Chương 3 · Dây Quấn Máy Điện Xoay Chiều",
    "badge": "SCB · Bỏ sức từ động",
    "items": [
      {
        "name": "Thông số rãnh, bước cực & góc lệch điện",
        "eq": "<i>τ</i> = <span class=\"frac\"><span><i>Z</i></span><span>2<i>p</i></span></span> &nbsp;·&nbsp; <i>q</i> = <span class=\"frac\"><span><i>Z</i></span><span>2<i>pm</i></span></span> &nbsp;·&nbsp; <i>α</i> = <span class=\"frac\"><span>360°·<i>p</i></span><span><i>Z</i></span></span> = <span class=\"frac\"><span>180°</span><span><i>τ</i></span></span>",
        "note": "Số phần tử: 1 lớp S = Z/2 (y = τ); 2 lớp S = Z (y < τ). Khoảng cách 2 pha máy 3 pha = 120° điện = 2τ/3 rãnh; máy 1 pha = 90° điện."
      },
      {
        "name": "Cực thật vs Cực giả & Hệ số dây quấn",
        "eq": "Cực thật: <i>n</i> = 2<i>p</i> &nbsp;|&nbsp; Cực giả: <i>n</i> = <i>p</i><br><i>k</i><sub>r</sub> = <span class=\"frac\"><span>sin(<i>qα</i>/2)</span><span><i>q</i>·sin(<i>α</i>/2)</span></span> &nbsp;·&nbsp; <i>k</i><sub>n</sub> = sin(<i>β</i>·90°) &nbsp;·&nbsp; <i>k</i><sub>dq</sub> = <i>k</i><sub>r</sub>·<i>k</i><sub>n</sub>",
        "note": "Rút ngắn β = 4/5 (giảm 1/5·τ) → triệt hài bậc 5; β = 5/6 → giảm cả bậc 5 & 7. Xẻ rãnh chéo → triệt sóng điều hòa răng."
      },
      {
        "name": "Sức điện động cơ bản dây quấn AC",
        "eq": "1 bối: <i>E</i><sub>s</sub> = 4,44·<i>f</i>·<i>W</i><sub>s</sub>·<i>k</i><sub>n</sub>·<i>Φ</i> &nbsp;|&nbsp; 1 nhóm: <i>E</i><sub>q</sub> = <i>q</i>·<i>k</i><sub>r</sub>·<i>E</i><sub>s</sub> &nbsp;|&nbsp; 1 pha: <i>E</i> = 4,44·<i>f</i>·<i>W</i>·<i>k</i><sub>dq</sub>·<i>Φ</i>",
        "note": "Ghi nhớ: 1 bối chỉ nhân k<sub>n</sub>; từ 1 nhóm bối trở lên nhân đầy đủ k<sub>dq</sub> = k<sub>r</sub>·k<sub>n</sub>."
      }
    ]
  },
  {
    "id": "kdb",
    "title": "Chương 4 · Máy Điện Không Đồng Bộ (KĐB)",
    "badge": "SCB K23 Tr.15–16",
    "items": [
      {
        "name": "Tốc độ đồng bộ, Hệ số trượt & Tần số rôto",
        "eq": "<i>n</i><sub>1</sub> = <span class=\"frac\"><span>60<i>f</i><sub>1</sub></span><span><i>p</i></span></span> &nbsp;·&nbsp; <i>s</i> = <span class=\"frac\"><span><i>n</i><sub>1</sub> − <i>n</i></span><span><i>n</i><sub>1</sub></span></span> &nbsp;·&nbsp; <i>f</i><sub>2</sub> = <i>s</i>·<i>f</i><sub>1</sub>",
        "note": "Động cơ: 0 < s < 1; Máy phát: s < 0; Hãm: s > 1. Luôn lấy p = (2p)/2!"
      },
      {
        "name": "Giản đồ công suất & Hệ số trượt theo công suất",
        "eq": "<i>P</i><sub>1</sub> →[−Δ<i>P</i><sub>Cu1</sub>, −Δ<i>P</i><sub>Fe</sub>]→ <i>P</i><sub>đt</sub> →[−Δ<i>P</i><sub>Cu2</sub>]→ <i>P</i><sub>cơ</sub> →[−Δ<i>P</i><sub>cơ</sub>, −Δ<i>P</i><sub>f</sub>]→ <i>P</i><sub>2</sub><br>Δ<i>P</i><sub>Cu2</sub> = <i>s</i>·<i>P</i><sub>đt</sub> &nbsp;·&nbsp; <i>P</i><sub>cơ</sub> = (1 − <i>s</i>)·<i>P</i><sub>đt</sub> &nbsp;·&nbsp; <i>P</i><sub>1</sub> = √3<i>U</i><sub>1d</sub><i>I</i><sub>1d</sub>cos<i>φ</i> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i></span></span>",
        "note": "Thần chú SCB: \"Một cục sắt điện từ bán một củ hai thì được P<sub>cơ</sub>, bỏ cơ thừa với phụ được P<sub>đm</sub>\". Đính chính SCB Tr.16: ΔP<sub>Cu1</sub> = 3·R₁·I<sub>1p</sub>² (chú ý I<sub>1p</sub> theo đấu Y/Δ)."
      },
      {
        "name": "Mô-men, Điện trở phụ rôto & Công thức Kloss",
        "eq": "<i>M</i><sub>đt</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>1</sub></span></span> = 9,55·<span class=\"frac\"><span><i>P</i><sub>cơ</sub></span><span><i>n</i></span></span> &nbsp;·&nbsp; <i>M</i><sub>đm</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span><br><i>M</i> ∝ <i>U</i><sub>1</sub><sup>2</sup> &nbsp;·&nbsp; <i>r</i>'<sub>f</sub> = <i>r</i>'<sub>2</sub>(<span class=\"frac\"><span><i>s</i><sub>2</sub></span><span><i>s</i><sub>1</sub></span></span> − 1) &nbsp;·&nbsp; <span class=\"frac\"><span><i>M</i></span><span><i>M</i><sub>max</sub></span></span> = <span class=\"frac\"><span>2</span><span><i>s</i>/<i>s</i><sub>th</sub> + <i>s</i><sub>th</sub>/<i>s</i></span></span>",
        "note": "M<sub>max</sub> KHÔNG phụ thuộc r'₂, chỉ tỉ lệ U₁². Thêm r'<sub>f</sub> vào rôto dây quấn giúp tăng s<sub>th</sub> và tăng M<sub>mm</sub> mà giữ nguyên M<sub>max</sub>."
      }
    ]
  },
  {
    "id": "db",
    "title": "Chương 5 · Máy Điện Đồng Bộ (Trọng tâm CK)",
    "badge": "SCB Tr.41–42 · ~8–10 câu CK",
    "items": [
      {
        "name": "Cấu tạo & Phân loại",
        "eq": "<i>n</i> = <i>n</i><sub>1</sub> = <span class=\"frac\"><span>60<i>f</i></span><span><i>p</i></span></span> (<i>s</i> = 0) &nbsp;|&nbsp; Stator = Phần ứng · Rotor = Phần cảm",
        "note": "Cực ẩn: khe hở đều, tốc độ cao (2p = 2, 4, tuốc bin hơi). Cực lồi: khe hở không đều (x<sub>d</sub> > x<sub>q</sub>), tốc độ thấp (thủy điện)."
      },
      {
        "name": "Phương trình điện áp & Công suất điện từ",
        "eq": "MF cực ẩn: <span class=\"dot\"><i>U</i></span> = <span class=\"dot\"><i>E</i></span><sub>0</sub> − j<span class=\"dot\"><i>I</i></span><i>x</i><sub>đb</sub> − <span class=\"dot\"><i>I</i></span><i>r</i><sub>ư</sub><br><i>P</i><sub>đt</sub>(MF) = <i>P</i><sub>1</sub> − (Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>t</sub> + Δ<i>P</i><sub>f</sub>) &nbsp;|&nbsp; <i>P</i><sub>đt</sub>(ĐC) = <i>P</i><sub>1</sub> − (Δ<i>P</i><sub>Cu</sub> + Δ<i>P</i><sub>Fe</sub>)",
        "note": "Phản ứng phần ứng phụ thuộc trị số & tính chất tải: R (ngang trục), L (dọc trục khử từ), C (dọc trục trợ từ)."
      },
      {
        "name": "Hòa đồng bộ & Điều chỉnh công suất P, Q",
        "eq": "4 ĐK hòa //: <i>U</i><sub>F</sub> = <i>U</i><sub>L</sub> · <i>f</i><sub>F</sub> = <i>f</i><sub>L</sub> · Cùng thứ tự pha · Trùng pha (Δ<i>φ</i> = 0)<br>Chỉnh <i>P</i> ↔ Công suất cơ <i>P</i><sub>cơ</sub> &nbsp;|&nbsp; Chỉnh <i>Q</i> (MF &amp; ĐC) ↔ Dòng kích thích <i>I</i><sub>t</sub>",
        "note": "Hòa chính xác: bộ ánh sáng / điện từ. Tự đồng bộ: không cần so sánh áp, tần, pha. Mở máy ĐC ĐB: không đồng bộ, hòa đồng bộ, biến tần."
      }
    ]
  }
];

window.SCB_FORMS = [
  {
    "id": "form_mdmc",
    "title": "Form 1 · Giải nhanh Quan hệ điện từ MĐMC",
    "badge": "5 bước chuẩn Form SCB",
    "steps": [
      "<b>Bước 1 — Đọc loại máy:</b> Chốt ngay là <b>Máy phát (MF)</b> hay <b>Động cơ (ĐC)</b> để chọn bộ dấu (+) hay (−) và công thức I<sub>đm</sub>.",
      "<b>Bước 2 — Tính I<sub>đm</sub> & phân nhánh kích từ:</b> MF dùng I<sub>đm</sub> = P<sub>đm</sub>/U<sub>đm</sub>; ĐC dùng I<sub>đm</sub> = P<sub>đm</sub>/(ηU<sub>đm</sub>). Nếu kích từ // thì I<sub>t</sub> = U/R<sub>t</sub> rồi tính I<sub>ư</sub> = I<sub>đm</sub> ± I<sub>t</sub>.",
      "<b>Bước 3 — Tính sức điện động E<sub>ư</sub>:</b> MF: E<sub>ư</sub> = U + I<sub>ư</sub>R<sub>ư</sub> (+ 2ΔU<sub>tx</sub>); ĐC: E<sub>ư</sub> = U − I<sub>ư</sub>R<sub>ư</sub> (− 2ΔU<sub>tx</sub>). Nếu có cuộn nối tiếp thì cộng thêm R<sub>nt</sub> vào ngoặc.",
      "<b>Bước 4 — Tính P<sub>đt</sub>, M<sub>đt</sub>, M<sub>đm</sub>:</b> P<sub>đt</sub> = E<sub>ư</sub>I<sub>ư</sub>; M<sub>đt</sub> = 9,55·P<sub>đt</sub>/n<sub>đm</sub>; M<sub>đm</sub> = 9,55·P<sub>đm</sub>/n<sub>đm</sub>.",
      "<b>Bước 5 — Mở máy / Tốc độ (nếu hỏi):</b> I<sub>mm</sub> = U/R<sub>ư</sub>; R<sub>f</sub> = U/(k·I<sub>đm</sub>) − R<sub>ư</sub>; kiểm tra hợp lý 0 < η < 1 và E<sub>ư</sub> so với U."
    ]
  },
  {
    "id": "form_mba",
    "title": "Form 2 · MBA tính toán & 3 MBA song song",
    "badge": "Dạng tủ cuối kỳ SCB",
    "steps": [
      "<b>Bước 1 — Đọc kiểu đấu & quy về 1 PHA:</b> Sao thì I<sub>p</sub> = I<sub>d</sub>, U<sub>p</sub> = U<sub>d</sub>/√3; Tam giác thì U<sub>p</sub> = U<sub>d</sub>, I<sub>p</sub> = I<sub>d</sub>/√3.",
      "<b>Bước 2 — Tính thông số ngắn mạch %:</b> u<sub>nr</sub>% = (P<sub>n</sub>/S<sub>đm</sub>)·100%, suy ra u<sub>nx</sub>% = √(u<sub>n</sub>%² − u<sub>nr</sub>%²).",
      "<b>Bước 3 — Tính ΔU% và η% ở hệ số tải β:</b> P<sub>2</sub> = β·S<sub>đm</sub>·cosφ<sub>2</sub>; ΔP = P<sub>0</sub> + β²·P<sub>n</sub> (đổi cùng kW!); P<sub>1</sub> = P<sub>2</sub> + ΔP → η% = (P<sub>2</sub>/P<sub>1</sub>)·100%.",
      "<b>Bước 4 — Nếu là bài ghép song song N máy:</b> Tính hằng số a = Σ(S<sub>đmi</sub>/u<sub>ni</sub>%). Tải từng máy S<sub>i</sub> = (S/a)·(S<sub>đmi</sub>/u<sub>ni</sub>%).",
      "<b>Bước 5 — Tìm S<sub>max</sub> không quá tải (hoặc quá tải p%):</b> Chọn máy có <b>u<sub>n</sub>% nhỏ nhất</b> → S<sub>max</sub> = β<sub>cho phép</sub>·u<sub>n,min</sub>%·a."
    ]
  },
  {
    "id": "form_tonoiday",
    "title": "Form 3 · Xác định Tổ nối dây MBA 3 pha",
    "badge": "SCB Tr.17–18 · 3 Form cứng",
    "steps": [
      "<b>Bước 1 — Chốt chẵn/lẻ ngay lập tức:</b> Cùng kiểu đấu (Y/Y, Δ/Δ) → giờ <b>CHẴN</b> (12, 2, 4, 6, 8, 10). Khác kiểu (Y/Δ, Δ/Y) → giờ <b>LẺ</b> (11, 1, 3, 5, 7, 9).",
      "<b>Bước 2 — Dựng tam giác sơ cấp:</b> Luôn vẽ mũi tên <span class=\"dot\">E</span><sub>AB</sub> (từ B đến A) hướng lên <b>12 giờ</b>. Kiểm tra xem cuộn sơ cấp đấu Y, Δ thuận (A–Z, B–X, C–Y) hay Δ ngược (A–Y, B–Z, C–X).",
      "<b>Bước 3 — Chiếu sang thứ cấp theo cùng trụ:</b> Cuộn thứ cấp trên cùng trụ với sơ cấp sẽ <b>cùng chiều</b> nếu cực tính thuận (A–X // a–x), hoặc <b>ngược chiều 180°</b> nếu đảo cực tính (A–X // x–a).",
      "<b>Bước 4 — Nối vectơ & đọc kim giờ:</b> Đọc góc quay từ <span class=\"dot\">E</span><sub>AB</sub> (12h) theo <b>chiều kim đồng hồ</b> đến <span class=\"dot\">E</span><sub>ab</sub>: mỗi 30° = 1 giờ.",
      "<b>Bước 5 — Kiểm tra dây trung tính:</b> Có dây trung tính đưa ra ngoài thì ghi thêm chỉ số 0 (ví dụ Δ/Y<sub>0</sub>−11 hoặc Y/Y<sub>0</sub>−12)."
    ]
  },
  {
    "id": "form_kdb",
    "title": "Form 4 · Giải nhanh Động cơ KĐB 3 pha",
    "badge": "Chuỗi năng lượng SCB",
    "steps": [
      "<b>Bước 1 — Đọc nhãn & chọn cách đấu:</b> So U<sub>dây lưới</sub> với nhãn U<sub>Y</sub>/U<sub>Δ</sub> (trùng số lớn đấu Y; trùng số nhỏ đấu Δ). Chỉ đấu Δ mới khởi động Y–Δ được.",
      "<b>Bước 2 — Tốc độ & trượt:</b> Lấy p = (2p)/2 → n<sub>1</sub> = 60f<sub>1</sub>/p → s = (n<sub>1</sub> − n)/n<sub>1</sub> → f<sub>2</sub> = s·f<sub>1</sub>. (Kiểm tra 0 < s < 1!).",
      "<b>Bước 3 — Leo chuỗi công suất:</b> P<sub>1</sub> = P<sub>đm</sub>/η = √3U<sub>1d</sub>I<sub>1d</sub>cosφ; đi từ trên xuống: P<sub>đt</sub> = P<sub>1</sub> − ΔP<sub>Cu1</sub> − ΔP<sub>Fe</sub>; hoặc đi ngược từ dưới lên: P<sub>đt</sub> = P<sub>2</sub> + ΔP<sub>cơ</sub> + ΔP<sub>f</sub> + ΔP<sub>Cu2</sub>.",
      "<b>Bước 4 — Liên hệ trượt & Mô-men:</b> ΔP<sub>Cu2</sub> = s·P<sub>đt</sub>, P<sub>cơ</sub> = (1−s)·P<sub>đt</sub>; M<sub>đt</sub> = 9,55·P<sub>đt</sub>/n<sub>1</sub>; M<sub>đm</sub> = 9,55·P<sub>đm</sub>/n<sub>đm</sub>.",
      "<b>Bước 5 — Mở máy / Điện trở phụ:</b> Giảm áp k lần ⇒ I'<sub>mm</sub> = k·I<sub>mm</sub> nhưng <b>M'<sub>mm</sub> = k²·M<sub>mm</sub></b>. Rôto dây quấn: r'<sub>f</sub> = r'<sub>2</sub>(s<sub>2</sub>/s<sub>1</sub> − 1)."
    ]
  },
  {
    "id": "form_db",
    "title": "Form 5 · Khoanh nhanh Trắc nghiệm Đồng bộ & Dây quấn AC",
    "badge": "Chiến thuật ăn trọn 4đ TN",
    "steps": [
      "<b>Đồng bộ — Phân biệt P vs Q:</b> Đề hỏi chỉnh <b>P</b> → chọn <b>công suất cơ trên trục</b>; hỏi chỉnh <b>Q</b> (dù là MF hay ĐC) → chọn <b>dòng kích thích I<sub>t</sub></b>.",
      "<b>Đồng bộ — Phân biệt Stator / Rotor:</b> Máy công suất TB–lớn: <b>Stator = Phần ứng (đứng yên)</b>; <b>Rotor = Phần cảm (quay)</b>.",
      "<b>Đồng bộ — Hòa song song:</b> Chính xác = 4 điều kiện (áp, tần, thứ tự pha, trùng pha — KHÔNG cần cùng công suất hay tốc độ quay!). Tự đồng bộ = không so sánh áp/tần/pha.",
      "<b>Dây quấn AC — Bộ 3 công thức nhớ cứng:</b> q = Z/(2pm), α = 360°p/Z, k<sub>dq</sub> = k<sub>r</sub>·k<sub>n</sub>. Cực thật n = 2p, cực giả n = p.",
      "<b>Dây quấn AC — Triệt sóng hài:</b> Xẻ rãnh chéo → khử sóng điều hòa răng; rút ngắn bước β = 5/6 → giảm cả bậc 5 & 7; rút 1/5·τ → triệt bậc 5."
    ]
  }
];

window.SCB_TRAPS = [
  {
    "title": "Nhầm dấu E<sub>ư</sub> giữa Máy phát và Động cơ DC",
    "desc": "Máy phát: E<sub>ư</sub> = U + I<sub>ư</sub>R<sub>ư</sub> (E > U) và I<sub>ư</sub> = I + I<sub>t</sub>. Động cơ: E<sub>ư</sub> = U − I<sub>ư</sub>R<sub>ư</sub> (E < U) và I<sub>ư</sub> = I − I<sub>t</sub>."
  },
  {
    "title": "Thay nhầm 2p vào công thức n₁ = 60f/p",
    "desc": "Đề thường ghi số cực từ 2p = 4 hoặc 2p = 6. Phải chia đôi lấy p = 2 (n₁ = 1500 v/ph) hoặc p = 3 (n₁ = 1000 v/ph)!"
  },
  {
    "title": "Quên bình phương hệ số giảm áp k² khi tính mô-men KĐB",
    "desc": "Khi giảm điện áp stator xuống k·U<sub>đm</sub>, dòng mở máy giảm k lần nhưng mô-men mở máy & mô-men cực đại giảm <b>k²</b> lần (k = 0,6 → M giảm còn 0,36 lần)."
  },
  {
    "title": "Lỗi đánh máy trong SCB K23 (C<sub>M</sub> và r<sub>n</sub>)",
    "desc": "SCB gốc in nhầm C<sub>M</sub> = pN/60a (đúng là <b>pN/(2πa)</b>) và r<sub>0</sub> ở bảng ngắn mạch (đúng là <b>r<sub>n</sub> = P<sub>n</sub>/(3I<sub>1p</sub>²)</b>)."
  },
  {
    "title": "Nhầm máy u<sub>n%</sub> lớn vs nhỏ khi ghép MBA song song",
    "desc": "Hệ số tải β<sub>i</sub> tỉ lệ <b>nghịch</b> với u<sub>ni</sub>%. Máy có u<sub>n</sub>% <b>nhỏ hơn</b> sẽ chịu tải nặng hơn và quá tải trước!"
  },
  {
    "title": "Quên dấu trừ ở phương trình điện áp sơ cấp MBA",
    "desc": "Sơ cấp MBA đúng là <b><span class=\"dot\">U</span><sub>1</sub> = −<span class=\"dot\">E</span><sub>1</sub> + <span class=\"dot\">I</span><sub>1</sub>(r<sub>1</sub> + jx<sub>1</sub>)</b>; thứ cấp là <span class=\"dot\">U</span><sub>2</sub> = <span class=\"dot\">E</span><sub>2</sub> − <span class=\"dot\">I</span><sub>2</sub>(r<sub>2</sub> + jx<sub>2</sub>)."
  },
  {
    "title": "Nhầm tải dung (U₂ > E₂) với tải cảm (U₂ < E₂) ở MBA",
    "desc": "Tải cảm (R–L): ΔU% > 0 nên U<sub>2</sub> &lt; E<sub>2</sub>. Tải dung (R–C): dấu (−) trong ΔU% nên có thể U<sub>2</sub> &gt; E<sub>2</sub>."
  },
  {
    "title": "Quên đổi W sang kW hoặc quên β² trong P₁ MBA",
    "desc": "ΔP = P<sub>0</sub> + <b>β²</b>·P<sub>n</sub>. Nếu P<sub>2</sub> tính theo kW thì phải chia ΔP cho 1000 trước khi cộng!"
  },
  {
    "title": "Nhầm đấu Y/Δ trên nhãn ĐC KĐB khi mở máy Y–Δ",
    "desc": "Lưới 380V mà nhãn ghi 380/220V (Y/Δ) → chạy bình thường đã phải đấu Y nên <b>KHÔNG</b> mở máy Y–Δ được! Phải nhãn 660/380V (chạy bình thường Δ) mới mở máy Y–Δ được."
  },
  {
    "title": "Nhầm điều chỉnh P và Q của Máy phát Đồng bộ",
    "desc": "Nối lưới công suất vô cùng lớn: chỉnh <b>P</b> = đổi <b>công suất cơ</b> trên trục; chỉnh <b>Q</b> = đổi <b>dòng kích thích I<sub>t</sub></b>. Không bao giờ đảo ngược!"
  },
  {
    "title": "Nhầm P<sub>đt</sub> giữa Máy phát ĐB và Động cơ ĐB",
    "desc": "MF Đồng bộ: P<sub>đt</sub> = P<sub>1</sub> − (ΔP<sub>cơ</sub> + ΔP<sub>t</sub> + ΔP<sub>f</sub>). ĐC Đồng bộ: P<sub>đt</sub> = P<sub>1</sub> − (ΔP<sub>Cu</sub> + ΔP<sub>Fe</sub>)."
  },
  {
    "title": "Nhầm đấu cực thật (2p) với cực giả (p) & 1 lớp vs 2 lớp",
    "desc": "Cực thật: n = 2p nhóm bối/pha; Cực giả: n = p nhóm bối/pha. Dây quấn 1 lớp S = Z/2; 2 lớp S = Z."
  }
];

window.QUESTION_META = {
  "rd51kd:1": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Nhớ 4 công thức a: Xếp đơn a=p, Xếp phức tạp a=mp, Sóng đơn a=1, Sóng phức tạp a=m.",
    "hint": "Phân biệt họ dây quấn xếp (số đôi mạch nhánh phụ thuộc số đôi cực p) với họ dây quấn sóng (không phụ thuộc p), và nhớ bậc ghép đơn m = 1."
  },
  "rd51kd:2": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Động cơ 1 pha có 2 cuộn (chính–phụ) đặt lệch 90° điện (khác 3 pha lệch 120° điện).",
    "hint": "Để hai dòng điện lệch pha thời gian tạo được từ trường quay trong động cơ 1 pha, hai cuộn dây chính và phụ cần đặt vuông góc nhau về không gian điện."
  },
  "rd51kd:3": {
    "topicId": "mba_tinh_toan",
    "isCalc": true,
    "inRealExam": true,
    "tip": "Nhớ bình phương β² = 0,25 cho P<sub>n</sub> và đổi 802 W = 0,802 kW → P₁ = 27,802 kW, η = 97,12%.",
    "hint": "Tính theo 4 bước: P₂ = β·S<sub>đm</sub>·cosφ₂ → ΔP = P₀ + β²·P<sub>n</sub> (nhớ đổi W sang kW và bình phương β!) → P₁ = P₂ + ΔP → η% = (P₂/P₁)·100%."
  },
  "rd51kd:4": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Nối lưới vô cùng lớn: Chỉnh P → đổi công suất cơ trên trục; Chỉnh Q → đổi kích thích I<sub>t</sub>.",
    "hint": "Phân biệt rõ 2 kênh điều chỉnh khi nối lưới vô cùng lớn (U, f = const): điều chỉnh công suất tác dụng P tác động vào động cơ sơ cấp, còn điều chỉnh Q tác động vào kích từ."
  },
  "rd51kd:5": {
    "topicId": "mdmc_tinh_toan",
    "isCalc": true,
    "inRealExam": true,
    "tip": "Động cơ kích từ nối tiếp: I<sub>ư</sub> = I<sub>nt</sub> = I<sub>đm</sub> và E<sub>ư</sub> < U<sub>đm</sub> (lấy dấu trừ!).",
    "hint": "Đây là động cơ kích từ nối tiếp nên dòng qua phần ứng và cuộn kích từ bằng I<sub>đm</sub>; nhớ quy tắc dấu động cơ (U > E<sub>ư</sub>) và cộng đủ cả R<sub>ư</sub> lẫn R<sub>nt</sub>."
  },
  "rd51kd:6": {
    "topicId": "kdb_toc_do_truot",
    "isCalc": false,
    "inRealExam": true,
    "tip": "n₁ = 60f₁/p (đơn vị vòng/phút) — luôn nhớ p là số ĐÔI cực, không phải số cực 2p.",
    "hint": "Từ trường quay stator quay nhanh khi tần số lưới f₁ tăng và chậm đi khi số đôi cực p tăng; chú ý đổi từ vòng/giây sang vòng/phút (nhân 60)."
  },
  "rd51kd:7": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "P₂ là công suất tác dụng đầu ra thứ cấp: P₂ = √3·U<sub>2</sub>I<sub>2</sub>cosφ₂ (3 pha) = β·S<sub>đm</sub>·cosφ₂.",
    "hint": "MBA là máy điện tĩnh nên không có tổn hao cơ; công suất ra P₂ bằng công suất vào P₁ trừ đi tổn hao đồng ở hai cuộn dây và tổn hao sắt lõi thép."
  },
  "rd51kd:8": {
    "topicId": "kdb_toc_do_truot",
    "isCalc": false,
    "inRealExam": true,
    "tip": "k<sub>e</sub> là tỉ số sức điện động 1 pha (không có m₁/m₂): k<sub>e</sub> = (W₁·k<sub>dq1</sub>)/(W₂·k<sub>dq2</sub>).",
    "hint": "Hệ số biến đổi sức điện động là tỉ số E₁/E₂ của từng pha — chỉ gồm số vòng dây và hệ số dây quấn, KHÔNG chứa số pha m₁, m₂ như hệ số dòng điện."
  },
  "rd51kd:9": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Hiệu suất luôn là tỉ số đầu ra/đầu vào: η% = (P₂/P₁)·100 = (1 − ΣΔP/P₁)·100.",
    "hint": "Nhớ định nghĩa hiệu suất luôn là tỉ số công suất có ích đầu ra trên công suất đầu vào (nhỏ hơn 100%), đồng thời kiểm tra dạng khai triển theo tổng tổn hao ΣΔP."
  },
  "rd51kd:10": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Kích từ độc lập có mạch kích từ tách riêng nên dòng phần ứng đúng bằng dòng tải: I<sub>ư</sub> = I.",
    "hint": "Với kiểu kích thích độc lập, cuộn kích từ dùng nguồn DC riêng biệt nên không rẽ nhánh chung với mạch phần ứng và tải."
  },
  "rd51kd:11": {
    "topicId": "mdmc_van_hanh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Nhìn phương trình n = (U − I<sub>ư</sub>(R<sub>ư</sub>+R<sub>f</sub>))/(C<sub>E</sub>Φ) thấy ngay 3 biến điều chỉnh: U, Φ và R<sub>f</sub>.",
    "hint": "Viết phương trình tốc độ n = [U − I<sub>ư</sub>(R<sub>ư</sub> + R<sub>f</sub>)] / (C<sub>e</sub>·Φ) rồi liệt kê tất cả các đại lượng có thể chủ động thay đổi trong biểu thức này."
  },
  "rd51kd:12": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Góc điện toàn máy là 360°·p chia cho Z rãnh ⇒ α = 360°p/Z = 180°/τ (rad: 2πp/Z).",
    "hint": "Toàn bộ chu vi stator có p đôi cực (tổng p·360° điện) chia đều cho Z rãnh, hoặc mỗi bước cực τ rãnh ứng với 180° điện."
  },
  "rd51kd:13": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Đặc tính TẢI khảo sát U = f(I<sub>t</sub>) khi giữ I = const, n = const (khác đặc tính ngoài U(I) khi I<sub>t</sub> = const).",
    "hint": "Phân biệt 4 đặc tính MF một chiều dựa trên hai biến giữ không đổi: không tải (I=0), ngoài (I<sub>t</sub>=const), tải (I=const), điều chỉnh (U=const)."
  },
  "rd51kd:14": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": true,
    "tip": "P₁ = P<sub>đt</sub> + ΔP<sub>Cu1</sub> + ΔP<sub>Fe</sub> = P₂ + ΣΔP (công suất đầu vào luôn lớn nhất trong chuỗi năng lượng).",
    "hint": "Dựa vào giản đồ năng lượng ĐC KĐB: đi từ lưới P₁ qua tổn hao stator (Δp<sub>cu1</sub>, Δp<sub>fe</sub>) sẽ đến P<sub>đt</sub>, rồi qua tổn hao rotor, cơ và phụ mới tới P₂."
  },
  "rd51kd:15": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": true,
    "tip": "k<sub>r</sub> thể hiện sụt giảm do rải dây trên q rãnh: k<sub>r</sub> = E<sub>q</sub>/(q·E<sub>s</sub>) = sin(qα/2)/(q·sin(α/2)).",
    "hint": "Hệ số quấn rải k<sub>r</sub> so sánh sđđ tổng hình học E<sub>q</sub> với tổng đại số q·E<sub>s</sub> của một nhóm bối; tránh nhầm với tích k<sub>r</sub>·k<sub>n</sub> là hệ số dây quấn."
  },
  "rd51kd:16": {
    "topicId": "db_cau_tao_pu",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Đảo ngược với MĐMC: ở MĐĐB công suất TB–lớn, Rotor là Phần cảm (quay), Stator là Phần ứng (đứng yên).",
    "hint": "Ở máy điện đồng bộ công suất lớn, phần nào chịu điện áp cao và dòng lớn sẽ được bố trí đứng yên (stator), còn phần quay chỉ mang dòng kích từ DC nhỏ."
  },
  "rd51kd:17": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Chọn β = y/τ = 5/6 (≈ 0,833, trong khoảng 0,8–0,83) giúp giảm mạnh đồng thời cả hài bậc 5 và bậc 7.",
    "hint": "Tính hệ số bước ngắn k<sub>n</sub>ν = sin(ν·β·π/2) để tìm giá trị β triệt hài bậc 5 (k<sub>n5</sub> = 0) và hài bậc 7 (k<sub>n7</sub> = 0), rồi chọn giá trị trung gian hợp lý nhất."
  },
  "rd51kd:18": {
    "topicId": "kdb_tinh_toan",
    "isCalc": true,
    "inRealExam": true,
    "tip": "ω = 100π → f₁ = 50Hz; 2p = 4 → p = 2 → n₁ = 1500 → s = 0,1 → f₂ = s·f₁ = 5 Hz.",
    "hint": "Giải tuần tự: rút f₁ từ ω = 2πf₁ và p từ 2p → tính tốc độ đồng bộ n₁ = 60f₁/p → tính hệ số trượt s = (n₁ − n)/n₁ → suy ra f₂ = s·f₁."
  },
  "rd51kd:19": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Dây quấn 1 lớp tập trung đơn giản (q = 1) luôn quấn đủ bước: y = τ.",
    "hint": "Với dây quấn 1 lớp tập trung đơn giản, mỗi rãnh chỉ có 1 cạnh tác dụng và các bối dây có độ rộng chuẩn theo đúng một bước cực."
  },
  "rd51kd:20": {
    "topicId": "kdb_momen",
    "isCalc": false,
    "inRealExam": true,
    "tip": "M<sub>đt</sub> = P<sub>đt</sub>/ω₁ (tỉ lệ thuận với U₁²); cả dạng chính xác có σ₁ và gần đúng σ₁ ≈ 1 đều đúng.",
    "hint": "Biểu thức mô-men điện từ M<sub>đt</sub> phải chứa biến hệ số trượt s dưới dạng r₂'/s (khác với mô-men mở máy khi thay s = 1); để ý thêm sự xuất hiện của hệ số σ₁ trong mạch hình L."
  },
  "wczd3t:1": {
    "topicId": "mdmc_dai_cuong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Câu thần chú: \"Yêu Anh Em Biết Phải Hỏi Cưới\" → Y(90) < A(105) < E(120) < B(130) < F(155) < H(180) < C(>180°C).",
    "hint": "Nhớ chuỗi 7 cấp cách điện tăng dần từ 90°C đến trên 180°C theo câu mẹo 7 chữ cái quen thuộc (bắt đầu bằng Y và kết thúc bằng C)."
  },
  "wczd3t:2": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Đặc tính TẢI: U = f(I<sub>t</sub>) khi giữ I = const và n = const.",
    "hint": "Đặc tính tải khảo sát sự biến thiên điện áp đầu cực U theo dòng kích từ I<sub>t</sub> khi giữ cố định dòng tải I và tốc độ n."
  },
  "wczd3t:3": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Máy phát: P<sub>đm</sub> = P₂ = U<sub>đm</sub>·I<sub>đm</sub> (công suất điện ra) ⇒ I<sub>đm</sub> = P<sub>đm</sub>/U<sub>đm</sub> (không có η ở mẫu).",
    "hint": "Xác định P<sub>đm</sub> của máy phát là công suất điện đầu ra hay công suất cơ đầu trục, từ đó biết có cần chia thêm hiệu suất η<sub>đm</sub> ở mẫu hay không."
  },
  "wczd3t:4": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Hiệu suất η% = (P₂/P₁)·100 = (1 − ΣΔP/P₁)·100.",
    "hint": "Nhớ hai cách viết tương đương của hiệu suất theo định nghĩa P₂/P₁ và theo tổng tổn hao ΣΔP chia cho công suất đầu vào."
  },
  "wczd3t:5": {
    "topicId": "mdmc_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Ghép // MF 1 chiều chỉ cần 2 điều kiện: cùng điện áp U và đấu đúng cực tính (+ với +, − với −).",
    "hint": "Máy phát một chiều không có tần số, pha hay tổ nối dây; hãy nghĩ xem cần điều kiện gì về điện áp và dấu cực tính để không gây ngắn mạch khi đóng song song."
  },
  "wczd3t:6": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đặc tính ĐIỀU CHỈNH: I<sub>t</sub> = f(I) khi giữ U = const, n = const (muốn giữ U không đổi khi tải tăng thì phải tăng I<sub>t</sub>).",
    "hint": "Đặc tính điều chỉnh trả lời câu hỏi: muốn giữ điện áp đầu cực U không đổi khi tải thay đổi thì phải điều chỉnh dòng kích từ như thế nào?"
  },
  "wczd3t:7": {
    "topicId": "mdmc_dai_cuong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Stator MĐMC gồm: cực từ chính, cực từ phụ, gông từ (vỏ từ), cơ cấu chổi than, nắp máy (vành góp nằm trên Rotor!).",
    "hint": "Ở máy điện một chiều, Stator là phần cảm đứng yên (tạo từ trường kích từ), còn dây quấn phần ứng và cổ góp nằm ở Rotor."
  },
  "wczd3t:8": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Kích từ độc lập có nguồn kích từ riêng nên I<sub>ư</sub> = I<sub>đm</sub> cho cả MF lẫn ĐC.",
    "hint": "Trong động cơ kích thích độc lập, mạch kích từ nhận điện từ một nguồn riêng nên không chung dòng với nguồn cấp vào phần ứng."
  },
  "wczd3t:9": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MF độc lập: P<sub>đt</sub> = P₂ + ΔP<sub>Cu.ư</sub> = P₁ − (ΔP<sub>Fe</sub> + ΔP<sub>cơ</sub> + ΔP<sub>f</sub>) (không dính ΔP<sub>t</sub> vì nguồn kích từ riêng).",
    "hint": "Lần theo giản đồ công suất máy phát DC kích từ độc lập: từ công suất cơ đầu vào P₁ trừ các tổn hao cơ, sắt, phụ sẽ tới P<sub>đt</sub> (trước khi trừ tổn hao đồng phần ứng)."
  },
  "wczd3t:10": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": false,
    "tip": "ĐC song song: P<sub>đt</sub> = P₁ − ΔP<sub>Cu.ư</sub> − ΔP<sub>Cu.t</sub> = P₂ + ΔP<sub>Fe</sub> + ΔP<sub>cơ</sub> + ΔP<sub>f</sub>.",
    "hint": "Ở động cơ DC kích từ song song, công suất điện vào P₁ tách ra cấp tổn hao đồng phần ứng và tổn hao đồng kích từ trước khi biến thành công suất điện từ P<sub>đt</sub>."
  },
  "wczd3t:11": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Sóng đơn luôn chỉ có 1 đôi mạch nhánh song song: a = 1 (không phụ thuộc số đôi cực p).",
    "hint": "Họ dây quấn sóng có số đôi mạch nhánh song song chỉ phụ thuộc bậc ghép m, hoàn toàn độc lập với số đôi cực p."
  },
  "wczd3t:12": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "E<sub>ư</sub> = C<sub>E</sub>·Φ·n = (pN / 60a)·Φ·n (tỉ lệ thuận với tốc độ n và từ thông Φ).",
    "hint": "Sức điện động phần ứng cảm ứng trong dây dẫn chuyển động cắt từ trường phải tỉ lệ thuận với từ thông khe hở Φ<sub>δ</sub> và tốc độ quay n."
  },
  "wczd3t:13": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Dịch chổi than khoảng β làm xuất hiện thành phần dọc trục khử/trợ từ: F<sub>ưd</sub> = (2β/τ)·F<sub>ưmax</sub> = β·A.",
    "hint": "Khi dịch chổi than một đoạn b khỏi đường trung tính hình học, sức từ động phần ứng tách thành thành phần dọc trục (tỉ lệ với 2b) và ngang trục (tỉ lệ với phần còn lại của bước cực τ)."
  },
  "wczd3t:14": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "M<sub>đt</sub> = C<sub>M</sub>·Φ·I<sub>ư</sub> = (pN / 2πa)·Φ·I<sub>ư</sub> (phụ thuộc từ thông Φ và dòng phần ứng I<sub>ư</sub>).",
    "hint": "Mô-men điện từ sinh ra do tương tác giữa từ trường khe hở Φ<sub>δ</sub> và dòng điện chạy trong dây quấn phần ứng I<sub>ư</sub>."
  },
  "wczd3t:15": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Thành phần ngang trục giảm từ F<sub>ưmax</sub> xuống còn: F<sub>ưq</sub> = (1 − 2β/τ)·F<sub>ưmax</sub> (khi β = 0 thì F<sub>ưq</sub> = F<sub>ưmax</sub>).",
    "hint": "Tổng phần chu vi dưới một bước cực τ gồm đoạn 2b gây phản ứng dọc trục và đoạn còn lại (τ − 2b) gây phản ứng ngang trục."
  },
  "wczd3t:16": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Nhớ đính chính SCB Tr.4: C<sub>M</sub> = pN / (2πa) (còn C<sub>E</sub> = pN / 60a).",
    "hint": "Phân biệt mẫu số của hai hằng số máy: C<sub>e</sub> liên hệ với tốc độ vòng/phút (nên có 60a), còn C<sub>M</sub> liên hệ với tốc độ góc rad/s (nên có 2πa)."
  },
  "wczd3t:17": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Chiều từ thông (đường sức từ do dòng điện sinh ra) dùng quy tắc vặn nút chai / nắm bàn tay phải.",
    "hint": "Phân biệt 3 quy tắc chiều cơ bản: bàn tay phải (sđđ cảm ứng), bàn tay trái (lực/mô-men điện từ) và vặn nút chai / nắm tay phải (từ thông)."
  },
  "wczd3t:18": {
    "topicId": "mdmc_tinh_toan",
    "isCalc": true,
    "inRealExam": false,
    "tip": "ĐC song song: I<sub>ư</sub> = I<sub>đm</sub> − I<sub>t</sub> = 14,8 − 4,8 = 10 A → E<sub>ư</sub> = 220 − 10×1,5 = 205 V.",
    "hint": "Động cơ kích từ song song chia dòng lưới vào hai nhánh (I<sub>đm</sub> = I<sub>ư</sub> + I<sub>t</sub>) để tìm I<sub>ư</sub> trước; sau đó áp dụng phương trình điện áp động cơ (E<sub>ư</sub> < U<sub>đm</sub>)."
  },
  "wczd3t:19": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Lực điện từ / mô-men điện từ luôn dùng quy tắc BÀN TAY TRÁI (trong MF, M<sub>đt</sub> là mô-men hãm ngược chiều quay).",
    "hint": "Mô-men điện từ xuất phát từ lực điện từ tác dụng lên thanh dẫn mang dòng điện đặt trong từ trường — áp dụng quy tắc xác định chiều lực."
  },
  "wczd3t:20": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Sóng phức tạp cấp m: a = m (không có p; còn xếp phức tạp mới là a = m·p).",
    "hint": "Với họ dây quấn sóng phức tạp ghép m dây quấn sóng đơn song song, số đôi mạch nhánh chỉ phụ thuộc bậc ghép m."
  },
  "wczd3t:21": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Chiều s.đ.đ cảm ứng trong thanh dẫn chuyển động trong từ trường dùng quy tắc BÀN TAY PHẢI.",
    "hint": "Thanh dẫn chuyển động cắt đường sức từ tạo ra sức điện động cảm ứng — nhớ quy tắc 'Phải Phát' để chọn đúng bàn tay."
  },
  "wczd3t:22": {
    "topicId": "mdmc_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "3 phương pháp mở máy ĐC DC: mở máy trực tiếp (máy nhỏ), nối điện trở phụ R<sub>f</sub> vào phần ứng, hoặc giảm điện áp đặt vào phần ứng.",
    "hint": "Lúc mở máy n = 0 nên E<sub>ư</sub> = 0, dòng mở máy I<sub>mm</sub> = U / (R<sub>ư</sub> + R<sub>f</sub>) rất lớn; hãy nghĩ các biện pháp làm giảm tử số U hoặc tăng mẫu số R."
  },
  "wczd3t:23": {
    "topicId": "mdmc_tinh_toan",
    "isCalc": true,
    "inRealExam": true,
    "tip": "ĐC nối tiếp: I<sub>ư</sub> = I<sub>đm</sub> = 14,8 A → E<sub>ư</sub> = 220 − 14,8×(1 + 0,7) = 194,84 V.",
    "hint": "Với động cơ kích từ nối tiếp, cùng một dòng I<sub>đm</sub> đi qua cả phần ứng R<sub>ư</sub> và cuộn kích từ R<sub>nt</sub>; lấy U<sub>đm</sub> trừ tổng sụt áp trên hai điện trở."
  },
  "wczd3t:24": {
    "topicId": "mdmc_van_hanh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "3 cách chỉnh tốc độ ĐC DC: thay đổi U đặt vào phần ứng, thay đổi Φ (kích từ), thêm R<sub>f</sub> vào mạch phần ứng.",
    "hint": "Nhìn vào công thức tốc độ n = [U − I<sub>ư</sub>(R<sub>ư</sub> + R<sub>f</sub>)] / (C<sub>e</sub>·Φ) để xác định đúng 3 thông số có thể điều chỉnh."
  },
  "wczd3t:25": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Xếp đơn (m = 1): a = p (số đôi mạch nhánh song song bằng đúng số đôi cực từ).",
    "hint": "Họ dây quấn xếp có số đôi mạch nhánh tỉ lệ thuận với số đôi cực p và bậc ghép m; ở dây quấn đơn thì m = 1."
  },
  "wczd3t:26": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đặc tính tốc độ n = f(I<sub>ư</sub>): n = U/(C<sub>E</sub>Φ) − (R<sub>ư</sub>/(C<sub>E</sub>Φ))·I<sub>ư</sub> (rút trực tiếp từ E<sub>ư</sub> = U − I<sub>ư</sub>R<sub>ư</sub>).",
    "hint": "Phân biệt đặc tính tốc độ n = f(I<sub>ư</sub>) với đặc tính cơ n = f(M): chỉ biểu thức theo M mới xuất hiện Φ² và C<sub>M</sub> ở mẫu số."
  },
  "wczd3t:27": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Từ thông dưới 1 cực = từ cảm trung bình × diện tích cực từ: Φ = B<sub>δtb</sub> · τ · l<sub>δ</sub>.",
    "hint": "Từ thông tổng do cực từ chính sinh ra gồm hai phần: từ thông hữu ích qua khe hở Φ₀ và từ thông tản Φ<sub>σ</sub> (tỉ số tổng trên chính là hệ số từ tản σ<sub>t</sub>)."
  },
  "wczd3t:28": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Công suất điện từ là tích sức điện động và dòng phần ứng: P<sub>đt</sub> = E<sub>ư</sub> · I<sub>ư</sub> = M<sub>đt</sub> · ω.",
    "hint": "Công suất điện từ là cầu nối năng lượng trong khe hở không khí, viết được cả theo đại lượng điện (sđđ và dòng phần ứng) lẫn đại lượng cơ (mô-men và tốc độ góc)."
  },
  "wczd3t:29": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Động cơ: P<sub>đm</sub> = P₂ = η·U<sub>đm</sub>·I<sub>đm</sub> (công suất cơ đầu trục) ⇒ I<sub>đm</sub> = P<sub>đm</sub> / (η·U<sub>đm</sub>).",
    "hint": "Với động cơ, P<sub>đm</sub> là công suất cơ trên đầu trục P₂ nên phải chia hiệu suất η<sub>đm</sub> trước khi chia cho điện áp định mức U<sub>đm</sub>."
  },
  "wczd3t:30": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Động cơ nhận U từ lưới thắng sức phản điện động E<sub>ư</sub>: U = E<sub>ư</sub> + I<sub>ư</sub>R<sub>ư</sub> + 2ΔU<sub>tx</sub> ⇔ E<sub>ư</sub> = U − I<sub>ư</sub>R<sub>ư</sub> − 2ΔU<sub>tx</sub>.",
    "hint": "Nhớ dấu ở chế độ động cơ: điện áp lưới đặt vào phải lớn hơn sức phản điện động E<sub>ư</sub> để thắng sụt áp trên điện trở phần ứng."
  },
  "wczd3t:31": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Máy phát tạo E<sub>ư</sub> lớn hơn U để bù sụt áp nội: E<sub>ư</sub> = U + I<sub>ư</sub>R<sub>ư</sub> + 2ΔU<sub>tx</sub>.",
    "hint": "Nhớ dấu ở chế độ máy phát: sức điện động phát ra E<sub>ư</sub> phải lớn hơn điện áp đầu cực U vì bị tổn hao một phần trên điện trở phần ứng."
  },
  "wczd3t:32": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "M<sub>đm</sub> = P<sub>đm</sub> / ω<sub>đm</sub> = 9,55 · P<sub>đm</sub> / n<sub>đm</sub> (dùng P<sub>đm</sub> và n<sub>đm</sub>).",
    "hint": "Từ M = P / ω với ω = 2πn / 60, quy đổi hằng số 60 / (2π) để đối chiếu cả hai dạng viết theo ω và theo n."
  },
  "wczd3t:33": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MF kích từ song song phải phát dòng cho cả tải I và cuộn kích từ I<sub>t</sub> ⇒ I<sub>ư</sub> = I + I<sub>t</sub>.",
    "hint": "Ở máy phát kích thích song song, phần ứng là nguồn phát nên dòng phần ứng phải đủ lớn để cấp đồng thời cho cả tải và cuộn kích từ."
  },
  "wczd3t:34": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Phụ tải đường A = tổng dòng phần ứng phân bố trên chu vi ngoài phần ứng: A = (I<sub>ư</sub>·N) / (2a·πD<sub>ư</sub>).",
    "hint": "Phụ tải đường A là tổng dòng điện (A) trên một đơn vị chiều dài chu vi phần ứng πD; chú ý dòng trong mỗi thanh dẫn là i<sub>ư</sub> = I<sub>ư</sub> / (2a)."
  },
  "wczd3t:35": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MF kích từ nối tiếp mắc nối tiếp 1 vòng duy nhất ⇒ I<sub>ư</sub> = I<sub>ktnt</sub> = I.",
    "hint": "Trong mạch mắc nối tiếp (phần ứng – cuộn kích từ – tải), dòng điện qua tất cả các phần tử có quan hệ như thế nào?"
  },
  "wczd3t:36": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đặc tính KHÔNG TẢI: E₀ = f(I<sub>t</sub>) khi hở mạch tải (I = 0) và n = n<sub>đm</sub> = const (có dạng đường từ hóa).",
    "hint": "Khi không tải (dòng tải bằng 0), điện áp đầu cực U₀ bằng đúng sức điện động E₀ và phụ thuộc vào dòng kích từ khi quay ở tốc độ không đổi."
  },
  "wczd3t:37": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "M<sub>đt</sub> = P<sub>đt</sub> / ω = 9,55 · P<sub>đt</sub> / n (cẩn thận phân biệt P<sub>đt</sub> với P<sub>đm</sub>!).",
    "hint": "Mô-men điện từ có thể viết trực tiếp theo hệ số C<sub>M</sub>, từ thông Φ, dòng I<sub>ư</sub> hoặc suy ra từ công suất điện từ P<sub>đt</sub> = E<sub>ư</sub>·I<sub>ư</sub> chia cho tốc độ góc ω."
  },
  "wczd3t:38": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Tổng tổn hao gồm 5 thành phần: ΣΔP = ΔP<sub>Cu.ư</sub> + ΔP<sub>Cu.t</sub> + ΔP<sub>Fe</sub> + ΔP<sub>cơ</sub> + ΔP<sub>f</sub>.",
    "hint": "Đếm đủ 5 nhóm tổn hao trong động cơ DC: đồng kích từ, đồng phần ứng (kể cả tiếp xúc chổi than), sắt từ lõi thép, cơ khí và tổn hao phụ."
  },
  "wczd3t:39": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đặc tính CƠ n = f(M): thay I<sub>ư</sub> = M/(C<sub>M</sub>Φ) vào đặc tính tốc độ ⇒ n = U/(C<sub>E</sub>Φ) − [R<sub>ư</sub>/(C<sub>E</sub>·C<sub>M</sub>·Φ²)]·M.",
    "hint": "Xuất phát từ đặc tính tốc độ n(I<sub>ư</sub>) rồi thay I<sub>ư</sub> = M / (C<sub>M</sub>·Φ) để rút ra biểu thức n = f(M); để ý lũy thừa của Φ ở mẫu số."
  },
  "wczd3t:40": {
    "topicId": "mdmc_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đủ 3 điều kiện tự kích MF song song: (1) có từ dư, (2) nối kích từ trợ từ với từ dư, (3) R<sub>t</sub> < R<sub>th</sub> (n > n<sub>th</sub>).",
    "hint": "Để điện áp tự mồi tăng dần lên ổn định, máy phát tự kích cần đủ 4 yếu tố: từ dư, chiều nối dây kích từ, giới hạn điện trở mạch kích từ và tốc độ quay."
  },
  "wczd3t:41": {
    "topicId": "mdmc_sdd_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "C<sub>E</sub> = pN / (60a) (mẫu 60a do tốc độ n tính bằng vòng/phút).",
    "hint": "Trong công thức E<sub>ư</sub> = C<sub>e</sub>·Φ·n với n tính bằng vòng/phút, mẫu số của C<sub>e</sub> phải có thừa số 60 (tránh nhầm sang 2π của C<sub>M</sub>)."
  },
  "wczd3t:42": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "ĐC song song nhận dòng lưới I chia thành 2 nhánh I<sub>ư</sub> và I<sub>t</sub> ⇒ I<sub>ư</sub> = I − I<sub>t</sub>.",
    "hint": "Ở động cơ kích thích song song, dòng tổng I<sub>đm</sub> từ lưới đi vào nút chung rồi chia ra hai nhánh là phần ứng và kích từ."
  },
  "wczd3t:43": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đặc tính NGOÀI: U = f(I) khi giữ I<sub>t</sub> = const (hoặc R<sub>t</sub> = const) và n = const.",
    "hint": "Đặc tính ngoài thể hiện độ sụt điện áp đầu cực U khi dòng tải I thay đổi trong lúc giữ nguyên tốc độ và dòng kích từ."
  },
  "wczd3t:44": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "ĐC kích từ nối tiếp mắc 1 mạch nối tiếp duy nhất ⇒ I<sub>ư</sub> = I<sub>ktnt</sub> = I.",
    "hint": "Vì cuộn kích từ mắc nối tiếp với phần ứng nên chỉ có duy nhất một nhánh mạch dòng điện chạy qua cả nguồn, phần ứng và kích từ."
  },
  "wczd3t:45": {
    "topicId": "mdmc_kich_tu",
    "isCalc": false,
    "inRealExam": true,
    "tip": "MF kích từ độc lập có mạch kích từ tách rời nguồn ngoài ⇒ I<sub>ư</sub> = I.",
    "hint": "Mạch kích từ độc lập dùng nguồn riêng bên ngoài nên toàn bộ dòng điện phát ra từ phần ứng đều đi thẳng ra tải."
  },
  "wczd3t:46": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Bước dây quấn phần ứng y₁ = Z/(2p) ± ε (chọn gần bước cực τ để sđđ lớn nhất).",
    "hint": "Bước phần tử thứ nhất y₁ xấp xỉ bằng một bước cực tính theo số rãnh nguyên tố (chia cho 2p) kèm phân số hiệu chỉnh ε; tránh nhầm với bước cổ góp y<sub>k</sub>."
  },
  "wczd3t:47": {
    "topicId": "mdmc_cong_suat",
    "isCalc": false,
    "inRealExam": false,
    "tip": "P<sub>đm</sub> luôn là công suất ĐẦU RA: công suất điện đầu cực (MF) hoặc công suất cơ đầu trục (ĐC).",
    "hint": "Công suất định mức ghi trên nhãn máy điện luôn là công suất hữu ích ĐẦU RA P₂ — suy nghĩ riêng cho đầu ra của máy phát và đầu ra của động cơ."
  },
  "wczd3t:48": {
    "topicId": "mdmc_pu_dac_tinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Khi chổi than đúng đường trung tính hình học (β = 0), phản ứng phần ứng chỉ có ngang trục: F<sub>ưmax</sub> = A·τ/2.",
    "hint": "Khi chổi than nằm đúng đường trung tính hình học (b = 0), chỉ có phản ứng phần ứng ngang trục tỉ lệ với tích phụ tải đường A và bước cực τ."
  },
  "wczd3t:49": {
    "topicId": "mdmc_dai_cuong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Phân loại tổng quát: Máy điện tĩnh (MBA) và Máy điện quay (MĐMC, MĐ KĐB, MĐ Đồng bộ).",
    "hint": "Theo giáo trình Máy điện HCMUTE, máy điện trước hết tách thành 2 nhánh lớn là máy điện tĩnh và máy điện quay, rồi máy quay tách tiếp theo dòng DC và AC."
  },
  "wczd3t:50": {
    "topicId": "mdmc_day_quan",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Xếp phức tạp cấp m: a = m·p (nhân thêm cấp phức tạp m so với xếp đơn a = p).",
    "hint": "Dây quấn xếp phức tạp ghép m dây quấn xếp đơn (mỗi dây có p đôi mạch nhánh) nên số đôi mạch nhánh là tích của m và p."
  },
  "4bcddd:1": {
    "topicId": "mba_thi_nghiem",
    "isCalc": false,
    "inRealExam": false,
    "tip": "u<sub>nx%</sub> = (I<sub>1x</sub><sub>n</sub>/U₁)·100% = u<sub>n%</sub>·sinφ<sub>n</sub> = √(u<sub>n%</sub>² − u<sub>nr%</sub>²) (thành phần phản kháng).",
    "hint": "U<sub>nx%</sub> là cạnh góc vuông ứng với điện kháng X<sub>n</sub> trong tam giác điện áp ngắn mạch (cạnh huyền U<sub>n%</sub>, cạnh kia U<sub>nr%</sub>, góc φ<sub>n</sub>)."
  },
  "4bcddd:2": {
    "topicId": "mba_to_noi_day",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Δ/Y₀−11 có 15/0,4 kV là điện áp DÂY sơ/thứ cấp, số 11 là góc lệch 330°, Y₀ là thứ cấp có dây trung tính.",
    "hint": "Đọc từng ký hiệu trên nhãn MBA 3 pha: S<sub>đm</sub>, kiểu đấu Δ/Y₀, chỉ số giờ tổ nối dây (lệch pha bội 30°), và điện áp dây sơ/thứ cấp để tính tỉ số biến áp."
  },
  "4bcddd:3": {
    "topicId": "mba_co_ban",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MBA 1 pha không có hệ số √3: I<sub>1đm</sub> = S<sub>đm</sub>/U<sub>1đm</sub> và I<sub>2đm</sub> = S<sub>đm</sub>/U<sub>2đm.</sub>",
    "hint": "Chú ý đây là MBA 1 pha nên công suất biểu kiến chỉ là S<sub>đm</sub> = U<sub>đm</sub>·I<sub>đm</sub> (khác với MBA 3 pha có thêm thừa số √3)."
  },
  "4bcddd:4": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "ΔU% = β(u<sub>nr%</sub>·cosφ₂ + u<sub>nx%</sub>·sinφ₂) với tải cảm (dấu − nếu tải dung).",
    "hint": "Độ biến thiên điện áp ΔU% tỉ lệ với hệ số tải β và tổng hình chiếu của hai thành phần U<sub>nr%</sub> (theo cosφ₂) và U<sub>nx%</sub> (theo sinφ₂)."
  },
  "4bcddd:5": {
    "topicId": "mba_co_ban",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Tỉ số biến đổi k = E₁/E₂ = W₁/W₂ ≈ U₁₀/U₂₀ (luôn dùng trị số PHA!).",
    "hint": "Tỉ số biến áp k bằng tỉ số sức điện động hay số vòng dây sơ cấp chia thứ cấp; lưu ý dòng điện biến đổi tỉ lệ nghịch với điện áp."
  },
  "4bcddd:6": {
    "topicId": "mba_thi_nghiem",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Thí nghiệm ngắn mạch giảm U<sub>n</sub> xuống 4–10% U<sub>đm</sub> để giới hạn I₁ = I<sub>1đm</sub> tránh cháy dây quấn, đồng thời ΔP<sub>Fe</sub> ≈ 0 nên P<sub>n</sub> ≈ ΔP<sub>Cu.đm</sub>.",
    "hint": "Khi nối tắt thứ cấp, tổng trở MBA chỉ còn Z<sub>n</sub> rất nhỏ; nếu đặt nguyên U<sub>1đm</sub> thì dòng ngắn mạch sẽ lớn gấp hàng chục lần định mức."
  },
  "4bcddd:7": {
    "topicId": "mba_tinh_toan",
    "isCalc": true,
    "inRealExam": false,
    "tip": "P₂ = β·S<sub>đm</sub>·cosφ₂ = 0,5 × 60 × 0,9 = 27 kW (cẩn thận không cộng tổn hao vào P₂!).",
    "hint": "Công suất tác dụng thứ cấp ở hệ số tải β tính trực tiếp theo P₂ = β · S<sub>đm</sub> · cosφ₂; nhớ kiểm tra kỹ kết quả trước khi so với các phương án số!"
  },
  "4bcddd:8": {
    "topicId": "mba_to_noi_day",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Tổ nối dây 3 pha tuân theo luật Chẵn (cùng kiểu Y/Y, Δ/Δ) và Lẻ (khác kiểu Y/Δ, Δ/Y) — tổ sai luật chẵn/lẻ sẽ không tồn tại!",
    "hint": "Ở tổ 3 MBA 1 pha (mạch từ 3 pha độc lập), kiểu đấu không có cuộn Δ sẽ cho từ thông bậc 3 khép mạch qua lõi thép làm méo dạng nặng điện áp pha."
  },
  "4bcddd:9": {
    "topicId": "mba_to_noi_day",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Tổ nối dây phụ thuộc 3 yếu tố: chiều quấn dây, cách ký hiệu cực tính đầu dây và kiểu đấu Y/Δ.",
    "hint": "Góc lệch pha giữa vectơ điện áp dây sơ cấp và thứ cấp thay đổi khi ta đổi kiểu nối Y/Δ/Z, đảo chiều quấn dây hoặc đổi ký hiệu đầu – cuối."
  },
  "4bcddd:10": {
    "topicId": "mba_tinh_toan",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Ở β = 1: tính gần đúng trực tiếp P₁ = S<sub>đm</sub>·cosφ₁ = 60×0,9 = 54 kW (nếu cộng thêm tổn hao thì P₁ = 55,702 kW).",
    "hint": "Đề không nêu hệ số tải tức xét chế độ định mức (β = 1); tính trực tiếp S<sub>đm</sub>·cosφ₁ và đối chiếu thêm trường hợp cộng tổn hao P₀ + P<sub>n</sub>."
  },
  "4bcddd:11": {
    "topicId": "mba_co_ban",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MBA 3 pha: k = U<sub>1p</sub>/U<sub>2p</sub> = W₁/W₂ (nếu viết theo U<sub>dây</sub> phải nhân/chia thêm √3 khi khác kiểu đấu Y/Δ!).",
    "hint": "Phân biệt tỉ số biến áp pha (tính theo sức điện động và số vòng dây mỗi pha) với tỉ số biến áp dây (có thể xuất hiện thêm thừa số √3 khi sơ/thứ cấp đấu khác kiểu Y/Δ)."
  },
  "4bcddd:12": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "P₂ = √3·U<sub>2</sub>I<sub>2</sub>cosφ₂ = β·S<sub>đm</sub>·cosφ₂ (3 pha) — công suất tác dụng cấp ra tải.",
    "hint": "Công suất ra P₂ của máy biến áp luôn nhỏ hơn công suất vào P₁ đúng bằng tổng 3 thành phần tổn hao đồng sơ cấp, sắt từ và đồng thứ cấp."
  },
  "4bcddd:13": {
    "topicId": "mba_song_song",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Cùng TỔ NỐI DÂY là điều kiện TUYỆT ĐỐI không được phép sai lệch (lệch chỉ 30° cũng sinh dòng ngắn mạch cháy máy!).",
    "hint": "So sánh hậu quả khi vi phạm 3 điều kiện ghép song song: sai lệch nhỏ về k hay U<sub>n%</sub> có thể chấp nhận trong ngưỡng, nhưng lệch góc pha dù chỉ 30° sẽ gây ngắn mạch."
  },
  "4bcddd:14": {
    "topicId": "mba_to_noi_day",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MBA 3 pha có các kiểu đấu: Sao (Y, Y₀), Tam giác (Δ) và Zíc-zắc (Z).",
    "hint": "Liệt kê đầy đủ các kiểu nối dây của MBA 3 pha ngoài Y và Δ quen thuộc: còn có dạng có trung tính (Y₀, Z₀), hình V và zíc zắc (Z)."
  },
  "4bcddd:15": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Hiệu suất cực đại khi tổn hao sắt bằng tổn hao đồng (P₀ = β²·P<sub>n</sub>) ⇒ β<sub>ηmax</sub> = √(P₀/P<sub>n</sub>).",
    "hint": "Hiệu suất MBA đạt cực đại khi tổn hao không đổi (P₀) bằng tổn hao biến đổi theo tải (β²·P<sub>n</sub>) — từ đẳng thức này rút ra hệ số tải β<sub>max</sub>."
  },
  "4bcddd:16": {
    "topicId": "mba_thi_nghiem",
    "isCalc": false,
    "inRealExam": false,
    "tip": "u<sub>nr%</sub> = (I<sub>1r</sub><sub>n</sub>/U₁)·100% = (P<sub>n</sub>/S<sub>đm</sub>)·100% = u<sub>n%</sub>·cosφ<sub>n</sub> (thành phần tác dụng).",
    "hint": "U<sub>nr%</sub> là thành phần điện trở trong tam giác điện áp ngắn mạch: liên hệ được qua I<sub>1đm</sub>·R<sub>n</sub>/U<sub>1đm</sub>, qua P<sub>n</sub>/S<sub>đm</sub> hoặc chiếu từ U<sub>n%</sub> theo cosφ<sub>n</sub>."
  },
  "4bcddd:17": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Tải dung (cosφ₂ sớm) làm góc lệch mang dấu trừ trong ΔU% nên điện áp đầu cực có thể dâng cao hơn sđđ (U₂ > E₂).",
    "hint": "Với tải điện dung, góc φ₂ âm nên sinφ₂ âm; xét dấu của ΔU% = β(U<sub>nr%</sub>·cosφ₂ + U<sub>nx%</sub>·sinφ₂) để so sánh U₂ với E₂."
  },
  "4bcddd:18": {
    "topicId": "mba_song_song",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đủ điều kiện ghép // MBA: cùng tổ nối dây (tuyệt đối), cùng tỉ số biến đổi k (U₁/U₂), cùng u<sub>n%</sub> (lệch ≤ 10%).",
    "hint": "Nhớ đủ 3 điều kiện ghép song song MBA liên quan đến tổ nối dây, tỉ số biến áp và điện áp ngắn mạch phần trăm (không bắt buộc bằng nhau về S<sub>đm</sub>)."
  },
  "4bcddd:19": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "η = P₂/P₁ = P₂/(P₂ + P₀ + β²P<sub>n</sub>) = 1 − (P₀ + β²P<sub>n</sub>)/(βS<sub>đm</sub>·cosφ₂ + P₀ + β²P<sub>n</sub>).",
    "hint": "Kiểm tra cả công thức định nghĩa cơ bản P₂/P₁ lẫn dạng khai triển theo hệ số tải β, tổn hao không tải P₀ và tổn hao ngắn mạch P<sub>n</sub>."
  },
  "4bcddd:20": {
    "topicId": "mba_co_ban",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Thứ cấp như nguồn phát ra tải: <span class=\"dot\">U</span>₂ = <span class=\"dot\">E</span>₂ − <span class=\"dot\">I</span>₂(r₂ + jx₂) (dấu + trước <span class=\"dot\">E</span>₂, dấu − trước sụt áp).",
    "hint": "Mạch thứ cấp MBA đóng vai trò nguồn cấp điện ra tải nên điện áp đầu cực U₂ nhỏ hơn (theo vectơ) sức điện động E₂ đúng bằng sụt áp I₂·Z₂."
  },
  "4bcddd:21": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "P₁ = P₂ + ΔP = P₂ + P₀ + β²P<sub>n</sub> = √3·U<sub>1</sub>I<sub>1</sub>cosφ₁.",
    "hint": "Bảo toàn công suất trong máy biến áp (không có bộ phận quay): công suất đầu vào sơ cấp P₁ bằng công suất đầu ra P₂ cộng tổng tổn hao điện từ."
  },
  "4bcddd:22": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Tải cảm (R–L) gây sụt áp trên điện kháng tản ⇒ U₂ < E₂ (ΔU% > 0).",
    "hint": "Với tải điện cảm (φ₂ > 0), cả cosφ₂ và sinφ₂ đều dương nên ΔU% > 0 — suy ra điện áp thứ cấp U₂ giảm hay tăng so với E₂."
  },
  "4bcddd:23": {
    "topicId": "mba_thi_nghiem",
    "isCalc": false,
    "inRealExam": false,
    "tip": "u<sub>n%</sub> = (U<sub>n</sub>/U<sub>đm</sub>)·100% = (I<sub>đm</sub>·z<sub>n</sub>/U<sub>đm</sub>)·100% = √(u<sub>nr%</sub>² + u<sub>nx%</sub>²).",
    "hint": "U<sub>n%</sub> có thể viết theo định nghĩa tỉ lệ điện áp ngắn mạch trên điện áp định mức, hoặc dùng định lý Pytago từ hai thành phần U<sub>nr%</sub> và U<sub>nx%</sub>."
  },
  "4bcddd:24": {
    "topicId": "mba_tinh_toan",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Áp dụng thẳng Form 2: P₂ = β·S<sub>đm</sub>·cosφ₂ = 0,5 × 180 × 0,87 = 78,3 kW.",
    "hint": "Áp dụng trực tiếp công thức công suất tác dụng thứ cấp ở hệ số tải β: P₂ = β · S<sub>đm</sub> · cosφ₂ (đơn vị kW)."
  },
  "4bcddd:25": {
    "topicId": "mba_tinh_toan",
    "isCalc": true,
    "inRealExam": true,
    "tip": "β = 0,5 → P₂ = 27 kW, ΔP = 0,502 + 0,25×1,2 = 0,802 kW → P₁ = 27,802 kW, η = 97,12%.",
    "hint": "Tính lần lượt P₂ = β·S<sub>đm</sub>·cosφ₂ → ΔP = P₀ + β²·P<sub>n</sub> (đổi sang kW) → P₁ = P₂ + ΔP → η% = (P₂/P₁)·100%, rồi đối chiếu kỹ với các đáp án số."
  },
  "4bcddd:26": {
    "topicId": "mba_song_song",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Vì β₁/β₂ = u<sub>n2%</sub>/u<sub>n1%</sub>: nếu máy u<sub>n%</sub> lớn chạy định mức thì máy kia quá tải (> đm); ngược lại máy u<sub>n%</sub> nhỏ chạy đm thì máy kia non tải (< đm).",
    "hint": "Nhớ quy luật tỉ lệ nghịch β₁/β₂ = U<sub>n2%</sub> / U<sub>n1%</sub>: máy nào có U<sub>n%</sub> nhỏ hơn sẽ mang hệ số tải lớn hơn, và ngược lại."
  },
  "4bcddd:27": {
    "topicId": "mba_co_ban",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Sơ cấp MBA: <span class=\"dot\">U</span>₁ = −<span class=\"dot\">E</span>₁ + <span class=\"dot\">I</span>₁(r₁ + jx₁) — nhớ kỹ dấu TRỪ trước <span class=\"dot\">E</span>₁!",
    "hint": "Viết định luật Kirchhoff 2 cho vòng mạch sơ cấp MBA (điện áp nguồn cân bằng sức phản điện động và sụt áp trên tổng trở sơ cấp), đặc biệt chú ý dấu trước <span class=\"dot\">E</span>₁."
  },
  "4bcddd:28": {
    "topicId": "mba_co_ban",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MBA 3 pha luôn chia thêm √3: I<sub>1đm</sub> = S<sub>đm</sub>/(√3·U<sub>1đm</sub>), I<sub>2đm</sub> = S<sub>đm</sub>/(√3·U<sub>2đm</sub>).",
    "hint": "Với MBA 3 pha, công suất biểu kiến theo đại lượng dây là S<sub>đm</sub> = √3·U<sub>dđm</sub>·I<sub>dđm</sub> — đừng quên thừa số √3 ở mẫu số."
  },
  "4bcddd:29": {
    "topicId": "mba_van_hanh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Công thức triển khai đầy đủ: η% = [1 − (P₀ + β²P<sub>n</sub>)/(βS<sub>đm</sub>·cosφ₂ + P₀ + β²P<sub>n</sub>)]·100%.",
    "hint": "Biến đổi qua lại giữa P₂/P₁, P₂/(P₂ + ΔP) và 1 − ΔP/P₁ (với ΔP = P₀ + β²P<sub>n</sub>) để kiểm tra sự tương đương giữa các biểu thức."
  },
  "4bcddd:30": {
    "topicId": "mba_to_noi_day",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MBA 1 pha chỉ có 2 tổ nối dây duy nhất: I/I−12 (cùng pha 0°) và I/I−6 (ngược pha 180°).",
    "hint": "MBA 1 pha chỉ ký hiệu cuộn dây bằng chữ I/I (không có Y hay Δ) và chỉ có hai trường hợp đồng pha hoặc ngược pha."
  },
  "4bcddd:31": {
    "topicId": "mba_thi_nghiem",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Khi không tải I₀ rất nhỏ nên ΔP<sub>Cu0</sub> ≈ 0 ⇒ P₀ thực chất là tổn hao sắt từ ΔP<sub>Fe</sub> trong lõi thép (tổn hao từ trễ + dòng xoáy).",
    "hint": "Khi không tải, thứ cấp hở (I₂ = 0) và dòng sơ cấp I₀ rất nhỏ nên tổn hao đồng hầu như không đáng kể; chỉ còn lại tổn hao trong lõi thép."
  },
  "jsja88:1": {
    "topicId": "dq_sdd",
    "isCalc": false,
    "inRealExam": false,
    "tip": "1 nhóm gồm q bối dây rải trên q rãnh ⇒ nhân thêm q và hệ số quấn rải k<sub>r</sub>: E<sub>q</sub> = 4,44·f·q·W<sub>s</sub>·k<sub>dq</sub>·Φ.",
    "hint": "Sđđ của một nhóm q bối dây nối tiếp bằng q·k<sub>r</sub>·E<sub>s</sub>; thay E<sub>s</sub> = 4,44·f·w<sub>s</sub>·k<sub>n</sub>·Φ và nhớ k<sub>dq</sub> = k<sub>r</sub>·k<sub>n</sub>."
  },
  "jsja88:2": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Dây quấn 2 lớp có 2 cạnh tác dụng/rãnh (mỗi phần tử gồm 2 cạnh) ⇒ tổng số phần tử S = Z.",
    "hint": "Đếm tổng số cạnh tác dụng trong Z rãnh của dây quấn 2 lớp (2 cạnh/rãnh), rồi chia cho 2 cạnh của mỗi phần tử dây quấn."
  },
  "jsja88:3": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": true,
    "tip": "k<sub>r</sub> = sin(qα/2) / (q·sin(α/2)) = E<sub>q</sub> / (q·E<sub>s</sub>). Khi q = 1 (tập trung) thì k<sub>r</sub> = 1.",
    "hint": "Hệ số quấn rải k<sub>r</sub> bằng tỉ số sđđ tổng vectơ trên tổng đại số của nhóm q bối dây, đồng thời có công thức lượng giác theo q và góc rãnh α."
  },
  "jsja88:4": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Dây quấn 1 lớp, q nguyên thường quấn đủ bước: y = τ = Z/(2p).",
    "hint": "Dây quấn 1 lớp thường quấn bước đủ (y = τ); liên hệ bước cực τ = Z/(2p) với định nghĩa q = Z/(2pm)."
  },
  "jsja88:5": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Tiêu chí phân biệt duy nhất: số cạnh tác dụng đặt trong 1 rãnh (1 cạnh = 1 lớp; 2 cạnh = 2 lớp).",
    "hint": "Tên gọi '1 lớp' hay '2 lớp' phản ánh trực tiếp số cạnh tác dụng xếp chồng lên nhau bên trong mỗi rãnh lõi thép."
  },
  "jsja88:6": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Góc lệch điện giữa 2 rãnh kề nhau: α = 360°p/Z = 180°/τ (hoặc 2πp/Z rad).",
    "hint": "Mỗi bước cực τ ứng với 180° điện, còn toàn bộ Z rãnh ứng với p·360° điện — chia ra sẽ được góc lệch điện giữa hai rãnh kề nhau."
  },
  "jsja88:7": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Động cơ 1 pha: cuộn chính và cuộn phụ đặt lệch nhau 90° điện để tạo từ trường quay mở máy.",
    "hint": "Trong động cơ 1 pha, dây quấn chính và dây quấn phụ phải bố trí lệch nhau bao nhiêu độ điện trong không gian để tạo từ trường quay?"
  },
  "jsja88:8": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Dây quấn 1 lớp 3 pha tập trung đơn giản (q = 1) luôn có bước đủ y = τ.",
    "hint": "Nhớ đặc điểm hình học của dây quấn 1 lớp tập trung đơn giản: khoảng cách giữa hai cạnh của một bối dây đúng bằng một bước cực."
  },
  "jsja88:9": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Số nhóm bối trong 1 pha n = 2p (đấu cực thật) hoặc n = p (đấu cực giả).",
    "hint": "So sánh hai cách đấu dây quấn stator: đấu cực thật (mỗi cực có 1 nhóm bối của mỗi pha) và đấu cực giả (1 nhóm bối tạo 1 cực thật và cảm ứng 1 cực giả)."
  },
  "jsja88:10": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "q = Z/(2pm) là số rãnh của MỘT pha dưới MỘT cực từ.",
    "hint": "Nhìn vào công thức q = Z / (2pm): Z là tổng số rãnh, 2p là số cực từ, m là số pha — diễn đạt bằng lời tỉ số này."
  },
  "jsja88:11": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Theo số lớp chia 1 lớp & 2 lớp; theo hình dạng chia đồng khuôn, đồng tâm, sóng, xếp...",
    "hint": "Dây quấn MĐXC được phân loại theo đủ 3 tiêu chí cơ bản: số pha (1/3 pha), tính chất số rãnh q (nguyên/phân số) và số lớp trong rãnh."
  },
  "jsja88:12": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": false,
    "tip": "3 pha đối xứng lệch nhau 120° điện = 2τ/3 rãnh (hoặc 240° điện khi lấy đối cực).",
    "hint": "Trong hệ thống 3 pha đối xứng, các pha lệch nhau 360°/3 về góc điện; lưu ý thêm góc đối ứng ngược chiều khi đổi thứ tự pha."
  },
  "jsja88:13": {
    "topicId": "dq_sdd",
    "isCalc": false,
    "inRealExam": false,
    "tip": "1 bối dây đơn lẻ chưa rải nên CHỈ có hệ số bước ngắn k<sub>n</sub>: E<sub>s</sub> = 4,44·f·W<sub>s</sub>·k<sub>n</sub>·Φ.",
    "hint": "Một bối dây đơn lẻ chỉ nằm trong 2 rãnh (chưa rải trên q rãnh) nên chỉ nhân với hệ số bước ngắn k<sub>n</sub>, chưa có hệ số quấn rải k<sub>r</sub>!"
  },
  "jsja88:14": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Dây quấn đồng tâm (1 lớp) gồm 2 dạng phổ biến: 2 mặt phẳng và 3 mặt phẳng (dạng xích/rổ).",
    "hint": "Dây quấn đồng tâm phân loại dựa theo số mặt phẳng bố trí phần đầu nối dây quấn (từ 1 đến 3 mặt phẳng)."
  },
  "jsja88:15": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Để triệt/giảm cả hài bậc 5 và bậc 7 cùng lúc, chọn β = y/τ = 5/6 (nằm giữa 4/5 = 0,80 và 6/7 = 0,857).",
    "hint": "Tìm hệ số rút ngắn β nằm giữa 4/5 (triệt hài bậc 5) và 6/7 (triệt hài bậc 7) để làm suy giảm đồng thời cả hai sóng hài này."
  },
  "jsja88:16": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": false,
    "tip": "120° điện ứng với 2τ/3 = 2mq/3 = 2q rãnh (với m = 3 pha, τ = 3q ⇒ 2τ/3 = 2q rãnh).",
    "hint": "Quy đổi góc lệch pha 120° điện sang số rãnh bằng tỉ lệ với 180° điện = τ rãnh = 3q rãnh."
  },
  "jsja88:17": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Số rãnh 1 pha dưới 1 cực: q = Z / (2pm) (chia tổng rãnh Z cho số cực 2p và số pha m).",
    "hint": "Từ định nghĩa bước cực τ (số rãnh dưới 1 cực từ) và tổng số pha m, hãy tìm mối liên hệ giữa Z, 2p, m và τ để viết q theo hai dạng tương đương."
  },
  "jsja88:18": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Gọt vạt đầu cực từ chỉ áp dụng được cho máy cực lồi (máy đồng bộ/DC); máy cực ẩn không có cực lồi để gọt!",
    "hint": "Nhớ bộ 3 biện pháp kỹ thuật trên dây quấn và lõi thép để cải thiện dạng sóng sđđ hình sin (giảm sóng hài bậc cao và sóng răng)."
  },
  "jsja88:19": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Rút ngắn 1/5·τ tức β = 4/5 ⇒ k<sub>n5</sub> = sin(5 × (4/5) × 90°) = sin(360°) = 0 ⇒ triệt hoàn toàn hài bậc 5!",
    "hint": "Rút ngắn đi 1/5 τ nghĩa là β = 1 − 1/5 = 4/5; thay β vào hệ số bước ngắn bậc ν: k<sub>n</sub>ν = sin(ν·β·π/2) để xem bậc hài nào triệt tiêu."
  },
  "jsja88:20": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Dây quấn phân số q = b + c/d (b nguyên, c/d tối giản, d > 1) dùng khi Z/(2pm) không chia hết.",
    "hint": "Viết hỗn số b + c/d dưới dạng phân số tối giản và nhớ điều kiện của mẫu số d so với số pha m = 3 để dây quấn đối xứng."
  },
  "jsja88:21": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Khoảng cách giữa 2 đầu pha liên tiếp của MĐXC 3 pha = 120° điện (= 2τ/3 rãnh).",
    "hint": "Xét khoảng cách góc điện chuẩn giữa hai đầu pha liên tiếp của hệ thống m pha đối xứng (với m = 3)."
  },
  "jsja88:22": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đấu cực THẬT: dưới mỗi cực từ đều có 1 nhóm bối dây của mỗi pha ⇒ n = 2p.",
    "hint": "Đấu cực thật nghĩa là dưới mỗi cực từ (tổng cộng 2p cực) đều bố trí một nhóm bối dây của mỗi pha."
  },
  "jsja88:23": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "1 lớp có 1 cạnh/rãnh nên 2 rãnh mới ghép thành 1 phần tử ⇒ S = Z/2.",
    "hint": "Dây quấn 1 lớp chỉ có 1 cạnh tác dụng trong mỗi rãnh (tổng Z cạnh), trong khi mỗi phần tử bối dây cần 2 cạnh tác dụng."
  },
  "jsja88:24": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Góc lệch điện 2 rãnh liên tiếp: α = 360°p/Z = 180°/τ.",
    "hint": "Chia 180° điện cho số rãnh dưới một cực τ, hoặc chia tổng góc điện p·360° cho tổng số rãnh Z."
  },
  "jsja88:25": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Hệ số dây quấn bằng tích hệ số quấn rải và hệ số bước ngắn: k<sub>dq</sub> = k<sub>r</sub> · k<sub>n</sub>.",
    "hint": "Hệ số dây quấn k<sub>dq</sub> là tích của hệ số quấn rải k<sub>r</sub> và hệ số bước ngắn k<sub>n</sub> — đối chiếu cả dạng tích ký hiệu lẫn dạng khai triển lượng giác."
  },
  "jsja88:26": {
    "topicId": "dq_dau_pha",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đấu cực GIẢ: các nhóm bối chỉ chiếm 1 nửa số cực (nửa còn lại là cực giả) ⇒ n = p.",
    "hint": "Khi đấu cực giả, chỉ một nửa số cực có nhóm bối dây trực tiếp, nửa cực còn lại được cảm ứng ngược dấu bên cạnh."
  },
  "jsja88:27": {
    "topicId": "dq_sdd",
    "isCalc": false,
    "inRealExam": false,
    "tip": "S.đ.đ 1 pha dây quấn do từ trường cơ bản: E = 4,44·f·W·k<sub>dq</sub>·Φ (W là số vòng nối tiếp 1 pha).",
    "hint": "Sđđ một pha chứa tổng số vòng dây pha w, tần số f, từ thông Φ và tích hệ số dây quấn đầy đủ k<sub>dq</sub> = k<sub>r</sub>·k<sub>n</sub> (không thừa hệ số β)."
  },
  "jsja88:28": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Xẻ rãnh chéo (nghiêng 1 bước rãnh) nhằm triệt tiêu sóng điều hòa răng, giảm tiếng ồn và mô-men đập mạch.",
    "hint": "Cấu trúc răng – rãnh trên stator và rotor tạo ra biến thiên từ dẫn định kỳ gây sóng điều hòa bậc cao; nghiêng rãnh giúp triệt tiêu chính loại sóng này."
  },
  "jsja88:29": {
    "topicId": "dq_phan_loai",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Dây quấn 2 lớp cho phép quấn bước ngắn linh hoạt: y < τ (thường y ≈ 5τ/6 để lọc sóng hài).",
    "hint": "So sánh ưu điểm dây quấn 2 lớp với 1 lớp: bước dây quấn y so với bước cực τ được chọn theo kiểu nào (bước đủ, bước rút ngắn hay bước kéo dài) để khử sóng hài bậc 5, 7?"
  },
  "jsja88:30": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": false,
    "tip": "k<sub>r</sub> = sin(qα/2) / (q·sin(α/2)) — luôn nhỏ hơn 1 khi q ≥ 2.",
    "hint": "Nhớ dạng phân thức lượng giác của hệ số quấn rải theo q và α/2, luôn đảm bảo giá trị nhỏ hơn hoặc bằng 1."
  },
  "jsja88:31": {
    "topicId": "dq_he_so",
    "isCalc": false,
    "inRealExam": false,
    "tip": "k<sub>n</sub> = sin(β·90°) = sin((y/τ)·π/2) — bằng 1 khi đủ bước (y = τ), nhỏ hơn 1 khi rút ngắn bước.",
    "hint": "Hệ số bước ngắn bậc cơ bản là hàm sin của nửa góc điện bước dây quấn theo hệ số rút ngắn β = y/τ — đối chiếu cả hai dạng viết theo β và theo tỉ số y/τ."
  },
  "jsja88:32": {
    "topicId": "dq_sdd",
    "isCalc": false,
    "inRealExam": false,
    "tip": "E<sub>pha</sub> = 4,44·f·W·k<sub>dq</sub>·Φ (chú ý hệ số 4,44 = π√2 ≈ 4,443).",
    "hint": "Đối chiếu biểu thức sđđ 1 pha chuẩn chứa tổng số vòng dây w và hệ số dây quấn k<sub>dq</sub> = k<sub>r</sub>·k<sub>n</sub>; cẩn thận phát hiện ý bị dư thừa hệ số β."
  },
  "dwapon:1": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": true,
    "tip": "P₁ = P<sub>đt</sub> + ΔP<sub>Cu1</sub> + ΔP<sub>Fe</sub> = P₂ + ΣΔP = √3·U<sub>đm</sub>·I<sub>đm</sub>·cosφ.",
    "hint": "Theo giản đồ năng lượng ĐC KĐB, P₁ bằng P<sub>đt</sub> cộng tổn hao stator, hoặc bằng P₂ cộng toàn bộ 5 thành phần tổn hao trong máy."
  },
  "dwapon:2": {
    "topicId": "kdb_toc_do_truot",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Khi rotor quay với hệ số trượt s, tần số dòng điện rotor bằng f₂ = s·f₁ (chỉ bằng f₁ khi đứng yên s = 1).",
    "hint": "Tần số dòng cảm ứng trong rotor tỉ lệ với tốc độ cắt tương đối (n₁ − n) giữa từ trường quay và rotor, tức tỉ lệ với hệ số trượt s."
  },
  "dwapon:3": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Rotor dây quấn phải khép kín mạch ngoài (nối tắt hoặc qua biến trở) thì mới có dòng rotor I₂ tạo mô-men quay.",
    "hint": "Để sinh mô-men quay trong động cơ KĐB rotor dây quấn, ngoài cấp nguồn 3 pha cho stator thì mạch dây quấn rotor phải ở trạng thái kín hay hở?"
  },
  "dwapon:4": {
    "topicId": "kdb_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "M<sub>max</sub> tỉ lệ thuận với U₁² và KHÔNG phụ thuộc điện trở rotor r'₂ (chỉ phụ thuộc điện kháng tản x₁ + x'₂).",
    "hint": "Đặc điểm nổi bật của mô-men cực đại M<sub>max</sub> là KHÔNG phụ thuộc điện trở rotor r₂'; kiểm tra cả dạng đầy đủ (có r₁) và dạng gần đúng (bỏ qua r₁)."
  },
  "dwapon:5": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Đổi nối 1 bộ dây quấn stator (kiểu Dahlander) cho 2 cấp tốc độ với tỉ số 2:1 (ví dụ 1500/750 v/ph).",
    "hint": "Nhớ nguyên lý đổi nối cực Dahlander (Δ/YY hoặc Y/YY): chỉ cần một bộ dây quấn stator nhưng đổi gấp đôi số đôi cực."
  },
  "dwapon:6": {
    "topicId": "kdb_toc_do_truot",
    "isCalc": false,
    "inRealExam": true,
    "tip": "k<sub>e</sub> = E₁/E₂ = (W<sub>1</sub>k<sub>dq1</sub>)/(W<sub>2</sub>k<sub>dq2</sub>) (tỉ số sđđ 1 pha lúc đứng yên).",
    "hint": "Hệ số biến đổi sức điện động k<sub>e</sub> chỉ là tỉ số tích số vòng dây và hệ số dây quấn giữa 1 pha stator và 1 pha rotor (không chứa m₁, m₂)."
  },
  "dwapon:7": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Nhãn 380/220V (Y/Δ) nghĩa là U<sub>pha.đm</sub> = 220V: nối lưới U<sub>dây</sub> = 380V thì bắt buộc đấu Y; nối lưới 220V thì đấu Δ.",
    "hint": "Trên nhãn 380V/220V – Y/Δ, điện áp nhỏ hơn là điện áp định mức của mỗi pha dây quấn; đối chiếu điện áp dây lưới 380V để chọn cách đấu tương ứng."
  },
  "dwapon:8": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Gọi là không đồng bộ vì tốc độ rotor n luôn KHÁC tốc độ từ trường quay n₁ (n < n₁ ở chế độ động cơ).",
    "hint": "Tên gọi 'không đồng bộ' xuất phát từ sự chênh lệch bắt buộc giữa tốc độ quay của rotor n và tốc độ từ trường quay n₁."
  },
  "dwapon:9": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Nhãn 380/220V (Y/Δ): điện áp định mức mỗi pha dây quấn stator là 220V → lưới 380V phải đấu Y.",
    "hint": "Nhãn 380V/220V – Y/Δ cho biết mỗi pha chịu U<sub>pđm</sub> = 220V; khi điện áp dây lưới bằng đúng 220V thì chọn kiểu đấu sao cho U<sub>p</sub> = U<sub>d</sub>."
  },
  "dwapon:10": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Công suất lấy từ lưới P₁ = √3·U<sub>đm</sub>·I<sub>đm</sub>·cosφ = P<sub>đm</sub> / η (phân biệt với P<sub>đm</sub> đầu trục!).",
    "hint": "Phân biệt công suất lấy từ lưới P<sub>1đm</sub> (không nhân η<sub>đm</sub>) với công suất cơ đầu trục P<sub>đm</sub> = P₂ (có nhân thêm η<sub>đm</sub>)."
  },
  "dwapon:11": {
    "topicId": "kdb_toc_do_truot",
    "isCalc": false,
    "inRealExam": false,
    "tip": "k<sub>i</sub> = (m₁·W₁·k<sub>dq1</sub>)/(m₂·W₂·k<sub>dq2</sub>) = (m₁/m₂)·k<sub>e</sub> (có thêm tỉ số pha m₁/m₂!).",
    "hint": "Rút ra từ cân bằng sức từ động giữa stator (m₁ pha) và rotor (m₂ pha) nên ngoài w·k<sub>dq</sub> còn xuất hiện tỉ số số pha m₁/m₂."
  },
  "dwapon:12": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "ΣΔP = ΔP<sub>Cu1</sub> + ΔP<sub>Fe</sub> + ΔP<sub>Cu2</sub> + ΔP<sub>cơ</sub> + ΔP<sub>f</sub> (đủ 5 loại tổn hao dọc chuỗi năng lượng).",
    "hint": "Động cơ KĐB lấy kích từ qua lưới stator nên không có tổn hao kích từ riêng Δp<sub>t</sub>; liệt kê đủ 5 tổn hao ở stator, rotor, cơ và phụ."
  },
  "dwapon:13": {
    "topicId": "kdb_toc_do_truot",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Tốc độ đồng bộ từ trường quay: n₁ = 60·f₁ / p (vg/ph).",
    "hint": "Tốc độ từ trường quay tỉ lệ thuận với tần số lưới f₁ và tỉ lệ nghịch với số đôi cực p (nhân 60 để ra đơn vị vòng/phút)."
  },
  "dwapon:14": {
    "topicId": "kdb_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "M<sub>mm</sub> thay s = 1 vào công thức M<sub>đt</sub>: tỉ lệ thuận U₁² và phụ thuộc r'₂ (khác M<sub>max</sub>!).",
    "hint": "Lúc mở máy rotor còn đứng yên (n = 0 ⇒ s = 1): thay s = 1 vào công thức M<sub>đt</sub> ở cả dạng chính xác (có σ₁) và dạng gần đúng."
  },
  "dwapon:15": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "P<sub>đm</sub> của động cơ KĐB luôn là công suất CƠ có ích trên đầu trục: P<sub>đm</sub> = P₂ = √3·U<sub>đm</sub>·I<sub>đm</sub>·cosφ·η.",
    "hint": "Công suất định mức ghi trên nhãn động cơ là công suất cơ hữu ích trên đầu trục P₂ = η<sub>đm</sub>·P<sub>1đm</sub> — nhớ đủ cả √3, cosφ<sub>đm</sub> và η<sub>đm</sub>."
  },
  "dwapon:16": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Cẩn thận đọc đề: lưới có U<sub>PHA</sub> = 380V ⇒ U<sub>DÂY</sub> = 380√3 ≈ 660V! Nhãn Y/Δ = 660/380V ⇒ đấu Y!",
    "hint": "Đọc cực kỹ bẫy chữ: đề cho điện áp PHA của lưới 3 pha là 380V! Phải tính ra điện áp DÂY của lưới trước rồi mới đối chiếu nhãn Y/Δ."
  },
  "dwapon:17": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "P<sub>đt</sub> = P₁ − ΔP<sub>Cu1</sub> − ΔP<sub>Fe</sub> = P₂ + ΔP<sub>cơ</sub> + ΔP<sub>f</sub> + ΔP<sub>Cu2</sub> = ΔP<sub>Cu2</sub> / s.",
    "hint": "Từ giản đồ năng lượng ĐC KĐB, công suất điện từ P<sub>đt</sub> đứng ở giữa stator và rotor nên có thể tính từ P₁ trừ tổn hao stator hoặc từ P₂ cộng tổn hao phía rotor."
  },
  "dwapon:18": {
    "topicId": "kdb_toc_do_truot",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Hệ số trượt: s = (n₁ − n) / n₁ (hoặc = ΔP<sub>Cu2</sub> / P<sub>đt</sub>).",
    "hint": "Hệ số trượt s là độ chênh tốc độ tương đối so với tốc độ đồng bộ — kiểm tra các dạng tương đương theo n, tốc độ góc ω và tần số f₂/f₁."
  },
  "dwapon:19": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Chế độ MÁY PHÁT KĐB: rotor bị kéo quay nhanh hơn từ trường quay (n > n₁ ⇒ s < 0).",
    "hint": "Nhớ 3 miền của hệ số trượt s: động cơ (0 1)."
  },
  "dwapon:20": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Từ n = (60f/p)(1−s) ⇒ 4 cách chỉnh tốc độ: đổi tần số f (biến tần), đổi số đôi cực p, đổi áp U₁, thêm r'<sub>f</sub> vào rotor dây quấn.",
    "hint": "Từ công thức tốc độ n = (1 − s)·60f₁/p, xác định 4 yếu tố tác động được: p, f₁, điện áp stator U₁ và điện trở mạch rotor."
  },
  "dwapon:21": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Stator KĐB gồm 3 phần chính: vỏ máy, lõi thép (lá thép kỹ thuật điện ghép cách điện) và dây quấn 3 pha.",
    "hint": "Stator là phần đứng yên bên ngoài của động cơ KĐB, gồm vỏ bảo vệ, lõi thép ghép lá kỹ thuật điện và dây quấn 3 pha."
  },
  "dwapon:22": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "P<sub>đm</sub> = P₂ = η·P₁ = √3·U<sub>đm</sub>·I<sub>đm</sub>·cosφ·η (công suất cơ đầu trục).",
    "hint": "Nhớ quy ước chung cho mọi động cơ điện: công suất định mức trên nhãn luôn là công suất hữu ích ở đầu ra (trục cơ)."
  },
  "dwapon:23": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Bẫy siêu hay: Nhãn 380/220V-Y/Δ chạy lưới 380V phải đấu Y sẵn rồi → KHÔNG dùng mở máy Y–Δ được! Chỉ dùng trực tiếp, kháng nối tiếp hoặc biến áp tự ngẫu.",
    "hint": "Kiểm tra hai điều kiện thực tế: (1) rotor lồng sóc có thêm được điện trở rotor không? (2) nhãn 380V/220V dùng lưới 380V thì bình thường đã đấu kiểu gì, có đổi Y/Δ được không?"
  },
  "dwapon:24": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Động cơ Dahlander: 1 bộ dây quấn stator đổi nối (Δ/YY hoặc Y/YY) thay đổi số cực theo tỉ số 2:1.",
    "hint": "Động cơ Dahlander dùng 1 bộ dây quấn đổi nối Δ/YY hoặc Y/YY để thay đổi số đôi cực theo tỉ lệ 2:1."
  },
  "dwapon:25": {
    "topicId": "kdb_nang_luong",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Rút từ P<sub>đm</sub> = √3·U<sub>đm</sub>·I<sub>đm</sub>·cosφ·η ⇒ I<sub>đm</sub> = P<sub>đm</sub> / (√3·U<sub>đm</sub>·cosφ·η).",
    "hint": "Rút I<sub>đm</sub> từ hai biểu thức công suất 3 pha: theo P<sub>đm</sub> = P₂ (có η<sub>đm</sub> ở mẫu) và theo P<sub>1đm</sub> (không có η<sub>đm</sub> ở mẫu)."
  },
  "dwapon:26": {
    "topicId": "kdb_momen",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Với f và tham số cố định, M<sub>đt</sub>, M<sub>mm</sub> và M<sub>max</sub> đều tỉ lệ thuận với bình phương điện áp stator U₁².",
    "hint": "Quan sát biểu thức mô-men động cơ KĐB: bậc của điện áp U₁ trên tử số là bậc mấy và điện kháng nằm ở tử hay mẫu?"
  },
  "dwapon:27": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Rotor dây quấn quấn dây 3 pha giống stator nên m₂ = m₁ = 3.",
    "hint": "Khác với rotor lồng sóc, rotor dây quấn được quấn dây đồng đặt trong rãnh giống như dây quấn 3 pha ở stator."
  },
  "dwapon:28": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Phân loại theo kết cấu rotor: Rotor lồng sóc (ngắn mạch) và Rotor dây quấn.",
    "hint": "Nhớ 3 tiêu chí phân loại ĐC KĐB trong giáo trình: theo kiểu vỏ máy, theo cấu tạo rotor (lồng sóc/dây quấn) và theo số pha."
  },
  "dwapon:29": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Chế độ ĐỘNG CƠ: 0 < n < n₁ ⇔ 0 < s < 1 (tiêu thụ điện năng, phát cơ năng).",
    "hint": "Ở chế độ động cơ, rotor quay cùng chiều và chậm hơn từ trường quay nên hệ số trượt nằm trong khoảng nào, và mô-men điện từ đóng vai trò kéo hay hãm?"
  },
  "dwapon:30": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Phân loại theo vỏ bảo vệ: kiểu hở, kiểu bảo vệ, kiểu kín và kiểu phòng nổ.",
    "hint": "Phân loại theo vỏ máy dựa trên mức độ che chắn bảo vệ môi trường (hở, bảo vệ, kín, chống nổ...)."
  },
  "dwapon:31": {
    "topicId": "kdb_momen",
    "isCalc": false,
    "inRealExam": true,
    "tip": "M<sub>đt</sub> = P<sub>đt</sub> / ω₁ = (m₁·p·U₁²·r'₂/s) / [2πf₁((r₁ + σ<sub>1r</sub>'₂/s)² + (x₁ + σ<sub>1x</sub>'₂)²)].",
    "hint": "Trong công thức M<sub>đt</sub>, kiểm tra sự có mặt của r₂'/s cùng hai dạng biểu diễn: dạng chính xác có σ₁ và dạng gần đúng σ₁ ≈ 1."
  },
  "dwapon:32": {
    "topicId": "kdb_tinh_toan",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Đi ngược chuỗi công suất: P<sub>đt</sub> = P₂ + ΔP<sub>cơ</sub> + ΔP<sub>f</sub> + ΔP<sub>Cu2</sub> = 12,62 kW; p = 3 → n₁ = 1000 → M<sub>đt</sub> = 9,55×12620/1000 = 120,52 Nm.",
    "hint": "Tính P<sub>đt</sub> từ P₂ cộng các tổn hao phía rotor (Δp<sub>cơ</sub> + Δp<sub>f</sub> + Δp<sub>cu2</sub>), tìm n₁ = 60f/p từ 2p = 6, rồi tính M<sub>đt</sub> = 9,55·P<sub>đt</sub> / n₁ (nhớ dùng n₁ chứ không phải n!)."
  },
  "dwapon:33": {
    "topicId": "kdb_tinh_toan",
    "isCalc": true,
    "inRealExam": false,
    "tip": "2p = 4 → p = 2 → n₁ = 60×50/2 = 1500 v/ph → s = (1500−1400)/1500 = 1/15 ≈ 0,0667.",
    "hint": "Tìm số đôi cực p từ 2p, tính tốc độ đồng bộ n₁ = 60f/p rồi áp dụng s = (n₁ − n) / n₁."
  },
  "dwapon:34": {
    "topicId": "kdb_nhan_mo_may",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Mở máy KĐB: trực tiếp, giảm áp stator (Y–Δ, cuộn kháng, biến áp tự ngẫu), thêm r'<sub>f</sub> vào rotor (chỉ rotor dây quấn).",
    "hint": "Nhớ 3 nhóm phương pháp mở máy ĐC KĐB 3 pha: trực tiếp, giảm điện áp stator (Y/Δ, điện kháng, biến áp tự ngẫu) và thêm điện trở vào mạch rotor dây quấn."
  },
  "dwapon:35": {
    "topicId": "kdb_cau_tao",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Rotor lồng sóc có mỗi thanh dẫn là 1 pha riêng (m₂ = Z₂/(2p)) nên m₂ ≠ m₁.",
    "hint": "Ở rotor lồng sóc, mỗi thanh dẫn rotor tương đương một pha với m₂ = Z₂/p (thường khá lớn), hãy so sánh với stator m₁ = 3."
  },
  "dwapon:36": {
    "topicId": "kdb_tinh_toan",
    "isCalc": true,
    "inRealExam": true,
    "tip": "u = U<sub>m</sub>·sin(100πt) → f₁ = 50Hz; 2p = 4 → n₁ = 1500 → s = 0,1 → f₂ = s·f₁ = 5 Hz.",
    "hint": "Rút f₁ từ ω = 100π và p từ 2p → tính n₁ = 60f₁/p → tính hệ số trượt s → nhân s với f₁ để tìm tần số rotor f₂."
  },
  "dwapon:37": {
    "topicId": "kdb_tinh_toan",
    "isCalc": true,
    "inRealExam": false,
    "tip": "Bẫy k²: M<sub>đm</sub> = 98,79 Nm → M<sub>mm</sub> = 118,55 Nm → giảm áp k = 0,6 thì M'<sub>mm</sub> = 0,6² × 118,55 = 42,68 Nm!",
    "hint": "Tính M<sub>đm</sub> = 9,55·P<sub>đm</sub>/n<sub>đm</sub> → nhân 1,2 ra M<sub>mm</sub> trực tiếp → khi hạ áp qua điện kháng hệ số k, chú ý mô-men tỉ lệ với k² chứ KHÔNG phải k!"
  },
  "i0krsw:1": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Chỉnh công suất tác dụng P của MF đồng bộ nối lưới vô cùng lớn = thay đổi công suất cơ trên trục tuốc bin.",
    "hint": "Khi nối lưới vô cùng lớn (U, f cố định), công suất tác dụng P phát lên lưới đến từ năng lượng cơ cấp vào trục tuabin."
  },
  "i0krsw:2": {
    "topicId": "db_cau_tao_pu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MĐĐB công suất TB–lớn: Stator là PHẦN ỨNG (và là phần đứng yên) để dễ cách điện áp cao và lấy dòng lớn.",
    "hint": "Ở máy điện đồng bộ công suất trung bình và lớn, dây quấn cao áp công suất lớn được bố trí ở phần đứng yên (Stator) để dễ cách điện và đưa dòng ra lưới."
  },
  "i0krsw:3": {
    "topicId": "db_cau_tao_pu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Theo chức năng gồm 3 loại chính: Máy phát đồng bộ, Động cơ đồng bộ và Máy bù đồng bộ.",
    "hint": "Chú ý tiêu chí hỏi 'theo chức năng' (phát điện, kéo tải cơ, hay bù công suất phản kháng) — tránh nhầm với phân loại theo cấu tạo rotor (cực ẩn/cực lồi)."
  },
  "i0krsw:4": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Giữ P = const, muốn chỉnh Q của MF đồng bộ nối lưới → thay đổi dòng điện kích thích I<sub>t</sub> (thừa phát Q, thiếu nhận Q).",
    "hint": "Khi giữ P không đổi trong lưới vô cùng lớn, điều chỉnh dòng kích từ I<sub>t</sub> làm thay đổi sức điện động E₀ và qua đó điều chỉnh Q phát hay nhận."
  },
  "i0krsw:5": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Phương pháp TỰ ĐỒNG BỘ: không cần so sánh áp, tần số, góc pha — đóng lưới khi chưa kích từ rồi mới đóng kích từ.",
    "hint": "Phân biệt hòa đồng bộ chính xác (kiểm tra đủ 4 điều kiện) với phương pháp đóng máy phát chưa kích từ ở tốc độ gần đồng bộ rồi mới đóng kích từ."
  },
  "i0krsw:6": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "2 phương pháp hòa đồng bộ chính xác: dùng bộ đồng bộ kiểu ánh sáng (đèn tối/quay) và kiểu điện từ (đồng bộ kế).",
    "hint": "Hòa đồng bộ chính xác dùng các thiết bị chỉ thị so sánh điện áp/tần số/pha (kiểu ánh sáng hoặc kiểu điện từ), không bao gồm 'tự đồng bộ'."
  },
  "i0krsw:7": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Chỉnh Q của ĐỘNG CƠ đồng bộ cũng bằng thay đổi dòng kích thích I<sub>t</sub> (đường cong chữ V; kích thích thừa để bù cosφ!).",
    "hint": "Động cơ đồng bộ thay đổi chế độ quá kích từ / thiếu kích từ (đường cong hình chữ V) để điều chỉnh Q bằng đại lượng nào?"
  },
  "i0krsw:8": {
    "topicId": "db_pt_cs",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MF đồng bộ cực ẩn không bão hòa: <span class=\"dot\">U</span> = <span class=\"dot\">E</span>₀ − j<span class=\"dot\">I</span>x<sub>đb</sub> − <span class=\"dot\">I</span>r<sub>ư</sub> (cả 2 sụt áp đều mang dấu TRỪ!).",
    "hint": "Ở máy phát đồng bộ cực ẩn không bão hòa, điện áp đầu cực <span class=\"dot\">U</span> bằng sđđ không tải <span class=\"dot\">E</span>₀ trừ sụt áp trên điện kháng đồng bộ jx<sub>đb</sub> và điện trở phần ứng r<sub>ư</sub>."
  },
  "i0krsw:9": {
    "topicId": "db_pt_cs",
    "isCalc": false,
    "inRealExam": false,
    "tip": "ĐỘNG CƠ đồng bộ lấy điện từ lưới ở stator → P<sub>đt</sub> = P₁ − (ΔP<sub>Cu</sub> + ΔP<sub>Fe</sub>) (trừ tổn hao điện stator trước!).",
    "hint": "Với động cơ đồng bộ, P₁ là công suất điện vào stator — trừ các tổn hao trên stator (đồng và sắt) sẽ thu được công suất điện từ P<sub>đt</sub>."
  },
  "i0krsw:10": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "3 cách mở máy ĐC đồng bộ: không đồng bộ (lồng sóc cản — phổ biến nhất), hòa đồng bộ (động cơ phụ), và biến tần.",
    "hint": "Động cơ đồng bộ không có mô-men khởi động trung bình lúc đứng yên — hãy nhớ 3 kỹ thuật giúp kéo rotor lên gần tốc độ đồng bộ trước khi vào đồng bộ."
  },
  "i0krsw:11": {
    "topicId": "db_hoa_dieu_chinh",
    "isCalc": false,
    "inRealExam": false,
    "tip": "4 điều kiện hòa // MF đồng bộ: cùng U, cùng f, cùng thứ tự pha, trùng pha (KHÔNG cần cùng công suất hay tốc độ quay!).",
    "hint": "Khi đóng máy phát xoay chiều 3 pha vào lưới, cần đồng nhất những đại lượng nào về độ lớn điện áp, tần số, thứ tự pha và góc pha để tránh dòng xung kích?"
  },
  "i0krsw:12": {
    "topicId": "db_pt_cs",
    "isCalc": false,
    "inRealExam": false,
    "tip": "MÁY PHÁT đồng bộ nhận cơ ở trục → P<sub>đt</sub> = P₁ − (ΔP<sub>cơ</sub> + ΔP<sub>t</sub> + ΔP<sub>f</sub>) (trừ tổn hao cơ & kích từ trước!).",
    "hint": "Với máy phát đồng bộ, P₁ là công suất cơ đưa vào trục — trừ tổn hao cơ, tổn hao phụ (và kích từ nếu đồng trục) sẽ ra P<sub>đt</sub>."
  },
  "i0krsw:13": {
    "topicId": "db_cau_tao_pu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Phản ứng phần ứng MĐĐB phụ thuộc cả TRỊ SỐ dòng tải lẫn TÍNH CHẤT tải (R: ngang trục; L: khử từ; C: trợ từ).",
    "hint": "Phản ứng phần ứng MĐĐB có cường độ phụ thuộc độ lớn dòng tải và tính chất (khử từ, trợ từ hay ngang trục) phụ thuộc góc lệch pha tải."
  },
  "i0krsw:14": {
    "topicId": "db_cau_tao_pu",
    "isCalc": false,
    "inRealExam": false,
    "tip": "Gọi là đồng bộ vì tốc độ quay của rotor luôn BẰNG tốc độ từ trường quay: n = n₁ = 60f/p.",
    "hint": "Tên gọi 'đồng bộ' biểu thị mối quan hệ tốc độ giữa rotor n và từ trường quay stator n₁ (ứng với hệ số trượt s = 0)."
  },
  "i0krsw:15": {
    "topicId": "db_cau_tao_pu",
    "isCalc": false,
    "inRealExam": true,
    "tip": "Ở MĐĐB công suất TB–lớn: Rotor là PHẦN CẢM (phần quay mang cực từ kích thích DC).",
    "hint": "Trong máy điện đồng bộ công suất trung bình và lớn, Stator đã là phần ứng thì phần quay (Rotor) mang cuộn kích từ DC đóng vai trò gì?"
  }
};
