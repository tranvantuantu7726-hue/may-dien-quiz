// Generated & Python-verified HCMUTE Máy Điện Essay dataset (SCB K23)
// 4 SCB Essay Form Sections + 38 Written Exam Problems (8 Tổ nối dây + 10 MĐMC + 10 MBA + 10 KĐB)
window.ESSAY_DATA = {
  "meta": {
    "title": "Tự Luận Máy Điện · SCB K23 (HCMUTE)",
    "subtitle": "Gồm Mục SCB tóm tắt công thức/form giải và 38 bài tập Tự luận chuẩn cuối kỳ có sẵn dòng gạch ngang để in A4 luyện viết tay.",
    "examFormat": "Cấu trúc Tự luận Cuối kỳ: 4 phần × 1 câu (1,5 điểm/câu = 6,0 điểm) · Không dùng tài liệu",
    "totalCount": 38,
    "sampleExamCount": 4
  },
  "parts": [
    {
      "id": "tnd",
      "short": "1. Tổ nối dây",
      "title": "Phần 1 · Tổ nối dây MBA 3 pha",
      "count": 8,
      "weight": "1,5 điểm/câu"
    },
    {
      "id": "mdmc",
      "short": "2. MĐMC",
      "title": "Phần 2 · Máy điện một chiều",
      "count": 10,
      "weight": "1,5 điểm/câu"
    },
    {
      "id": "mba",
      "short": "3. MBA",
      "title": "Phần 3 · Máy biến áp & Ghép song song",
      "count": 10,
      "weight": "1,5 điểm/câu"
    },
    {
      "id": "kdb",
      "short": "4. MĐ KĐB",
      "title": "Phần 4 · Máy điện không đồng bộ 3 pha",
      "count": 10,
      "weight": "1,5 điểm/câu"
    }
  ],
  "scbSections": [
    {
      "id": "scb_tnd",
      "badge": "Phần 1 · 1,5 điểm",
      "title": "Form 1 · Tổ nối dây Máy biến áp 3 pha (Vẽ & Xác định giờ)",
      "formulas": [
        {
          "name": "Quy luật chẵn / lẻ",
          "eq": "Cùng kiểu (Y/Y, Δ/Δ) → <b>Giờ CHẴN</b> (12, 2, 4, 6, 8, 10) &nbsp;|&nbsp; Khác kiểu (Y/Δ, Δ/Y) → <b>Giờ LẺ</b> (11, 1, 3, 5, 7, 9)"
        },
        {
          "name": "Quy luật dịch pha & đảo cực tính",
          "eq": "Dịch vòng 1 bước (a,b,c → b,c,a): <b>+4 giờ</b> &nbsp;·&nbsp; Dịch 2 bước (→ c,a,b): <b>+8 giờ</b> &nbsp;·&nbsp; Đảo đầu–cuối thứ cấp: <b>+6 giờ</b>"
        },
        {
          "name": "Bộ chuẩn học thuộc nhanh",
          "eq": "Y/Y: (a,b,c)=<b>12h</b>, (b,c,a)=<b>4h</b>, (c,a,b)=<b>8h</b> &nbsp;|&nbsp; Y/Δ thuận (a–z, b–x, c–y): (a,b,c)=<b>11h</b>, (b,c,a)=<b>3h</b>, (c,a,b)=<b>7h</b>"
        }
      ],
      "steps": [
        "<b>Bước 1:</b> Luôn vẽ sơ cấp chuẩn (trụ I–II–III đặt <b>A–B–C</b> trên, <b>X–Y–Z</b> dưới) và xác định kim phút <i>Ė</i><sub>AB</sub> (hướng từ B về A) chỉ 12h.",
        "<b>Bước 2:</b> Phân tích số giờ yêu cầu thành: <i>Giờ chuẩn</i> + <i>Dịch vòng (+4/+8)</i> + <i>Đảo đầu–cuối (+6 nếu cần)</i>.",
        "<b>Bước 3:</b> Đặt ký hiệu thứ cấp lên 3 trụ tương ứng, vẽ dây nối Y/Y<sub>0</sub>/Δ rồi kiểm tra lại chiều vectơ <i>Ė</i><sub>ab</sub> (từ b về a) so với <i>Ė</i><sub>AB</sub> theo chiều kim đồng hồ."
      ],
      "trap": "Đừng quên chỉ số <b>0</b> (Y<sub>0</sub>) khi có dây trung tính đưa ra ngoài; mọi bài vẽ đều cần đủ 2 hình: <b>sơ đồ đấu dây 3 trụ</b> + <b>đồ thị vectơ đồng hồ</b>."
    },
    {
      "id": "scb_mdmc",
      "badge": "Phần 2 · 1,5 điểm",
      "title": "Form 2 · Máy điện một chiều (Động cơ vs Máy phát)",
      "formulas": [
        {
          "name": "Phân biệt Máy phát (+) vs Động cơ (−)",
          "eq": "<b>MF:</b> <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub></span></span>; &nbsp;<i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub>; &nbsp;<i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> + 2Δ<i>U</i><sub>tx</sub><br><b>ĐC:</b> <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub>·<i>η</i></span></span>; &nbsp;<i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t</sub>; &nbsp;<i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> − 2Δ<i>U</i><sub>tx</sub>"
        },
        {
          "name": "Sức điện động, từ thông & số nhánh a",
          "eq": "<i>E</i><sub>ư</sub> = <span class=\"frac\"><span><i>pN</i></span><span>60<i>a</i></span></span>·<i>Φ</i>·<i>n</i> &nbsp;⇒&nbsp; <i>Φ</i> = <span class=\"frac\"><span>60<i>aE</i><sub>ư</sub></span><span><i>pNn</i></span></span> &nbsp;|&nbsp; Xếp đơn: <b><i>a</i> = <i>p</i></b> · Sóng đơn: <b><i>a</i> = 1</b>"
        },
        {
          "name": "Công suất điện từ & Mô-men",
          "eq": "<i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub>·<i>I</i><sub>ư</sub> &nbsp;·&nbsp; <i>M</i><sub>đm</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> &nbsp;·&nbsp; <i>M</i><sub>đt</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>đm</sub></span></span> &nbsp;(<i>C</i><sub>M</sub> = <span class=\"frac\"><span><i>pN</i></span><span>2π<i>a</i></span></span>)"
        }
      ],
      "steps": [
        "<b>Bước 1:</b> Khoanh tròn đề bài là <b>Động cơ (−, có <i>η</i>)</b> hay <b>Máy phát (+, không <i>η</i>)</b> và kiểu kích từ (song song / nối tiếp / hỗn hợp).",
        "<b>Bước 2:</b> Đổi <i>P</i><sub>đm</sub> (kW → W), tính <i>I</i><sub>đm</sub> → <i>I</i><sub>t</sub> = <i>U</i><sub>đm</sub>/<i>R</i><sub>t</sub> → <i>I</i><sub>ư</sub> → <i>E</i><sub>ư</sub>.",
        "<b>Bước 3:</b> Tính <i>Φ</i> (nhớ kiểm tra <b>xếp đơn <i>a</i> = <i>p</i></b> vs <b>sóng đơn <i>a</i> = 1</b>), <i>P</i><sub>đt</sub>, <i>M</i><sub>đt</sub>, <i>M</i><sub>đm</sub> và đối chiếu điều kiện vật lý."
      ],
      "trap": "<b>Đính chính SCB K23:</b> (1) <i>C</i><sub>M</sub> = <i>pN</i>/(2π<i>a</i>) chứ KHÔNG phải <i>pN</i>/(60<i>a</i>); (2) Điều kiện <i>η</i><sub>max</sub> là <i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> = Δ<i>P</i><sub>cđ</sub> (SCB câu 9b đặt <i>η</i> = 1 là sai!)."
    },
    {
      "id": "scb_mba",
      "badge": "Phần 3 · 1,5 điểm",
      "title": "Form 3 · Máy biến áp & 3 MBA làm việc song song",
      "formulas": [
        {
          "name": "Thành phần ngắn mạch & ΔU%",
          "eq": "<i>u</i><sub>nr</sub>% = <span class=\"frac\"><span><i>P</i><sub>n</sub>(W)</span><span>10·<i>S</i><sub>đm</sub>(kVA)</span></span> &nbsp;·&nbsp; <i>u</i><sub>nx</sub>% = √(<i>u</i><sub>n</sub>%<sup>2</sup> − <i>u</i><sub>nr</sub>%<sup>2</sup>) &nbsp;·&nbsp; Δ<i>U</i>% = <i>β</i>(<i>u</i><sub>nr</sub>%cos<i>φ</i><sub>2</sub> ± <i>u</i><sub>nx</sub>%sin<i>φ</i><sub>2</sub>)"
        },
        {
          "name": "Hiệu suất & Số vòng dây",
          "eq": "<i>η</i>% = (1 − <span class=\"frac\"><span><i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub></span><span><i>βS</i><sub>đm</sub>cos<i>φ</i><sub>2</sub> + <i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub></span></span>)×100% &nbsp;·&nbsp; <i>W</i><sub>1</sub> = <span class=\"frac\"><span><i>U</i><sub>1</sub></span><span>4,44<i>fB</i><sub>m</sub><i>S</i><sub>fe</sub></span></span>"
        },
        {
          "name": "3 MBA song song (cực hay thi!)",
          "eq": "<i>a</i> = Σ<span class=\"frac\"><span><i>S</i><sub>đmi</sub></span><span><i>u</i><sub>ni</sub>%</span></span> &nbsp;·&nbsp; <i>S</i><sub>i</sub> = <span class=\"frac\"><span><i>S</i></span><span><i>u</i><sub>ni</sub>%·<i>a</i></span></span>·<i>S</i><sub>đmi</sub> &nbsp;·&nbsp; <i>S</i><sub>max</sub> = <i>a</i>·<i>u</i><sub>n,min</sub>% &nbsp;(quá tải 20%: ×1,2)"
        }
      ],
      "steps": [
        "<b>Bước 1 (MBA đơn):</b> Đồng nhất đơn vị (W vs kW, VA vs kVA, cm<sup>2</sup> → 10<sup>−4</sup> m<sup>2</sup>). Xác định rõ 1 pha hay 3 pha, đấu Y hay Δ phía sơ cấp.",
        "<b>Bước 2 (Tham số thí nghiệm):</b> Luôn tính theo <b>đại lượng pha</b>: <i>Z</i><sub>0</sub> = <i>U</i><sub>1p</sub>/<i>I</i><sub>0p</sub>, <i>r</i><sub>0</sub> = <i>P</i><sub>0</sub>/(3<i>I</i><sub>0p</sub><sup>2</sup>), <i>r</i><sub>n</sub> = <i>P</i><sub>n</sub>/(3<i>I</i><sub>1p</sub><sup>2</sup>).",
        "<b>Bước 3 (3 MBA //):</b> Tính hệ số tổng <i>a</i> → tính <i>S</i><sub>I</sub>, <i>S</i><sub>II</sub>, <i>S</i><sub>III</sub> (kiểm tra tổng = <i>S</i>) → chọn máy có <b><i>u</i><sub>n</sub>% nhỏ nhất</b> để tính <i>S</i><sub>max</sub>."
      ],
      "trap": "<b>Đính chính SCB K23:</b> (1) Câu 16b tính <i>U</i><sub>2</sub> phải trừ độ sụt áp Δ<i>U</i>% (<i>U</i><sub>2</sub> = <i>U</i><sub>2đm</sub>(1 − Δ<i>U</i>%/100)); (2) Trong Δ<i>U</i>%, tải cảm dấu (+), tải dung dấu (−)."
    },
    {
      "id": "scb_kdb",
      "badge": "Phần 4 · 1,5 điểm",
      "title": "Form 4 · Máy điện không đồng bộ 3 pha",
      "formulas": [
        {
          "name": "Tốc độ, trượt & Đọc nhãn Δ/Y",
          "eq": "<i>n</i><sub>1</sub> = <span class=\"frac\"><span>60<i>f</i></span><span><i>p</i></span></span> &nbsp;·&nbsp; <i>s</i> = <span class=\"frac\"><span><i>n</i><sub>1</sub> − <i>n</i></span><span><i>n</i><sub>1</sub></span></span> &nbsp;·&nbsp; <i>f</i><sub>2</sub> = <i>s</i>·<i>f</i> &nbsp;|&nbsp; <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span>√3·<i>U</i><sub>d</sub>·cos<i>φ</i>·<i>η</i></span></span>"
        },
        {
          "name": "Giản đồ công suất & Mô-men",
          "eq": "<i>P</i><sub>1</sub> − (Δ<i>P</i><sub>Cu1</sub> + Δ<i>P</i><sub>Fe</sub>) = <i>P</i><sub>đt</sub> &nbsp;·&nbsp; Δ<i>P</i><sub>Cu2</sub> = <i>sP</i><sub>đt</sub> &nbsp;·&nbsp; <i>P</i><sub>cơ</sub> = (1−<i>s</i>)<i>P</i><sub>đt</sub> = <i>P</i><sub>2</sub> + Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub><br><i>M</i><sub>đm</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> &nbsp;·&nbsp; <i>M</i><sub>đt</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>1</sub></span></span>"
        },
        {
          "name": "Mở máy & Điều chỉnh tốc độ",
          "eq": "Điện kháng hệ số <i>k</i>: <i>I</i>'<sub>mm</sub> = <i>kI</i><sub>mm</sub>, <b><i>M</i>'<sub>mm</sub> = <i>k</i><sup>2</sup><i>M</i><sub>mm</sub></b> &nbsp;|&nbsp; Thêm <i>r</i>'<sub>f</sub> (<i>M</i>=const): <span class=\"frac\"><span><i>s</i>'</span><span><i>s</i></span></span> = <span class=\"frac\"><span><i>r</i>'<sub>2</sub> + <i>r</i>'<sub>f</sub></span><span><i>r</i>'<sub>2</sub></span></span>"
        }
      ],
      "steps": [
        "<b>Bước 1:</b> Đọc nhãn <i>U</i><sub>d</sub> (số nhỏ đi với Δ, số lớn đi với Y) để xác định kiểu đấu và tìm <i>n</i><sub>1</sub> (3000 / 1500 / 1000 / 750 vg/ph).",
        "<b>Bước 2:</b> Đi đúng chiều giản đồ <i>P</i><sub>1</sub> → <i>P</i><sub>đt</sub> → <i>P</i><sub>cơ</sub> → <i>P</i><sub>2</sub>; chú ý khi đấu Δ thì Δ<i>P</i><sub>Cu1</sub> = 3(<i>I</i><sub>đm</sub>/√3)<sup>2</sup><i>R</i><sub>1</sub> = <i>I</i><sub>đm</sub><sup>2</sup><i>R</i><sub>1</sub>.",
        "<b>Bước 3:</b> Kiểm tra chặt chẽ: 0 &lt; <i>s</i> &lt; 0,1 (định mức), 0 &lt; <i>η</i> &lt; 100%, <i>P</i><sub>1</sub> &gt; <i>P</i><sub>đt</sub> &gt; <i>P</i><sub>cơ</sub> &gt; <i>P</i><sub>2</sub>, và <i>M</i><sub>đt</sub> chia <b><i>n</i><sub>1</sub></b>."
      ],
      "trap": "3 bẫy hay mất điểm nhất: (1) Quên bình phương <b><i>k</i><sup>2</sup></b> khi tính mô-men mở máy qua điện kháng; (2) Nhầm <i>I</i><sub>1p</sub> khi đấu Δ; (3) Chia <i>M</i><sub>đt</sub> cho <i>n</i><sub>đm</sub> thay vì <i>n</i><sub>1</sub>."
    }
  ],
  "problems": [
    {
      "id": "tnd_1",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn & đồ thị vectơ tổ nối dây Y/Y-4",
      "prompt": "Hãy vẽ sơ đồ đấu dây quấn và đồ thị vectơ sức điện động ứng với máy biến áp 3 pha có tổ nối dây <b>Y/Y-4</b>.",
      "svgSpec": {
        "label": "Y/Y-4",
        "pri": "Y",
        "sec": "Y",
        "hour": 4,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "Y",
        "secTop": [
          "b",
          "c",
          "a"
        ],
        "secBot": [
          "y",
          "z",
          "x"
        ],
        "secConn": "Y"
      },
      "steps": [
        "<b>Bước 1 (Xác định góc lệch pha):</b> Tổ nối dây <b>Y/Y-4</b> có kim giờ chỉ số 4 ⇒ vectơ dây thứ cấp <i>Ė</i><sub>ab</sub> chậm pha hơn <i>Ė</i><sub>AB</sub> một góc 4 × 30° = <b>120°</b> (trùng hướng với <i>Ė</i><sub>BC</sub> của sơ cấp).",
        "<b>Bước 2 (Đấu sơ cấp Y chuẩn):</b> Nối chụm 3 đầu cuối <b>X – Y – Z</b> thành điểm trung tính; 3 đầu đầu <b>A, B, C</b> đặt theo thứ tự từ trái sang phải trên 3 trụ I, II, III. Vẽ tam giác vectơ A–B–C với <i>Ė</i><sub>A</sub> hướng 12h (vectơ <i>Ė</i><sub>AB</sub> đi từ B đến A).",
        "<b>Bước 3 (Dịch vòng thứ tự pha thứ cấp):</b> Vì cùng kiểu đấu Y/Y và lệch 120° (giờ chẵn 4), ta giữ nguyên cực tính (không đảo đầu–cuối) và <b>dịch vòng thuận 1 bước</b> ký hiệu thứ cấp trên 3 trụ I, II, III thành <b>b – c – a</b> (đầu trên) và nối chụm <b>y – z – x</b> ở dưới thành điểm sao thứ cấp.",
        "<b>Bước 4 (Kiểm chứng trên đồng hồ vectơ):</b> Trên trụ I (pha A), cuộn thứ cấp là pha b ⇒ <i>Ė</i><sub>b</sub> cùng chiều <i>Ė</i><sub>A</sub>; trụ II có <i>Ė</i><sub>c</sub> cùng chiều <i>Ė</i><sub>B</sub>; trụ III có <i>Ė</i><sub>a</sub> cùng chiều <i>Ė</i><sub>C</sub>. Nối vectơ <i>Ė</i><sub>ab</sub> (từ b đến a) thấy trùng chiều <i>Ė</i><sub>BC</sub>, tức chậm 120° so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>4 giờ (Y/Y-4)</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C trên, X–Y–Z chụm dưới); Thứ cấp đấu Y dịch pha 1 bước (b–c–a trên, y–z–x chụm dưới).",
      "tip": "Mẹo nhanh Y/Y: 12h → (a,b,c); dịch sang trái 1 bước (b,c,a) tăng +4h thành <b>4h</b>; dịch thêm 1 bước (c,a,b) thành <b>8h</b>. Đảo đầu–cuối sẽ cộng thêm 6h!"
    },
    {
      "id": "tnd_2",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 16",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn & đồ thị vectơ tổ nối dây Y/Y-8",
      "prompt": "Hãy vẽ sơ đồ đấu dây quấn và đồ thị vectơ sức điện động ứng với máy biến áp 3 pha có tổ nối dây <b>Y/Y-8</b>.",
      "svgSpec": {
        "label": "Y/Y-8",
        "pri": "Y",
        "sec": "Y",
        "hour": 8,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "Y",
        "secTop": [
          "c",
          "a",
          "b"
        ],
        "secBot": [
          "z",
          "x",
          "y"
        ],
        "secConn": "Y"
      },
      "steps": [
        "<b>Bước 1 (Góc lệch pha):</b> Tổ <b>Y/Y-8</b> ⇒ <i>Ė</i><sub>ab</sub> chậm hơn <i>Ė</i><sub>AB</sub> góc 8 × 30° = <b>240°</b> (tức sớm hơn 120°, trùng hướng với <i>Ė</i><sub>CA</sub>).",
        "<b>Bước 2 (Sơ cấp Y chuẩn):</b> Đặt <b>A, B, C</b> phía trên 3 trụ I, II, III; nối chụm <b>X – Y – Z</b> phía dưới.",
        "<b>Bước 3 (Thứ cấp Y dịch pha 2 bước):</b> Không đảo cực tính, dịch vòng thứ tự pha thứ cấp trên 3 trụ thành <b>c – a – b</b> ở đầu trên và nối chụm <b>z – x – y</b> ở đầu dưới.",
        "<b>Bước 4 (Kiểm chứng):</b> <i>Ė</i><sub>c</sub> ∥ <i>Ė</i><sub>A</sub>, <i>Ė</i><sub>a</sub> ∥ <i>Ė</i><sub>B</sub>, <i>Ė</i><sub>b</sub> ∥ <i>Ė</i><sub>C</sub> ⇒ vectơ <i>Ė</i><sub>ab</sub> (từ b đến a) quay 240° theo chiều kim đồng hồ so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>8 giờ (Y/Y-8)</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C trên, X–Y–Z chụm); Thứ cấp đấu Y (c–a–b trên, z–x–y chụm).",
      "tip": "Nhớ quy luật chu kỳ 4 giờ: (a,b,c) = 12h → (b,c,a) = 4h → (c,a,b) = <b>8h</b>."
    },
    {
      "id": "tnd_3",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 15",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn & đồ thị vectơ tổ nối dây Y/Y-10",
      "prompt": "Hãy vẽ sơ đồ đấu dây quấn và đồ thị vectơ sức điện động ứng với máy biến áp 3 pha có tổ nối dây <b>Y/Y-10</b>.",
      "svgSpec": {
        "label": "Y/Y-10",
        "pri": "Y",
        "sec": "Y",
        "hour": 10,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "Y",
        "secTop": [
          "y",
          "z",
          "x"
        ],
        "secBot": [
          "b",
          "c",
          "a"
        ],
        "secConn": "Y"
      },
      "steps": [
        "<b>Bước 1 (Tách số giờ):</b> Ta thấy <b>10 = 4 + 6</b>. Điều này nghĩa là lấy cấu hình <b>Y/Y-4</b> (dịch vòng b–c–a) rồi <b>đảo cực tính đầu–cuối</b> của thứ cấp (+6 giờ = xoay ngược 180°).",
        "<b>Bước 2 (Sơ cấp Y chuẩn):</b> Đặt <b>A, B, C</b> trên, nối chụm <b>X – Y – Z</b> dưới.",
        "<b>Bước 3 (Thứ cấp Y đảo cực tính):</b> Nối chụm 3 đầu <b>y – z – x</b> phía trên (tạo trung tính) và đưa 3 đầu <b>b – c – a</b> ra phía dưới (hoặc đặt x, y, z chụm trên và c, a, b tương ứng với trụ: trụ I là y/b, trụ II là z/c, trụ III là x/a).",
        "<b>Bước 4 (Kiểm chứng):</b> Vì đảo đầu–cuối nên <i>Ė</i><sub>b</sub> ngược chiều <i>Ė</i><sub>A</sub>, <i>Ė</i><sub>c</sub> ngược chiều <i>Ė</i><sub>B</sub>, <i>Ė</i><sub>a</sub> ngược chiều <i>Ė</i><sub>C</sub> ⇒ vectơ <i>Ė</i><sub>ab</sub> xoay thêm 180° từ 4h thành <b>10 giờ (Y/Y-10)</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C trên, X–Y–Z chụm); Thứ cấp nối chụm (y–z–x) phía trên và đưa đầu pha (b–c–a) xuống dưới trên 3 trụ I–II–III.",
      "tip": "Mẹo tách +6h cho giờ chẵn lẻ đảo cực tính: 6 = 12+6, <b>10 = 4+6</b>, 2 = 8+6. Cứ nhớ đảo đầu–cuối thứ cấp là cộng thêm 6 giờ!"
    },
    {
      "id": "tnd_4",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 9",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn & đồ thị vectơ tổ nối dây Y/Δ-3",
      "prompt": "Hãy vẽ sơ đồ đấu dây quấn và đồ thị vectơ sức điện động ứng với máy biến áp 3 pha có tổ nối dây <b>Y/Δ-3</b>.",
      "svgSpec": {
        "label": "Y/Δ-3",
        "pri": "Y",
        "sec": "D",
        "hour": 3,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "Y",
        "secTop": [
          "b",
          "c",
          "a"
        ],
        "secBot": [
          "y",
          "z",
          "x"
        ],
        "secConn": "D_AZ"
      },
      "steps": [
        "<b>Bước 1 (Nhận diện Y/Δ chuẩn 11h):</b> Với sơ cấp đấu Y chuẩn (A–B–C trên, X–Y–Z chụm dưới) và thứ cấp đấu Δ kiểu <b>a–z, b–x, c–y</b> (trên 3 trụ a–b–c), ta được tổ chuẩn <b>Y/Δ-11</b> (<i>Ė</i><sub>ab</sub> sớm 30° so với <i>Ė</i><sub>AB</sub>).",
        "<b>Bước 2 (Tịnh tiến từ 11h sang 3h):</b> Từ 11h sang 3h cần tăng thêm <b>+4 giờ</b> (11 + 4 = 15 ≡ 3 mod 12). Tăng +4 giờ tương ứng <b>dịch vòng thuận 1 bước</b> ký hiệu thứ cấp trên 3 trụ: (a, b, c) → <b>(b, c, a)</b>.",
        "<b>Bước 3 (Đấu Δ khép kín ở thứ cấp):</b> Trên 3 trụ đặt đầu trên là <b>b – c – a</b>, đầu dưới là <b>y – z – x</b>. Vẫn đấu tam giác kiểu thuận: nối <b>b–x</b>, <b>c–y</b>, <b>a–z</b> (mỗi đầu pha nối với đầu cuối pha trước đó).",
        "<b>Bước 4 (Kiểm chứng):</b> Vectơ cạnh <i>Ė</i><sub>ab</sub> cùng chiều với <i>Ė</i><sub>a</sub> (trên trụ III, tức cùng chiều <i>Ė</i><sub>C</sub>). So với <i>Ė</i><sub>AB</sub> (hướng 12h lệch 30° trái so với <i>Ė</i><sub>A</sub>), <i>Ė</i><sub>ab</sub> chậm đúng <b>90° = 3 giờ ⇒ Y/Δ-3</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đặt (b–c–a) trên, (y–z–x) dưới và đấu Δ kiểu thuận (a–z, b–x, c–y).",
      "tip": "Bộ ba Y/Δ đấu thuận (a–z, b–x, c–y): (a,b,c) = <b>11h</b> → (b,c,a) = <b>3h</b> → (c,a,b) = <b>7h</b>. Học thuộc đúng 1 dòng này vẽ được cả 3 đề!"
    },
    {
      "id": "tnd_5",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 10",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": true,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn & đồ thị vectơ tổ nối dây Y/Δ-7",
      "prompt": "Hãy vẽ sơ đồ đấu dây quấn và đồ thị vectơ sức điện động ứng với máy biến áp 3 pha có tổ nối dây <b>Y/Δ-7</b>. <i>(Dạng trọng tâm cuối kỳ)</i>",
      "svgSpec": {
        "label": "Y/Δ-7",
        "pri": "Y",
        "sec": "D",
        "hour": 7,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "Y",
        "secTop": [
          "c",
          "a",
          "b"
        ],
        "secBot": [
          "z",
          "x",
          "y"
        ],
        "secConn": "D_AZ"
      },
      "steps": [
        "<b>Bước 1 (Liên hệ tổ chuẩn Y/Δ-11):</b> Từ 11h đến 7h cần cộng <b>+8 giờ</b> (11 + 8 = 19 ≡ 7 mod 12), tương ứng <b>dịch vòng thuận 2 bước</b> ký hiệu thứ cấp: (a, b, c) → (b, c, a) → <b>(c, a, b)</b>.",
        "<b>Bước 2 (Đấu sơ cấp Y):</b> Ba trụ I, II, III đặt <b>A – B – C</b> phía trên; nối chụm <b>X – Y – Z</b> phía dưới.",
        "<b>Bước 3 (Đấu thứ cấp Δ):</b> Ba trụ I, II, III đặt đầu trên là <b>c – a – b</b>, đầu dưới là <b>z – x – y</b>. Nối tam giác kiểu thuận: <b>a–z</b>, <b>b–x</b>, <b>c–y</b>.",
        "<b>Bước 4 (Kiểm chứng):</b> Trên trụ II (pha B), cuộn thứ cấp là pha a ⇒ <i>Ė</i><sub>a</sub> ∥ <i>Ė</i><sub>B</sub>. Trong tam giác (a–z, b–x, c–y), vectơ dây <i>Ė</i><sub>ab</sub> (đi từ b về a) nằm trên cạnh hướng cùng <i>Ė</i><sub>B</sub>, chậm hơn <i>Ė</i><sub>AB</sub> đúng <b>210° = 7 giờ ⇒ Y/Δ-7</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đặt (c–a–b) trên, (z–x–y) dưới và đấu Δ thuận (a–z, b–x, c–y).",
      "tip": "Hoặc dùng cách khác: Y/Δ-1 đấu ngược (a–y, b–z, c–x) rồi đảo đầu–cuối (+6h) cũng ra Y/Δ-7! Khi thi nên ưu tiên cách dịch vòng từ Y/Δ-11 cho khó sai cực tính."
    },
    {
      "id": "tnd_6",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn & đồ thị vectơ tổ nối dây Y/Δ-9",
      "prompt": "Hãy vẽ sơ đồ đấu dây quấn và đồ thị vectơ sức điện động ứng với máy biến áp 3 pha có tổ nối dây <b>Y/Δ-9</b>.",
      "svgSpec": {
        "label": "Y/Δ-9",
        "pri": "Y",
        "sec": "D",
        "hour": 9,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "Y",
        "secTop": [
          "z",
          "x",
          "y"
        ],
        "secBot": [
          "c",
          "a",
          "b"
        ],
        "secConn": "D_AY"
      },
      "steps": [
        "<b>Bước 1 (Tách số giờ):</b> Ta có <b>9 = 3 + 6</b> (đảo đầu–cuối của Y/Δ-3) hoặc lấy <b>Y/Δ-1</b> (đấu Δ ngược a–y, b–z, c–x) rồi dịch vòng +8h thành (c, a, b) phía dưới.",
        "<b>Bước 2 (Cách SCB K23 chuẩn):</b> Sơ cấp đấu Y chuẩn (<b>A – B – C</b> trên, <b>X – Y – Z</b> chụm dưới). Thứ cấp đặt đảo cực tính trên 3 trụ I–II–III: đầu trên là <b>z – x – y</b>, đầu dưới là <b>c – a – b</b>.",
        "<b>Bước 3 (Đấu Δ khép kín):</b> Nối tam giác <b>c–x</b>, <b>a–y</b>, <b>b–z</b> (xem hình vẽ tương ứng câu 14 SCB K23).",
        "<b>Bước 4 (Kiểm chứng trên đồ thị vectơ):</b> Cuộn pha c đặt ngược trên trụ I (<i>Ė</i><sub>c</sub> ngược chiều <i>Ė</i><sub>A</sub>), pha a ngược trên trụ II (<i>Ė</i><sub>a</sub> ngược <i>Ė</i><sub>B</sub>), pha b ngược trên trụ III (<i>Ė</i><sub>b</sub> ngược <i>Ė</i><sub>C</sub>). Nối <i>Ė</i><sub>ab</sub> từ b đến a thấy lệch <b>270° (sớm 90°)</b> so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>9 giờ (Y/Δ-9)</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đảo đầu–cuối (z–x–y trên, c–a–b dưới) và nối Δ (a–y, b–z, c–x).",
      "tip": "Bộ ba Y/Δ giờ 1 – 5 – 9: đấu ngược (a–y, b–z, c–x) cho (a,b,c)=1h, (b,c,a)=5h, (c,a,b)=9h (hoặc đảo đầu–cuối từ 7h, 11h, 3h tương ứng)."
    },
    {
      "id": "tnd_7",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 5 & Đề thi mẫu",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "mode": "identify",
      "title": "Xác định tổ nối dây từ sơ đồ đấu dây (Δ/Δ-10)",
      "prompt": "Hãy vẽ đồ thị vectơ sức điện động, xác định và gọi tên tổ nối dây của máy biến áp 3 pha có sơ đồ đấu dây cho trên hình dưới đây.",
      "svgSpec": {
        "label": "Δ/Δ-10",
        "pri": "D",
        "sec": "D",
        "hour": 10,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "D_AY",
        "secTop": [
          "z",
          "x",
          "y"
        ],
        "secBot": [
          "c",
          "a",
          "b"
        ],
        "secConn": "D_AY"
      },
      "steps": [
        "<b>Bước 1 (Đọc sơ đồ đấu dây):</b> Sơ cấp đấu <b>Δ</b> nối các đỉnh <b>(A, Y) – (B, Z) – (C, X)</b>. Thứ cấp cũng đấu <b>Δ</b> nhưng đảo đầu–cuối trên 3 trụ I–II–III: đầu trên là <b>z – x – y</b>, đầu dưới là <b>c – a – b</b>, nối các đỉnh <b>(a, y) – (b, z) – (c, x)</b>.",
        "<b>Bước 2 (Vẽ tam giác vectơ sơ cấp):</b> Vẽ tam giác đều 3 pha với cạnh <i>Ė</i><sub>A</sub> (từ X→A), <i>Ė</i><sub>B</sub> (từ Y→B), <i>Ė</i><sub>C</sub> (từ Z→C) ghép đỉnh (A,Y), (B,Z), (C,X). Xác định vectơ dây <i>Ė</i><sub>AB</sub> (hướng từ B về A) làm kim phút chỉ 12h.",
        "<b>Bước 3 (Vẽ tam giác vectơ thứ cấp):</b> Dựa trên cùng trụ lõi thép: trụ I có pha c đảo ngược ⇒ <i>Ė</i><sub>c</sub> ngược chiều <i>Ė</i><sub>A</sub>; trụ II có pha a đảo ngược ⇒ <i>Ė</i><sub>a</sub> ngược chiều <i>Ė</i><sub>B</sub>; trụ III có pha b đảo ngược ⇒ <i>Ė</i><sub>b</sub> ngược chiều <i>Ė</i><sub>C</sub>. Ghép các đỉnh (a,y), (b,z), (c,x) thành tam giác thứ cấp.",
        "<b>Bước 4 (Đọc góc giờ):</b> So sánh vectơ dây <i>Ė</i><sub>ab</sub> (đi từ b đến a) với <i>Ė</i><sub>AB</sub>: <i>Ė</i><sub>ab</sub> chậm pha <b>300°</b> (tức sớm 60°) so với <i>Ė</i><sub>AB</sub> ⇒ kim giờ chỉ <b>10 giờ</b>. Kết luận: tổ nối dây <b>Δ/Δ-10</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Δ-10</b> (<i>Ė</i><sub>ab</sub> chậm 300° / sớm 60° so với <i>Ė</i><sub>AB</sub>).",
      "tip": "Kiểm tra nhanh: cả sơ cấp và thứ cấp cùng kiểu đấu Δ nên số giờ bắt buộc là <b>số CHẴN</b> (loại ngay các đáp án lẻ!)."
    },
    {
      "id": "tnd_8",
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 12",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "mode": "identify",
      "title": "Xác định tổ nối dây từ sơ đồ đấu dây (Δ/Y₀-5)",
      "prompt": "Hãy vẽ đồ thị vectơ sức điện động, xác định và gọi tên tổ nối dây của máy biến áp 3 pha có sơ đồ đấu dây cho trên hình dưới đây (thứ cấp có dây trung tính 0).",
      "svgSpec": {
        "label": "Δ/Y₀-5",
        "pri": "D",
        "sec": "Y0",
        "hour": 5,
        "priTop": [
          "A",
          "B",
          "C"
        ],
        "priBot": [
          "X",
          "Y",
          "Z"
        ],
        "priConn": "D_AY",
        "secTop": [
          "c",
          "a",
          "b"
        ],
        "secBot": [
          "z",
          "x",
          "y"
        ],
        "secConn": "Y0"
      },
      "steps": [
        "<b>Bước 1 (Đọc kiểu đấu dây):</b> Sơ cấp đấu <b>Δ</b> nối <b>(A, Y) – (B, Z) – (C, X)</b>. Thứ cấp đấu sao có dây trung tính đưa ra ngoài (<b>Y<sub>0</sub></b>): 3 đầu trên là <b>c – a – b</b>, 3 đầu dưới <b>z – x – y</b> nối chụm ra cực trung tính <b>0</b>.",
        "<b>Bước 2 (Vẽ vectơ sơ cấp Δ):</b> Vẽ tam giác sơ cấp nối (A,Y), (B,Z), (C,X) và xác định vectơ dây <i>Ė</i><sub>AB</sub> (hướng từ B về A).",
        "<b>Bước 3 (Vẽ vectơ thứ cấp Y<sub>0</sub>):</b> Cùng trụ, không đảo đầu–cuối ⇒ <i>Ė</i><sub>c</sub> ∥ <i>Ė</i><sub>A</sub> (trụ I), <i>Ė</i><sub>a</sub> ∥ <i>Ė</i><sub>B</sub> (trụ II), <i>Ė</i><sub>b</sub> ∥ <i>Ė</i><sub>C</sub> (trụ III). Nối đỉnh b sang a được vectơ dây <i>Ė</i><sub>ab</sub>.",
        "<b>Bước 4 (Đọc góc giờ):</b> Đo góc theo chiều kim đồng hồ từ <i>Ė</i><sub>AB</sub> đến <i>Ė</i><sub>ab</sub> được <b>150°</b> = 5 × 30° ⇒ kim giờ chỉ <b>5 giờ</b>. Vì thứ cấp có dây trung tính nên ký hiệu đầy đủ là <b>Δ/Y<sub>0</sub>-5</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Y<sub>0</sub>-5</b> (góc lệch 150°).",
      "tip": "Đừng quên chỉ số <b>0</b> ở Y<sub>0</sub> khi đề vẽ dây trung tính kéo ra ngoài! Sơ Δ / thứ Y khác kiểu nên giờ chắc chắn là <b>số LẺ</b>."
    },
    {
      "id": "mdmc_1",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 1",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Động cơ DC: Tính M<sub>đm</sub>, I<sub>đm</sub> và tổng tổn hao ΣΔP",
      "prompt": "Một động cơ điện một chiều có các số liệu sau: <i>P</i><sub>đm</sub> = 1,5 kW; điện áp định mức <i>U</i><sub>đm</sub> = 220 V; hiệu suất <i>η</i><sub>đm</sub> = 0,82; tốc độ <i>n</i><sub>đm</sub> = 1500 vòng/phút. Hãy xác định mô-men định mức, dòng điện định mức và tổng tổn hao trong máy.",
      "steps": [
        "<b>1. Mô-men định mức ở đầu trục:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>1,5 × 10<sup>3</sup></span><span>1500</span></span> = <b>9,55 N·m</b></div>",
        "<b>2. Dòng điện định mức (Động cơ ⇒ có <i>η</i> ở mẫu):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub> · <i>η</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>1500</span><span>220 × 0,82</span></span> ≈ <b>8,31 A</b></div>",
        "<b>3. Công suất đầu vào và tổng tổn hao trong máy:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>1500</span><span>0,82</span></span> ≈ 1829,27 W &nbsp;⇒&nbsp; ΣΔ<i>P</i> = <i>P</i><sub>1</sub> − <i>P</i><sub>đm</sub> ≈ <b>329,27 W</b></div>"
      ],
      "answer": "<i>M</i><sub>đm</sub> = 9,55 N·m; &nbsp;<i>I</i><sub>đm</sub> ≈ 8,31 A; &nbsp;ΣΔ<i>P</i> ≈ 329,27 W.",
      "tip": "Nhớ đổi <i>P</i><sub>đm</sub> từ kW sang W (×10<sup>3</sup>) trước khi tính <i>M</i><sub>đm</sub> và <i>I</i><sub>đm</sub>. Với Động cơ, <i>I</i><sub>đm</sub> luôn chia thêm <i>η</i><sub>đm</sub>."
    },
    {
      "id": "mdmc_2",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 2",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Máy phát DC: Tính I<sub>đm</sub>, mô-men động cơ sơ cấp & M<sub>đm</sub>",
      "prompt": "Máy phát điện một chiều có công suất định mức <i>P</i><sub>đm</sub> = 45 kW; <i>U</i><sub>đm</sub> = 220 V; <i>n</i><sub>đm</sub> = 1385 vòng/phút; <i>η</i><sub>đm</sub> = 0,91. Tính:<br>a. Dòng điện định mức.<br>b. Mô-men của động cơ sơ cấp kéo máy phát ở chế độ định mức.<br>c. Mô-men định mức.",
      "steps": [
        "<b>a. Dòng điện định mức (Máy phát ⇒ không có <i>η</i> ở mẫu):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>220</span></span> ≈ <b>204,55 A</b></div>",
        "<b>b. Mô-men của động cơ sơ cấp (dùng công suất đầu vào <i>P</i><sub>1</sub> = <i>P</i><sub>đm</sub>/<i>η</i><sub>đm</sub>):</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>0,91</span></span> ≈ 49450,55 W &nbsp;⇒&nbsp; <i>M</i><sub>sc</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>1</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>1385 × 0,91</span></span> ≈ <b>340,98 N·m</b></div>",
        "<b>c. Mô-men định mức (tương ứng công suất định mức <i>P</i><sub>đm</sub>):</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>1385</span></span> ≈ <b>310,29 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 204,55 A; &nbsp;b) <i>M</i><sub>sc</sub> ≈ 340,98 N·m; &nbsp;c) <i>M</i><sub>đm</sub> ≈ 310,29 N·m.",
      "tip": "Máy phát nhận cơ năng <i>P</i><sub>1</sub> = <i>P</i><sub>đm</sub>/<i>η</i> từ động cơ sơ cấp nên mô-men động cơ sơ cấp <i>M</i><sub>sc</sub> luôn lớn hơn <i>M</i><sub>đm</sub> (cụ thể <i>M</i><sub>sc</sub> = <i>M</i><sub>đm</sub>/<i>η</i>)."
    },
    {
      "id": "mdmc_3",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 3",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": false,
      "title": "Động cơ DC kích từ song song: Tính E<sub>ư</sub>, Φ<sub>đm</sub>, P<sub>đt</sub>, M<sub>đm</sub>",
      "prompt": "Một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 12 kW; <i>U</i><sub>đm</sub> = 250 V; điện trở kích từ <i>R</i><sub>t</sub> = 170 Ω; điện trở phần ứng <i>R</i><sub>ư</sub> = 0,25 Ω; <i>η</i> = 0,87; tốc độ định mức <i>n</i> = 1170 vòng/phút. Tổng số thanh dẫn <i>N</i> = 272, dây quấn xếp đơn <i>a</i> = 2. Tính sức điện động <i>E</i><sub>ưđm</sub>, từ thông <i>Φ</i><sub>đm</sub>, công suất điện từ <i>P</i><sub>đt</sub> và mô-men định mức <i>M</i><sub>đm</sub>.",
      "steps": [
        "<b>1. Dòng điện định mức, dòng kích từ và dòng phần ứng (Động cơ // ⇒ trừ <i>I</i><sub>t</sub>):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub> · <i>η</i></span></span> = <span class=\"frac\"><span>12000</span><span>250 × 0,87</span></span> ≈ 55,17 A; &nbsp; <i>I</i><sub>t</sub> = <span class=\"frac\"><span><i>U</i><sub>đm</sub></span><span><i>R</i><sub>t</sub></span></span> = <span class=\"frac\"><span>250</span><span>170</span></span> ≈ 1,47 A</div><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t</sub> ≈ 55,17 − 1,47 ≈ <b>53,7 A</b></div>",
        "<b>2. Sức điện động phần ứng (Động cơ ⇒ dấu trừ):</b><div class=\"sol-eq\"><i>E</i><sub>ưđm</sub> = <i>U</i><sub>đm</sub> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> = 250 − 53,7 × 0,25 ≈ <b>236,57 V</b></div>",
        "<b>3. Từ thông dưới mỗi cực từ (Dây quấn xếp đơn ⇒ <i>p</i> = <i>a</i> = 2):</b><div class=\"sol-eq\"><i>Φ</i><sub>đm</sub> = <span class=\"frac\"><span>60<i>aE</i><sub>ưđm</sub></span><span><i>pNn</i></span></span> = <span class=\"frac\"><span>60 × 2 × 236,57</span><span>2 × 272 × 1170</span></span> ≈ <b>0,0446 Wb</b></div>",
        "<b>4. Công suất điện từ và mô-men định mức:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ưđm</sub> · <i>I</i><sub>ư</sub> ≈ 236,57 × 53,7 ≈ <b>12704,48 W</b> (12,7 kW)</div><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i></span></span> = 9,55 · <span class=\"frac\"><span>12000</span><span>1170</span></span> ≈ <b>97,95 N·m</b></div>"
      ],
      "answer": "<i>E</i><sub>ưđm</sub> ≈ 236,57 V; &nbsp;<i>Φ</i><sub>đm</sub> ≈ 0,0446 Wb; &nbsp;<i>P</i><sub>đt</sub> ≈ 12704,48 W; &nbsp;<i>M</i><sub>đm</sub> ≈ 97,95 N·m.",
      "tip": "Kiểm tra nhanh vật lý: Động cơ phải có <i>E</i><sub>ư</sub> &lt; <i>U</i><sub>đm</sub> (236,57 &lt; 250 V) và <i>P</i><sub>đt</sub> &gt; <i>P</i><sub>đm</sub> (12,70 &gt; 12 kW)!"
    },
    {
      "id": "mdmc_4",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 5",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Động cơ DC kích từ song song: Tính M<sub>2</sub> và M<sub>đt</sub>",
      "prompt": "Một động cơ điện một chiều kích thích song song có số liệu sau: <i>P</i><sub>đm</sub> = 96 kW; <i>U</i><sub>đm</sub> = 440 V; <i>I</i><sub>đm</sub> = 255 A; <i>I</i><sub>t</sub> = 5 A; <i>n</i><sub>đm</sub> = 500 vòng/phút; <i>R</i><sub>ư</sub> = 0,078 Ω.<br>Hãy tính:<br>a. Mô-men định mức ở đầu trục <i>M</i><sub>2</sub>.<br>b. Mô-men điện từ lúc tải định mức <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>a. Mô-men định mức ở đầu trục <i>M</i><sub>2</sub>:</b><div class=\"sol-eq\"><i>M</i><sub>2</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>96 × 10<sup>3</sup></span><span>500</span></span> = <b>1833,6 N·m</b></div>",
        "<b>b. Dòng phần ứng và sức điện động <i>E</i><sub>ư</sub>:</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t</sub> = 255 − 5 = <b>250 A</b></div><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> = 440 − 250 × 0,078 = <b>420,5 V</b></div>",
        "<b>Mô-men điện từ <i>M</i><sub>đt</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub><i>I</i><sub>ư</sub> = 420,5 × 250 = 105125 W &nbsp;⇒&nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>105125</span><span>500</span></span> ≈ <b>2007,89 N·m</b></div>"
      ],
      "answer": "a) <i>M</i><sub>2</sub> = 1833,6 N·m; &nbsp;b) <i>M</i><sub>đt</sub> ≈ 2007,89 N·m.",
      "tip": "Với Động cơ, luôn có <i>M</i><sub>đt</sub> &gt; <i>M</i><sub>2</sub> vì mô-men điện từ phải trừ tổn hao cơ và sắt mới ra mô-men đầu trục."
    },
    {
      "id": "mdmc_5",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Máy phát DC kích từ song song: Tính E<sub>ư</sub>, Φ, P<sub>đt</sub>, M<sub>đt</sub>",
      "prompt": "Một máy phát điện một chiều kích thích song song có <i>P</i><sub>đm</sub> = 10 kW; <i>U</i><sub>đm</sub> = 110 V; điện trở dây quấn kích từ song song <i>R</i><sub>kt//</sub> = 6,5 Ω; điện trở dây quấn phần ứng <i>R</i><sub>ư</sub> = 0,1 Ω. Dây quấn xếp đơn, số cực từ 2<i>p</i> = 4, tổng số thanh dẫn <i>N</i> = 300, <i>n</i><sub>đm</sub> = 1500 vòng/phút. Tính sức điện động <i>E</i><sub>ư</sub>, từ thông <i>Φ</i>, công suất điện từ <i>P</i><sub>đt</sub> và mô-men điện từ <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>1. Dòng phần ứng (Máy phát // ⇒ cộng <i>I</i><sub>t</sub>):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>10000</span><span>110</span></span> ≈ 90,91 A; &nbsp; <i>I</i><sub>t</sub> = <span class=\"frac\"><span>110</span><span>6,5</span></span> ≈ 16,92 A</div><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub> ≈ <b>107,83 A</b></div>",
        "<b>2. Sức điện động phần ứng (Máy phát ⇒ dấu cộng):</b><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> = 110 + 107,83 × 0,1 ≈ <b>120,78 V</b></div>",
        "<b>3. Từ thông mỗi cực từ (Xếp đơn ⇒ <i>a</i> = <i>p</i> = 2):</b><div class=\"sol-eq\"><i>Φ</i> = <span class=\"frac\"><span>60<i>aE</i><sub>ư</sub></span><span><i>pNn</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>60 × 2 × 120,78</span><span>2 × 300 × 1500</span></span> ≈ <b>0,0161 Wb</b></div>",
        "<b>4. Công suất điện từ và mô-men điện từ:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub><i>I</i><sub>ư</sub> ≈ 120,78 × 107,83 ≈ <b>13024,32 W</b></div><div class=\"sol-eq\"><i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>13024,32</span><span>1500</span></span> ≈ <b>82,92 N·m</b></div>"
      ],
      "answer": "<i>E</i><sub>ư</sub> ≈ 120,78 V; &nbsp;<i>Φ</i> ≈ 0,0161 Wb; &nbsp;<i>P</i><sub>đt</sub> ≈ 13024,32 W; &nbsp;<i>M</i><sub>đt</sub> ≈ 82,92 N·m.",
      "tip": "Nhớ quy tắc bất biến: <b>Phát (+)</b> ⇒ <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub> và <i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> &gt; <i>U</i><sub>đm</sub>."
    },
    {
      "id": "mdmc_6",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 9",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Động cơ DC kích từ song song: Tính M<sub>đt</sub> và dòng I khi η<sub>max</sub>",
      "prompt": "Cho một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 95 kW; <i>U</i><sub>đm</sub> = 220 V; <i>I</i><sub>đm</sub> = 470 A; <i>I</i><sub>tđm</sub> = 4,25 A; <i>R</i><sub>ư</sub> = 0,0125 Ω; <i>n</i><sub>đm</sub> = 500 vòng/phút. Hãy xác định:<br>a. Mô-men điện từ của động cơ.<br>b. Trị số dòng điện để hiệu suất đạt cực đại.",
      "steps": [
        "<b>a. Công suất điện từ và mô-men điện từ:</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>tđm</sub> = 470 − 4,25 = 465,75 A; &nbsp; <i>E</i><sub>ư</sub> = 220 − 465,75 × 0,0125 ≈ 214,18 V</div><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub><i>I</i><sub>ư</sub> ≈ 99753,46 W &nbsp;⇒&nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>99753,46</span><span>500</span></span> ≈ <b>1905,29 N·m</b></div>",
        "<b>b. Phân tích tổn hao không đổi Δ<i>P</i><sub>cđ</sub> (chuẩn lý thuyết Máy điện):</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <i>U</i><sub>đm</sub><i>I</i><sub>đm</sub> = 220 × 470 = 103400 W; &nbsp; Δ<i>P</i><sub>Cu.ư</sub> = <i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> = 465,75<sup>2</sup> × 0,0125 ≈ 2711,54 W</div><div class=\"sol-eq\">Δ<i>P</i><sub>cđ</sub> = (<i>P</i><sub>1</sub> − <i>P</i><sub>đm</sub>) − Δ<i>P</i><sub>Cu.ư</sub> = (103400 − 95000) − 2711,54 ≈ 5688,46 W</div>",
        "<b>Điều kiện hiệu suất cực đại (tổn hao biến đổi = tổn hao không đổi: <i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> = Δ<i>P</i><sub>cđ</sub>):</b><div class=\"sol-eq\"><i>I</i><sub>ư(ηmax)</sub> = √<span class=\"frac\"><span>Δ<i>P</i><sub>cđ</sub></span><span><i>R</i><sub>ư</sub></span></span> = √<span class=\"frac\"><span>5688,46</span><span>0,0125</span></span> ≈ 674,59 A &nbsp;⇒&nbsp; <i>I</i><sub>ηmax</sub> = <i>I</i><sub>ư(ηmax)</sub> + <i>I</i><sub>tđm</sub> ≈ <b>678,84 A</b></div>"
      ],
      "answer": "a) <i>M</i><sub>đt</sub> ≈ 1905,29 N·m; &nbsp;b) <i>I</i><sub>ηmax</sub> ≈ 678,84 A.",
      "tip": "<b>Đính chính lỗi SCB K23:</b> File SCB giải câu 9b đặt <i>η</i> = 1 rồi suy ra <i>I</i> = 431,82 A là <b>sai vật lý</b> (không máy nào đạt <i>η</i> = 100%). Điều kiện đúng của <i>η</i><sub>max</sub> luôn là Δ<i>P</i><sub>biến đổi</sub> = Δ<i>P</i><sub>không đổi</sub> (<i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> = Δ<i>P</i><sub>0</sub> + Δ<i>P</i><sub>kt</sub>)."
    },
    {
      "id": "mdmc_7",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 10",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Máy phát DC 4 cực có sụt áp chổi than ΔU<sub>tx</sub> = 2 V",
      "prompt": "Một máy phát điện một chiều 4 cực, kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 25 kW; <i>U</i><sub>đm</sub> = 115 V; <i>n</i><sub>đm</sub> = 1300 vòng/phút; dây quấn phần ứng có <i>N</i> = 300, <i>a</i> = 2; <i>r</i><sub>t</sub> = 12,5 Ω; <i>r</i><sub>ư</sub> = 0,0238 Ω; điện áp rơi trên chổi than là 2Δ<i>U</i><sub>tx</sub> = 2 V. Tính từ thông trên mỗi cực từ <i>Φ</i> và mô-men điện từ <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>1. Dòng tải, dòng kích từ và dòng phần ứng (Máy phát //):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>25 × 10<sup>3</sup></span><span>115</span></span> ≈ 217,39 A; &nbsp; <i>I</i><sub>t</sub> = <span class=\"frac\"><span>115</span><span>12,5</span></span> = 9,2 A &nbsp;⇒&nbsp; <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub> ≈ <b>226,59 A</b></div>",
        "<b>2. Sức điện động phần ứng (nhớ cộng thêm sụt áp chổi than 2 V):</b><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> + <i>I</i><sub>ư</sub><i>r</i><sub>ư</sub> + 2Δ<i>U</i><sub>tx</sub> = 115 + 226,59 × 0,0238 + 2 ≈ <b>122,39 V</b></div>",
        "<b>3. Từ thông trên mỗi cực từ (2<i>p</i> = 4 ⇒ <i>p</i> = 2):</b><div class=\"sol-eq\"><i>Φ</i> = <span class=\"frac\"><span>60<i>aE</i><sub>ư</sub></span><span><i>pNn</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>60 × 2 × 122,39</span><span>2 × 300 × 1300</span></span> ≈ <b>0,0188 Wb</b></div>",
        "<b>4. Mô-men điện từ:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub><i>I</i><sub>ư</sub> ≈ 27733,16 W &nbsp;⇒&nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>27733,16</span><span>1300</span></span> ≈ <b>203,73 N·m</b></div>"
      ],
      "answer": "<i>Φ</i> ≈ 0,0188 Wb; &nbsp;<i>M</i><sub>đt</sub> ≈ 203,73 N·m.",
      "tip": "Chú ý câu chữ đề bài: \"điện áp rơi trên chổi than là Δ<i>U</i><sub>tx</sub> = 2 V\" là tổng sụt áp của cặp chổi than (2 V), cộng thẳng +2 V vào <i>E</i><sub>ư</sub> (không nhân đôi thành 4 V)."
    },
    {
      "id": "mdmc_8",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Động cơ DC: Tính η, ΔP<sub>Cu</sub> và điện trở phụ R<sub>f</sub> khi giảm từ thông",
      "prompt": "Cho một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 45 kW; <i>U</i><sub>đm</sub> = 220 V; <i>I</i><sub>đm</sub> = 223 A; <i>I</i><sub>tđm</sub> = 3,25 A; <i>R</i><sub>ư</sub> = 0,02 Ω; <i>n</i><sub>đm</sub> = 1350 vòng/phút. Hãy xác định:<br>a. Hiệu suất của động cơ.<br>b. Tổn hao đồng trong máy.<br>c. Điện trở phụ <i>R</i><sub>f</sub> cần mắc nối tiếp phần ứng để động cơ giữ nguyên tốc độ <i>n</i> = <i>n</i><sub>đm</sub> khi <i>I</i><sub>ư</sub>' = 0,85<i>I</i><sub>ưđm</sub> và từ thông giảm đi 25%.",
      "steps": [
        "<b>a. Hiệu suất của động cơ:</b><div class=\"sol-eq\"><i>η</i> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub><i>I</i><sub>đm</sub></span></span> × 100% = <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>220 × 223</span></span> × 100% ≈ <b>91,72%</b></div>",
        "<b>b. Tổn hao đồng trong máy (phần ứng + kích từ):</b><div class=\"sol-eq\"><i>I</i><sub>ưđm</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>tđm</sub> = 223 − 3,25 = 219,75 A; &nbsp; <i>E</i><sub>ưđm</sub> = 220 − 219,75 × 0,02 = 215,6 V</div><div class=\"sol-eq\">Δ<i>P</i><sub>Cu</sub> = <i>I</i><sub>ưđm</sub><sup>2</sup><i>R</i><sub>ư</sub> + <i>U</i><sub>đm</sub><i>I</i><sub>tđm</sub> = 219,75<sup>2</sup> × 0,02 + 220 × 3,25 ≈ <b>1680,8 W</b></div>",
        "<b>c. Tìm điện trở phụ <i>R</i><sub>f</sub> (giữ <i>n</i> = <i>n</i><sub>đm</sub>, <i>Φ</i>' = 0,75<i>Φ</i>, <i>I</i><sub>ư</sub>' = 0,85<i>I</i><sub>ưđm</sub>):</b><div class=\"sol-eq\"><span class=\"frac\"><span><i>n</i></span><span><i>n</i><sub>đm</sub></span></span> = 1 ⇒ <span class=\"frac\"><span><i>E</i><sub>ư</sub>'</span><span><i>Φ</i>'</span></span> = <span class=\"frac\"><span><i>E</i><sub>ưđm</sub></span><span><i>Φ</i></span></span> ⇒ <i>E</i><sub>ư</sub>' = 0,75 · <i>E</i><sub>ưđm</sub> = 0,75 × 215,6 ≈ 161,7 V</div><div class=\"sol-eq\"><i>U</i><sub>đm</sub> − <i>I</i><sub>ư</sub>'(<i>R</i><sub>ư</sub> + <i>R</i><sub>f</sub>) = <i>E</i><sub>ư</sub>' ⇒ <i>R</i><sub>f</sub> = <span class=\"frac\"><span>220 − 161,7</span><span>0,85 × 219,75</span></span> − 0,02 ≈ <b>0,292 Ω</b></div>"
      ],
      "answer": "a) <i>η</i> ≈ 91,72%; &nbsp;b) Δ<i>P</i><sub>Cu</sub> ≈ 1680,8 W; &nbsp;c) <i>R</i><sub>f</sub> ≈ 0,292 Ω.",
      "tip": "Mẹo siêu nhanh câu c: lập tỉ số <i>n</i>/<i>n</i><sub>đm</sub> = (<i>E</i><sub>ư</sub>'/<i>E</i><sub>ưđm</sub>)·(<i>Φ</i>/<i>Φ</i>') = 1 để triệt tiêu ngay hằng số <i>C</i><sub>E</sub>!"
    },
    {
      "id": "mdmc_9",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 12",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Động cơ DC: Tính η, ΣΔP, tổn hao không tải ΔP<sub>0</sub>, I<sub>0</sub> và M<sub>đm</sub>",
      "prompt": "Cho một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 95 kW; <i>U</i><sub>đm</sub> = 220 V; <i>I</i><sub>đm</sub> = 470 A; <i>I</i><sub>tđm</sub> = 4,25 A; <i>R</i><sub>ư</sub> = 0,0125 Ω; <i>n</i><sub>đm</sub> = 500 vòng/phút. Hãy xác định:<br>a. Hiệu suất của động cơ.<br>b. Tổng tổn hao trong máy, tổn hao không tải (cơ + sắt + phụ) và dòng điện không tải.<br>c. Mô-men định mức của động cơ.",
      "steps": [
        "<b>a. Hiệu suất của động cơ:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <i>U</i><sub>đm</sub><i>I</i><sub>đm</sub> = 220 × 470 = 103400 W &nbsp;⇒&nbsp; <i>η</i> = <span class=\"frac\"><span>95000</span><span>103400</span></span> × 100% ≈ <b>91,88%</b></div>",
        "<b>b. Tổng tổn hao, tổn hao không tải và dòng không tải:</b><div class=\"sol-eq\">ΣΔ<i>P</i> = <i>P</i><sub>1</sub> − <i>P</i><sub>đm</sub> = 103400 − 95000 = <b>8400 W</b></div><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = 470 − 4,25 = 465,75 A; &nbsp; Δ<i>P</i><sub>Cu</sub> = <i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> + <i>U</i><sub>đm</sub><i>I</i><sub>tđm</sub> = 465,75<sup>2</sup> × 0,0125 + 220 × 4,25 ≈ 3646,54 W</div><div class=\"sol-eq\">Δ<i>P</i><sub>0</sub> = ΣΔ<i>P</i> − Δ<i>P</i><sub>Cu</sub> = 8400 − 3646,54 ≈ <b>4753,46 W</b></div><div class=\"sol-eq\">Dòng không tải: <i>I</i><sub>0</sub> ≈ <span class=\"frac\"><span>Δ<i>P</i><sub>0</sub> + <i>U</i><sub>đm</sub><i>I</i><sub>tđm</sub></span><span><i>U</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>4753,46 + 935</span><span>220</span></span> ≈ <b>25,86 A</b></div>",
        "<b>c. Mô-men định mức ở đầu trục:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>95 × 10<sup>3</sup></span><span>500</span></span> = <b>1814,5 N·m</b></div>"
      ],
      "answer": "a) <i>η</i> ≈ 91,88%; &nbsp;b) ΣΔ<i>P</i> = 8400 W, Δ<i>P</i><sub>0</sub> ≈ 4753,46 W, <i>I</i><sub>0</sub> ≈ 25,86 A; &nbsp;c) <i>M</i><sub>đm</sub> = 1814,5 N·m.",
      "tip": "Tổn hao không tải của động cơ (cơ + sắt + phụ) bằng tổng tổn hao trừ tổng tổn hao đồng (phần ứng + kích từ). Khi không tải, công suất lưới cấp cho máy bù cho Δ<i>P</i><sub>0</sub> và kích từ <i>U</i><i>I</i><sub>t</sub>."
    },
    {
      "id": "mdmc_10",
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 13",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Động cơ DC kích từ hỗn hợp (sóng đơn): Tính E<sub>ư</sub>, Φ, P<sub>đt</sub>, M<sub>đt</sub>",
      "prompt": "Một động cơ điện một chiều kích thích hỗn hợp có điện áp định mức <i>U</i><sub>đm</sub> = 230 V; <i>I</i><sub>đm</sub> = 94 A; điện trở dây quấn kích từ song song <i>R</i><sub>kt//</sub> = 338 Ω; điện trở dây quấn phần ứng và kích từ nối tiếp <i>R</i><sub>ư</sub> + <i>R</i><sub>tnt</sub> = 0,17 Ω. Dây quấn sóng đơn, số cực từ 2<i>p</i> = 4, tổng số thanh dẫn <i>N</i> = 372, <i>n</i><sub>đm</sub> = 1100 vòng/phút. Tính <i>E</i><sub>ư</sub>, <i>Φ</i>, <i>P</i><sub>đt</sub> và <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>1. Dòng phần ứng (kích thích hỗn hợp rẽ dài):</b><div class=\"sol-eq\"><i>I</i><sub>t//</sub> = <span class=\"frac\"><span><i>U</i><sub>đm</sub></span><span><i>R</i><sub>kt//</sub></span></span> = <span class=\"frac\"><span>230</span><span>338</span></span> ≈ 0,68 A &nbsp;⇒&nbsp; <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t//</sub> ≈ <b>93,32 A</b></div>",
        "<b>2. Sức điện động phần ứng (tính cả <i>R</i><sub>ư</sub> + <i>R</i><sub>tnt</sub>):</b><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> − <i>I</i><sub>ư</sub>(<i>R</i><sub>ư</sub> + <i>R</i><sub>tnt</sub>) = 230 − 93,32 × 0,17 ≈ <b>214,14 V</b></div>",
        "<b>3. Từ thông dưới mỗi cực từ (Sóng đơn ⇒ <i>a</i> = 1, 2<i>p</i> = 4 ⇒ <i>p</i> = 2):</b><div class=\"sol-eq\"><i>Φ</i> = <span class=\"frac\"><span>60<i>aE</i><sub>ư</sub></span><span><i>pNn</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>60 × 1 × 214,14</span><span>2 × 372 × 1100</span></span> ≈ <b>0,0157 Wb</b></div>",
        "<b>4. Công suất điện từ và mô-men điện từ:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub><i>I</i><sub>ư</sub> ≈ 214,14 × 93,32 ≈ <b>19983,04 W</b> &nbsp;⇒&nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>19983,04</span><span>1100</span></span> ≈ <b>173,49 N·m</b></div>"
      ],
      "answer": "<i>E</i><sub>ư</sub> ≈ 214,14 V; &nbsp;<i>Φ</i> ≈ 0,0157 Wb; &nbsp;<i>P</i><sub>đt</sub> ≈ 19983,04 W; &nbsp;<i>M</i><sub>đt</sub> ≈ 173,49 N·m.",
      "tip": "Cẩn thận bẫy <b>sóng đơn ⇒ <i>a</i> = 1</b> (khác với xếp đơn <i>a</i> = <i>p</i>)! Nếu nhầm <i>a</i> = 2 sẽ làm từ thông <i>Φ</i> tăng gấp đôi."
    },
    {
      "id": "mba_1",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 2 & Đề thi mẫu",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "3 MBA làm việc song song: Phân bố tải & Tải cực đại không quá tải",
      "prompt": "Cho 3 máy biến áp làm việc song song có các số liệu: <i>S</i><sub>đmI</sub> = 100 kVA, <i>u</i><sub>nI</sub>% = 7%; <i>S</i><sub>đmII</sub> = 180 kVA, <i>u</i><sub>nII</sub>% = 6,6%; <i>S</i><sub>đmIII</sub> = 240 kVA, <i>u</i><sub>nIII</sub>% = 6%; cùng tổ nối dây Y/Δ-11, cùng điện áp định mức sơ cấp và thứ cấp. Tính:<br>a. Tải của mỗi máy biến áp khi tải chung là <i>S</i> = 450 kVA.<br>b. Tải lớn nhất có thể cung cấp cho hộ dùng điện với điều kiện không máy biến áp nào bị quá tải.",
      "steps": [
        "<b>a. Tính hệ số tổng <i>a</i> = Σ(<i>S</i><sub>đmi</sub> / <i>u</i><sub>ni</sub>%):</b><div class=\"sol-eq\"><i>a</i> = <span class=\"frac\"><span>100</span><span>7</span></span> + <span class=\"frac\"><span>180</span><span>6,6</span></span> + <span class=\"frac\"><span>240</span><span>6</span></span> ≈ 14,286 + 27,273 + 40 = <b>81,56</b></div>",
        "<b>Hệ số tải <i>β</i><sub>i</sub> và tải <i>S</i><sub>i</sub> của từng máy (khi <i>S</i> = 450 kVA):</b><div class=\"sol-eq\"><i>S</i><sub>I</sub> = <span class=\"frac\"><span><i>S</i></span><span><i>u</i><sub>nI</sub>% · <i>a</i></span></span> · <i>S</i><sub>đmI</sub> = <span class=\"frac\"><span>450</span><span>7 × 81,56</span></span> × 100 ≈ <b>78,82 kVA</b> &nbsp;(<i>β</i><sub>I</sub> ≈ 0,79)</div><div class=\"sol-eq\"><i>S</i><sub>II</sub> = <span class=\"frac\"><span>450</span><span>6,6 × 81,56</span></span> × 180 ≈ <b>150,48 kVA</b> &nbsp;(<i>β</i><sub>II</sub> ≈ 0,84)</div><div class=\"sol-eq\"><i>S</i><sub>III</sub> = <span class=\"frac\"><span>450</span><span>6 × 81,56</span></span> × 240 ≈ <b>220,7 kVA</b> &nbsp;(<i>β</i><sub>III</sub> ≈ 0,92)</div><div class=\"sol-eq\"><i>Kiểm tra:</i> <i>S</i><sub>I</sub> + <i>S</i><sub>II</sub> + <i>S</i><sub>III</sub> ≈ 78,82 + 150,48 + 220,7 = 450 kVA ✓</div>",
        "<b>b. Tải chung lớn nhất để không máy nào quá tải:</b><br>Máy III có <i>u</i><sub>nIII</sub>% = 6% <b>nhỏ nhất</b> nên sẽ đạt đầy tải trước (<i>β</i><sub>III</sub> = 1):<div class=\"sol-eq\"><i>S</i><sub>max</sub> = <i>a</i> · <i>u</i><sub>nIII</sub>% = 81,56 × 6 ≈ <b>489,35 kVA</b></div>"
      ],
      "answer": "a) <i>S</i><sub>I</sub> ≈ 78,82 kVA; <i>S</i><sub>II</sub> ≈ 150,48 kVA; <i>S</i><sub>III</sub> ≈ 220,7 kVA; &nbsp;b) <i>S</i><sub>max</sub> ≈ 489,35 kVA.",
      "tip": "Nhớ nguyên tắc vàng MBA song song: máy có <b><i>u</i><sub>n</sub>% NHỎ nhất</b> luôn mang hệ số tải <i>β</i> LỚN nhất và bị quá tải đầu tiên!"
    },
    {
      "id": "mba_2",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 3",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "MBA 3 pha 160 kVA: Tính hiệu suất η ở β = 0,75 và ΔU% ở đầy tải",
      "prompt": "Một máy biến áp 3 pha có các số liệu sau: <i>S</i><sub>đm</sub> = 160 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 15000/400 V; <i>P</i><sub>0</sub> = 460 W; <i>u</i><sub>n</sub>% = 4%; <i>P</i><sub>n</sub> = 2350 W; <i>f</i> = 50 Hz; tổ nối dây Y/Y-12; tải cảm cos<i>φ</i><sub>2</sub> = 0,8. Hãy tính:<br>a. Hiệu suất của máy biến áp khi hệ số tải <i>β</i> = 0,75.<br>b. Độ thay đổi điện áp Δ<i>U</i>% khi tải định mức (<i>β</i> = 1).",
      "steps": [
        "<b>a. Hiệu suất của MBA tại <i>β</i> = 0,75:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = <i>βS</i><sub>đm</sub>cos<i>φ</i><sub>2</sub> = 0,75 × 160 × 10<sup>3</sup> × 0,8 = 96000 W</div><div class=\"sol-eq\">Δ<i>P</i> = <i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub> = 460 + 0,75<sup>2</sup> × 2350 = 1781,88 W</div><div class=\"sol-eq\"><i>η</i>% = <span class=\"frac\"><span><i>P</i><sub>2</sub></span><span><i>P</i><sub>2</sub> + Δ<i>P</i></span></span> × 100% = <span class=\"frac\"><span>96000</span><span>96000 + 1781,88</span></span> × 100% ≈ <b>98,18%</b></div>",
        "<b>b. Thành phần ngắn mạch và độ thay đổi điện áp khi <i>β</i> = 1:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span><i>S</i><sub>đm</sub></span></span> × 100% = <span class=\"frac\"><span>2350</span><span>160 × 10<sup>3</sup></span></span> × 100% ≈ <b>1,47%</b></div><div class=\"sol-eq\"><i>u</i><sub>nx</sub>% = √(<i>u</i><sub>n</sub>%<sup>2</sup> − <i>u</i><sub>nr</sub>%<sup>2</sup>) = √(4<sup>2</sup> − 1,47<sup>2</sup>) ≈ <b>3,72%</b></div><div class=\"sol-eq\">cos<i>φ</i><sub>2</sub> = 0,8 ⇒ sin<i>φ</i><sub>2</sub> = 0,6 &nbsp;⇒&nbsp; Δ<i>U</i>% = 1 × (1,47 × 0,8 + 3,72 × 0,6) ≈ <b>3,41%</b></div>"
      ],
      "answer": "a) <i>η</i> ≈ 98,18%; &nbsp;b) Δ<i>U</i>% ≈ 3,41%.",
      "tip": "Công thức rút gọn cực nhanh: <i>u</i><sub>nr</sub>% = <i>P</i><sub>n</sub>(W) / (10 · <i>S</i><sub>đm</sub>(kVA)) = 2350 / 1600 = 1,47%!"
    },
    {
      "id": "mba_3",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 4",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": false,
      "title": "3 MBA song song (1000 – 1800 – 2400 kVA): Phân bố tải & Quá tải 20%",
      "prompt": "Cho 3 máy biến áp làm việc song song cùng điện áp 35/6,3 kV, cùng tổ nối dây Y/Δ-11:<br>• Máy I: <i>S</i><sub>đmI</sub> = 1000 kVA, <i>u</i><sub>nI</sub>% = 6,25%<br>• Máy II: <i>S</i><sub>đmII</sub> = 1800 kVA, <i>u</i><sub>nII</sub>% = 6,6%<br>• Máy III: <i>S</i><sub>đmIII</sub> = 2400 kVA, <i>u</i><sub>nIII</sub>% = 7%<br>Tính:<br>a. Tải của mỗi máy khi tải chung là 4500 kVA.<br>b. Tải lớn nhất có thể cung cấp để không một máy nào bị quá tải.<br>c. Giả sử máy I được phép quá tải 20% thì tải chung của cả 3 máy là bao nhiêu?",
      "steps": [
        "<b>a. Hệ số tổng <i>a</i> và tải từng máy khi <i>S</i> = 4500 kVA:</b><div class=\"sol-eq\"><i>a</i> = <span class=\"frac\"><span>1000</span><span>6,25</span></span> + <span class=\"frac\"><span>1800</span><span>6,6</span></span> + <span class=\"frac\"><span>2400</span><span>7</span></span> ≈ 160 + 272,73 + 342,86 ≈ <b>775,58</b></div><div class=\"sol-eq\"><i>S</i><sub>I</sub> = <span class=\"frac\"><span>4500</span><span>6,25 × 775,58</span></span> × 1000 ≈ <b>928,33 kVA</b></div><div class=\"sol-eq\"><i>S</i><sub>II</sub> = <span class=\"frac\"><span>4500</span><span>6,6 × 775,58</span></span> × 1800 ≈ <b>1582,38 kVA</b></div><div class=\"sol-eq\"><i>S</i><sub>III</sub> = <span class=\"frac\"><span>4500</span><span>7 × 775,58</span></span> × 2400 ≈ <b>1989,28 kVA</b></div>",
        "<b>b. Tải lớn nhất để không máy nào quá tải:</b><br>Máy I có <i>u</i><sub>nI</sub>% = 6,25% nhỏ nhất nên đạt đầy tải trước (<i>β</i><sub>I</sub> = 1):<div class=\"sol-eq\"><i>S</i><sub>max</sub> = <i>a</i> · <i>u</i><sub>nI</sub>% = 775,58 × 6,25 ≈ <b>4847,4 kVA</b></div>",
        "<b>c. Khi máy I quá tải 20% (<i>β</i><sub>I</sub> = 1,2):</b><div class=\"sol-eq\"><i>S</i><sub>chung</sub> = <i>β</i><sub>I</sub> · <i>a</i> · <i>u</i><sub>nI</sub>% = 1,2 × 4847,4 ≈ <b>5816,88 kVA</b></div><div class=\"sol-eq\"><i>(Lưu ý phụ: khi đó β<sub>II</sub> ≈ 1,14, β<sub>III</sub> ≈ 1,07 — đều đang nằm trong ngưỡng &lt; 1,2)</i></div>"
      ],
      "answer": "a) <i>S</i><sub>I</sub> ≈ 928,33 kVA; <i>S</i><sub>II</sub> ≈ 1582,38 kVA; <i>S</i><sub>III</sub> ≈ 1989,28 kVA; &nbsp;b) <i>S</i><sub>max</sub> ≈ 4847,4 kVA; &nbsp;c) <i>S</i><sub>chung</sub> ≈ 5816,88 kVA.",
      "tip": "Dạng 3 MBA song song xuất hiện cực nhiều trong đề thi cuối kỳ HCMUTE! Nhớ kiểm tra tổng <i>S</i><sub>I</sub> + <i>S</i><sub>II</sub> + <i>S</i><sub>III</sub> phải đúng bằng <i>S</i><sub>chung</sub>."
    },
    {
      "id": "mba_4",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 5",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "MBA 3 pha 20 kVA (Δ/Y): Tính U<sub>n</sub>, U<sub>nr</sub>, U<sub>nx</sub> và η tại β = 0,25",
      "prompt": "Cho một máy biến áp 3 pha với các số liệu sau: <i>S</i><sub>đm</sub> = 20 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 6/0,4 kV; <i>P</i><sub>n</sub> = 0,6 kW; <i>u</i><sub>n</sub>% = 5,5%; đấu Δ/Y. Tính:<br>a. Các thành phần điện áp ngắn mạch <i>U</i><sub>n</sub>, <i>U</i><sub>nr</sub>, <i>U</i><sub>nx</sub>.<br>b. Biết <i>P</i><sub>0</sub> = 0,18 kW, tính hiệu suất <i>η</i> của máy ở <i>β</i> = 0,25 và cos<i>φ</i><sub>2</sub> = 0,8.",
      "steps": [
        "<b>a. Các thành phần ngắn mạch (dạng tương đối &amp; dạng Vôn trên dây/pha sơ cấp Δ, <i>U</i><sub>1p</sub> = <i>U</i><sub>1</sub> = 6000 V):</b><div class=\"sol-eq\"><i>u</i><sub>n</sub>* = 0,055 (5,5%) &nbsp;⇒&nbsp; <i>U</i><sub>n</sub> = 0,055 × 6000 = <b>330 V</b></div><div class=\"sol-eq\"><i>u</i><sub>nr</sub>* = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span><i>S</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>0,6</span><span>20</span></span> = 0,03 (3%) &nbsp;⇒&nbsp; <i>U</i><sub>nr</sub> = 0,03 × 6000 = <b>180 V</b></div><div class=\"sol-eq\"><i>u</i><sub>nx</sub>* = √(0,055<sup>2</sup> − 0,03<sup>2</sup>) ≈ 0,0461 (4,61%) &nbsp;⇒&nbsp; <i>U</i><sub>nx</sub> = 0,0461 × 6000 ≈ <b>276,6 V</b></div>",
        "<b>b. Hiệu suất của máy tại <i>β</i> = 0,25, cos<i>φ</i><sub>2</sub> = 0,8:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = 0,25 × 20 × 0,8 = 4 kW; &nbsp; Δ<i>P</i> = 0,18 + 0,25<sup>2</sup> × 0,6 = 0,2175 kW</div><div class=\"sol-eq\"><i>η</i>% = <span class=\"frac\"><span>4</span><span>4 + 0,2175</span></span> × 100% ≈ <b>94,84%</b></div>"
      ],
      "answer": "a) <i>U</i><sub>n</sub> = 330 V (5,5%); <i>U</i><sub>nr</sub> = 180 V (3%); <i>U</i><sub>nx</sub> ≈ 276,6 V (4,61%); &nbsp;b) <i>η</i> ≈ 94,84%.",
      "tip": "Nên ghi cả giá trị tương đối (0,055; 0,03; 0,046) và giá trị Vôn (× 6000 V) để đạt trọn điểm dù barem theo hệ nào."
    },
    {
      "id": "mba_5",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "MBA 3 pha 5600 kVA: Tính u<sub>nr</sub>%, u<sub>nx</sub>% và ΔU% ở 3/4 tải",
      "prompt": "Cho một máy biến áp 3 pha có <i>S</i><sub>đm</sub> = 5600 kVA; <i>P</i><sub>n</sub> = 57500 W; <i>u</i><sub>n</sub>% = 5,23%. Tính:<br>a. <i>u</i><sub>nr</sub>% và <i>u</i><sub>nx</sub>%.<br>b. Độ thay đổi điện áp Δ<i>U</i>% khi máy làm việc ở 3/4 tải định mức với tải cảm cos<i>φ</i><sub>2</sub> = 0,8.",
      "steps": [
        "<b>a. Các thành phần ngắn mạch:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span>10 · <i>S</i><sub>đm</sub>(kVA)</span></span> = <span class=\"frac\"><span>57500</span><span>10 × 5600</span></span> ≈ <b>1,027%</b></div><div class=\"sol-eq\"><i>u</i><sub>nx</sub>% = √(5,23<sup>2</sup> − 1,027<sup>2</sup>) ≈ <b>5,128%</b></div>",
        "<b>b. Độ thay đổi điện áp ở <i>β</i> = 3/4 = 0,75, cos<i>φ</i><sub>2</sub> = 0,8 ⇒ sin<i>φ</i><sub>2</sub> = 0,6:</b><div class=\"sol-eq\">Δ<i>U</i>% = <i>β</i>(<i>u</i><sub>nr</sub>%·cos<i>φ</i><sub>2</sub> + <i>u</i><sub>nx</sub>%·sin<i>φ</i><sub>2</sub>) = 0,75 × (1,027 × 0,8 + 5,128 × 0,6) ≈ <b>2,92%</b></div>"
      ],
      "answer": "a) <i>u</i><sub>nr</sub>% ≈ 1,027%; <i>u</i><sub>nx</sub>% ≈ 5,128%; &nbsp;b) Δ<i>U</i>% ≈ 2,92%.",
      "tip": "Tải cảm (R–L) dùng dấu (+), tải dung (R–C) dùng dấu (−) trong công thức Δ<i>U</i>%."
    },
    {
      "id": "mba_6",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 8",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Tính số vòng dây sơ cấp W<sub>1</sub> và thứ cấp W<sub>2</sub> từ tiết diện lõi thép",
      "prompt": "Cho một máy biến áp có dung lượng <i>S</i><sub>đm</sub> = 20000 kVA; <i>U</i><sub>1</sub> = 126,8 kV; <i>U</i><sub>2</sub> = 11 kV; <i>f</i> = 50 Hz; diện tích tiết diện lõi thép <i>S</i><sub>fe</sub> = 35,95 cm<sup>2</sup>; mật độ từ thông cực đại <i>B</i><sub>m</sub> = 1,35 T. Tính số vòng dây của dây quấn sơ cấp <i>W</i><sub>1</sub> và thứ cấp <i>W</i><sub>2</sub>.",
      "steps": [
        "<b>1. Đổi tiết diện lõi thép sang m<sup>2</sup> và tính từ thông cực đại <i>Φ</i><sub>m</sub>:</b><div class=\"sol-eq\"><i>S</i><sub>fe</sub> = 35,95 × 10<sup>−4</sup> m<sup>2</sup> &nbsp;⇒&nbsp; <i>Φ</i><sub>m</sub> = <i>B</i><sub>m</sub> · <i>S</i><sub>fe</sub> = 1,35 × 35,95 × 10<sup>−4</sup> ≈ 0,004853 Wb</div>",
        "<b>2. Số vòng dây sơ cấp <i>W</i><sub>1</sub> (từ <i>U</i><sub>1</sub> ≈ <i>E</i><sub>1</sub> = 4,44·<i>f</i>·<i>W</i><sub>1</sub>·<i>Φ</i><sub>m</sub>):</b><div class=\"sol-eq\"><i>W</i><sub>1</sub> = <span class=\"frac\"><span><i>U</i><sub>1</sub></span><span>4,44 · <i>f</i> · <i>B</i><sub>m</sub> · <i>S</i><sub>fe</sub></span></span> = <span class=\"frac\"><span>126,8 × 10<sup>3</sup></span><span>4,44 × 50 × 1,35 × 35,95 × 10<sup>−4</sup></span></span> ≈ <b>117688 vòng</b></div>",
        "<b>3. Số vòng dây thứ cấp <i>W</i><sub>2</sub> (từ tỉ số biến đổi <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = <i>W</i><sub>1</sub>/<i>W</i><sub>2</sub>):</b><div class=\"sol-eq\"><i>W</i><sub>2</sub> = <i>W</i><sub>1</sub> · <span class=\"frac\"><span><i>U</i><sub>2</sub></span><span><i>U</i><sub>1</sub></span></span> = 117688 × <span class=\"frac\"><span>11</span><span>126,8</span></span> ≈ <b>10210 vòng</b></div>"
      ],
      "answer": "<i>W</i><sub>1</sub> ≈ 117688 vòng; &nbsp;<i>W</i><sub>2</sub> ≈ 10210 vòng.",
      "tip": "Bẫy đơn vị hay mất điểm nhất: phải đổi <b>cm<sup>2</sup> → m<sup>2</sup> (× 10<sup>−4</sup>)</b> và kV → V (× 10<sup>3</sup>) trước khi thay vào công thức <i>E</i> = 4,44·<i>f</i>·<i>W</i>·<i>B</i>·<i>S</i>!"
    },
    {
      "id": "mba_7",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 9",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "MBA 3 pha 100 kVA (Y/Y₀-0): Tính u<sub>nr</sub>%, u<sub>nx</sub>% và ΔU ở 1/2 tải",
      "prompt": "Cho một máy biến áp 3 pha có <i>S</i><sub>đm</sub> = 100 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 10/0,4 kV; đấu Y/Y<sub>0</sub>-12 (Y/Y<sub>0</sub>-0); <i>u</i><sub>n</sub>% = 5,5%; <i>P</i><sub>n</sub> = 1250 W. Tính:<br>a. <i>u</i><sub>nr</sub>% và <i>u</i><sub>nx</sub>%.<br>b. Độ thay đổi điện áp Δ<i>U</i> khi máy làm việc ở 1/2 tải định mức với cos<i>φ</i><sub>2</sub> = 0,8 (tải cảm).",
      "steps": [
        "<b>a. Thành phần ngắn mạch:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>1250</span><span>10 × 100</span></span> = <b>1,25%</b>; &nbsp; <i>u</i><sub>nx</sub>% = √(5,5<sup>2</sup> − 1,25<sup>2</sup>) ≈ <b>5,36%</b></div>",
        "<b>b. Độ thay đổi điện áp tại <i>β</i> = 0,5, cos<i>φ</i><sub>2</sub> = 0,8, sin<i>φ</i><sub>2</sub> = 0,6:</b><div class=\"sol-eq\">Δ<i>U</i>% = 0,5 × (1,25 × 0,8 + 5,36 × 0,6) ≈ <b>2,107%</b></div><div class=\"sol-eq\">Quy đổi sang Vôn (phía thứ cấp): Δ<i>U</i> = <i>U</i><sub>2đm</sub> · <span class=\"frac\"><span>Δ<i>U</i>%</span><span>100</span></span> = 400 × <span class=\"frac\"><span>2,107</span><span>100</span></span> ≈ <b>8,43 V</b></div>"
      ],
      "answer": "a) <i>u</i><sub>nr</sub>% = 1,25%; <i>u</i><sub>nx</sub>% ≈ 5,36%; &nbsp;b) Δ<i>U</i>% ≈ 2,107% (Δ<i>U</i> ≈ 8,43 V).",
      "tip": "Nếu đề hỏi Δ<i>U</i> (không ghi %), nên tính cả Δ<i>U</i>% lẫn giá trị tuyệt đối theo Vôn để chắc chắn đủ ý barem."
    },
    {
      "id": "mba_8",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 10",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "MBA 3 pha Y/Δ-11: Xác định tham số không tải (Z₀, r₀, x₀) & ngắn mạch (Zₙ, rₙ, xₙ)",
      "prompt": "Cho một máy biến áp 3 pha đấu Y/Δ-11 có các số liệu: <i>S</i><sub>đm</sub> = 5600 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 35000/6600 V; <i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = 92,5/490 A; <i>P</i><sub>0</sub> = 18,5 kW; <i>I</i><sub>0</sub> = 4,5%<i>I</i><sub>1đm</sub>; <i>u</i><sub>n</sub>% = 7,5%; <i>P</i><sub>n</sub> = 57 kW; <i>f</i> = 50 Hz. Tính:<br>a. Tổng trở, điện trở và điện kháng không tải: <i>Z</i><sub>0</sub>, <i>r</i><sub>0</sub>, <i>x</i><sub>0</sub>.<br>b. Tổng trở, điện trở, điện kháng ngắn mạch <i>Z</i><sub>n</sub>, <i>r</i><sub>n</sub>, <i>x</i><sub>n</sub> và <i>u</i><sub>nr</sub>%, <i>u</i><sub>nx</sub>%.",
      "steps": [
        "<b>a. Tham số không tải (Sơ cấp đấu Y ⇒ <i>U</i><sub>1p</sub> = <i>U</i><sub>1</sub>/√3, <i>I</i><sub>1p</sub> = <i>I</i><sub>1</sub>):</b><div class=\"sol-eq\"><i>U</i><sub>1p</sub> = <span class=\"frac\"><span>35000</span><span>√3</span></span> ≈ 20207,26 V; &nbsp; <i>I</i><sub>0p</sub> = 4,5% × 92,5 ≈ 4,162 A</div><div class=\"sol-eq\"><i>Z</i><sub>0</sub> = <span class=\"frac\"><span><i>U</i><sub>1p</sub></span><span><i>I</i><sub>0p</sub></span></span> ≈ <b>4854,6 Ω</b>; &nbsp; <i>r</i><sub>0</sub> = <span class=\"frac\"><span><i>P</i><sub>0</sub></span><span>3<i>I</i><sub>0p</sub><sup>2</sup></span></span> = <span class=\"frac\"><span>18500</span><span>3 × 4,162<sup>2</sup></span></span> ≈ <b>355,91 Ω</b></div><div class=\"sol-eq\"><i>x</i><sub>0</sub> = √(<i>Z</i><sub>0</sub><sup>2</sup> − <i>r</i><sub>0</sub><sup>2</sup>) ≈ <b>4841,53 Ω</b></div>",
        "<b>b. Tham số ngắn mạch (<i>r</i><sub>n</sub> = <i>P</i><sub>n</sub> / (3<i>I</i><sub>1p</sub><sup>2</sup>)):</b><div class=\"sol-eq\"><i>U</i><sub>1np</sub> = <i>U</i><sub>1p</sub> · <i>u</i><sub>n</sub>% = 20207,26 × 7,5% ≈ 1515,54 V</div><div class=\"sol-eq\"><i>Z</i><sub>n</sub> = <span class=\"frac\"><span><i>U</i><sub>1np</sub></span><span><i>I</i><sub>1p</sub></span></span> = <span class=\"frac\"><span>1515,54</span><span>92,5</span></span> ≈ <b>16,38 Ω</b>; &nbsp; <i>r</i><sub>n</sub> = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span>3<i>I</i><sub>1p</sub><sup>2</sup></span></span> = <span class=\"frac\"><span>57000</span><span>3 × 92,5<sup>2</sup></span></span> ≈ <b>2,22 Ω</b></div><div class=\"sol-eq\"><i>x</i><sub>n</sub> = √(<i>Z</i><sub>n</sub><sup>2</sup> − <i>r</i><sub>n</sub><sup>2</sup>) ≈ <b>16,23 Ω</b>; &nbsp; <i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>57000</span><span>10 × 5600</span></span> ≈ <b>1,018%</b>; &nbsp; <i>u</i><sub>nx</sub>% ≈ <b>7,431%</b></div>"
      ],
      "answer": "a) <i>Z</i><sub>0</sub> ≈ 4854,6 Ω; <i>r</i><sub>0</sub> ≈ 355,91 Ω; <i>x</i><sub>0</sub> ≈ 4841,53 Ω; &nbsp;b) <i>Z</i><sub>n</sub> ≈ 16,38 Ω; <i>r</i><sub>n</sub> ≈ 2,22 Ω; <i>x</i><sub>n</sub> ≈ 16,23 Ω; <i>u</i><sub>nr</sub>% ≈ 1,018%; <i>u</i><sub>nx</sub>% ≈ 7,431%.",
      "tip": "Cực kỳ để ý kiểu đấu sơ cấp! Sơ cấp đấu <b>Y</b> thì <i>U</i><sub>1p</sub> = <i>U</i><sub>1</sub>/√3, <i>I</i><sub>1p</sub> = <i>I</i><sub>1</sub>; nếu sơ cấp đấu <b>Δ</b> thì <i>U</i><sub>1p</sub> = <i>U</i><sub>1</sub>, <i>I</i><sub>1p</sub> = <i>I</i><sub>1</sub>/√3!"
    },
    {
      "id": "mba_9",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "MBA 1 pha 2500 VA: Từ thí nghiệm không tải & ngắn mạch tính η và ΔU",
      "prompt": "Một máy biến áp 1 pha có <i>S</i><sub>đm</sub> = 2500 VA; <i>U</i><sub>1đm</sub> = 220 V; <i>U</i><sub>2đm</sub> = 127 V. Thí nghiệm không tải: <i>U</i><sub>0</sub> = 220 V, <i>I</i><sub>0</sub> = 1,4 A, <i>P</i><sub>0</sub> = 30 W. Thí nghiệm ngắn mạch: <i>I</i><sub>n</sub> = <i>I</i><sub>1đm</sub> = 11,35 A, <i>U</i><sub>n</sub> = 8,8 V, <i>P</i><sub>n</sub> = 80 W. Khi mang tải cảm (R, L) có cos<i>φ</i><sub>2</sub> = 0,8 ở hệ số tải <i>β</i> = 1, hãy xác định hiệu suất và độ biến thiên điện áp thứ cấp.",
      "steps": [
        "<b>1. Hiệu suất của MBA 1 pha khi <i>β</i> = 1, cos<i>φ</i><sub>2</sub> = 0,8:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = 1 × 2500 × 0,8 = 2000 W; &nbsp; Δ<i>P</i> = <i>P</i><sub>0</sub> + 1<sup>2</sup>·<i>P</i><sub>n</sub> = 30 + 80 = 110 W</div><div class=\"sol-eq\"><i>η</i>% = <span class=\"frac\"><span>2000</span><span>2000 + 110</span></span> × 100% ≈ <b>94,79%</b></div>",
        "<b>2. Thành phần điện áp ngắn mạch (bộ số Pythagore 3–4–5 rất đẹp!):</b><div class=\"sol-eq\"><i>u</i><sub>n</sub>% = <span class=\"frac\"><span><i>U</i><sub>n</sub></span><span><i>U</i><sub>1đm</sub></span></span> × 100% = <span class=\"frac\"><span>8,8</span><span>220</span></span> × 100% = <b>4%</b></div><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span><i>S</i><sub>đm</sub></span></span> × 100% = <span class=\"frac\"><span>80</span><span>2500</span></span> × 100% = <b>3,2%</b>; &nbsp; <i>u</i><sub>nx</sub>% = √(4<sup>2</sup> − 3,2<sup>2</sup>) = <b>2,4%</b></div>",
        "<b>3. Độ biến thiên điện áp thứ cấp khi <i>β</i> = 1, cos<i>φ</i><sub>2</sub> = 0,8, sin<i>φ</i><sub>2</sub> = 0,6:</b><div class=\"sol-eq\">Δ<i>U</i>% = 1 × (3,2 × 0,8 + 2,4 × 0,6) = <b>4%</b> &nbsp;⇒&nbsp; Δ<i>U</i> = 127 × 4% = <b>5,08 V</b></div>"
      ],
      "answer": "<i>η</i> ≈ 94,79%; &nbsp;Δ<i>U</i>% = 4% (Δ<i>U</i> = 5,08 V; <i>U</i><sub>2</sub> ≈ 121,92 V).",
      "tip": "Bộ số siêu đẹp kiểm chứng chéo: <i>u</i><sub>nr</sub>% = 3,2%, <i>u</i><sub>nx</sub>% = 2,4%, <i>u</i><sub>n</sub>% = 4% (tỉ lệ 4:3:5) ⇒ Δ<i>U</i>% = 4% đúng tròn!"
    },
    {
      "id": "mba_10",
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 16",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "MBA 1 pha 6667 kVA: Tính I<sub>1đm</sub>, I<sub>2đm</sub>, điện áp U<sub>2</sub> thực tế & η",
      "prompt": "Máy biến áp một pha có <i>S</i><sub>đm</sub> = 6667 kVA; <i>U</i><sub>1đm</sub> = 35 kV; <i>U</i><sub>2đm</sub> = 10 kV; <i>P</i><sub>n</sub> = 53,5 kW; <i>P</i><sub>0</sub> = 17 kW; <i>u</i><sub>n</sub>% = 8%; <i>i</i><sub>0</sub>% = 3%. Hãy xác định:<br>a. Dòng điện định mức cuộn dây sơ cấp và thứ cấp.<br>b. Điện áp thứ cấp <i>U</i><sub>2</sub> khi hệ số tải <i>β</i> = 1/2 và tải cảm cos<i>φ</i><sub>2</sub> = 0,8.<br>c. Hiệu suất MBA khi hệ số tải <i>β</i> = 3/4 và cos<i>φ</i><sub>2</sub> = 0,9.",
      "steps": [
        "<b>a. Dòng điện định mức sơ cấp và thứ cấp (MBA 1 pha ⇒ không chia √3):</b><div class=\"sol-eq\"><i>I</i><sub>1đm</sub> = <span class=\"frac\"><span>6667</span><span>35</span></span> ≈ <b>190,49 A</b>; &nbsp; <i>I</i><sub>2đm</sub> = <span class=\"frac\"><span>6667</span><span>10</span></span> = <b>666,7 A</b></div>",
        "<b>b. Điện áp thứ cấp <i>U</i><sub>2</sub> tại <i>β</i> = 0,5, tải cảm cos<i>φ</i><sub>2</sub> = 0,8 (sin<i>φ</i><sub>2</sub> = 0,6):</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>53,5</span><span>6667</span></span> × 100% ≈ 0,802%; &nbsp; <i>u</i><sub>nx</sub>% = √(8<sup>2</sup> − 0,802<sup>2</sup>) ≈ 7,96%</div><div class=\"sol-eq\">Δ<i>U</i>% = 0,5 × (0,802 × 0,8 + 7,96 × 0,6) ≈ 2,71%</div><div class=\"sol-eq\"><i>U</i><sub>2</sub> = <i>U</i><sub>2đm</sub>(1 − <span class=\"frac\"><span>Δ<i>U</i>%</span><span>100</span></span>) = 10000 × (1 − 0,0271) ≈ <b>9729,1 V</b> (9,729 kV)</div>",
        "<b>c. Hiệu suất MBA khi <i>β</i> = 3/4 = 0,75, cos<i>φ</i><sub>2</sub> = 0,9:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = 0,75 × 6667 × 0,9 ≈ 4500,23 kW; &nbsp; Δ<i>P</i> = 17 + 0,75<sup>2</sup> × 53,5 ≈ 47,09 kW</div><div class=\"sol-eq\"><i>η</i>% = <span class=\"frac\"><span>4500,23</span><span>4500,23 + 47,09</span></span> × 100% ≈ <b>98,96%</b></div>"
      ],
      "answer": "a) <i>I</i><sub>1đm</sub> ≈ 190,49 A; <i>I</i><sub>2đm</sub> = 666,7 A; &nbsp;b) <i>U</i><sub>2</sub> ≈ 9729,1 V; &nbsp;c) <i>η</i> ≈ 98,96%.",
      "tip": "<b>Đính chính lỗi SCB K23:</b> File SCB câu 16b tính ngược từ <i>P</i><sub>2</sub>/(<i>I</i><sub>2</sub>cos<i>φ</i><sub>2</sub>) ra 10000 V (bỏ qua sụt áp!) và bỏ trống câu c. Cách đúng phải tính Δ<i>U</i>% rồi lấy <i>U</i><sub>2</sub> = <i>U</i><sub>2đm</sub>(1 − Δ<i>U</i>%/100)!"
    },
    {
      "id": "kdb_1",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 1",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "Giản đồ công suất ĐC KĐB 6 cực: Tính s, ΔP<sub>Cu2</sub>, η, I<sub>1</sub>, f<sub>2</sub>",
      "prompt": "Một động cơ điện không đồng bộ 3 pha 6 cực, điện áp định mức 380 V, đấu Y, tần số 50 Hz, <i>P</i><sub>đm</sub> = 28 kW, <i>n</i><sub>đm</sub> = 980 vòng/phút. Lúc tải định mức cos<i>φ</i> = 0,88; tổn hao đồng và sắt trên stator là 2,2 kW; tổn hao cơ là 1,1 kW; tổn hao phụ bằng 1%<i>P</i><sub>2</sub>. Tính hệ số trượt <i>s</i>, tổn hao đồng rotor Δ<i>P</i><sub>Cu2</sub>, hiệu suất <i>η</i>, dòng điện stator <i>I</i><sub>1</sub> và tần số dòng điện rotor <i>f</i><sub>2</sub>.",
      "steps": [
        "<b>1. Tốc độ đồng bộ <i>n</i><sub>1</sub> và hệ số trượt <i>s</i> (2<i>p</i> = 6 ⇒ <i>p</i> = 3):</b><div class=\"sol-eq\"><i>n</i><sub>1</sub> = <span class=\"frac\"><span>60<i>f</i></span><span><i>p</i></span></span> = <span class=\"frac\"><span>60 × 50</span><span>3</span></span> = 1000 vg/ph &nbsp;⇒&nbsp; <i>s</i> = <span class=\"frac\"><span>1000 − 980</span><span>1000</span></span> = <b>0,02 (2%)</b></div>",
        "<b>2. Công suất cơ, công suất điện từ và tổn hao đồng rotor:</b><div class=\"sol-eq\">Δ<i>P</i><sub>f</sub> = 1% × 28000 = 280 W; &nbsp; <i>P</i><sub>cơ</sub> = <i>P</i><sub>2</sub> + Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub> = 28000 + 1100 + 280 = 29380 W</div><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <span class=\"frac\"><span><i>P</i><sub>cơ</sub></span><span>1 − <i>s</i></span></span> = <span class=\"frac\"><span>29380</span><span>0,98</span></span> ≈ 29979,59 W &nbsp;⇒&nbsp; Δ<i>P</i><sub>Cu2</sub> = <i>s</i>·<i>P</i><sub>đt</sub> ≈ <b>599,59 W</b></div>",
        "<b>3. Công suất vào <i>P</i><sub>1</sub>, hiệu suất <i>η</i>, dòng stator <i>I</i><sub>1</sub> và tần số rotor <i>f</i><sub>2</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <i>P</i><sub>đt</sub> + (Δ<i>P</i><sub>Cu1</sub> + Δ<i>P</i><sub>Fe</sub>) ≈ 29979,59 + 2200 ≈ 32179,59 W &nbsp;⇒&nbsp; <i>η</i> = <span class=\"frac\"><span>28000</span><span>32179,59</span></span> × 100% ≈ <b>87,01%</b></div><div class=\"sol-eq\"><i>I</i><sub>1</sub> = <span class=\"frac\"><span><i>P</i><sub>1</sub></span><span>√3·<i>U</i><sub>đm</sub>·cos<i>φ</i></span></span> = <span class=\"frac\"><span>32179,59</span><span>√3 × 380 × 0,88</span></span> ≈ <b>55,56 A</b>; &nbsp; <i>f</i><sub>2</sub> = <i>s</i>·<i>f</i> = 0,02 × 50 = <b>1 Hz</b></div>"
      ],
      "answer": "<i>s</i> = 2%; &nbsp;Δ<i>P</i><sub>Cu2</sub> ≈ 599,59 W; &nbsp;<i>η</i> ≈ 87,01%; &nbsp;<i>I</i><sub>1</sub> ≈ 55,56 A; &nbsp;<i>f</i><sub>2</sub> = 1 Hz.",
      "tip": "Đi ngược giản đồ công suất: <i>P</i><sub>2</sub> → (+Δ<i>P</i><sub>cơ</sub>+Δ<i>P</i><sub>f</sub>) → <i>P</i><sub>cơ</sub> → (÷(1−<i>s</i>)) → <i>P</i><sub>đt</sub> → (+Δ<i>P</i><sub>Cu1</sub>+Δ<i>P</i><sub>Fe</sub>) → <i>P</i><sub>1</sub>. Luôn kiểm tra <i>P</i><sub>1</sub> &gt; <i>P</i><sub>đt</sub> &gt; <i>P</i><sub>cơ</sub> &gt; <i>P</i><sub>2</sub>!"
    },
    {
      "id": "kdb_2",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 2",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB rotor dây quấn: Tính P<sub>đt</sub>, s, n, M, I & Khi thêm điện trở phụ r'<sub>f</sub>",
      "prompt": "Cho một động cơ không đồng bộ 3 pha rotor dây quấn có <i>P</i><sub>đm</sub> = 155 kW; <i>p</i> = 2; <i>f</i> = 50 Hz; cos<i>φ</i><sub>1</sub> = 0,88; <i>η</i> = 0,87; <i>U</i> = 380 V (đấu Y); Δ<i>P</i><sub>Cu2</sub> = 2210 W; Δ<i>P</i><sub>cơ</sub> = 2640 W; Δ<i>P</i><sub>f</sub> = 310 W; <i>r</i>'<sub>2</sub> = 0,012 Ω.<br>a. Lúc tải định mức tính: <i>P</i><sub>đt</sub>, <i>s</i><sub>đm</sub>%, <i>n</i><sub>đm</sub>, <i>M</i><sub>đm</sub>, <i>I</i><sub>đm</sub>.<br>b. Giả sử mô-men tải không đổi, nếu mắc thêm điện trở quy đổi <i>r</i>'<sub>f</sub> = 0,1 Ω vào rotor thì hệ số trượt <i>s</i>', tốc độ <i>n</i>' và tổn hao đồng rotor Δ<i>P</i>'<sub>Cu2</sub> bằng bao nhiêu?",
      "steps": [
        "<b>a. Các thông số định mức (<i>n</i><sub>1</sub> = 60×50/2 = 1500 vg/ph):</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>P</i><sub>đm</sub> + Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub> + Δ<i>P</i><sub>Cu2</sub> = 155000 + 2640 + 310 + 2210 = <b>160160 W</b></div><div class=\"sol-eq\"><i>s</i><sub>đm</sub> = <span class=\"frac\"><span>Δ<i>P</i><sub>Cu2</sub></span><span><i>P</i><sub>đt</sub></span></span> = <span class=\"frac\"><span>2210</span><span>160160</span></span> ≈ <b>1,38%</b>; &nbsp; <i>n</i><sub>đm</sub> = 1500(1 − 0,0138) ≈ <b>1479,3 vg/ph</b></div><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>155000</span><span>1479,3</span></span> ≈ <b>1000,64 N·m</b>; &nbsp; <i>I</i><sub>đm</sub> = <span class=\"frac\"><span>155000</span><span>√3 × 380 × 0,88 × 0,87</span></span> ≈ <b>307,6 A</b></div>",
        "<b>b. Khi thêm <i>r</i>'<sub>f</sub> = 0,1 Ω vào rotor (<i>M</i><sub>tải</sub> = const ⇒ <i>s</i>'/<i>s</i><sub>đm</sub> = (<i>r</i>'<sub>2</sub> + <i>r</i>'<sub>f</sub>)/<i>r</i>'<sub>2</sub>):</b><div class=\"sol-eq\"><i>s</i>' = <i>s</i><sub>đm</sub> · <span class=\"frac\"><span>0,012 + 0,1</span><span>0,012</span></span> ≈ <b>12,88%</b>; &nbsp; <i>n</i>' = 1500(1 − 0,1288) ≈ <b>1306,82 vg/ph</b></div><div class=\"sol-eq\">Do <i>M</i><sub>đt</sub> = const ⇒ <i>P</i><sub>đt</sub> = <i>M</i><sub>đt</sub>·<i>ω</i><sub>1</sub> = const ⇒ Δ<i>P</i>'<sub>Cu2</sub> = <i>s</i>'·<i>P</i><sub>đt</sub> ≈ <b>20626,67 W</b> (20,63 kW)</div>"
      ],
      "answer": "a) <i>P</i><sub>đt</sub> = 160160 W; <i>s</i><sub>đm</sub> ≈ 1,38%; <i>n</i><sub>đm</sub> ≈ 1479,3 vg/ph; <i>M</i><sub>đm</sub> ≈ 1000,64 N·m; <i>I</i><sub>đm</sub> ≈ 307,6 A; &nbsp;b) <i>s</i>' ≈ 12,88%; <i>n</i>' ≈ 1306,82 vg/ph; Δ<i>P</i>'<sub>Cu2</sub> ≈ 20626,67 W.",
      "tip": "Quy tắc vàng rotor dây quấn khi <i>M</i> = const: hệ số trượt và tổn hao đồng rotor tăng cùng tỉ lệ (<i>r</i>'<sub>2</sub> + <i>r</i>'<sub>f</sub>)/<i>r</i>'<sub>2</sub>!"
    },
    {
      "id": "kdb_3",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 3",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB nhãn Δ/Y 380/660 V trên lưới 380 V: Tính I<sub>đm</sub>, P<sub>1</sub>, Q<sub>1</sub>, n, M<sub>đt</sub>",
      "prompt": "Một động cơ điện không đồng bộ 3 pha rotor lồng sóc có: <i>P</i><sub>đm</sub> = 4,5 kW; nhãn 380/660 V – Δ/Y; <i>f</i> = 50 Hz; 2<i>p</i> = 4; <i>η</i><sub>đm</sub> = 88%; cos<i>φ</i><sub>đm</sub> = 0,84; tổn hao sắt Δ<i>P</i><sub>Fe</sub> = 200 W; tổn hao cơ và phụ Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub> = 120 W; điện trở pha dây quấn stator <i>R</i><sub>1</sub> = 0,6 Ω. Động cơ làm việc ở lưới <i>U</i><sub>d</sub> = 380 V. Tính:<br>a. Dòng điện định mức <i>I</i><sub>đm</sub>, công suất tác dụng <i>P</i><sub>1</sub>, công suất phản kháng <i>Q</i><sub>đm</sub>.<br>b. Tốc độ quay <i>n</i> và mô-men điện từ <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>a. Công suất <i>P</i><sub>1</sub>, dòng dây <i>I</i><sub>đm</sub> và công suất phản kháng <i>Q</i><sub>đm</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>4500</span><span>0,88</span></span> ≈ <b>5113,64 W</b></div><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>1</sub></span><span>√3·<i>U</i><sub>d</sub>·cos<i>φ</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>5113,64</span><span>√3 × 380 × 0,84</span></span> ≈ <b>9,25 A</b></div><div class=\"sol-eq\">tan<i>φ</i> = <span class=\"frac\"><span>√(1 − 0,84<sup>2</sup>)</span><span>0,84</span></span> ≈ 0,6459 &nbsp;⇒&nbsp; <i>Q</i><sub>đm</sub> = <i>P</i><sub>1</sub>·tan<i>φ</i> ≈ <b>3303,08 VAr</b> (3,3 kVAr)</div>",
        "<b>b. Xác định kiểu đấu và tổn hao đồng stator Δ<i>P</i><sub>Cu1</sub>:</b><br>Nhãn Δ/Y – 380/660 V nối vào lưới <i>U</i><sub>d</sub> = 380 V ⇒ động cơ phải <b>đấu Δ</b> ⇒ <i>I</i><sub>1p</sub> = <i>I</i><sub>đm</sub>/√3 ≈ 5,34 A:<div class=\"sol-eq\">Δ<i>P</i><sub>Cu1</sub> = 3<i>I</i><sub>1p</sub><sup>2</sup><i>R</i><sub>1</sub> = <i>I</i><sub>đm</sub><sup>2</sup><i>R</i><sub>1</sub> = 9,25<sup>2</sup> × 0,6 ≈ 51,33 W</div><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>P</i><sub>1</sub> − Δ<i>P</i><sub>Cu1</sub> − Δ<i>P</i><sub>Fe</sub> ≈ 5113,64 − 51,33 − 200 ≈ 4862,31 W</div>",
        "<b>Hệ số trượt <i>s</i>, tốc độ <i>n</i> và mô-men điện từ <i>M</i><sub>đt</sub> (<i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>P</i><sub>cơ</sub> = <i>P</i><sub>đm</sub> + (Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub>) = 4500 + 120 = 4620 W &nbsp;⇒&nbsp; <i>s</i> = 1 − <span class=\"frac\"><span><i>P</i><sub>cơ</sub></span><span><i>P</i><sub>đt</sub></span></span> ≈ 4,98%</div><div class=\"sol-eq\"><i>n</i> = <i>n</i><sub>1</sub>(1 − <i>s</i>) = 1500 × <span class=\"frac\"><span>4620</span><span>4862,31</span></span> ≈ <b>1425,25 vg/ph</b>; &nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>1</sub></span></span> ≈ <b>30,96 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 9,25 A; <i>P</i><sub>1</sub> ≈ 5113,64 W; <i>Q</i><sub>đm</sub> ≈ 3303,08 VAr; &nbsp;b) <i>n</i> ≈ 1425,25 vg/ph; <i>M</i><sub>đt</sub> ≈ 30,96 N·m.",
      "tip": "<b>Bẫy siêu kinh điển:</b> (1) Đấu <b>Δ</b> thì <i>I</i><sub>1p</sub> = <i>I</i><sub>đm</sub>/√3 ⇒ Δ<i>P</i><sub>Cu1</sub> = <i>I</i><sub>đm</sub><sup>2</sup><i>R</i><sub>1</sub> (chỉ bằng 1/3 so với đấu Y!); (2) <i>M</i><sub>đt</sub> luôn chia cho tốc độ đồng bộ <b><i>n</i><sub>1</sub></b> (không phải <i>n</i>!)."
    },
    {
      "id": "kdb_4",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 5",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB 17 kW (đấu Δ, 380 V): Tính I<sub>đm</sub>, Q<sub>1</sub>, n<sub>đm</sub> và P<sub>1</sub>",
      "prompt": "Động cơ không đồng bộ 3 pha rotor lồng sóc có các số liệu: Δ/Y – 380/660 V, đấu Δ, <i>P</i><sub>đm</sub> = 17 kW; cos<i>φ</i> = 0,82; <i>η</i> = 0,85; <i>f</i> = 50 Hz; <i>s</i> = 0,03; 2<i>p</i> = 4. Hãy xác định:<br>a. Dòng điện dây tiêu thụ của động cơ.<br>b. Công suất phản kháng <i>Q</i><sub>1</sub> động cơ tiêu thụ từ lưới.<br>c. Tốc độ quay định mức <i>n</i><sub>đm</sub>.<br>d. Công suất điện <i>P</i><sub>1</sub> động cơ tiêu thụ từ lưới.",
      "steps": [
        "<b>1. Công suất điện tiêu thụ <i>P</i><sub>1</sub> (câu d tính trước để dùng cho câu a, b):</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i></span></span> = <span class=\"frac\"><span>17</span><span>0,85</span></span> = <b>20 kW</b> (20000 W)</div>",
        "<b>2. Dòng điện dây tiêu thụ (đấu Δ ⇒ <i>U</i><sub>d</sub> = 380 V):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>1</sub></span><span>√3·<i>U</i><sub>d</sub>·cos<i>φ</i></span></span> = <span class=\"frac\"><span>20000</span><span>√3 × 380 × 0,82</span></span> ≈ <b>37,06 A</b></div>",
        "<b>3. Công suất phản kháng <i>Q</i><sub>1</sub> và tốc độ quay định mức <i>n</i><sub>đm</sub>:</b><div class=\"sol-eq\">sin<i>φ</i> = √(1 − 0,82<sup>2</sup>) ≈ 0,5724 ⇒ <i>Q</i><sub>1</sub> = <i>P</i><sub>1</sub>·<span class=\"frac\"><span>sin<i>φ</i></span><span>cos<i>φ</i></span></span> ≈ <b>13,96 kVAr</b></div><div class=\"sol-eq\"><i>n</i><sub>1</sub> = <span class=\"frac\"><span>60 × 50</span><span>2</span></span> = 1500 vg/ph &nbsp;⇒&nbsp; <i>n</i><sub>đm</sub> = 1500(1 − 0,03) = <b>1455 vg/ph</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 37,06 A; &nbsp;b) <i>Q</i><sub>1</sub> ≈ 13,96 kVAr; &nbsp;c) <i>n</i><sub>đm</sub> = 1455 vg/ph; &nbsp;d) <i>P</i><sub>1</sub> = 20 kW.",
      "tip": "Nhớ luôn công thức điện áp lưới khi đấu Δ trên nhãn Δ/Y – 380/660 V chính là <i>U</i><sub>d</sub> = 380 V (số nhỏ đi với Δ, số lớn đi với Y)."
    },
    {
      "id": "kdb_5",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB 7,5 kW: Tính I<sub>đm</sub>, I<sub>mm</sub>, s<sub>đm</sub> và M<sub>đm</sub>, M<sub>mm</sub>, M<sub>max</sub>",
      "prompt": "Một động cơ điện không đồng bộ 3 pha rotor lồng sóc có: <i>P</i><sub>đm</sub> = 7,5 kW; nhãn Δ/Y – 220/380 V; đấu Y; <i>f</i> = 50 Hz; <i>p</i> = 2; <i>η</i><sub>đm</sub> = 88,3%; cos<i>φ</i><sub>đm</sub> = 0,885; <i>n</i><sub>đm</sub> = 1460 vòng/phút. Biết <i>I</i><sub>mm</sub>/<i>I</i><sub>đm</sub> = 5,2; <i>M</i><sub>max</sub>/<i>M</i><sub>đm</sub> = 2,1; <i>M</i><sub>mm</sub>/<i>M</i><sub>đm</sub> = 1,44. Tính:<br>a. <i>I</i><sub>đm</sub>, <i>I</i><sub>mm</sub>, <i>s</i><sub>đm</sub>.<br>b. <i>M</i><sub>đm</sub>, <i>M</i><sub>mm</sub>, <i>M</i><sub>max</sub>.",
      "steps": [
        "<b>a. Dòng định mức, dòng mở máy và hệ số trượt (đấu Y ⇒ <i>U</i><sub>d</sub> = 380 V, <i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>7500</span><span>√3 × 380 × 0,885 × 0,883</span></span> ≈ <b>14,58 A</b>; &nbsp; <i>I</i><sub>mm</sub> = 5,2 × 14,58 ≈ <b>75,83 A</b></div><div class=\"sol-eq\"><i>s</i><sub>đm</sub> = <span class=\"frac\"><span>1500 − 1460</span><span>1500</span></span> ≈ <b>2,67%</b></div>",
        "<b>b. Các mô-men:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>7500</span><span>1460</span></span> ≈ <b>49,06 N·m</b></div><div class=\"sol-eq\"><i>M</i><sub>mm</sub> = 1,44 × 49,06 ≈ <b>70,64 N·m</b>; &nbsp; <i>M</i><sub>max</sub> = 2,1 × 49,06 ≈ <b>103,02 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 14,58 A; <i>I</i><sub>mm</sub> ≈ 75,83 A; <i>s</i><sub>đm</sub> ≈ 2,67%; &nbsp;b) <i>M</i><sub>đm</sub> ≈ 49,06 N·m; <i>M</i><sub>mm</sub> ≈ 70,64 N·m; <i>M</i><sub>max</sub> ≈ 103,02 N·m.",
      "tip": "Đây là dạng câu \"ăn trọn 1,5 điểm\" nhanh nhất trong đề thi — chỉ cần đọc đúng <i>U</i><sub>d</sub> theo kiểu đấu Y (380 V) và giữ đủ chữ số thập phân!"
    },
    {
      "id": "kdb_6",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 8",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB 45 kW: Từ các tổn hao rotor tính P<sub>đt</sub>, s<sub>đm</sub>%, n<sub>đm</sub>, M<sub>đm</sub>, I<sub>đm</sub>",
      "prompt": "Cho một động cơ không đồng bộ 3 pha rotor lồng sóc có <i>P</i><sub>đm</sub> = 45 kW; <i>p</i> = 2; <i>f</i> = 50 Hz; cos<i>φ</i><sub>1</sub> = 0,91; <i>η</i> = 0,92; điện áp 220/380 V (Δ/Y), làm việc đấu Y; Δ<i>P</i><sub>Cu2</sub> = 788 W; Δ<i>P</i><sub>cơ</sub> = 530 W; Δ<i>P</i><sub>f</sub> = 231 W; <i>r</i>'<sub>2</sub> = 0,051 Ω. Lúc tải định mức tính: <i>P</i><sub>đt</sub>, <i>s</i><sub>đm</sub>%, <i>n</i><sub>đm</sub>, <i>M</i><sub>đm</sub> và <i>I</i><sub>đm</sub>.",
      "steps": [
        "<b>1. Công suất điện từ <i>P</i><sub>đt</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>P</i><sub>đm</sub> + Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub> + Δ<i>P</i><sub>Cu2</sub> = 45000 + 530 + 231 + 788 = <b>46549 W</b></div>",
        "<b>2. Hệ số trượt <i>s</i><sub>đm</sub>% và tốc độ quay <i>n</i><sub>đm</sub> (<i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>s</i><sub>đm</sub>% = <span class=\"frac\"><span>Δ<i>P</i><sub>Cu2</sub></span><span><i>P</i><sub>đt</sub></span></span> × 100% = <span class=\"frac\"><span>788</span><span>46549</span></span> × 100% ≈ <b>1,69%</b></div><div class=\"sol-eq\"><i>n</i><sub>đm</sub> = 1500(1 − 0,0169) ≈ <b>1474,61 vg/ph</b></div>",
        "<b>3. Mô-men định mức và dòng điện định mức (đấu Y ⇒ <i>U</i><sub>d</sub> = 380 V):</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>45000</span><span>1474,61</span></span> ≈ <b>291,43 N·m</b>; &nbsp; <i>I</i><sub>đm</sub> = <span class=\"frac\"><span>45000</span><span>√3 × 380 × 0,91 × 0,92</span></span> ≈ <b>81,67 A</b></div>"
      ],
      "answer": "<i>P</i><sub>đt</sub> = 46549 W; &nbsp;<i>s</i><sub>đm</sub> ≈ 1,69%; &nbsp;<i>n</i><sub>đm</sub> ≈ 1474,61 vg/ph; &nbsp;<i>M</i><sub>đm</sub> ≈ 291,43 N·m; &nbsp;<i>I</i><sub>đm</sub> ≈ 81,67 A.",
      "tip": "Tham số <i>r</i>'<sub>2</sub> = 0,051 Ω là dữ kiện nhiễu (thừa) khi câu chỉ hỏi ở chế độ định mức — đừng bối rối tìm chỗ nhét nó vào!"
    },
    {
      "id": "kdb_7",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 9 & Đề thi mẫu",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB 20 kW (n<sub>đm</sub> = 970 vg/ph): Tự suy n<sub>1</sub>, tính I, M và ΣΔP",
      "prompt": "Một động cơ điện không đồng bộ 3 pha rotor lồng sóc có: <i>P</i><sub>đm</sub> = 20 kW; <i>U</i><sub>1</sub> = 380 V (đấu Y); <i>η</i> = 88%; cos<i>φ</i> = 0,84; <i>n</i><sub>đm</sub> = 970 vòng/phút. Biết <i>I</i><sub>k</sub>/<i>I</i><sub>đm</sub> = 4,5; <i>M</i><sub>k</sub>/<i>M</i><sub>đm</sub> = 1,2; <i>M</i><sub>max</sub>/<i>M</i><sub>đm</sub> = 1,8. Tính:<br>a. Dòng định mức <i>I</i><sub>đm</sub>, dòng mở máy <i>I</i><sub>k</sub>, hệ số trượt <i>s</i><sub>đm</sub>.<br>b. <i>M</i><sub>đm</sub>, <i>M</i><sub>k</sub>, <i>M</i><sub>max</sub> và tổng tổn hao ΣΔ<i>P</i> khi làm việc định mức.",
      "steps": [
        "<b>a. Dòng định mức, dòng mở máy và hệ số trượt:</b><br>Với lưới <i>f</i> = 50 Hz và <i>n</i><sub>đm</sub> = 970 vg/ph ⇒ tốc độ đồng bộ gần nhất lớn hơn <i>n</i><sub>đm</sub> là <b><i>n</i><sub>1</sub> = 1000 vg/ph</b> (<i>p</i> = 3):<div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>20000</span><span>√3 × 380 × 0,84 × 0,88</span></span> ≈ <b>41,11 A</b>; &nbsp; <i>I</i><sub>k</sub> = 4,5 × 41,11 ≈ <b>184,98 A</b></div><div class=\"sol-eq\"><i>s</i><sub>đm</sub> = <span class=\"frac\"><span>1000 − 970</span><span>1000</span></span> = <b>0,03 (3%)</b></div>",
        "<b>b. Các mô-men và tổng tổn hao công suất:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>20000</span><span>970</span></span> ≈ <b>196,91 N·m</b>; &nbsp; <i>M</i><sub>k</sub> = 1,2 × 196,91 ≈ <b>236,29 N·m</b>; &nbsp; <i>M</i><sub>max</sub> = 1,8 × 196,91 ≈ <b>354,43 N·m</b></div><div class=\"sol-eq\">ΣΔ<i>P</i> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i></span></span> − <i>P</i><sub>đm</sub> = <span class=\"frac\"><span>20000</span><span>0,88</span></span> − 20000 ≈ <b>2727,27 W</b> (2,73 kW)</div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 41,11 A; <i>I</i><sub>k</sub> ≈ 184,98 A; <i>s</i><sub>đm</sub> = 3%; &nbsp;b) <i>M</i><sub>đm</sub> ≈ 196,91 N·m; <i>M</i><sub>k</sub> ≈ 236,29 N·m; <i>M</i><sub>max</sub> ≈ 354,43 N·m; ΣΔ<i>P</i> ≈ 2727,27 W.",
      "tip": "Mẹo khi đề không cho <i>p</i> ở lưới 50 Hz: các bậc tốc độ đồng bộ chuẩn là <b>3000</b> (p=1), <b>1500</b> (p=2), <b>1000</b> (p=3), <b>750</b> (p=4) — chọn số gần nhất lớn hơn <i>n</i><sub>đm</sub>!"
    },
    {
      "id": "kdb_8",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": false,
      "title": "ĐC KĐB 15 kW: Mở máy trực tiếp vs Mở máy qua điện kháng k = 0,6",
      "prompt": "Cho một động cơ không đồng bộ 3 pha rotor lồng sóc có <i>P</i><sub>đm</sub> = 15 kW; <i>U</i><sub>đm</sub> = 380 V (đấu Δ); 2<i>p</i> = 4; <i>f</i> = 50 Hz; <i>η</i> = 88%; cos<i>φ</i> = 0,9; <i>n</i><sub>đm</sub> = 1450 vòng/phút. Biết khi mở máy trực tiếp có <i>M</i><sub>max</sub>/<i>M</i><sub>đm</sub> = 1,8; <i>M</i><sub>mm</sub>/<i>M</i><sub>đm</sub> = 1,2; <i>I</i><sub>mm</sub>/<i>I</i><sub>đm</sub> = 4,5. Tính:<br>a. <i>I</i><sub>đm</sub>, <i>s</i><sub>đm</sub>, <i>I</i><sub>mm</sub>.<br>b. <i>M</i><sub>đm</sub>, <i>M</i><sub>mm</sub>. Để giảm dòng mở máy, người ta mắc nối tiếp động cơ với cuộn điện kháng có hệ số giảm áp <i>k</i> = 0,6. Tính mô-men mở máy lúc này <i>M</i><sub>mm.dk</sub>.",
      "steps": [
        "<b>a. Dòng định mức, hệ số trượt và dòng mở máy trực tiếp (<i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>15000</span><span>√3 × 380 × 0,9 × 0,88</span></span> ≈ <b>28,78 A</b>; &nbsp; <i>s</i><sub>đm</sub> = <span class=\"frac\"><span>1500 − 1450</span><span>1500</span></span> ≈ <b>3,33%</b></div><div class=\"sol-eq\"><i>I</i><sub>mm</sub> = 4,5 × 28,78 ≈ <b>129,49 A</b></div>",
        "<b>b. Mô-men định mức và mô-men mở máy trực tiếp:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>15000</span><span>1450</span></span> ≈ <b>98,79 N·m</b>; &nbsp; <i>M</i><sub>mm</sub> = 1,2 × 98,79 ≈ <b>118,55 N·m</b></div>",
        "<b>Mô-men mở máy khi nối tiếp điện kháng <i>k</i> = 0,6 (giảm theo <i>k</i><sup>2</sup>!):</b><div class=\"sol-eq\">Do <i>M</i><sub>mm</sub> ∝ <i>U</i><sub>1</sub><sup>2</sup> nên <i>M</i><sub>mm.dk</sub> = <i>k</i><sup>2</sup> · <i>M</i><sub>mm</sub> = 0,6<sup>2</sup> × 118,55 ≈ <b>42,68 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 28,78 A; <i>s</i><sub>đm</sub> ≈ 3,33%; <i>I</i><sub>mm</sub> ≈ 129,49 A; &nbsp;b) <i>M</i><sub>đm</sub> ≈ 98,79 N·m; <i>M</i><sub>mm</sub> ≈ 118,55 N·m; <i>M</i><sub>mm.dk</sub> ≈ 42,68 N·m.",
      "tip": "<b>Bẫy siêu hay rớt điểm:</b> Khi giảm áp bằng điện kháng hệ số <i>k</i> = <i>U</i><sub>mm</sub>/<i>U</i><sub>đm</sub> = 0,6: dòng mở máy giảm <i>k</i> lần (<i>I</i>'<sub>mm</sub> = <i>k</i>·<i>I</i><sub>mm</sub>), nhưng mô-men mở máy giảm <b><i>k</i><sup>2</sup> lần (0,36 lần)</b>!"
    },
    {
      "id": "kdb_9",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 14",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB 75 kW tốc độ cao (2930 vg/ph, p = 1): Tính P<sub>1</sub>, Q<sub>1</sub>, I<sub>đm</sub>, s",
      "prompt": "Một động cơ điện không đồng bộ 3 pha rotor lồng sóc có các thông số ghi trên nhãn: <i>P</i><sub>đm</sub> = 75 kW; <i>n</i><sub>đm</sub> = 2930 vòng/phút; <i>f</i> = 50 Hz; cos<i>φ</i><sub>đm</sub> = 0,91; <i>η</i><sub>đm</sub> = 91%; đấu Y/Δ – 380/220 V; lưới điện <i>U</i><sub>d</sub> = 380 V; <i>p</i> = 1.<br>1. Tính công suất tác dụng <i>P</i><sub>1</sub> và công suất phản kháng <i>Q</i><sub>1</sub> động cơ tiêu thụ.<br>2. Tính dòng điện định mức <i>I</i><sub>đm</sub> và hệ số trượt <i>s</i><sub>đm</sub>.",
      "steps": [
        "<b>1. Công suất tác dụng <i>P</i><sub>1</sub> và công suất phản kháng <i>Q</i><sub>1</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span>75</span><span>0,91</span></span> ≈ <b>82,42 kW</b> (82418 W)</div><div class=\"sol-eq\">sin<i>φ</i> = √(1 − 0,91<sup>2</sup>) ≈ 0,4146 &nbsp;⇒&nbsp; <i>Q</i><sub>1</sub> = <i>P</i><sub>1</sub>·<span class=\"frac\"><span>sin<i>φ</i></span><span>cos<i>φ</i></span></span> ≈ <b>37,55 kVAr</b></div>",
        "<b>2. Dòng điện định mức và hệ số trượt (<i>U</i><sub>d</sub> = 380 V ⇒ đấu Y, <i>n</i><sub>1</sub> = 3000 vg/ph):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>82418</span><span>√3 × 380 × 0,91</span></span> ≈ <b>137,61 A</b>; &nbsp; <i>s</i><sub>đm</sub> = <span class=\"frac\"><span>3000 − 2930</span><span>3000</span></span> ≈ <b>2,33%</b></div>"
      ],
      "answer": "1) <i>P</i><sub>1</sub> ≈ 82,42 kW; <i>Q</i><sub>1</sub> ≈ 37,55 kVAr; &nbsp;2) <i>I</i><sub>đm</sub> ≈ 137,61 A; <i>s</i><sub>đm</sub> ≈ 2,33%.",
      "tip": "Nhớ kiểm tra <i>p</i> = 1 ⇒ <i>n</i><sub>1</sub> = 3000 vg/ph, phù hợp tốc độ thực 2930 vg/ph (<i>s</i> ≈ 2,33% nằm chuẩn vùng 1–5%)."
    },
    {
      "id": "kdb_10",
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 15",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "title": "ĐC KĐB rotor dây quấn: Chỉnh tốc độ xuống 1050 vg/ph bằng r<sub>f</sub> và bằng giảm áp U",
      "prompt": "Cho một động cơ điện không đồng bộ 3 pha rotor dây quấn có <i>p</i> = 2; <i>f</i> = 50 Hz; <i>r</i><sub>2</sub> = 0,02 Ω; tốc độ ban đầu <i>n</i> = 1485 vòng/phút. Giả thiết mô-men tải không đổi:<br>a. Muốn tốc độ giảm xuống <i>n</i>' = 1050 vòng/phút thì phải mắc thêm điện trở phụ <i>r</i><sub>f</sub> vào mạch rotor bằng bao nhiêu?<br>b. Nếu không dùng điện trở phụ mà thay đổi điện áp stator <i>U</i>' để đạt tốc độ 1050 vòng/phút (xét trên đoạn tuyến tính của đặc tính cơ) thì tỉ số điện áp <i>U</i>'/<i>U</i><sub>đm</sub> bằng bao nhiêu?",
      "steps": [
        "<b>1. Tốc độ đồng bộ và hai hệ số trượt:</b><div class=\"sol-eq\"><i>n</i><sub>1</sub> = <span class=\"frac\"><span>60 × 50</span><span>2</span></span> = 1500 vg/ph; &nbsp; <i>s</i> = <span class=\"frac\"><span>1500 − 1485</span><span>1500</span></span> = <b>0,01</b>; &nbsp; <i>s</i>' = <span class=\"frac\"><span>1500 − 1050</span><span>1500</span></span> = <b>0,30</b></div>",
        "<b>a. Mắc thêm điện trở phụ <i>r</i><sub>f</sub> (khi <i>M</i><sub>tải</sub> = const ⇒ <i>s</i>'/<i>s</i> = (<i>r</i><sub>2</sub> + <i>r</i><sub>f</sub>)/<i>r</i><sub>2</sub>):</b><div class=\"sol-eq\"><i>r</i><sub>f</sub> = <i>r</i><sub>2</sub>(<span class=\"frac\"><span><i>s</i>'</span><span><i>s</i></span></span> − 1) = 0,02 × (<span class=\"frac\"><span>0,30</span><span>0,01</span></span> − 1) = 0,02 × 29 = <b>0,58 Ω</b></div>",
        "<b>b. Thay đổi điện áp stator (trong vùng tuyến tính <i>M</i> ∝ <i>U</i><sup>2</sup>·<i>s</i>):</b><div class=\"sol-eq\">Do <i>M</i> = const ⇒ <i>U</i><sup>2</sup>·<i>s</i> = <i>U</i>'<sup>2</sup>·<i>s</i>' &nbsp;⇒&nbsp; <span class=\"frac\"><span><i>U</i>'</span><span><i>U</i><sub>đm</sub></span></span> = √<span class=\"frac\"><span><i>s</i></span><span><i>s</i>'</span></span> = √<span class=\"frac\"><span>0,01</span><span>0,30</span></span> ≈ <b>0,1826</b> (≈ <b>18,26% <i>U</i><sub>đm</sub></b>)</div>"
      ],
      "answer": "a) <i>r</i><sub>f</sub> = 0,58 Ω; &nbsp;b) <i>U</i>' ≈ 0,1826·<i>U</i><sub>đm</sub> (≈ 18,26% <i>U</i><sub>đm</sub>).",
      "tip": "Nhớ nhận xét kỹ thuật: giảm áp xuống 18,26% sẽ làm <i>M</i><sub>max</sub> giảm còn <i>k</i><sup>2</sup> ≈ 3,33% nên thực tế không ổn định — chỉnh tốc độ sâu bằng <i>r</i><sub>f</sub> hoặc biến tần <i>f</i> mới khả thi!"
    }
  ]
};
