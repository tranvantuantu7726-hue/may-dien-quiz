// Generated & Python-verified HCMUTE Máy Điện Essay dataset (SCB K23)
// Exact 64 original SCB K23 problems (16 x 4 parts, exact Câu 1..16 order) + 4 SCB Form Sections
window.ESSAY_DATA = {
  "meta": {
    "title": "Tự Luận Máy Điện · SCB K23 (HCMUTE)",
    "subtitle": "Trọn bộ 64 bài tập Tự luận nguyên bản theo đúng thứ tự SCB K23 (16 câu × 4 phần).",
    "examFormat": "Cấu trúc Tự luận Cuối kỳ: 4 phần × 1 câu (1,5 điểm/câu = 6,0 điểm) · Nguyên bộ 64 bài SCB K23",
    "totalCount": 64,
    "sampleExamCount": 4
  },
  "parts": [
    {
      "id": "tnd",
      "short": "1. Tổ nối dây",
      "title": "1. Xác định và gọi tên tổ nối dây",
      "count": 16,
      "weight": "1,5 điểm/câu"
    },
    {
      "id": "mdmc",
      "short": "2. MĐMC",
      "title": "2. Máy điện một chiều",
      "count": 16,
      "weight": "1,5 điểm/câu"
    },
    {
      "id": "mba",
      "short": "3. MBA",
      "title": "3. Máy biến áp",
      "count": 16,
      "weight": "1,5 điểm/câu"
    },
    {
      "id": "kdb",
      "short": "4. MĐ KĐB",
      "title": "4. Máy điện không đồng bộ",
      "count": 16,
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
          "name": "Quy luật dịch pha & đảo cực tính (đã kiểm chứng phasor)",
          "eq": "Pha <b>a</b> đặt trụ I (a,b,c): <b>+0h</b> &nbsp;·&nbsp; Đặt trụ II (c,a,b): <b>+4h</b> &nbsp;·&nbsp; Đặt trụ III (b,c,a): <b>+8h</b> &nbsp;·&nbsp; Đảo đầu–cuối thứ cấp: <b>+6h</b>"
        },
        {
          "name": "Bộ chuẩn học thuộc nhanh",
          "eq": "<b>Y/Y:</b> (a,b,c)=12h, (c,a,b)=4h, (b,c,a)=8h &nbsp;|&nbsp; <b>Y/Δ nối (a–y, b–z, c–x):</b> (a,b,c)=11h, (c,a,b)=3h, (b,c,a)=7h &nbsp;|&nbsp; <b>Y/Δ nối (a–z, b–x, c–y):</b> (a,b,c)=1h"
        }
      ],
      "steps": [
        "<b>Bước 1:</b> Luôn vẽ sơ cấp chuẩn (trụ I–II–III đặt <b>A–B–C</b> trên, <b>X–Y–Z</b> dưới) và xác định kim phút <i>Ė</i><sub>AB</sub> chỉ 12h.",
        "<b>Bước 2:</b> Phân tích số giờ yêu cầu thành: <i>Giờ chuẩn</i> + <i>Dịch pha (+4h / +8h)</i> + <i>Đảo đầu–cuối (+6h nếu cần)</i>.",
        "<b>Bước 3:</b> Đặt ký hiệu thứ cấp lên 3 trụ tương ứng, vẽ dây nối Y/Y<sub>0</sub>/Δ rồi kiểm tra lại chiều vectơ <i>Ė</i><sub>ab</sub> so với <i>Ė</i><sub>AB</sub> theo chiều kim đồng hồ."
      ],
      "trap": "Đừng quên chỉ số <b>0</b> (Y<sub>0</sub>) khi có dây trung tính đưa ra ngoài; mọi bài vẽ đều cần đủ <b>sơ đồ đấu dây 3 trụ</b> + <b>đồ thị vectơ đồng hồ</b>."
    },
    {
      "id": "scb_mdmc",
      "badge": "Phần 2 · 1,5 điểm",
      "title": "Form 2 · Máy điện một chiều (Động cơ, Máy phát & Phản ứng phần ứng)",
      "formulas": [
        {
          "name": "Phân biệt Máy phát (+) vs Động cơ (−)",
          "eq": "<b>MF:</b> <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub></span></span>; &nbsp;<i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub>; &nbsp;<i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> + Δ<i>U</i><sub>tx</sub><br><b>ĐC:</b> <i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub>·<i>η</i></span></span>; &nbsp;<i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> − <i>I</i><sub>t</sub>; &nbsp;<i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> − Δ<i>U</i><sub>tx</sub>"
        },
        {
          "name": "Sức điện động, từ thông, số nhánh a & Mô-men",
          "eq": "<i>Φ</i> = <span class=\"frac\"><span>60<i>aE</i><sub>ư</sub></span><span><i>pNn</i></span></span> &nbsp;(Xếp đơn: <b><i>a</i> = <i>p</i></b> · Xếp phức: <b><i>a</i> = <i>mp</i></b> · Sóng đơn: <b><i>a</i> = 1</b>)<br><i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub><i>I</i><sub>ư</sub> &nbsp;·&nbsp; <i>M</i><sub>đm</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> &nbsp;·&nbsp; <i>M</i><sub>đt</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>đm</sub></span></span> &nbsp;(<i>C</i><sub>M</sub> = <span class=\"frac\"><span><i>pN</i></span><span>2π<i>a</i></span></span>)"
        },
        {
          "name": "Phản ứng phần ứng (Câu 8 & Câu 14 MĐMC)",
          "eq": "<i>τ</i> = <span class=\"frac\"><span>π<i>D</i><sub>ư</sub></span><span>2<i>p</i></span></span>; &nbsp;<i>A</i> = <span class=\"frac\"><span><i>I</i><sub>ư</sub><i>N</i></span><span>2<i>a</i>π<i>D</i><sub>ư</sub></span></span>; &nbsp;<i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span><i>Aτ</i></span><span>2</span></span> = <span class=\"frac\"><span><i>I</i><sub>ư</sub><i>N</i></span><span>8<i>ap</i></span></span><br><i>F</i><sub>ưd</sub> = <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span>·<i>F</i><sub>ưmax</sub>; &nbsp;<i>F</i><sub>ưq</sub> = (1 − <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span>)·<i>F</i><sub>ưmax</sub> &nbsp;(dịch <i>k</i> phiến: <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span> = <span class=\"frac\"><span>4<i>pk</i></span><span><i>G</i></span></span>; dịch <i>α</i><sub>đ</sub>: <span class=\"frac\"><span>2<i>α</i><sub>đ</sub></span><span>180°</span></span>)"
        }
      ],
      "steps": [
        "<b>Bước 1:</b> Xác định đúng <b>Động cơ (−, có <i>η</i>)</b> hay <b>Máy phát (+, không <i>η</i>)</b> và kiểu dây quấn (xếp / sóng) để lấy đúng <i>a</i>.",
        "<b>Bước 2:</b> Đổi <i>P</i><sub>đm</sub> (kW → W), tính <i>I</i><sub>đm</sub> → <i>I</i><sub>t</sub> → <i>I</i><sub>ư</sub> → <i>E</i><sub>ư</sub> → <i>Φ</i>, <i>P</i><sub>đt</sub>, <i>M</i><sub>đt</sub>.",
        "<b>Bước 3:</b> Với bài hiệu suất cực đại, luôn dùng điều kiện Δ<i>P</i><sub>biến đổi</sub> = Δ<i>P</i><sub>không đổi</sub> (<i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> = Δ<i>P</i><sub>cđ</sub>)."
      ],
      "trap": "<b>Đính chính SCB K23:</b> (1) <i>C</i><sub>M</sub> = <i>pN</i>/(2π<i>a</i>), không phải <i>pN</i>/(60<i>a</i>); (2) Câu 9b đặt <i>η</i> = 1 là sai vật lý."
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
          "name": "Hiệu suất, Tham số không tải/ngắn mạch & Số vòng dây",
          "eq": "<i>η</i>% = (1 − <span class=\"frac\"><span><i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub></span><span><i>βS</i><sub>đm</sub>cos<i>φ</i><sub>2</sub> + <i>P</i><sub>0</sub> + <i>β</i><sup>2</sup><i>P</i><sub>n</sub></span></span>)×100% &nbsp;·&nbsp; <i>W</i><sub>1</sub> = <span class=\"frac\"><span><i>U</i><sub>1</sub></span><span>4,44<i>fB</i><sub>m</sub><i>S</i><sub>fe</sub></span></span><br><i>Z</i><sub>0</sub> = <span class=\"frac\"><span><i>U</i><sub>1p</sub></span><span><i>I</i><sub>0p</sub></span></span>, <i>r</i><sub>0</sub> = <span class=\"frac\"><span><i>P</i><sub>0</sub></span><span>3<i>I</i><sub>0p</sub><sup>2</sup></span></span>; &nbsp;<i>Z</i><sub>n</sub> = <span class=\"frac\"><span><i>U</i><sub>1np</sub></span><span><i>I</i><sub>1p</sub></span></span>, <i>r</i><sub>n</sub> = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span>3<i>I</i><sub>1p</sub><sup>2</sup></span></span>"
        },
        {
          "name": "3 MBA song song (cực hay thi!)",
          "eq": "<i>a</i> = Σ<span class=\"frac\"><span><i>S</i><sub>đmi</sub></span><span><i>u</i><sub>ni</sub>%</span></span> &nbsp;·&nbsp; <i>S</i><sub>i</sub> = <span class=\"frac\"><span><i>S</i></span><span><i>u</i><sub>ni</sub>%·<i>a</i></span></span>·<i>S</i><sub>đmi</sub> &nbsp;·&nbsp; <i>S</i><sub>max</sub> = <i>a</i>·<i>u</i><sub>n,min</sub>% &nbsp;(quá tải 20%: ×1,2)"
        }
      ],
      "steps": [
        "<b>Bước 1:</b> Đồng nhất đơn vị (W ↔ kW, cm<sup>2</sup> → 10<sup>−4</sup> m<sup>2</sup>) và xác định đúng 1 pha hay 3 pha, sơ cấp đấu Y hay Δ.",
        "<b>Bước 2:</b> Tính tham số thí nghiệm luôn quy về <b>đại lượng pha</b> (Y: <i>U</i><sub>p</sub> = <i>U</i><sub>d</sub>/√3; Δ: <i>I</i><sub>p</sub> = <i>I</i><sub>d</sub>/√3).",
        "<b>Bước 3 (3 MBA //):</b> Tính hệ số <i>a</i> → tính <i>S</i><sub>I</sub>, <i>S</i><sub>II</sub>, <i>S</i><sub>III</sub> (kiểm tra tổng = <i>S</i>) → chọn máy có <b><i>u</i><sub>n</sub>% nhỏ nhất</b> để tìm <i>S</i><sub>max</sub>."
      ],
      "trap": "<b>Đính chính SCB K23:</b> Câu 12a quên chia √3 cho <i>I</i><sub>0p</sub> (đấu Δ); Câu 15b quên √3 trong cos<i>φ</i><sub>0</sub>; Câu 16b quên trừ sụt áp Δ<i>U</i>% khi tính <i>U</i><sub>2</sub>."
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
          "eq": "<i>P</i><sub>1</sub> − (Δ<i>P</i><sub>Cu1</sub> + Δ<i>P</i><sub>Fe</sub>) = <i>P</i><sub>đt</sub> &nbsp;·&nbsp; Δ<i>P</i><sub>Cu2</sub> = <i>sP</i><sub>đt</sub> = 3<i>I</i>'<sub>2</sub><sup>2</sup><i>r</i>'<sub>2</sub> &nbsp;·&nbsp; <i>P</i><sub>cơ</sub> = (1−<i>s</i>)<i>P</i><sub>đt</sub> = <i>P</i><sub>2</sub> + Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub><br><i>M</i><sub>đm</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> &nbsp;·&nbsp; <i>M</i><sub>đt</sub> = 9,55·<span class=\"frac\"><span><i>P</i><sub>đt</sub></span><span><i>n</i><sub>1</sub></span></span>"
        },
        {
          "name": "Mở máy & Điều chỉnh tốc độ",
          "eq": "Điện kháng <i>k</i>: <i>I</i>'<sub>mm</sub> = <i>kI</i><sub>mm</sub>, <b><i>M</i>'<sub>mm</sub> = <i>k</i><sup>2</sup><i>M</i><sub>mm</sub></b> &nbsp;|&nbsp; Thêm <i>r</i><sub>f</sub> (<i>M</i>=const): <span class=\"frac\"><span><i>s</i>'</span><span><i>s</i></span></span> = <span class=\"frac\"><span><i>r</i><sub>2</sub> + <i>r</i><sub>f</sub></span><span><i>r</i><sub>2</sub></span></span>, Δ<i>P</i><sub>rf</sub> = (<i>s</i>'−<i>s</i>)<i>P</i><sub>đt</sub>"
        }
      ],
      "steps": [
        "<b>Bước 1:</b> Đọc nhãn Δ/Y (số nhỏ đi với Δ, số lớn đi với Y) để chọn đúng kiểu đấu và xác định <i>n</i><sub>1</sub> (3000 / 1500 / 1000 / 750 vg/ph).",
        "<b>Bước 2:</b> Đi đúng giản đồ công suất; chú ý khi đấu Δ thì Δ<i>P</i><sub>Cu1</sub> = 3(<i>I</i><sub>đm</sub>/√3)<sup>2</sup><i>R</i><sub>1</sub> = <i>I</i><sub>đm</sub><sup>2</sup><i>R</i><sub>1</sub>.",
        "<b>Bước 3:</b> Kiểm tra điều kiện vật lý: 0 &lt; <i>s</i> &lt; 0,1 (lúc định mức), <i>P</i><sub>1</sub> &gt; <i>P</i><sub>đt</sub> &gt; <i>P</i><sub>cơ</sub> &gt; <i>P</i><sub>2</sub>, và <i>M</i><sub>đt</sub> chia <b><i>n</i><sub>1</sub></b>."
      ],
      "trap": "3 bẫy hay mất điểm nhất: (1) Quên <b><i>k</i><sup>2</sup></b> khi mở máy qua điện kháng; (2) Nhầm <i>I</i><sub>1p</sub> khi đấu Δ; (3) Chia <i>M</i><sub>đt</sub> cho <i>n</i><sub>đm</sub> thay vì <i>n</i><sub>1</sub>."
    }
  ],
  "problems": [
    {
      "id": "tnd_1",
      "scbNum": 1,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 1",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây Y/Y-2",
      "prompt": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây <b>Y/Y-2</b>.",
      "svgSpec": {
        "label": "Y/Y-2",
        "pri": "Y",
        "sec": "Y",
        "hour": 2,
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
        "<b>Bước 1 (Tách góc giờ):</b> Ta có <b>2 = 8 + 6</b> (mod 12). Tức là lấy cấu hình <b>Y/Y-8</b> (dịch vòng 2 bước thành b–c–a) rồi <b>đảo cực tính đầu–cuối</b> ở thứ cấp (+6 giờ).",
        "<b>Bước 2 (Sơ cấp đấu Y chuẩn):</b> Đặt <b>A – B – C</b> phía trên 3 trụ I, II, III; nối chụm <b>X – Y – Z</b> phía dưới.",
        "<b>Bước 3 (Thứ cấp đấu Y đảo cực tính):</b> Nối chụm 3 đầu cuối <b>y – z – x</b> ở phía trên (tạo trung tính) và đưa 3 đầu pha <b>b – c – a</b> xuống dưới trên 3 trụ I, II, III.",
        "<b>Bước 4 (Kiểm chứng):</b> <i>Ė</i><sub>b</sub> ngược chiều <i>Ė</i><sub>A</sub>, <i>Ė</i><sub>c</sub> ngược chiều <i>Ė</i><sub>B</sub>, <i>Ė</i><sub>a</sub> ngược chiều <i>Ė</i><sub>C</sub> ⇒ <i>Ė</i><sub>ab</sub> chậm pha <b>60° = 2 giờ</b> so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>Y/Y-2</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C trên, X–Y–Z chụm dưới); Thứ cấp đấu Y nối chụm (y–z–x) trên và đưa (b–c–a) xuống dưới.",
      "tip": "Quy tắc chuẩn Y/Y: (a,b,c)=12h, (c,a,b)=4h, (b,c,a)=8h. Đảo đầu–cuối cộng thêm +6h ⇒ (b,c,a) đảo ngược thành 8+6 ≡ <b>2 giờ</b>."
    },
    {
      "id": "tnd_2",
      "scbNum": 2,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 2",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây Y/Δ-1",
      "prompt": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây <b>Y/Δ-1</b>.",
      "svgSpec": {
        "label": "Y/Δ-1",
        "pri": "Y",
        "sec": "D",
        "hour": 1,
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
          "a",
          "b",
          "c"
        ],
        "secBot": [
          "x",
          "y",
          "z"
        ],
        "secConn": "D_AZ"
      },
      "steps": [
        "<b>Bước 1 (Sơ cấp Y chuẩn):</b> Đặt <b>A – B – C</b> trên, nối chụm <b>X – Y – Z</b> dưới trên 3 trụ I, II, III. Khi đó <i>Ė</i><sub>AB</sub> = <i>Ė</i><sub>A</sub> − <i>Ė</i><sub>B</sub> sớm hơn <i>Ė</i><sub>A</sub> góc 30°.",
        "<b>Bước 2 (Thứ cấp Δ kiểu a–z, b–x, c–y):</b> Đặt thẳng hàng <b>a – b – c</b> trên, <b>x – y – z</b> dưới. Nối tam giác <b>a–z, b–x, c–y</b>.",
        "<b>Bước 3 (Kiểm chứng):</b> Trong kiểu đấu a–z, b–x, c–y thì <i>Ė</i><sub>ab</sub> = <i>Ė</i><sub>a</sub> cùng chiều với <i>Ė</i><sub>A</sub> ⇒ chậm pha hơn <i>Ė</i><sub>AB</sub> đúng <b>30° = 1 giờ</b> ⇒ đúng <b>Y/Δ-1</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đặt (a–b–c / x–y–z) và đấu Δ nối <b>a–z, b–x, c–y</b>.",
      "tip": "Phân biệt 2 kiểu đấu Δ khi giữ nguyên thứ tự (a,b,c): nối <b>a–y, b–z, c–x</b> cho <b>Y/Δ-11</b>; còn nối <b>a–z, b–x, c–y</b> cho <b>Y/Δ-1</b>."
    },
    {
      "id": "tnd_3",
      "scbNum": 3,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 3",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định và gọi tên tổ nối dây (Δ/Y-1)",
      "prompt": "Hãy xác định và gọi tên tổ nối dây của máy biến áp 3 pha trên hình sau:",
      "svgSpec": {
        "label": "Δ/Y-1",
        "pri": "D",
        "sec": "Y",
        "hour": 1,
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
        "priConn": "D_AZ",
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
        "<b>Bước 1 (Đọc sơ đồ đấu dây):</b> Sơ cấp đặt A–B–C trên, X–Y–Z dưới và đấu <b>Δ</b> nối <b>(A,Z) – (B,X) – (C,Y)</b> ⇒ <i>Ė</i><sub>AB</sub> = <i>Ė</i><sub>A</sub> (0°). Thứ cấp đấu <b>Y</b> đảo cực tính với <b>y–z–x</b> chụm trên và <b>b–c–a</b> dưới.",
        "<b>Bước 2 (Xác định vectơ thứ cấp):</b> Trụ I có b đảo ngược (<i>Ė</i><sub>b</sub> = −<i>Ė</i><sub>A</sub> = 180°), trụ II có c đảo ngược (<i>Ė</i><sub>c</sub> = −<i>Ė</i><sub>B</sub> = +60°), trụ III có a đảo ngược (<i>Ė</i><sub>a</sub> = −<i>Ė</i><sub>C</sub> = −60°).",
        "<b>Bước 3 (Đọc góc giờ):</b> Vectơ dây <i>Ė</i><sub>ab</sub> = <i>Ė</i><sub>a</sub> − <i>Ė</i><sub>b</sub> có pha −30°, chậm hơn <i>Ė</i><sub>AB</sub> (0°) đúng <b>30° = 1 giờ</b> ⇒ tổ nối dây <b>Δ/Y-1</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Y-1</b> (góc lệch 30°).",
      "tip": "Sơ cấp Δ và thứ cấp Y khác kiểu nên số giờ chắc chắn là <b>số LẺ</b>.",
      "problemImg": "data:image/png;base64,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"
    },
    {
      "id": "tnd_4",
      "scbNum": 4,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 4",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định và gọi tên tổ nối dây (Δ/Δ-2)",
      "prompt": "Hãy xác định và gọi tên tổ nối dây sau:",
      "svgSpec": {
        "label": "Δ/Δ-2",
        "pri": "D",
        "sec": "D",
        "hour": 2,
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
          "y",
          "z",
          "x"
        ],
        "secBot": [
          "b",
          "c",
          "a"
        ],
        "secConn": "D_AY"
      },
      "steps": [
        "<b>Bước 1 (Đọc sơ đồ đấu dây):</b> Sơ cấp đấu <b>Δ</b> nối <b>(A,Y) – (B,Z) – (C,X)</b> ⇒ <i>Ė</i><sub>AB</sub> = −<i>Ė</i><sub>B</sub> (+60°). Thứ cấp đảo đầu–cuối (<b>y–z–x</b> trên, <b>b–c–a</b> dưới) và đấu <b>Δ</b> nối <b>(a,y) – (b,z) – (c,x)</b>.",
        "<b>Bước 2 (Xác định vectơ dây thứ cấp):</b> Do cùng kiểu đấu Δ (a–y, b–z, c–x) nên <i>Ė</i><sub>ab</sub> = −<i>Ė</i><sub>b</sub>. Trên trụ I cuộn b bị đảo cực tính ⇒ <i>Ė</i><sub>b</sub> = −<i>Ė</i><sub>A</sub> ⇒ <i>Ė</i><sub>ab</sub> = −<i>Ė</i><sub>b</sub> = +<i>Ė</i><sub>A</sub> (0°).",
        "<b>Bước 3 (Đọc góc giờ):</b> So sánh <i>Ė</i><sub>ab</sub> (0°) với <i>Ė</i><sub>AB</sub> (+60°): <i>Ė</i><sub>ab</sub> chậm pha <b>60° = 2 giờ</b> ⇒ tổ nối dây <b>Δ/Δ-2</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Δ-2</b> (góc lệch 60°).",
      "tip": "Kiểm tra nhanh: cả hai phía đều đấu Δ kiểu (A–Y, B–Z, C–X); thứ cấp dịch vòng (b,c,a) (+8h) và đảo đầu–cuối (+6h) ⇒ 12 + 8 + 6 ≡ <b>2 giờ</b>!",
      "problemImg": "data:image/png;base64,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"
    },
    {
      "id": "tnd_5",
      "scbNum": 5,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 5",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định tổ nối dây của máy biến áp (Δ/Δ-10)",
      "prompt": "Hãy xác định tổ nối dây của máy biến áp trên hình sau:",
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
        "<b>Bước 1 (Đọc sơ đồ đấu dây):</b> Sơ cấp đấu <b>Δ</b> nối <b>(A,Y) – (B,Z) – (C,X)</b> ⇒ <i>Ė</i><sub>AB</sub> = −<i>Ė</i><sub>B</sub> (+60°). Thứ cấp đảo đầu–cuối (<b>z–x–y</b> trên, <b>c–a–b</b> dưới) và đấu <b>Δ</b> nối <b>(a,y) – (b,z) – (c,x)</b>.",
        "<b>Bước 2 (Xác định vectơ dây thứ cấp):</b> Trên trụ III có cuộn b đảo ngược ⇒ <i>Ė</i><sub>b</sub> = −<i>Ė</i><sub>C</sub> ⇒ <i>Ė</i><sub>ab</sub> = −<i>Ė</i><sub>b</sub> = +<i>Ė</i><sub>C</sub> (+120°).",
        "<b>Bước 3 (Đọc góc giờ):</b> So với <i>Ė</i><sub>AB</sub> (+60°), <i>Ė</i><sub>ab</sub> (+120°) sớm 60° tức chậm <b>300° = 10 giờ</b> ⇒ tổ nối dây <b>Δ/Δ-10</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Δ-10</b> (góc lệch 300°).",
      "tip": "Nhẩm cực nhanh: cùng kiểu đấu Δ nên chuẩn là 12h; thứ cấp đặt (c,a,b) (+4h) và đảo đầu–cuối (+6h) ⇒ 4 + 6 = <b>10 giờ</b>!",
      "problemImg": "data:image/png;base64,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"
    },
    {
      "id": "tnd_6",
      "scbNum": 6,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 6",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định tổ nối dây của máy biến áp (Y/Y-4)",
      "prompt": "Hãy xác định tổ nối dây của máy biến áp trên hình sau:",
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
        "<b>Bước 1 (Đọc sơ đồ đấu dây):</b> Sơ cấp đấu <b>Y</b> chuẩn (<b>A–B–C</b> trên, <b>X–Y–Z</b> chụm dưới). Thứ cấp đấu <b>Y</b> không đảo cực tính (<b>c–a–b</b> trên, <b>z–x–y</b> chụm dưới).",
        "<b>Bước 2 (Xác định pha thứ cấp):</b> <i>Ė</i><sub>c</sub> ∥ <i>Ė</i><sub>A</sub> (0°), <i>Ė</i><sub>a</sub> ∥ <i>Ė</i><sub>B</sub> (−120°), <i>Ė</i><sub>b</sub> ∥ <i>Ė</i><sub>C</sub> (−240°).",
        "<b>Bước 3 (Đọc góc giờ):</b> Vì pha a nằm trên trụ B nên toàn bộ tam giác thứ cấp quay chậm <b>120° = 4 giờ</b> so với sơ cấp ⇒ tổ nối dây <b>Y/Y-4</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Y/Y-4</b> (góc lệch 120°).",
      "tip": "Mẹo nhớ Y/Y không đảo đầu–cuối: a ở trụ I = <b>12h</b>, a ở trụ II (c,a,b) = <b>4h</b>, a ở trụ III (b,c,a) = <b>8h</b>!",
      "problemImg": "data:image/png;base64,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"
    },
    {
      "id": "tnd_7",
      "scbNum": 7,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây Y/Y-4",
      "prompt": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây <b>Y/Y-4</b>.",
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
        "<b>Bước 1 (Góc lệch pha):</b> Tổ <b>Y/Y-4</b> ⇒ <i>Ė</i><sub>ab</sub> chậm pha 4 × 30° = <b>120°</b> so với <i>Ė</i><sub>AB</sub> (tức <i>Ė</i><sub>a</sub> trùng hướng <i>Ė</i><sub>B</sub>).",
        "<b>Bước 2 (Đấu sơ cấp Y chuẩn):</b> Đặt <b>A – B – C</b> trên, nối chụm <b>X – Y – Z</b> dưới trên 3 trụ I, II, III.",
        "<b>Bước 3 (Đấu thứ cấp Y dịch pha +4h):</b> Giữ nguyên cực tính (không đảo đầu–cuối), đặt thứ tự pha trên 3 trụ là <b>c – a – b</b> ở đầu trên và nối chụm <b>z – x – y</b> ở đầu dưới.",
        "<b>Bước 4 (Kiểm chứng):</b> <i>Ė</i><sub>a</sub> ∥ <i>Ė</i><sub>B</sub>, <i>Ė</i><sub>b</sub> ∥ <i>Ė</i><sub>C</sub> ⇒ <i>Ė</i><sub>ab</sub> trùng hướng <i>Ė</i><sub>BC</sub>, chậm 120° so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>Y/Y-4</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đấu Y đặt (c–a–b) trên và chụm (z–x–y) dưới.",
      "tip": "Mẹo kiểm tra không bao giờ nhầm: muốn chậm 4h (120°), cứ đặt pha <b>a</b> cùng trụ với pha <b>B</b> (trụ II) ⇒ thứ tự 3 trụ là <b>c – a – b</b>!"
    },
    {
      "id": "tnd_8",
      "scbNum": 8,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 8",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định và gọi tên tổ nối dây (Δ/Δ-12)",
      "prompt": "Hãy xác định và gọi tên tổ nối dây sau:",
      "svgSpec": {
        "label": "Δ/Δ-12",
        "pri": "D",
        "sec": "D",
        "hour": 12,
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
          "a",
          "b",
          "c"
        ],
        "secBot": [
          "x",
          "y",
          "z"
        ],
        "secConn": "D_AY"
      },
      "steps": [
        "<b>Bước 1 (Đọc sơ đồ):</b> Sơ cấp đấu <b>Δ</b> nối <b>(A,Y) – (B,Z) – (C,X)</b> trên 3 trụ A–B–C. Thứ cấp đặt thẳng hàng <b>a–b–c</b> trên, <b>x–y–z</b> dưới và đấu <b>Δ</b> hoàn toàn tương tự: <b>(a,y) – (b,z) – (c,x)</b>.",
        "<b>Bước 2 (So sánh vectơ):</b> Cả chiều quấn, thứ tự pha và kiểu đấu tam giác của sơ cấp và thứ cấp đều giống hệt nhau ⇒ <i>Ė</i><sub>ab</sub> trùng pha <i>Ė</i><sub>AB</sub> (góc lệch 0°).",
        "<b>Bước 3 (Kết luận):</b> Kim giờ trùng kim phút ở vị trí 12h ⇒ tổ nối dây <b>Δ/Δ-12</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Δ-12</b> (góc lệch 0°).",
      "tip": "Hai cuộn đấu giống hệt nhau về kiểu đấu, thứ tự pha và cực tính luôn cho tổ <b>12 giờ</b> (Y/Y-12 hoặc Δ/Δ-12).",
      "problemImg": "data:image/png;base64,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"
    },
    {
      "id": "tnd_9",
      "scbNum": 9,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 9",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây Y/Δ-3",
      "prompt": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây <b>Y/Δ-3</b>.",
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
          "c",
          "a",
          "b"
        ],
        "secBot": [
          "z",
          "x",
          "y"
        ],
        "secConn": "D_AY"
      },
      "steps": [
        "<b>Bước 1 (Xuất phát từ tổ chuẩn Y/Δ-11):</b> Với sơ cấp Y chuẩn và thứ cấp đấu Δ kiểu <b>(a–y, b–z, c–x)</b> đặt (a–b–c), ta có tổ <b>Y/Δ-11</b>.",
        "<b>Bước 2 (Tăng +4 giờ để từ 11h sang 3h):</b> Ta có 11 + 4 = 15 ≡ <b>3 giờ</b>. Để tăng +4 giờ (chậm thêm 120°), ta đặt pha <b>a</b> sang trụ II (cùng trụ B) ⇒ thứ tự trên 3 trụ thành <b>c – a – b</b> (trên) và <b>z – x – y</b> (dưới), giữ nguyên kiểu nối Δ <b>(a–y, b–z, c–x)</b>.",
        "<b>Bước 3 (Kiểm chứng):</b> <i>Ė</i><sub>AB</sub> = +30°, còn <i>Ė</i><sub>ab</sub> = −<i>Ė</i><sub>b</sub> = −<i>Ė</i><sub>C</sub> = −60° ⇒ <i>Ė</i><sub>ab</sub> chậm <b>90° = 3 giờ</b> so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>Y/Δ-3</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đặt (c–a–b) trên, (z–x–y) dưới và đấu Δ nối <b>a–y, b–z, c–x</b>.",
      "tip": "Bộ ba Y/Δ kiểu (a–y, b–z, c–x): (a,b,c) = <b>11h</b> → (c,a,b) = <b>3h</b> → (b,c,a) = <b>7h</b>!"
    },
    {
      "id": "tnd_10",
      "scbNum": 10,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 10",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây Y/Δ-7",
      "prompt": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây <b>Y/Δ-7</b>.",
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
          "b",
          "c",
          "a"
        ],
        "secBot": [
          "y",
          "z",
          "x"
        ],
        "secConn": "D_AY"
      },
      "steps": [
        "<b>Bước 1 (Liên hệ tổ chuẩn Y/Δ-11):</b> Từ 11h đến 7h cần cộng <b>+8 giờ</b> (11 + 8 = 19 ≡ 7 mod 12), tức đặt pha <b>a</b> sang trụ III (cùng trụ C) ⇒ thứ tự 3 trụ là <b>b – c – a</b> (trên) và <b>y – z – x</b> (dưới).",
        "<b>Bước 2 (Đấu dây sơ cấp Y và thứ cấp Δ):</b> Sơ cấp đặt A–B–C trên, chụm X–Y–Z dưới. Thứ cấp giữ nguyên kiểu nối Δ <b>(a–y, b–z, c–x)</b>.",
        "<b>Bước 3 (Kiểm chứng):</b> <i>Ė</i><sub>AB</sub> = +30°, còn trên trụ I có pha b ⇒ <i>Ė</i><sub>ab</sub> = −<i>Ė</i><sub>b</sub> = −<i>Ė</i><sub>A</sub> = −180° ⇒ <i>Ė</i><sub>ab</sub> chậm <b>210° = 7 giờ</b> so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>Y/Δ-7</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đặt (b–c–a) trên, (y–z–x) dưới và đấu Δ nối <b>a–y, b–z, c–x</b>.",
      "tip": "Chỉ cần thuộc bộ 3 thuận từ Y/Δ-11 (đấu a–y, b–z, c–x): (a,b,c)=11h, (c,a,b)=3h, (b,c,a)=<b>7h</b>!"
    },
    {
      "id": "tnd_11",
      "scbNum": 11,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây Y/Δ-9",
      "prompt": "Vẽ các sơ đồ dây quấn ứng với tổ nối dây <b>Y/Δ-9</b>.",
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
        "<b>Bước 1 (Tách số giờ):</b> Ta có <b>9 = 3 + 6</b> ⇒ lấy cấu hình <b>Y/Δ-3</b> (đặt c–a–b, đấu Δ kiểu a–y, b–z, c–x) rồi <b>đảo cực tính đầu–cuối</b> ở thứ cấp (+6 giờ).",
        "<b>Bước 2 (Đấu sơ cấp Y và thứ cấp Δ đảo cực tính):</b> Sơ cấp đặt A–B–C trên, chụm X–Y–Z dưới. Thứ cấp đặt <b>z – x – y</b> ở trên, <b>c – a – b</b> ở dưới và nối Δ <b>(a–y, b–z, c–x)</b>.",
        "<b>Bước 3 (Kiểm chứng):</b> <i>Ė</i><sub>AB</sub> = +30°; trên trụ III pha b bị đảo ngược ⇒ <i>Ė</i><sub>b</sub> = −<i>Ė</i><sub>C</sub> ⇒ <i>Ė</i><sub>ab</sub> = −<i>Ė</i><sub>b</sub> = +<i>Ė</i><sub>C</sub> = +120° (sớm 90°, tức chậm <b>270° = 9 giờ</b>) ⇒ đúng <b>Y/Δ-9</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đảo đầu–cuối (z–x–y trên, c–a–b dưới) và đấu Δ nối <b>a–y, b–z, c–x</b>.",
      "tip": "Mẹo cực nhanh: đảo đầu–cuối thứ cấp của bộ (11h, 3h, 7h) sẽ được ngay bộ (5h, <b>9h</b>, 1h)!"
    },
    {
      "id": "tnd_12",
      "scbNum": 12,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 12",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định và gọi tên tổ nối dây (Δ/Y₀-5)",
      "prompt": "Hãy xác định và gọi tên tổ nối dây sau:",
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
        "<b>Bước 1 (Đọc kiểu đấu):</b> Sơ cấp đấu <b>Δ</b> nối <b>(A,Y) – (B,Z) – (C,X)</b> ⇒ <i>Ė</i><sub>AB</sub> = −<i>Ė</i><sub>B</sub> (+60°). Thứ cấp đấu sao có dây trung tính đưa ra ngoài (<b>Y<sub>0</sub></b>): <b>c–a–b</b> trên, <b>z–x–y</b> chụm dưới nối cực <b>0</b>.",
        "<b>Bước 2 (Xác định vectơ dây thứ cấp):</b> <i>Ė</i><sub>a</sub> = <i>Ė</i><sub>B</sub> (−120°), <i>Ė</i><sub>b</sub> = <i>Ė</i><sub>C</sub> (+120°) ⇒ <i>Ė</i><sub>ab</sub> = <i>Ė</i><sub>a</sub> − <i>Ė</i><sub>b</sub> có pha −90°.",
        "<b>Bước 3 (Đọc góc giờ):</b> Từ +60° đến −90° chậm đúng <b>150° = 5 giờ</b>. Vì có dây trung tính 0 nên gọi tên đầy đủ là <b>Δ/Y<sub>0</sub>-5</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Y<sub>0</sub>-5</b> (góc lệch 150°).",
      "tip": "Nhớ ghi chỉ số <b>0</b> ở Y<sub>0</sub> vì sơ đồ có kéo dây trung tính 0 ra ngoài!",
      "problemImg": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAAItBAMAAAC6PL6AAAAAMFBMVEX////+/v79/f38/Pz6+vry8vLW1tatra2Ojo56enpgYGBHR0ciIiIKCgoCAgIAAABAzIO/AAA0D0lEQVR42u19eXxU1dn/c+7cmQQhmTuTQKsScicJ2laWyULf1rIMyeBWX4lAYhW1cQFcsKVvFa1ite1b7E9sUVutogjWpS1hta6QDWRRSDIBFWRJZgKoKMncOwkoSWbu8/sjy8ydmTv3nLk02veT8w9h5sw53/Oc5zzrWQCGylAZKkNlqAwVI4V8Pd3aBcU3aABJoQAA4G+k/gXnbATOVfNNpmC50L16sCjI8a+KACgfeWcjZZd46TxRkNue2YQGup1RNp0WoMWDiIihg6UC1Q+EyxoREZX3XELybMVv8K6mBtjYXl9f34DSG1TTwZk3YHDPlnrEVwxMm6UF9wvUFOwqKytb8LzSJdLUF+cqwacBLM8r3cXJU/AypbmLowZ4BgDA0theStP0pFXSm1DkdllqpYedFM3H/dSa6a81zaQfkM1my714awcNzcm+qSNWFNdXbbt4nVB+NFmAcq61jmQ7qQFKktTM+bNpAKbPdhz+Vw2Asv35+lVSsgBN00LrCeMiU0hApqmX0bo7CwAgOHrFMgo5w8dvxNmY1jrqA2pwOQDENzNEA1C2Y1PvyI8ccXiTBEg6bYe+KxUGqAG2AIDFNYJGUnMTx8h9A7FR4IsPEGcrPtg6/somWoU+HwAudL5qo+Epm9IPUIJkAeYX4L6mLE6UKQF2zgcwTXjnBRrVRaxQxySS4/JJvv81eV3HpFbKRkyFhYVOWUqjW1XYwQIwHgVNn4ptVv8Ia/4xykZClQAk7xrhcrrqaBQgMQkfjkFs+l5IoBIckFYJAPafXLLocZo5JhN9BgGO/5G1wQOwdczMJjqAWAkA0OksowCIMhH7VgnNmorLg9Zc/MjtntNicjCoOlveWm8hhfoOeQNCH69K05OjINnxkFQGAHYoWU6r6gBAzg6YKOwtbO209RLQXlKZHEATl51RBgCAOYSFn6mMLRD86K7zAQBMKBMfw2QApv9AbJYBAOy5VpkeHzlNVU0+kn3eTAAAfteq8cuDyQAckxtY4wMAuDzdRetmCACmfaKfhumr92Yv3OQFMnlc9q7xnmSsVWF5WwUAACyUFlGI3n6DFRbifiondbn0MQBAiidUISbDg+T0tPRjBTJAjtfq2kg1x2Q+AGTOg800Iqlly6L0t57deM1854m/KUmZ+98KfWYCAOBTpf02Kqepubm5uVnCg1TLhMBKVI7UN2OQZn7ilYulNzgAADLS083Tu53KnkWUFEipRkQMvkrlBMZBUCjtmegBALyoJe2qGt05Rqw/IgBI/vf+RqmKh13xF4cgHb5DkJOj4IbQTb3eiOPn+LiLQWuKlBU5F5TPLwW6yEAcCr7/sbdXm3v/ce4JikGSkt5/25povZd33WuAL64Bw0WAf1fJKRCT/7HbPUBetxOGylAZKkNlqPzfLNzZaii+yWOaFscWN43TDKq4q6O1YnaCuA4/Jb7WDsTL7WjZZIVxPFpNY4BTiqNDdfuC2g6b84O4GhTTqaNKxPJUnE9TtQ3Se2M+WXaTpjVAtBqyPE0oKUiGS3EGw48cp9Gj+bOYPF3e1tVa9Jg+5Yb400+mXOaRaWIzAOSUO84UnNGkCRdTHbVNNRTz8uJ/cxLpgkcAMPxXMR3gKO3oWii6Ov4AtIOL8uer437e+WtqHkyLR6yFXxEtLyg2QPDQDk1B4/rTJ/G/GNYVJ7HAUbsC9lUJhpQf3bJEmPOonEGBSgQW4UtsZykTzVPXDJxh6dJvOzv4mFQSE0D74ANUWAbjPVs+IUOnTMH5FjJ5sCmIKM8UGEYjCoMPkIFdMTD4UwyEpUubMOgUVAIsfe4TBp0HBWAAiN5BBwjjWLhKCQh7B993oF+YmCab5cEG6PMxUFCQz5IyZqGgzNClgMLgA/QRBraS8gcdoAwmhsEoMg46QJkEGChoUwafBxnYKuAl2cJgA1Ts9AA5D+ccdApuYiAJYdPcZ4mCLJXxGAz+FDMIDibj7KypukTGVSxAwaft8hn36pyC0hhNAwVQK/8n5+U2qL8S5QQzzLnbPcYAkr09wMWimerVAJizFoiqunI+5Gn3mlUFNkoe0Jhiflf901fJUQtRIdlardxX/9ZPZfWqkDXn0Tbq+d1LJdmAKiTDJcTQ4XuAU3VpCWpsMrC0IOKRV0sjd6a4ln+igUC4XkIM7b4VolxnLm5sJr567ZG3+8hF7m+dOhShUIlp4e4zcRk/9FmDJ3X4FLG9Pn0g6iSOmrE0PsCuA6HqQFfRj7+qnq5qjfD3vXziDD0ZLcs8+Cq4Ihowhxa5NKub72/A9ypywqts4ZeJWv+vSm9wKSfqU1CLTWy5Itxei0/xQgRAj1YCnthynHDhOtwVHpBj7lfardsLBXjAG1zEJw0QAIgbbvP0LIrYYGauTbBDgOQ5U9YpTw2wTMbwrkSt293wK+/BUpcBgAB5cLt0MGIl8xtWJ9pnkOlMqe2p6K/On9+TuPUSeADfNBkCCHmwBFdH/H/56vxE1TOF63DnwGjO0dmXRUrMq1RiIQmA4LTUdkcCfDmx7Mrglwxsd+JT/S4dhK7/8uzn9AAm1sV7z3ue/62T2lNrz1p2dPHRAWUs6tgTWz9ff+GNRm0Jc+2JgaUmPPSmnm3h/GNwdi8uzuLR3frEp3g/chqiICjDn8+8vr8NQdL1dfc90DmzFyCep28PBn+4YaTefnw9kgQqj7lt9OEt5TsbJ23vE4QUgYjtSzLuchkDiOdtLNzWr/5DDl0F/2F13o1iv0GoCzD0o71lrQYN1kB93lX9HVFsK1b2mMb0Vffpbx7DLZvyjhkE2LHWlC1G2Kx6XR7aNGlvXyjHrL/VniyzTxGMAURla05/xMOvb8LhNE8+1++6U1h8IW6i0xhA5aKmonD0aIIuW/na7Wm9lSUai1TZ5zDqNAn+fv0W8FDsle54ge+VZgE5h8IjS6/N25aU0xShTc4J4IAzrt9jR8axXiqTWpp96VkBB6cYo2Bnnb1PVBEk+pIDJamfeWliC3K74SkGa39HBCjyWzjg3ikg0RgnOmE6CoAy6YOF+IF+j4j9DjGS/9avLks2wwCVYwPEoSkXydFIdShueIpJeni8oO9tD3gxaBdEMFzoAMoDNNEFSPb2DwJbKfAJNiRGAdoGyIZg16cgEfqmFqnSFnqySx9gutx/oB9Hy/qSkAwckqG6B0Aghldx+tXY35MIufoUGZB+6Bu5T38V271GAYo54cgqRUAqjcvqqyVQ1CfHnS0GAZKmnFqM4EddsX5zaJPcTx394XPOI9MMAjwt7hkA6Hfq8qCY0dLfpkIh1kmWTzY4xTlTZSetVAUgO1yefuUv5ehXL8JtPlqAJK7laJ2kHO1vwidHnmOLX98+dc9EDfO7IA4F3c1HqSmITXFrFNa/NtCEyinBeKlFMkM51jceeT1Rm/NxLgOZMbN5HLUmMf8iHs+cLm2eHF7EERQk5p/HE0ol9f1rhCBYI1t0Lo7hJ37HRL3TieHfEH5mHNUklGdVDRDQtEFFrPJYa5c7U3pw8oCO4CLNR+54Scyux8l3h15qotXKthu+io0Hm0jtx2EY/Dk9EW72ud28EBMPejA4q3+YJkt7ZESWT2mPDnFnpnh3CNShj4nT+djg2pQrXG9r7Vwt71wYvUwcO2ft3uAbWPKqex7SZtsd6gXLjZ6X9ZxMO8Xc6fyOydFhiLwdt/YsaooUW+EhoqujKEpC8C2LJ6ywhmuojB/rWKlMLeenHbjl0Gpqu4sf5pfeiAqgZsKd+LqoikaVDhDwAvTvV3O9yXW5d1cEifkNT0ZMGV/jVweFi/g/qs7+6QQwCxcq/gNqrs8Uf+I5WBzZR0pLxQCacySl+2rVZLgsG3oWhWed2Fe9ElY8ZJSC7ZH18+B+3MXpAhygQVpBQMi7KoJcJLft2wvG/zVSEyGG9wRk32IlnZFiJGPMzldLK/8cZggcE5mix9My2KcNtE8KjtxRFnx2qkw7w6ZRHglbFqm4/ie1+KYpcuFxFs8ABV3rJZReiqxuWYsfq8L2rod2hnlA+Dmi/6MIJrzDE/o9QxqCSw0hSpF7i8uf9+KuUtXCJiNrFw3IEI+Eyqfh7y55oAE/r1AJKueDn4b/76yREL/oR2S+Zq039DQ46QGKC/2Iyld9I7TU1ze3YPMul3oVEGftw/3seJ6CqPRF2M1r6xuapdDBUrXb7Fz4VVhIpEiISvAmJ4D9uvr65hal+ako8zw+wP4hdeYGbACnXbUyABBLIQC2v31nTrqaR4SB4MzkcbINCH9zjQ+AcLMBQNp8eYbap5KlsPnDzbACkM5pXoDssYUAUvufn6S5LKV/kZDOaQIAMfXmW7Grqqo6kFF0d4tTy4flSwIAQK7qrf5YVXWTLW9pu1rSByRuQChOni4DAFzwIcC+R6uqGmyZl914TKAWgkC+oyAiKtvDLPirKuy+J0rbujZs7WfBRgkRpf25faOccV8lBqOYKnNYt2vAyPFIiKh0mQBABH7+ihp8X82xOjx4gx8REfs2c3PuEoBLHsOTi9QXO7mW90kRcnkIEVHp7u3D7RbA8isp+BSvlv3B/qu4+NQWCRGVtgonAO/OB1iwEt8vpV8kwqreU9Zt0/sDRblusDyAB9XBAdefPuodgXiXHxFRCVW4+oSy20Vu84ZTdb2omvsB2ucqiIgoPW4DALDluuGClfiWiRYgGdkiISIq/ofDgizDZV6C6tSNeFdfGp1bJSEioj+cXuRccLt6QHyKtx+w69ctvfX3mwYUiWVD6HFCCdA0DLG9JdQs4bsRfM6JlvWhCqcK4KcEAIBYJGxvVpoljNCOxAlLMEK5AWfx9AHkzLXY3qw0eyMOzWTAtzxdkeNJBNBxw5F3Ft91oHxZQxevimKkevdHToNwfZ9kOye4e/G13eX313eXRHQhWGq7Iy6A48z9YpNLCe555AfBeb+q8oaZgMCd0l8oKehc9nuAG/YDXLh5lprplqhua7Bd2Qdw4asAqd0AludURqgwDF+xRZivtY/3fT73705ICVaAednvIhDxG7qn0xkLTR89UJIPkJHXdaVaNG9f1rq4M6J2HUcAAISu64ocAvCFF98BkTZhx4Wry3IjxKbc73j2XHsqD4CUTL4nIneiTKg0/5RSFnLTQbhhPwcZ0Sar69cn54Tb4Ed09c14MUBqt0ngoupnDFMizHzXqoFUYYnApwQrRKI6ncWNXRfhZiQ0t7Jre/9t3xZVZfuj9nERywR7KQiOvjOEyja1m+FP3VsekdsacN0zqvtCjFWRa04JbjitR8I+gANaUYky0ILffu2Sd8P4+jfAheurrX60vpAb3oMut/Tbj+0DNVRO3NE1HVOdBiOsgZqiMRGOiF7ApfX5kT8b6FLWS9GHztn6X9uNAnzOFPaXEWGajlIP7s3Z2v+fzjq9WJNcnSsaBEiUfTZfhKOWrZMSOL+uaEDQBGROD2ElN9lpDGDovKaijjAFiV4qR2zOD0dwdDeVEjymk5fXD785WooxQrLpJcP2tXQOnCxChUzUiQ+iZ+xegwA9LYGwoZrO6QHsqMkQwt3Lepupz9/r6DAIkNsQ4YqF9JN11qMR9NEluA1sRtMQHSp14dNZdKBI3vihkvhFaje6igGkyF70HW0Mb2bFiwKi3oAQDCcTsTM8r7IMOgcO8HwVF+jhkyViHGAk1Xy6NIx0PeUm3bwFdfgtQZWsyP+N1NlrQj6KJKCMOtUFm3GAgBHDpNlcHM4Tyz6L3hEUG3IGAQoEIy0WovMLErnhWwZBB6Cu1NIHGHT6m+JRRxNgpG716W7uyfAYTiYWWCOnW5frucgLbRv1zkHvFSSjAIVcb0Ql3ZPXo28ORtxo167HELzzcLZBc2t7diPGjR9pEDxDisxe6Rm4tqk+owA5R31EExJYE9c/LkZmvBS4KrGAOOX3+YwBtLrHR8rSRp3dOuTo9D1jVHovoS7hbrW+bhAgFgZf9kX2eFVCgMKMrIi9FAR0NlMpV9dnGxQzp4qrI9KqumIai4IvN1GbM6YU1+YsYwCJeeqWqaoPEpKE+7K0StXj1oQAx88LvV6XGIDO9jwy7arQn9NUai8hwAnjJryY7VVZrAlUCf/R8kN6L0roAMzdtWpzuiqNnVB18R/9qefPoUg15BuZYA1MPn/ab/V2xSaeYlPb4qy1KtGHRxMRcHJ5/jNqnpLt2iPid9za81swRMEp59586EWktt/ydr4z/G7VIQgxwc09ZPJFrpem1RqhoLBzftaKiVHWa9hYicZKjix1rYi6QSNg47TGZt116xcveugpGHXqDIhVPv1X16sqlgJQ5PBdQQKJ7NIm4Z2zP75LrWjkkCO+aWVD+cu3xt9Ty3AImaS8PCD0SY5DBJixBA86oxXB8v4oNLG8MkAcR44AwN/p7amI2pEqzD0zUKnomb5gHGfPB4BL1uFOFWbWAy9jF6zDwxXRkll4SOORj8zyZRj8XbRcFi7vijn2CSIAN+O2WnxPLfcT5+rUxfw/wOXcCvVPrY61gG1x3LAFAnF83xl65MEYvqwl06IlMfn0XrDnzsb3fwDJPr1ALH8AgOb6916K2XEpxFF3xPwMACib638tRgu9Tj4gRLfhnPIHADhS/XZOC8VExl3FGPIAAEiPu2KFSlyTugYAAPfEbmshEGvgBkJeAAD/RpGG0+JP8ZlnBVI4J8dxWwwFZb8YQ0HsXrEZcmdcahdejI1e7YtRjd4VQYErmrVYvC7Zy4B7T3z2snF06+LCz+LRCcC8YCXuiVlTnKVxUbxFAuX3e4NvqVtnWsWF7mKAa2rwzWiEwnVn4nBFrrsEYOxKPOgUotmz9uGYTrkitxNMt3tCTxoSMzYRLDWh/42iiXDFmfh+HXGA+TH1UUMAILDhz3Gr2wW4zNNTYTMAEECAVE931G9s2q0QMNdEn58lrhde0TpmDHPxgEkwAhCIeKcUdRiRS+3Wfi9KTPV8FZ2jX76DaAqQx5TfuAwBBJ5fH0VCU2qPNkDOtbBdvfUGXA9+qekmZFo8nxk8Ohmc+tzpW4l6HhPY/MqHK44u+CAq/qctStovXjnyZ2CscPyqLvU+hNhdgCqCLQyqL78U7/wqwQRZPDuJIQqCMqKSX+hSSd6Ejz+9u+LYTNUqDyRKNgUvXjnJZJCExOx5PXIQJp0zpeLyMyqKZ5yT6KA2P0wJb5JIioKAwze4C1QUTKyeAvX89U6VjxWdUlaR8Kutlxw16LiTen6cemEm1KBy5TE1iyoJ8zRkfaFRgIGqY5GI8HwdBT+m9vuqMxCY8IkzfL7jStFgbAY9k3wqBZCXsPoIr2qfqYIJg00kze4wCvBHrfmRAT9BThxjlVs6pkZAQmviWIm0LdtoMpE0O1jufzq+PlNFkuEJo9o4vOmCgEGATS+oW5B0jmwoKq5HMXGySZQEo8lEE9hVgkLnuGGMHEp8WYDszzcKUFbH+GSdY2Yx5/28mXpcbhAggEqSybJOi4JaUMoSl5DJzkIyUelQWeY6yTC8SD3FvsSpH/ksHJ3k0lXk9OiEgT+MAiTZDd1MRfPj9Mh4AfHpSKWAOl3W2ZRwQILd+NFJoopnBHR+Qoj6eSzi1XtBzPDRSQipois6IyY2tabBxFJeyJCNTvGYq6NWQaeOdTEmGmCic9AyGD46acv1qyqhNaHkHTGrzaeWi+qjV1Hlk4nedIMAvQ6PusNWZ6LqDnv6NvWsJboAl9jyD080BtD0qbM+XQUwsXKXctVyKPENvRgwfHRS4SZKUXOaaDsY96mrWb0sgoFELFGmfNBkDKB1XnBvJFNhYpZBbkJD1BbDRAe1hcLmvQZXsVhc/66sFjuJLFDrvOBfokji0758lPty5sHJxgByB2buVjWBYxLu1BCKG7Kj7a1MTSLZ5qRvajIGcMI8/4c+egOP/7x0d1aMvaIl2skE94i/6QhqnWQiv3/VydVRN3z5HNoknDzz5PYokgjabwhk7HqhMs2YJhlX5nx2XBzxrxWv2lV6eF30DGtuFCEj7hm9TjYU+LBbPGeiaSw+tF2LIjZYGecOxbka7wYSIdW701j4TfTfO/EPo2MkiSY+6bqbd/8txhzzxn+shFhPv5W1YoIR8k2Ha6UDsajv2h93VKQQrvH0lMauoNSeeIHTDJd5Cb6R9O15OTlFboDbvD2xMybccCAGYEZOkdsF19Sqj9j0lZSTUY2QnFy3G8wP4MGko/w8AIDlPk/wqdjwnXDDiegPiRMAzPfW4lumOExkCVaozQs7AED5A9ijDhezJBODZQJnL5wdWrEwO4alOjY+F00m3D+Ps+W6xXcud9XFaa1VrXqIf77ssOfNCj76lyAlrWLYKXU+2O1icNn902vjqdvo6uZXs0mGGPrHP4vq4rm9UfEt6xXzZTEX9mx5IO5waABar3IDhP5R81y8lyEx5s5ixFwnwObq3dtHxLUfvGrBSToKAdqeb35+ei0kCRDw4J8AD9flUr5c2bPhzCr4YiM/2hff5lO/IRDY4n9UwueA7l1MDVWnrAAgjub43xElOsgaUFYA5Pjj4xstj4qeoXeagMuuAQMAIUMB9GrFUkpj2iYZCmqmp+ULo8MbjoAsecEQQElJEOxJjw1TJ6gvxr4hgBK1CmYPSzBft+/zG3lDIIm4id6mxdgfyMrgAmSsLxt6QyCZyFNixzimdHiIUxhMgEorW33i5cTBpSDjZeHG3hBIhoI+a4CNaY28IZDAacp0BnuVuRuq1N9ovS7Du0K96pWURPwEUdLqoO+PUG1SANuq+qYyCp4gEw0uDPbXxCp1NCf+GwJtVYYoKF4x/aPfIAAx/dX6dFMkzTSfAbn85i8WIgBwpqfTrx0QLZgdP44uXFHax6QnFypJAAzIcy76DQCY+Fu77lXPqZYn7p3TdRcCgP30rWcirQWN/OPIsr4/dpFkKBiovHXqzI0A4ybLm6IUuwbLk0Mbpt1Y5wMYN0XeFEkT+YL4q62lz/1MboqVqbXTS31N5JPZaRvV3/g1biTD7Jrp7joAsuOhkOonsjNetkY++P8AAODCm3dP8LAtbeGG/RwAn+r/jAdTauiAegaEuV3Rw/p5rwPOpTZ/BQDcd0Iqb9X1oOqKfi4lGLn1xuzp6b19gtlxD313q/l6Z9q8ji20igDHHz09G8Dq7miwqZSxBkvYbDZbUfnEPXvlpAQ1dlSbyuwjbxpRF7WTukbrXVMcvi7jvwUgs0NrIzcDH9W4FRglSZJHlMhr0lmld+8UA0nxnzANU3ZGu8HDuq8W404x8Kktn5kgRTmg+kmm+g0B1RSbUlr69/uxx2bw3BfNd90tbZ4SNTOKZoIyNKV15FViWaBBdYBCTvDiZ9Y825oxSevi1ir7JbPSXm6KJbHWkA6v75wmzk6rUsslSbMX8snstPVy8sbClqZLxT3NcvRPtN9DPPqc9dJdEw+/rFZtiuzSAshPO/QvOUljAQDPWS+mVcZEP1AAm8bWD+XM1snzHC+Oa1I79gEx6jak/j/G/FRaM8abBMC+ZcdVP6xEbeYHQDiWeSwnTm0AAFg/8ab213xRkYdAZlFEbW5gArhPfxqKaZ8KoK33Fuv0go70uzbGmCJSsFr9wY+g/9ZrUvlEwZkNGDURYTsHAMDc2r/523G5482JNewAAxuf7+3t9C3pR8uib9FElK/4sfoTfoCgJLQ1e5s6YwyYj9ddrF5kQp+kLmmvVJIyt/rWjtn51rmT9ka76aFAaXT9AUGnnF9XsTXWUZ00Sb1oelu0fzit66VQ0hY1gPVW/+b07Afr1FEytP7zYDTLBsf3q3tbHL+07rGfqnRJcGvvpIyfQv6Z5dPzaOJ9OMI/LAjA8QfPHWE5vWtKiEELuaZV/GZjtODgx0R5Nb3TxL8/bkZdhIaRL22SWSgoXC6+kd7ZNGlKkwzGyoi4gSXrFc5dW414dRPc7evG9Kw/XiwaxKeR+cl2t6yxJtUeSevhAfiUljM82H8Y2s/iB7se8lbQOZkkJXSCd9hstj6pz2wsjJvn+Mc4kOu3jboa/h3FOr+jepxXkiRJSmoVc6dnt29qAmXCOudV6/8N+Ij55lDdpLEAALDHlwTA9GMTztkIAMern7yUYwhPIWX0y9Q5UVrQ95Pfgy8JCt5rf8IqA7TD1qk3bqRfx8RBW5HY+/KgISGJKSadU+rrBBkAR69NczY1US/YUAMtpRvCmiWpVTzYhSUV1hczqpf7gjxtTfT9ZDrr6QjChS9frJf/cynIwTe8DAEcAvh1F63VOh0HHQrhWQBu+RqIlcoAMLDm62A3mRYgihllXwe/9ci0FDy4x/c14CM9exGGylAZKkNlsGXPNxaZnd2XGlzKiX3u8zcW4enZo3xA86jj11TMTwsf132Tp9iM+DL5JlMwdJvwxX+E6fDNXSQOknpmSA0MlaEyVIbKUBkqQ2Wo/F/2eAuF/0DU9kLxm+MWzY+9pI0XgXd+Q0x+zrS0+8SJqA/T/b/M3azylb5Gr47kHo+moPDD3wmSsFr+ZgCMc8fY6cWFAOl/URH6rJHDzbooCQGuqCDyR2SU663yB8eqLpvT4RO320lXswAAMth4MMX7hAtU16A6fv0FgMXzBjXViAuAp1r2Jph/73xwMgJ83LJgceSPXLX7c0Fc/hlPzYM77oXPX6TpLevyOcXNrutYBc3TJSFxYZgeHwmH0oC0cFNqKQnIL/OG3i+lYC2TxRPc4gkuYqNgy4rQFqnnlgESmlK8T4og3Kk65p1ouq2X3B2s+/48ivNB6XOcK1Y8e2wO4yoperZyyanxreFVY/VD1Js8CafYWdZzPwSuNOkfU87OCG7eCJf8kLDFo8YVy5Zffj9MACLIcvSZrgQU5HY636qs/Jnpen3e933+wCmHy0cYI971pzJG71VdfScDgJoBE1CQ48RNDvlkNcXTR/IaAECJ1Tr5YnJdyEfC+8JIHKIlmmLO6pNkuISmK+f+X9iFsawpAxlAlEnMxjVaXZw+DGQZuGKKbUFk/9O3AEB3UkpIGJii3lvmRGqAP0IZQKE5WyZeccvuGvmCuUa1swyCDPm0AGV6eSEXnfzrangwOVhy2HoICAACQVmmWyR11GcyT2Ufeckt2Ajz5IIMOLB7ElEWBQC7yspJIGY6JLAJYHPrK2NCbJKzti1fZgRo5yAghq9tUH6EY4/ZBLuyXabTJEogO99uubdU1/pBQGidsitbKGYDOHKb+1R2xDtN0taMdvzIFfloUMJDV4p3xrYxp4qpuDunbcdif6CKbU2Yr68qmd4S3qXua8i7JzDPtZn2jhfnhi8qzH/sma3PieJDbc8s61nY9kipQA2PS2le+/F964MV4QkiKd6Tz3q6Z9M6dhlzcXcl7qTwq3KulRBfHYbBUnqn0ZSCS2sR34qcQ+EBxNBTHK1Xd+bj86/8Xs/DFHciyB9By+Y1greq4QR98oWcPvpeywfvYIRn17Pzy5Ytv8ymXmziqPsemWeiExhiEu6NCUxRFHKxtcMBAJ0dT/IhQyAFuUzmoFvMBZOaJ7h8yGUxOewC0G7btkEyhZyldobKUBkqQ2WoDJV/c2H0RoT/+xQxsQWqhHImW8useXZxJKVJzqV8zBJdJ+aqCpGh/pU7NMYj3PW4K57JF+vP5TiQgU8IcTGxVW6OBkA5J+YNyLMU5Zf/bdXPEsB/37IcOjI0BHAI4BDAIYBDAIcADgEcAjgEcAjgEMAhgEMAhwDGKUhymLzxAFt1u0MwCJBILR351P3JILXIBbQQERS/t1OkqqsRxHJ0LPVLh+qKKZ82ANtlF0qHNhZSXndETEv90nPHnE1JT7ztckQM/uNuoNuEwFm8iPj2YnDTNf8zRDz81wreFfPN8tXRsxY/G9zl+87+E6bJjm+vdPlopkw5x3+ge3Lxt/9cTPVewd4LD3xWVHRe9+tj5KhvLhv2/glaKpbftxZ7fk8dx5yx4FEM/h2oGEsAc/kfanH3Ik6fglqTVlwAcMkDGFxEFx4vLAQw3+YNvUkltvhcF0D5Y3g4Ji5LDRCILccN5jvwcClldXuRE27zUA7IZsstActjuCs6sEgPEADALpruxF3U4o044VrvF9T7PjLA/EflFZMRgEAE00p8fDp1fQHupNrF0tc6WGqj3/dhBAjApXgO8PQqgjOvityoo1fEa1VPXTGImbAAmfLJ9bJMvfIx/bUHRz1MvdO2oxOua43ci8ckZvoWnMVzgOFIB3Gt6rnZSV09MxXfKE5MQT2xELx45dgbReoe8cPb+Yn0DzO0/eDxom0GzR0+xfsXhr0sRNywn8WEGxZa5DJEQQj+sHa2TN8hQvXYqxhWVWjfjK0GDdbW6pEzGUhy/LnjTvoBKeetL7EbBHhs7TEHA8BQls/NUL2jwTRFNAYw9F3fNIYecXRNgcAAsPq4KCdhsEb2aPNew7Kq3h1xiuF9FYV4c2SDTpOnsYNlXZIa+0x6Eio/ai0kBgGeWjWSBWBoxFGBYY5Jcz4aBIgKW7bVH2AB6PUGDPvFCoxj6BHH0ZnVfaVzo80oQASZiYICME2xDgQagMg0Z+DzsVBQ76V5milmfhxskGMzhAhMfYoiS22BGKcgsfqYBi34mKwLJZnQhwqfHY4x9Ei2M9E77TI0PMUBYHpfjVhlBoSCDY1SMP3idpZlYspgA5grJzwuSAFwYn4a04t9ndYXGQZ0KrvGsKor2MNCwaybTjJITdNRR71gDCD3SXYdCwGz860SwyLumJBYT+lPsf246GXAx31awHJN74TJIZ/PGAXH3TqchYL2Y9kb6KeY+Arb32UQM3H8F9JU3NCqHS6KHc/dw1drLuKYKAr5ctqa8dQAuZH/G6t3uDOlm7WewJi4IIZWZEdxg3Zgfl5ntAgrG9NEr+q4jpti7ZAp9wT3aUwZGTkphlb2GdPWZGuuCHdUxJLLnNP2UhM1wDFzTk+MxsLvvHnPJg0uNm3P/R8x2hEvO3xMcxGPLRivrp//ycx/ZNFTMD3XFEPByYvHrJii8VvrbOvUKBKOObdij0eLBU2fCN8/pvqg8engn+llEhlZ698e9Zkt1XtAUxK5VkpRkS+TpbZnllOrvu0u5XPVMnHeiW+oDf6EAUyS4sczqlViA35DUBXcUaEZ5fH3RL6LTgRYgq9oCy7Xen9kRNUGFk931L7phACFuYrSFiFobDlgfgzf1DQo+dR2pT0Mn+QKcKf3Y5emvc9ZPJL3if6v7flgXhf6XVTriQE+JKHycO8IidtdAPD9JXhQ+3F6caEfpdd7I9hF7hIRzLd7E0X5+XMU9O/kAMDkducAlK9ijPKbPBJKO8ITal7wPB5O0GHOci/6ezmUAAC/4FEMPpXAgHcu9GOoqz8kX37fBnw/JiUQCzC8AkimE8CasR0AgPC/AxvnFo889RdNQ4YcmyaAkHZVow8AbxOJbawr9OxCq6YWIVwhAdIpCjJYfgs2+xzY/NdNLGYSGeFHVIJzBAAgqYiIwWd+wTu1f/BtBRHbFzkBOIsHEUNvL4YEKQve0ighSk8AwA2IiIcfqYjNHySKsE78HxsACYxzAgBgIwAEspdPSSDm3QEA4Ga0AmC2TwYI2L8wJbjmJC3XKQBYZwBAmwSAtuzVUygs74EpJvLVsgDATXoSAKDrWbDl3XrZ+48k+GkhAIC1QAbAk9dUkNyySQ8IjwuafVrdsg2AjCUIb90H9kmzrrFdznI3CJ8iSYgYOjEAeeQ1NXiwVFOsZbYgIio9LqFvkZQ/hkcWcdqm1ioJEbG97yzJjNs9oV2CDahXceaPld4Oe1dWTo4NwFKNu7SO73KpiIiI0iIAAHuOA4B7TOou1QoXk1F+CRERN7qA5OQIANc0Kq9w9GLG9Ue/36/4JW9Y/wtgWYe/10jj8Ncrfj/6/dLGcHVYgrs0STisr/7+jL6gEaR4govyaQFyk2p6p6x5R1iUEVeKp0cj9+Za2YyIiC1fhWmWZ16JD2v0wN3YLiEiNp/s5yHOea03+uCPNkBTihf3rO2p9OBXkfPiuh13xjUWyAwPHq5sqazBkxGy2ZVS22WKT0JxAwY3+zdXYfAm14B9vQSjjghpJxOFmTc+WrW1/O7mA1MiH3E8vluZ64v3Ajb/yeMr1jW6n2jZNR7ODOT/Wie3/bc17lu6xPLcmpc3T31z1y6z0P+ulzL6zSmzFqgWsnYyUbh/HsCwLgDz7YtU+iwFd8a7Tyvn9sUAlpZS4G97ImJd8OYNn8cNGJtSl7oAWh4GuObv4SlxzcXH8ykXiRvy3Od25RSJUKr2i/7UfXWcHgU38EWjWmYVutT1nXOVRXHXvRlMxY6W35S4oCzMEyZzreqSrYTGggMyhnUJA9fND5RU6eG4FpRd4CwtpUJUfZPFo3EmjRMAWh52qT1H4Xp1zj2RquvzzjGK4bi0pkviup1+OV790PfWF8V3mvqfAfBHftix5pjbYBBdOX9dEUsqbN9jlmn0jjum1xUazXZ+sPK0yBANgvGeWfTRNxxRnXuV0QDmeC9DfhWUc2qLGIZzfK1JEI0BDJ3TynTPTYeXYzjMi+n7BNloCLiR6UKtfasyGWqHLvKVBQwC3LecZ0kmYrD1pww8i958ozwYUJjudFMUpsSUr5GchWzneBYmtBKmXJ0ERimICNksczaOKXvbUTfoyURZZpGbAePZTkCZZYZB9rEMR+8pV8pkIktJLHhjmzfMg4y5LRAElhejrXAWKAgBFpIEmJKJ6DKe7STwbpBhyj4EFoKnO2TDqzgXWWI8nD2dBaDDZiUGKZg1vY0lmUhOZbMkE7HAY5SCYr7CQsH0q9sZVj23w1plUNURn4PpjcwJjjSGZCLHObwG7UHTCedelhluLW5kqD6iZHRijtXnwfHfS2PJdpo+c/2Cobp9UttrijGA1qLDGxl6HHdR0CdQr2JiKm1MnF7WnWJup6uRZZNtpvvwa/RSxnR8wpaJxlaxtWz8FisD079b6smmrz56aejDJmOaxHTr4XcZ5G7awhGVyMCwpfVeg5okxbVlDAPAL2/Z8y8fde2seVkrQoasGYfl5Z7XPPRrEpZmraD2D4h44peHXvKxAIwmVa538bQ3a6gJmOm/7pd7Xm6ixTftk6fHrMgCBoBRlinnbr79l4dKFUpjkxS1XTov9OyIRFoz4u+MaTvm3/T+E3r8oFokijTQYy4ItmDVbfPTfiNqNoFC+0BvVptNqbnwNtcrCQ2Fuj7DsiBAxCPb7vv9yUez6RkWgDPfQyIJa/mVJ/hqomUuLh7gJgCA29bj21xCxfqT3vZNAACWR6WeRdEphNj4oJYtVg6CvbBozLN3uOoSzDD26Qzhywqw5xY53372aGJF3HcYcbFMcgtKQo/+ekQUfy+3PZFoSZL+XCBJqa+v92Jwqc7RxJK+6uaq+voWDP29Qud4UV7vP3OP1DdIeGgxuECXghpIUxER25YC3XkmYvEgov8tV6LkaETpzXbe3T++hAA18khKV4sv9fyLsk8dolILaV2fec9wBed2brPS3AV8IOXTE5Cbk/pyfnTOgelM0yXPeZVXY2dBq1jub8RdpTm01RdUScHFMRF7+mNrNpsd4A6P8hTd4U5is4twWTXuohuQzeYAbpkUXMQnO8Vw5sxXXMk/udGXB1KpJNWZrwJ5h178Xsm3nqHhiTNnZPsPVmSMLjiaeiL5KQYogjvwffpDa5nOlNoe6nv+SDEsidn0wnoysYhbgo/THxjKFO9gOTpZbHkh+kkT5qOTTkttF0PsKJN/MPq0ZiKErgs9O4kxgET4MT7ppK8vWrz0JAROiB4PM0AgfG0XwykvAncFGW6b5FKixsN+8A9HPMaPpu8RyYoPZtD7WErXC0VXC8ZM/o4t+8pYom/frZvVRF+bW2bSGb5+MvF7NSUM+JCvNzMcCsPR28o/MBg8Ot7IM6QvoWntBwypPQzWFKYLxgBKlR+wnGAJXuxluWS2s75zpkGAoYtlF8u6lzy5DJGIQE2n4WQieL7PAvDYn3gGgofSfUVGAe5rzGBJJgaUDoY3NvAiT4HRo5MdG0xMRydDAZbMmdwiGk4mpgPLxcA4gi3bKREwCtAPU1iYcAJTMpHbaBggQEBkASgDSzKx4ywcnVRkJprITSy1dSlMZaKwlbOJjzLbyZRMFEXfIFMQrCz4IMCWq9M5OkkBkLPDuywmbhNTtlMpNXwyETqQMHRJeKuPYY5F40cn034cYkkmciZrgGE8QoE34b4Uiime6PCzJBMFLn0jA70/sHmMqjqYfogF4OibggxyhusU6w0uEtNOWx2TFCxsYch2kpIJsmgMoM09gUWumXY6Wd5cG50XbDVoD44rDLKkY21zxnvop5iYixu2GgNIPimuYgE4Oje4l2ERt5bumWqMB4Xjri0TGHhq/6xqhvHg/OA22ZAcJNKfevYxUCR78oQXJ1B77sQ0+8jGkCFdLaZIrzNYMyZz7Qn6DZjE9WPlYZeh4BHP/5ohngaceGfU3veEJddc26V3c5kOQVzXMUQkgbgsnm4T9RrOhIW4WjAC0OSy1PYwBCSnm/8YethJj+8nDOdJ4pU8l2UtPkXtcma4+GXSLtrqpEi4rJbhRE6MvLXZBLCs1T7TFNWdzSaAeRl2V0ynbv0ntfhmdCaLiYLm+xvw4wo7df3bqqSee6gZ1rLMg2+VRg8n0dFJ1WrkX4YM0S4cuu+1dKrleNnMjnxObF66jMofGfWKlCHmKO89+5qSpPQT5iIiHnmV8vGg3qOTR96uoHyS8XpEDO1ZCrH5A1oKAoRqFc/Hqylv31HOW5/laWhfBkBnaFW+2NjueX8j1e5dLYDBGQCmfNr9HjbpnBkABS10OpEgPrUaeAfVljBNXTwD4Qj1fhQEMgPb6Xe9kcw5UoMXADKyGwGAy29gB1gbZGPbGiadH2zrtdLb2wEAlAaDjvu/rQjXPMIBCJf+oXTwABK7AAB2OoXc+cm8n4ogjr1FW1rwZxsg+gGA+Clr12dkiz4hI21jcgYrlw8AoHhYAJpLD/tk6wyopJJPIV/RRrLjZ42ckhRApYF9hrn576/smFQ+fC2NL43DPd89TojjI+1dmAkBWioAAPB5Fr9d4Wc9yL27+Qm63wS2XikjmfBidlIAOX4+AEDPCwwSBM9ft3ymPC74ImX15o7rmy7yJ7jqjNMzi2yFIlOE9dTaU85PZu+h9Zvq7YJgT3/dlxRApee+++57QG5kEsH+0XXlR52bJ1KyrL91UlNOQ7J+cU9lZWVmWuVEFoBKW/XYecO30kZLlCbHKecXWUkCJDb7yFtOUm+p7C3Hn+u8pX4bpSuNoxsL7NOaspMEiBI3yfnP0WyCJvjduglr6DM/LZ3F/r2+pCMLo0uCDJt6+4rMEH47euJvGen/CiZrLJj2X72nmhGe6cD0zvJj1IJd2TfrSHrSwaOs+eIakRFg+pzRLxRR5ztDU30F7UkDJKdKep5knGGSXXJ4mYk+HhZsxGpIHmBpFbLP8OasbeXUO1maWrDJlyzA9HmhddNzHEwAR88bXXd+zSTqy/xzbAlsLZ1VTE7ffPgFVmvGV3xkE3n/F1MpXzaxpee0QdJTPGNi47yysnlMuviyq6udMLn1XkpT3b5zek3Sx9ayc70XjAIIMlkz+P/ek5STz1KeKTHJ90x4ImGuMhFAG5eTAwDdLBQk77xDgOxr0nNT++bP9I+8ng+So2AQwGNeAACA+g5o02QIDXSNercHIx4Ver1OhbhDdzck4bjL/lNrIliRIjoTWZ9CGV7xvb6/qvDiiyO+yDxKB1AgGWWMy5ex/iSNzzfRAeyoqoKvp9RZ4ZtQtMOcRPeDPp5yMe2jYJXmCtGCl9ZEBxBsXxNtJRgqQ2WoDJWh8p9V/j/LWUIvTmNk9QAAAABJRU5ErkJggg=="
    },
    {
      "id": "tnd_13",
      "scbNum": 13,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 13",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định tổ nối dây của máy biến áp (Δ/Δ-4)",
      "prompt": "Hãy xác định tổ nối dây của các máy biến áp trên hình sau:",
      "svgSpec": {
        "label": "Δ/Δ-4",
        "pri": "D",
        "sec": "D",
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
        "secConn": "D_AY"
      },
      "steps": [
        "<b>Bước 1 (Đọc sơ đồ):</b> Sơ cấp đấu <b>Δ</b> nối <b>(A,Y) – (B,Z) – (C,X)</b> trên 3 trụ A–B–C. Thứ cấp cũng đấu <b>Δ</b> kiểu tương tự <b>(a,y) – (b,z) – (c,x)</b> nhưng dịch thứ tự pha thành <b>c–a–b</b> (trên) và <b>z–x–y</b> (dưới), không đảo cực tính.",
        "<b>Bước 2 (Xác định góc giờ):</b> Vì cùng kiểu đấu Δ và pha a đặt trên trụ II (cùng pha B) nên <i>Ė</i><sub>ab</sub> chậm pha <b>120° = 4 giờ</b> so với <i>Ė</i><sub>AB</sub>.",
        "<b>Bước 3 (Kết luận):</b> Tổ nối dây là <b>Δ/Δ-4</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Δ/Δ-4</b> (góc lệch 120°).",
      "tip": "Kiểm tra nhanh: cùng kiểu đấu Δ, không đảo đầu–cuối, pha a sang trụ II ⇒ <b>4 giờ</b> (giống hệt quy luật Y/Y-4)!",
      "problemImg": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAAJkBAMAAACSa+UkAAAAMFBMVEX////+/v79/f38/Pz7+/v5+fnt7e3W1ta2traKiopjY2M9PT0gICALCwsCAgIAAAD+bojPAAA9oElEQVR42u29eWBU1fk//Jw7MwkBkrl3ErBWSe4kAa0CmSRAXckQFjeQsMS1KipWKlppXargt6J1K2pFK24gYN3YE+rClpDgzpLMgBtIkpmAWoVk7pkkKmRm7vn9McnM3bdI7Ns3568s97nnc5/znGc9C0Bf62t9ra/1tb7Wk4Z+0c5p4P6HOcgQbPw1Qz0AcLTWXN/2Oxnngad6ZYi9k68HDBBq2rTSONEVM0sRIdteqLXW5+C/3EUbB/gEibcDZYZp+tXESTZZ41HhfaTTBAef4Bv27NlTR7jXjZIwy0ls99a19Xx0occKwLLlodZZZji4JH/CZfes548blf00nt8yC+BeX+gTSlNQlf9MffFHjvGwQeNfxGc0Na5J+zzd4OPkYXz00W9mokepB/OurdXoRwW97bC7New2w3IS4HD+hc2ZBoXQ4YVNPxxdt3bo4+/ZC7UeVAHIT8upg9PazADkOK4BYTA4szI96R8exQAHz6k7iJvND/HYovD3+JQ2s5JreEKi9vD3FVEAgH2/6lhogYNcZvSQz3UtbRJfjA5VGnrSeQN94DwAAAitetBjfpJQX7IZTQNmFRjsDgDAPgGAeesf6cbMD+0mga4fs4b4LABEBU3v7X6G3Wuce5EqAOol9yYwChB3Td2WFjAPcMhF9GaSDqcdMg7wjDUArrzIGsME2BivlQE688JfFXzuP5OKGZ7EEwEAon83aotpo66I4iRBflcM44ifutWcFeLsk+YZxGd4xityEKUUZCymIdCew/qNTuDVQQAmv7RgsbHxBUR6ABAYz1eD0l2N9NCnDXPvu3sAIPXNaYsXYmMIaRpbHuKMGeH6o01N60ne14YBUgzDMGdcw00yJlscMF1KFrktcDCTwN0YQTC3YI9xUwcA7aPCmRRvaAqjbvEhzR6/WYA/uGHoIADA2edH/WZmSaweGEPCjwNoWPxBNPTixWY5iFABMyr+npwTFAqFlz+Y+XaX33SR/QmTAEmupzEAAEAVDdtnzhiPMyoQ6c70WwOVADB5+KQWrRmtOMR54YO1AACUN9eQRAEAIAYA5b1PGwx0W2sLJ05lgzD03dsDrTlBc/xHfw3FxSK1vnOaUZf/GYZhAJ7kv2CMdfJ/ocg8e/lMWBDrnEabHeLCjEPT/QAUas7O8RicJfaJNKC86eGtxhQweuKB8JWwGObPPPTlRt4kwBQPeesgAIAnYDgsIZPGAEAmG9lhTA+S1Kf+NMZ2CcosiD6QbXaE08gBBwAAsHO5d5HBIY636EOGu0mNx8WxJabjYjQw9GFcu9vTYv+hjAEMhUKhUMPWR0z0c8W6EBc6+pzRKEbgaTxFVnrjAPv5OstoY3OYYRiGMcmJex57TDf2VpBBdkidPy4VMdQYNfZ9xEoajTz2X59aY2hLdKMm0Mkfoa/1tb7W1/paX/ufbIqOCWI17CprMCuQIFAN2JHQQqt4i4gUKri5mhkpRJt6HADcKv/njORtfq/41z9pUMyT/+lRre9x3KX2r5RZtF7qg3LMzFPyhDw1aiEUlXrPb2R/nH1gpTrAzJuyVJwtqr9uYEOlEcUWVXWAbekh+ePcPA2//Sqi2r606XHQeaxVKbMd1kgcEL5KngDQ9Edb1ZLntv56mQUIp2ZsU+CyfbxGfxlrZaM4RwsgJyfoar85SxcgAByRiw/qd6cWR16S/UUTIK1AEG/3gxGAVKlMz9hsSKvHfGmCoABrh3lDjRRVVAHyTXKAds0XNkkBZmPNMiE0GQFoKC7vngdgLsjGXErPTZopgNlmATK9CxBi5t6Ngwj1LgdHYpepuPznWFNCmXvc1Ji1rehlDgJwpeaSL1QvcxAbrFAmrB8q+68eYgDIoHsVYJAzJVOEYLqXOYjNvZxHdO9yMGySg85wLwMEbE5tRIDtXYDtQXMAsb+XOYj8Jt+OHXt7FSAhlEkWomAvAzRpurAL9e4kIWC2gIx6mYNhr6m3B5le5qBJlxpirl7noDm9sd18Ia6nMmiucWg43asAaZMcIT03JeaG+NdgbogJ5LA9BKgaFztG59YrOC8aAGeQ0HaZltH6nunQ4LMOcCnAxBafLE7T6HAtQPluseXQnlQKBMYBtm3j6+9F42qkCNVd6rZtocb5VKH4m/aq40Nt20KN821GF21IkhxphPANux8BiQTRK9RWndgGEhJr2PWAeBY5KirVMnb0xYTwDbsWKky7+z/WzQ/ysXXOoXnAFF5k1KWOdVbBqLw816BbRA4hHqzGoHD1OpiQl+cadpWVISad8z1M5qjp7k0XSRLaKKzyos6XYG3e6HE306IO8elqa7HJ8ZfobZmTvG50peUZ7lgU4DeJh+D+/ZSWVzDscY5/Q0jx1Cd2zS4GPxHg35SOsmiItdt8H/+cyJrevl9HcT4eiD6UfIS+v2sFjnpbEIg9jKwCRHBLIDJPOFGu7bTrUCwIdM5KUNC3dTr0upgvJDDLwUzv4+Q7ISSnDkDIhGVkU+L99Fw9gJAlIjALEBwp62MLBfmLgRG9DvNTt0fmeboBXhWh9GzjoNQN0YWsVYBQmBbYL8DUP6oHEMquCmxKSOHJket1jXfZ2bx4U44IoJ6z4L9gw9AFQje6RK/Dtz/aPuHahL8FTl2Ab6W+kv9H2qo3Q95ZcOjyzwTuSYZef9Gs6o5ypnsKhGlddyb2+VzXpELL7lbkwop84QIzfY74Gmq6ly4hwhjwz46mvDL+fev+4L8XUMMTY8yDUz8Q6dze4e1m+D5D/uMTHfd7LAMk6ft++6kpC/T5srbp3cRBCBtISjWgEdg6wFNqixJuIEGsvoscuTA4MRnEGHCnSNrGs7+x7vIHdlO3sQmARljoX2+LP0cieHDYCEWdK522DLBjQ0eSbYbizq+Xt1/XpamxoUQ/fhn9kbUMkOf9mRu7OVhrROhjMeSJP8caW9tP8e20dYDk18F8k+HzyUFPV3+k0AhAQmqHbbQOkA0l1GgMoNlAh2H/4PhjuNXYF/UPuijrcXGwKdxdpSPYgY10iKlwd27B0DJdljA9AAiETmhq7DKyla17zxxgDGWGeBhie5BZaFuZLCdgg1LYPTcqkNMIBzFRy/sYAUjRggSBsYzfyq4RawdjtRzMIZ62DDDMJThIE2MFTBp1ewsufXdGc2SMAHQiPlFFDBtLHmFCEt6CIQq6JwBJ8gNxzFg5cVZCwXEQNIKPITZsLnkkaBmXk1owZYwBdS8BIWFDilNjAhjhIIIwTvjwvIEhSwwrGQCDjUx8OhP3ACDrTlYTaox9N8t3aQ0npg15CyjQAzUDmQFBJ5caYYjnSEGcgx5Degl9TYd4ywDRR3R94vM4ZCCpi35y+hMyYchbsHmOXGoZIEV5jow1J9htTLALIOYNlQbQyKCp9Jt4vIZlJCQYGaqUUDNii5MmwsByIFLKh/36HFQZi/Tx6Yf8ggkqBKi80OfccQkHHnPSLK1S+MZM5J7F+gCVC4XIUVz/ryS1WKuFFN85uLAOJx0Nr4jlSKmCnF/QeL4BgF8rx6aHPI3nJwejWdgdc5mSYbG9zWxN/EyHJWbsdgUefFayM0NfD+beXagkXmjmkN0ElCWBjO9QoLjkbwNfSbopLvFL7ZPknTj/xn1Yqw9w5OgcJTaPm936bNLSESywrVRK6bVypePYNC6afIYcEgktypogy1qjH8dHN+hbEtt/2NEK08T2sbdaoKJ4LPCMSFvuCLlYnH9n4bpEgoQnnMiVQpndEalg6G7yrBqhb4upT7PHK6is9NdiWwUVLh4GJ6eJc3bbsPdkb/xgQucfcdITCtNCFTf2z0yJV8LAxgmR9/z6AIf/mbF55Q90Ttv1qoAFTuHSGZzHF8sGLONuz+rkM2QAtgsoUFtheJhkHucsKNu2wYA3k1MU7pACRJDyYWzNELHOSpCgFC9y/Y6VUBy7ccAGwZTMFulK25csjOoQE3w3M7qW1gdo2+QGWiJQjNPxvGfr08IhEp7eQKgC5muP6N0MSXk+57mNAjFlRVqGHu90UnNZIYHjuYI1K9VdsoSpo1wFCC5M1JUYAIYPpjx6w8GLpVofJRUQgDOxTb+L4vlZO+8QiTJ3paBYdd6lgGyeYFBA8Nz1B67WsIIJgGdOxgzYu9+FOAAObs6/o/ENyYkXMbdAC4ZpZykdtya2OMWYGxpWjfCrGRvqW3eYxqe9Jehi9I0NL2htA08AzMoLM4D+ujL+rPPHWdjtGjqt5d2/xWQBSncbVEADar+0EgMAxC6jsds1xtvwzj9FFBijpKdn+7QAgBRTMQAgw7zY7RrjbXn9GSN73G3vL6IBqK497eikO2jILYaGrX8aEpTGh87uI3Y6CgGQPa9rwswE5C6GPR/eKV5fHjxTKIKTaAR06FZfLUDqnTRyF8OeTx42tMedujJGCOH2xysUjjRCSKhx10MO6TEG9FWd3aUZ6nccISQU3wVvG0AICTVumeeQaALXgM7kX8qeDBFCuJVeAOjq4k6HTLcp1kmy88IA4MyLG/9YxrpqH5MLmRFKHoN2F0GyS2kAoEtzAAD4WFWdn3HD4IjEfbAJYl70YxECAHLaZwDAr6v2M24uN6K9NrtriNEPeQgAgLrNVwkA/PFlHmZ3fmkRfWVZpTjLUIm6VY2jENMAqMMTBABybB1D7x46qZS+VVzkxw4qcbKM/b0XAADoIg4Ajq9z07vzJ0XRH7y1Blzu1Pr4Jp9/FyYZO+clEn3TIdahKK27EmdP4+IkDyS/dM5SElkiLpY50gKJPVSZt/CEEMK3/MnT1cU9S0nkDYfWENu7fe4uHX1avKrEZ7JMxgsp+K7yA6+IZB6R7jxNxsVxj8A5/n4AgGgu44q8kIrv/P1Rf6UoecolFNWIvDANAMiWE+/CNeCxVHxn+Vcb9VenwG0cCZEQx0eKkhKT502ZT74S5/ds/aIL41JdtpzwIRIi5HiSIp9OeZzsFNkOW6pvYfe/B1dwfIiECLcps5uAlRGoVDtXxMeLb10sAIQ8jifJx0gMsCn+BDW4Jk5CWkWZupQV/BuiQGdwzeIEbWucgj+eeIJiU5bz74IuwBSORLf6ttYQ7h3hLERsSk10nvD7qFRfHKAjjZDo2thWHyGLWaHt7+eLCCvoyFPzareKuoUnB9fyawNE8ASiT/JJdsMpqZlMfvUfnscHfn/vdpGvQZo757dfHlbK5J1yQ+MLV95GPn5kvm+iKI9zbKn9skPCFHzCnWGGNj567/3klr88/mlR0mEMf3+f7Sbd4P7qhQB0zWIAxxrp2RnLo8JVCyilYrEbAKDspXmA+kUXspC62ib2nyoiwr2PZRWfd5OuLgPoH0MAZ70h9BHpmkiZ3hB7AJCn5mkAkCW90wIfUcIgtOJVd3z0UdeMoSWvK5xLVgp+LXv5R0G0RfWP2aQhOBpA3vbqDPGniU92V0oAnlQzqljAkAHY1hyPR7rjjrDYoYV9y2quEAAIJnxwkrAZSBSCk0G1Qz/UcVhjCZkISJ9or6IuSTqyJIE11E1CJLY+dvb2jlmi/LjM85KQHJ6SeZvHcn4wVP3pmHZhMlk3Cfzhk+0lAuOov74+NtxVzFhPYKb5iwWantXPSEYuCFyeFAqbgQ0ABzcWf2AZIEF7KEF4jol+RvKzmvakagr7kG4+jK/Ly6Ytc7D5ZcotAMi7dQE2/yPzOjppjG26WWquMTyFtZ5hde5z7hX68LoZydiIQ6wAYHiWbhcbGNY6wNjA4G/bBJOS1j3MjG8hHgFAA9Uw8t6gHdaT6ENChcpRk2pr2TE0kSAhvP7aZnKKP6/dOsBgkyAwwxhdqs8RbAsLYn39552qtTCDtf6kfqYqDKxGxwJFTM4wQtCqphsMVTtXiHYYIgMdinQRNrBenvSEg8LADNpBX60BrBQAxDhTn4McitHWOUgos7u7nEgI0KZfT8TQAw4SJDy1gxw2gDZMhNwxUMKlewIwAwgWpEyNnKJWRgQIA/rGmGZIDyYJX0aEYSQysLKC5njBpDJQT0RAYcsAaQZXYqFhwAYoBMO9kqL0CYI9GGLGTYsec+guaEOskOcZBuqdFOlBvdgprBeTbCOGgf1+pDCFqWd70DfOHhS00RfOegH1QAMUP7JBLJ5mOgRthd9PsQyQais8MlIY5+rKPGpLFrQBiP4+aIJGYusyyCPxqOpvMqZsGeKUkx5A53Q+6NfJUau3nKtjYmqPHsXwa2JCZRnTNUQ4nyyJWAaI87nXI0LHQ2+SoKxS0bLBqF/PWxg0ro63PMToJ+/WgRKlqt3sH7Lis26CepO4veTAFOtR3YzsphKR46HnVJ97R7pY7ept1Hbeyb9XC1aHmC2P/S0q7E3Pjtg/ur9lpRgg0qShfixt/VfUKgezvp9aNVY8wEh7ufzkm7zVYv8lsWBUuRXMHLdpuFVvhhr4XGiraOlE2wrwalE43h0fWS8RAkarG8dn5ZG3/WBxiC/dMuvAsyL2UzTSOrEeXXLGuCq/+P8BTdV+ya/L3l0PFjk4etMbsVWTxeOlqahR2eaJA9dIdIbmosPyzeXRbepCY9eMeIfufrxs80NRme+m6qmj0ref9775qqQAyQnrzGISNGrtMu+qp4kBDhIWcWJ9RU04uGhmZItUfslhOuEb0kGRQnF5tz83/qut0hUSPpicdCfThWBcpbuXju9cXWAo0GHvEQSXLlduLg2LfPwSab7Y0a8pkfd3PJbkZq4rNxccy7joQlmGuV80sU8MUp4TdgH2xwMyAsO7wq6oCvDPS5degb1fojIja3+o4qKPyAOgRPFHgSAQe05z66RQBpmkhWcXOCGPziWr/i47DEPk+iZFy/EGQUXIzb84XzbFk+UzAEBdoo4cS5wol3HzL96CMJhttvj5g0cfUbC7tlTfYgWKAYQQQr56WIECpQRWlsmikPj5g0fukhMY2VfHb28KAHCcQrzK/0ZJz/Cx+qYAAFa+qEkhImrbUNcUAAgAsHppDSUHIf2VlKbvjg0fl/aO5zspP351YUxhHU403NR0LFzsPV7NykaMmpK2UfoaEq39qekYHjUubb2UwJu/XDfHh1gAuGIdF31EvjezrOZdNYp7q0jnw3LjhFa8wygT/KGKRB620xZmMXLlTaRTlnIRudJQBgjIlTcTUteRznlFsv89pdQlcuWVQ+o6rnOey6KayZzmWModmCX18Ms2fKtm7PLLUteSzbKYgP6H2kbtrLLUpWSzkXqxMhunO14mb0qfLntZFSDYylI3xJ6TomHVN2pTZakb+DfcFgECKutXE5nnlQL8ScM9K0vzdV4vmZj0fer7oKmyX/kidtNqpnuqbbxwm/0CycbQYEArRn3rpHWOidKVJiGsGtfxb/VbZ1/mBavNQa2I/EksU577jmm64Ck1xyUXAtBXdWqkZQel1nTaLHIQIJJ9i32i2GE/pB25t55TZX9AErjWoOvUAR49e53jZY9lFiJ7xXGxAGUO0L650Zbq+1Lyjn7Jbe9KYphSI9rpb4qDQAZW2ReILGkbIE2RiZ29fugsidOpmZ3h+2/ImkJbjovblrXl7gAzkfuH/7B5JA5Qu2byI7zUNtVrPXA/Xnm5ZDm3TiEiOrjmZsmf/NpdxGpPf9s6QHZP29VCRIRv16FgfDYJBzGtWYmIbC9C1tNvh5a7WImI6+RaPvurTez/EbAHtQjohvBcj2WAiN+XGZTwQ5simh4WLQ4mEezSzC2EKzJ7Ui/uH8w/rBmdyudlWJxwY3U2NCJ+x6CwZYDgDYmPaXDqcZD094sp2LD2OgJ+QCD3fesAA8J6MQAZoEsRDqaIdvnqLnTICfdgWQpgTOcIeEZcuvVYTmINcQhr7xfEre4elMLaOCSaYqfqF4w5cbpIf6EDgR5wEFVKEekCrBSv/kE+NFWbg7gn+4vbiNiU4iCry0HxYZlhv14VnOvJDm2ZjtAvhiFx6c0Gls+0NVSrA15U2cJE96xzVsIPvZo9zZAelGNjkrwF5nS54RUvT+JB7zxWRs1FMrIBmma4Ssln6V3QwXBE6i1oOjS0agLJWEFbXC/GQT0KhpYOMUaaxhi7uB5MEtoVoMT+ql6tibDHs8W2DwZpEhzuUb34G7ZJlHQO+/TOMnB4msViynKayyIpm/vIEMsAqTb3VyLFh/QknsojPizmKNJcmkKosdi6P0jCBUic5eZ1GEh9mtMskdOQ5kZt5/RQIGh5Fo88t9XnF89JnUOV3XNaV0qyEcM1l0WiTOdrUascRO2j+FelnzdVk+SUwpikMoMJo+UtdJTWq9UojQD01IlHmPDax9k7drpXS7oLB8CrQZJZtn+yZT3oHDVyVwaYaSNuzN4rc4g0L6Ga0LrDbxkgN5P/3C9Vu1o1fmpfaWSF5G/tmqqTzMh4NWgZYL9pu9djSZirOUecKdPWyx4gNg1voX/ZtslWvRkEj6RvHSmLOTR6Q3iJQvWS7NXo4tnY0kq1/+qpmZxfXd8g3T0J/bXwOS+a9cm/pFOWp4BWGUSUc/a0g5VW/UH3tzdnbD5fbttVnX5U8NPvY6tlLCeqF5uhgm9/n/6iNWcWUDEsIJ/Iv4GuqC1T+V6v4wnpmZvxdFPNEuUuvI7HySaxyBrND6L8qXX3zoyuGqvAQBWKoWNrH77j4Go5y8GDlZYFMPklHzw8++hqjVUaKjKIZmI6VN1872UjVj+rYIPwILnMl2O6paZ5UXnsXQWrRWhZSa6ri0fK0599C1sb4Tkv+fhVigr2qY9k7LDFKQLRNx1KFGXLf1LSTfe85IuuoiQEBk5Tpuz/5Fy0azysXlVWoegyy3z+2IvYDZmlsaV/KFOakjgk8RYQ+Tu4IbOUX3vFtArTvGOuJHWEkK9emKVcgJGfWUz1J02EkF3Pg/KNbF5Z7aJfoJEQ8tULILuB2AAHCYOLGgKhpvmOAVhNu0ooeM69h2tqfDyvWvH5vWci6QtI7h6uqWlRVpUmr9QUdeQeCB2tzG/BRlIvAECO1Z5cwa3FxY0qH7TyKcnh4rG9O33ctqAagR5A598BpAecJ1uzXGcgdHwRUO46FYr2FGClDsvxRUAV1lnNLOQXMhmq235jSCE9RU1jMtTLeMQmMz7UdI0udG1xU4aGcmpS+iOveRU5kZ9byAcMrLq3elmWoVMFRcbY4j0W1gAGUAjMAsS9CTB5PJ7Rxmf0KgcJZLAmSYb0MkCzvZFsnNWbQxymzXIQcE5vctD8cAW5vN7kYLNphJgLW+pJK2iyT2uJn4eYNS4q9oiIOkD7tO6VXVnjjtYKAarlt0Z3S4vSkjBNgNHu22db1hr/4gSRlEp1H/Tu3VY5OPf6o5NjAMBefEPkHJG7GQsyagXqq//UMjkKAOA9d9oRwXlJHX6kEqYu6+Zg9CyTAOufjcRoDAhGF78hdoc1MlXVr0WGBzEA8t9e/KzI+qhl3m3FXT90mpwkaGdlx2IPAPVdSXSbRObwSftUqI5U/jDLCwC2YyWRatpIvoQEuHgzO8Qkp6rst3cApF/NHnjV8K2sGdVlv70DAE69mt75b14IMHzdSqVe8JadAAAw6MY6szJ46OU7iq+pxHhUcIv0aCZQTaPjZQ8UjwxgoPKDW3gxEpUV9vG0gmMNv8asHiT9ar8pRKhfyanSE+horLo6H6W/1zGVBerbklObWVHQollPzJo5NbLYNMDMPTkXhOkbmbodQZkxViU6pQ7G7IWMG+m6f4moaK2tV2j4qHC127QlCa7fm3mdcxS/RXY6YMitSrTvCW78OKBGcTtFlQ/yay2HEH08bmAVMQ0w9pvt9pLvpkYfqgXDHAQydl/HWMZRkP25xL/QSstmz/bseSVo3hZ/fh+5Yjaqkx0yi4m6z0+O1KHRkOfZs0LcIRccpGqN0aAJgS0jLTgLrVP2doznt8r9e5/GLuPPnsQTuHJu53kyGEHVTMZnJUM+xxYA8l9VZ06NPlsrl050rep48VOaO+4uyfhcAkfrwmr+TlRVFzSnqONS9un+G5iqKfLkDgd0LqX+VZ4Jnp3LY7J8irBgh9rBkbDng6fHtmY3mQCIfOi6WgwAQCOIKI0mItvVJffAnyfgnVMqZVynRSdg4ZO6BxV9XfDVs1Ez3kzi5OAhlzjpi2YrCAY6/TGp8k7s7ot693rTP5DJxYaXx6uIBVmCt0ypMAMQQdciCHaCs/b8W2v9slei30tlGn3XPWLk4HZvw3qZJiL2R0W/uw5QcVuIUr3p/2o05Q92i5djpyeywTtedvEF4Ss8MqKDOd2ZmW+eevD7AtlH8RKfOnRgRDwzkzOZ/bieWHBYAc6cTK9f+vQk2YG/JHKlPHI/EtD2c356SfKSLXEC9MMMfmtO0FSk4kiLzvMAUI6allm2iha1HUmq5ANJrUdBbpTboDMEZ8EBGMqwdkvJxLEHVzLV3jEPKuhWBdWjE6u6xMNId3H8zCnhjeqpNE2Ap45qq3MHl/1pwvQqbBaOQgspvsH28T8Gvo8tBU3Ul4UDqwgM2QfDG/xwolrB2Z6dNbnxL8DmADovKtn9Cg+RqpILHjxh+KjMCXhLyBIHETPx0J6SGjj08p+LZ23AJwrhBy9Ev+g6IPCg3xwHvxl7aj0HQM7fhzw1Jwpg9u/csZu6fv4wiE1FdTOZPa/EAMjBqrGjA+aSS8anEE1j1F3K+dCcu2WfyeycAgBw+OW20bNMZYsQQ/9cz2pwMPbJJwdqAQD4AY/R2MwQR9E9x41Oe/9p9yR+/t5wJ12W5Bdqhi0Jk9DGjEm9jGiCjT+rqfy1AHKWzYaJSaL3LAX/5a0P4P88QLu6/mT+uwHaXLm/ECRkDGB0/S/GtEv0AwWH/ev6X25UbWnnxXQA2h0//pJy9/HvmnSGOEotJb8gwC9D+rGgPUb/YviYJrMzqa/1tb7W1/paX+trfa2v9bW+1tf6Wl/ra32tr/W1vmal6R3mmD/+jB/xCUVAFf50zDr1IABw/KIc1F55hAbMcJP9wdoTieACz4FKy8TM2VUkutl2IvGxt+wWXnkolwBNBmbNHr/n04lPsicSISq0PsTM19O3bLfRFz50QqUMWweYfUn6J4tg2O84+kROZFp7kmuSZoYeLPLU+a6h/ztnMaq9LoOqh2+P+4MnFkTQ6hCn0EEAOLLUYD8nPevmty2wME0WFfHvLrai41Nq9htXMSilgoRIdJ5ZNTM3Op9w5Pt8KzIIYGJykAlTd69dZrvMtLySCbvW1GT9zmuZg1SRoT7pp6LzALZ/T5nlYKyThf7kHca8DBLAv2FagDdWOsbRuiWjWP/5pst8qMoxlPFntluYJAMwwwFczn5faWSoF8y7dP2ek5F5gA2RoCN4sYWz30gBF57W2J4183XZ/nmllrEIJrotaEzC0TAAh3kLHMQhanhty1zPC4b04Kkzi2jIsgIQgMV0TNlcaQI8vP7Bs/wnlzT9K2Kko/1PlgJAzDzAuK7w+s1zkMvcOMVGFb5xXo2Rjh4u3eoDx+0/s0nWBMgf2cpOgF3bfEY6cBQdfHMlXGMNGwbY6LTgUbc9TwrJJ68YWmBBlWx6rdj8xm0AigYI0mo3/mkD5OkXQHjHh6a2QEcnV3rcFkwxYGQDQsUsmToGkGFnkEbwRaGF9RhDmxmK9Vk8IJEDo4s9CTmpAm4i+BKz+PgZOaE8b4i3FhebEKWxZ/Ufc+s7pXhQ0EycSw/7bf1ZWZd53nDuP9G+732EkJ1pHFlcZtLdepwQcoCiTzQHYefpP35e8eWvQwf3m3LAR6S+/z3X9C4OnmgGAuu4m7Yh8Jr3FuDmWTY48Y2aBqNZKB/qMZldKWdmgsPbCwAB5dIAVs4cQbks9LW+1tf6Wl/ra/8/baquBz3II97KRDdhgAyNFAMzQf43zbOI8tSCMRQz4HspH7KuUdRRPM1Ty0mxGfqXGgeZnIsKSUASngAcX6wRGC+ROTL8lRoRK325mueDj9cGdcJOxL04yAuiI3ToAAA4/bVq/aW+LR9i/sAK1cGy9StXHeLIW3pxsc0+ugGgWCwyAFo3MFLj5adt5ueoe4dUeLzq/zrb9AAiILvF/TEAAGi2xsW7oXVOyf/oYs0rK1rXqbwr61IDmYXwEQVxSy3X6JCWn4l8tubOV3q/ikTPvcZI6gOVBqVTBByaAdH4JhlHHDs0ddw4Ra0lOjhHHSBpCiroHq27lTlO+r/gSZppCaJ81pbTTOpD3E4xGxK5erxzxmTRAJu7SYaDXgaIsbn4sLnnHLSb5KC5D4oxvT7EWdjM49stHh3agyFGzWaeJ+g8unc5COYKSRzk0L3NQZPvt5JV7wkHOXNSz4fpXh5iTJtjIdPLkwQqzT1OdvQ2QJ4yx0EMzb0M0By+CHYEexegxNXQ56CrrZc5CGNNSRVBqLc5aAofHWZ6GSBB2aYQ8m7obQ6aayHoZYAEm7NdHOrpXnmzAM2dr4Fr4NpeHuKgSZ8f9dRbMAvQ3FnjyGwQ0/MhNuk9ElcvA4wFTbnUBPb2srtFTPKQYAifMIBBpeyh+lHeAPVYZmgI1ryA3K9vmVTDTufpjwa+qkXShJVGUIdfDDVtC4oOPicRfJIGB09/tGm3H1k69sSRRgjhV90N0qUE9+9X+6Q0Qkj0hbvEY0I/tcmm1UV01d3yQWQXHHfocTB6ynoW5V4+w71afLU1jVXdk1gdoKKbo8x8SrDAhAVVbyFGVdMo9/IZzL0Ub36ISduVU/Pz3MU3IXpfkzGmd57tnt7EjL8b3TtOsBaNV70Ok0+7ii3Nc4+/i/5Doc/CIBflAqQu9fGrwCPk4K0RtUQ/KvUAXLGWRJ8XXK3FLvhetTCA3CzAWWsDIgLZEKvrWCav3AOLfLHnRA/PjTi0KOiUlwLRhclhYed2qp/VzjB55Sy8FIgstlsACADgKodFgc55ZYI/XRXJ0lIMmWWwiDswy5vg+MWd0zQVSeYMtIjrnOWxBhBgIjxOdgqfPjli0+yQmuZYxgtmblpknra3gKbDE0S8ZcUMQJiYuiImXOuUFrlep8Oy1JrovO6PsKW16AAEND21Iio6zFcEUM/UbTv7D/suekfo8+vc0ET+ffaaw5cnvQVGz98iFRdttV3wgWVb/F6/6vzHvWbCkA9e9I+elrDd+3TdGfLW8ytH3+qxCpCn7tt34YdJjuh7oFH3WtvM7s51jHFcZdO32C44ZNmbCf2qNu9q1kzc2bS2cqIpdwb/tHJ8O23Z3To0v0PA/7A+QDLwVvvC+GMkCoOxAblYa1MTIyP+YLT2wsOJzvcaIMAtzRO7eJ6NjYTuqHrfaf+2DJA/tynX3K4mcnJt/mfxnzxgJKNIjteUMtY5+Nl9PyTKZ8RQQq35VluOrrcgbO4G6hqPZYBcRiCrK4tGeOwwIFNkCHNtvD/MYSMO6aHlHSp3bxgBGOvfXNT9XAwYI1FT06ECtgsgY2T7ASG+QTusB02eUBFJeqxGKKK+wfHYJciBx4h2P7lZ5a4JQwB99W1TE1qQMULC73XFNS+qRB4jE6ywtZBYB/jNCiZhsIyd8kuHusqIHVzYUErRFwjztPW4WKDLkKGUJOYTWsNlSEOFOaasB4F7KGkpY8aSQVyXTSTkkKHkB6oEugcABYdGE2M5XV/iPjFOc+tmd2sniLY+xDzB3RE7xsAb4QiGuPHhSbhne38NAaR0Tt1WbPHrFAivs1Tk50oeCW6BMmSXC7sH9kxsKCmbgVSyKsYAouzEbKswxg931x4lwhosXNBE+eB6g2sWhMkJYx0m1C4ZZyQ9lH5xT4ZYkDqniKErO+mshKw2GfIWgCH/ts7B4ZP52gS1IZEKOwN893RmjAD0uDhknYPu3FDShTGkeFFhrOvqLxwwJLR+l8+6LUbNtC/pFxm6xiKr4GCXxxrGqMyAMvkp50C2ZYD2L9iG5OchI1lnG+k+WeDrCkPTKlyIrHvU6bmFIVYQ6OqbLjSefN39FKIM4Mu5MRpQfq14kshS0gAAMHJKZK/g74zoGcX0aM74WEW3I80fliXN5CVGLj/jtRYDHFTchUh9kVuXUAHkVOwIq2nIxHemlOwekWC5bG9oSEEEvdUhI3owZZ7ScLR5685XA2Trp3C1CvqGrQomZULyAHuPTLdlzBi561IjAO1eBUnNeGRgQ1I+WHAL9caIOxXU9sjXoouxKkCcP0VKgyfw79SCARm867QdCuyf1ii4TE7KjuIfZZM680DZx0mpOQMyxez9Ma+EiCcEfez6TXW8EQ568mTcRxl35WyeLJRnoc9v25QzXfbK1odiyXvLCAsusZy7vMPEaQ4K/yW2a6wR9XoSJ795hu3nOy5E7bnvmCA/6+jPH5FQIM+VgS8Fv5dtF9+PSd8aOi5mg+esgKg8pJphpTqg3SMRj/xvHil4c7IYgcAmnfln7Bgnpij5onzIaqEgBMQLK8J50HaNsJeiL27O3nyeEQbm/R/PfSw6KAGNhvnkgCijzc4V3t02bgUXqhSraOpxsln42Z4nfxL1Mrie4xZ7BATwOPlEPYkufNWQcWFnsUBnoazpu++dGHvzEomjl+Sg7aMCYC5IsoMZOrX6sZnRzUKBwhI3xeahybDuKJHJn1r99wnRVeer21kBZaoboO3/fHGOTKSBX7/+3kneVQ+LjoEIYzQ14XuRIg+Cjq4pWQ4Qqg4uKs9+cYmQAomTJWh8mKZLcaKL5kUTR65Su3JSgnVAiBBupSfJ2Ste8pFVIHZGXGmdZXRyxoQIIXfQCYo5a3wxcfEM7ANFV0+jFYTwR69nu3a1KBCoVjtLLqYByOlfAwDApeewgJjxsGWzrVKsU1MRm7Bdh/MQAHf+egwA/Es0IFcpv/aKItH5L0h8zoC9AADZczBAbBELyFVK1qwq0jgwRgAwlhumgS4KAQDY9t/vAYCDG757PV1sSW2CMjzVUQAAzFkUAEDaTQAAu+tXZUm6422CN1BZhQBAxoTBbi9nAWD39v3vDDAUdtr3ewAA2v/qBQA+GwMA5+q35EyZ/4AS1iQj10MDENshAAA+CEA4Zv+HA6VRf3hW8jdnMQcAdCkBnsQJvnv9FK3IPjm/XR2L0gDQ8QOrjwFAK3xQt/9M16Chy6VfRF1zYP938Z/7XV+YBgBpCH8HEDv2Qd33Ra6hdKXke2yz936S+O2sK88GAECHgj/F+n1Qv/9cVz67WhpxjSx5RMHweZ/kCSEkFD8oCgHAoJvXkdY3JNbX3s+30JMQeI4QQkKV3fNozJwa0vKwBGBqYGHiFWiUjyOEEG5h/Pdhc9aTlqelxkuxmIgKKzhCCOGPx4MihgEAxxNc9EGJGkv1Laa73b6meG9xQ8UwADDsZRKZJ9YrgxMEAPY0jhBCCPdhN8Ggl0lUTKAC0N6viQtxfIgPicqTT3CdYoePSqlJ9JfGkxDHc3xkqMA6L+MOlIkovL6Vid+zfsfzIRLi+GMCAiIhULYkGdNzCEMjBofzBL4QunO94+Y2iYtFdTlY6CbMMTSicdvVSV0ZvXnDsMskHlgygX9eKQ4zwDhxR8JAR2dvGHZZm/4szi5qY1r9rX4mZ4KA4SRrbs2YvwpPCCS/xt3+HfEwTGOwMci4Rgv+nzPXX367cBBwMLHLkfrRzTgbcWOYcV2XIBh6dW35tR49PYi+yYtta/rpoq0NecOFEXSL55IvrvibUNMyCUWYcn1DoO6s44fcWXlvJ//fVLaOnfSMEGByC4Xt/S17Qr4L9re7872Jdx4sW+u9/FXdQLHfrucB7t8PcO96UWBCeZ9oWSj8vrKKj+NsR/23PgJQ8S44Fm29UUDiSKnonCbUGv/4T/cnFS3YshBSalZCyks7KYGqqxAtHFA0dYR9d+HEDIDROY/2myNUnPznO++44G+S7GlXcPnu4vIYwMQBd89JF/A4Mm1b2VSfQJCT7kwo/S+flYfBdtPR3/9dYMLyr/5h0iG9aJu1T6fh/v0Ukp7VgSYuj8wWfF/Zy192fTzrKIWyincRmigRm5T1x4W/X3M8aQ4GFaKUmpVlVLnYp644Ytebxc1T4revkoPfiJ1qUveEbTgtFKnu/39zSvyib7ItXzTPo2fUfH2HQEg2JjcA5EfiWR5+rWinavPVtvvKdGYxSVyyfVTC7HDDjt9+KkQc7ppFkcSDDWJr+tky9/nJrySxpFpIPijaORqOtY05ZDmBGTunvlhwrXyQ0821RE/feFG70Ae/VIeEH1Gbp7JW01C9uM4m3pqkm5Hcu6FdsHSAQIYeQcNutZq5oXrxhn10ctjDQeTVzRmvZe5jkylFxOoxvWOFjWUtA+T7BYcJvNQKIyRhQX9EP0PI8zvc1uvFxMuVCv1VSpchENkxLNkfT+kv7kkLDu5Bjrq5ESX3uRha1UuCruQsiQV1v4h4Q+N6APDrp0R5ZgMQ6YBg2ynv168M+JvCGdYBYhoJpIi0G8jp8kJM2L5D1xcgTAltGSBwHcLhMFD3wCHhvDCwzqFtZc/qxQLlzBtZHQUBCAmeculKBVJb/2OsFEbCglpksnis0YIgMD4BpNtNmIMeFLQlcI1Vw1DyK1APtl4ZAoiQM5lo5ocY2XBQCK8I3HL9L3IiUC7HGqwXC3tIVzlJRdQYcCX744DoKkK1gxgNDrEgnUFYI0NMC+XUB1P0ns8o68kQ06ZFiLYJ6zIcymH1OMiQjVgnu6XeTpnMC48rxr/VraFjNyd6RNcYs7kqx4ga4iCbywsVWUhfD1Jsa7rASiBdgNjlsz7ECDM1ErukR5JZcLBEMH6H9PBR37KNvGWA1Mf0VwJIQQMl7facoF+ktvV40OZpKbEOkCoRH6GhO2dQFrdPYHoIpnXW5g6Znh7EYHWSnDk52iygDuvb/pz70/8tSNxHNXc2xfOGrc9YHmJqWHHTKwKAbSt0GTimZM+pQh2CGe2N2uiHwvpCy5PE9W9PXYGQhEYebQr722ibcMBovSVzrvaxB9LB6hAPnDNkt3Da4hS9GOiSqac+IKTQ3aidviD0ud8qB6kfZzS8JaImOsskHJun7hHt1ccx7Y3a1HfjWpZjqwBHlnu2ZYu9w3YdBj5Mtkj8XdDchTJy9sjVI6zaYvTFzKN+iebT9k0yN5cOeBBLALZqENj239jykN8qQPKId7f4fDSeaPr8qHUJ+4I4QsMV6DoNkhFLPKoM1ANIQ9qMyFJJQKh5hDZNbpn+/TwsNY3qxpiG/tOP/MNnCSBD4ys+yn5O7gfR6n4qvvKm9Bck/0eg6i0wgP/wevqj6rZQrGYa9ud0i5uL5jjOPufygp3zpIOeLQCI67K6FUoucBznuPHmkaufJlKA7QKApLVrXZeL5jjOcePvczYvBoMAX/+hGx8KhcA+o2iSZ9fZoMW/HR8llk42Adhm500cue0q6VIjQgRTgAxYsy5u1UIhsN+YV569+2IwCpCqTQQxc2hA+dPJ7ufdUueFCM8vI/0ru398DIAZ5uW3XejxyyMOgbeA18Q/gJ5DA5M1na+6wOM3CpDHCft7uQeA7Gna9FpUUbDliZrUvwAA2dP0/PQN8rhatAslHpDaj93MApA9TW/OWG8+7ERhDACYfPy6wpIqHPQKmdNN4gcALrTpQ4VVYhEszC2QLmWKAYALffyO5oYTFVscS9v6FWJGjaaHzlXgP1byTY5t3cWgmZMY9mFWOicJy/1KZoxjx9bsQsyoSW5aTmDAWdjnB0h9MG8GLJknx0eUqKi/AFzeNKqUhoflQQ1yy0Oi9kcBLm/Kn36xAoE+QH40S/b85Qp8o/vgIalMYcU8Pz+RJqtXzwlPuxg3S7PEit5CbDTLr149h7uRDuJKS2kR1wRIXUZ2yg7mZJ88puI9Zc6E05eRT2TeDrvge8Vdv8g1AVJfFq9UMrV9N5NNXUFk+/yZ246punf58NuK2NPSf9O3HFfbqJ0Fp1XEVrIWAQLF9vOJN/8CAHPbcXX/MxOuDByVrsqkz+icxaoSzAlEkFWAQMEt5BOJoNqGd2qYcBcsIK9LPoDS2qhNwVxSiawCBEBPSRcV2gZqAQQmpaZTwnNHmnxhooC/jpqIcOuYqR3aAM7d7ZMkUS2xaYUY3K/XOWQrb9s1kh84cp/94VzLKU7k2NA5XTQ+VP+Y5l0TVErNcYlQpPqkgizmcI3wOAaTHCSnrrONlApQiRYFf8r6jhukXKL9WoHjssy5Hstx8aHqfWPeE0HmQfv0rUPL0FhW4i1QWrkFXH14jNsywNjJ9RPKaIMudZziVzsuFC2QJ1GdO7rS/cXWN0BDR51NzDGiVynpqLeLRW4sp5mlJQOqXdewlgE2L98n8pGJbn215QkYwYriVKQdun/6ssvtsQwwNiIwJiwO6/QypkNcHnF/Ibd28iNjn9NvGSB/ChKvlR6A9DKmjTsGiXRnkGhvvYplBE47ZBkgBOsop0Rp6CCM+TIPiz00htckOCVY2IN68ef/oETTGOsesEY3i4cUB8CrSRJsZaznqC00HBMXe2yViNWm4KCA7gFAiWnDDr0KtSRl2aaX125fidgecJBITgbQz1LXS3f5tmtLRRh6sr+YECxJFjB6FeogiONVXufwA0R6UnGXaQgjZxmIUpYEgA5akmajG6CxLGGl3Vh4Vchznse07sTqySyWqICAbgndLXmzU6fInIGIMkJjAF2SfZdI9/xXRswR/lysTULKesRB6cb2Vr2SNk0R+aBrcpDhKq0DPPX6kHhBge5xcNjVJEEY0r4NvdBN26wPsafIuVEizyO1ZR7lhMRSgbGmt4ACmfXWZzEiru1iAeKQTknWPu7ISEk+R1Mq0BfOph7Uiz9yyqrN19I6s6oZSwBqzhGKKjzag3pxe2ErK9U62gA7OJ/Y/2yr1KxApk8fEjSXfhO2MycPVKk2q07i+zMkqeP240jrlmbnKP5flocY4bzWV7HEV2E1tQby7pFVV7UqkOhbd13Ysh60feet5k0x0HaM3SU9mpw/pEkxdecUy0M8/JLsV0pqJaG5pgiOuGbgPJlDpCW1BdfE9tZaVTO2L0a1PCihJkEtgI4vpzfSCh6behdfloZew1YBjsiaWlVgzPPoEqhL7spZhc1wcMps9s1zweIQD/pidWy71BbHsMbpW7mb/nr0bzJn4Bz1Y10Gbd404K6IRX/Qfu5dZVUbgzLvS/38Mkfrw4WbRsoA0nSmGsGZD3nfuMSiw2qbvHlmZMtwBWdAbVLaL7loxsEPFCxhoECNYOeMzhtqwdIQ5w/f/LrneWOba+PyN+qULW8PeWi5XC1hrMzBoWdu3pT9TycHZhtiXHkToN86sl/hbDT6/k/sihTjoV812UQpaHHPk/9RJdgsTqUYSqLHSe6tIp3zFKSA/usB+StYBACLqsmBWUqZLPo+2cXVNAKA+VVkp4TAyGnK4Bx8GeXOyy2MLHgmA6vhF7eU2ZlMcR575NFXY4oGU1bdGeZxMXnF7K7n/8WbHmBbanVjYxMhO+9SdNXpuZ0yDqbWNTZyhGy5XlnhOcQbtQGo1OrGxgAhW+bJDpcwwEHKVgoEN1RtrWAMh7MulnAH122tVTsIjJKui6RyCW5Yu6tS8+Qw1VkcW8YFXgK1g8AI4qWvPV55zvampapWhucRK1I+/EXBXdsDL+mYJXWA5JOVGjGRD2i5oPHztcIOEi6RasfQvT3JLGhmlTFMUZC0TJ38jozE1ROAREt3BhRnAqcJUGHm454A1NGTpq8pywBLtzBYA0hB2OytGeQUYKHXAAIxzw0U7EUOEthnmiaAB6lmPbPGAwCgCR5rYacSQmyeGxip6vyWahoDkKqfcZKA+VszNBJw977QDgCpLy5kfzYZNLKvCaTZGVWAHROupQHZJihIqXUOBs0S+NUBrs8t8AJQrD/4M8mgzrUeyq1G/aa2EGIBnH9tVXDUdACOZgEAorINsTQ+SYusPFIJQE8U08XU81sx/0lvAevmidlZXHZuDgBAS6WUkta8dNUz0bmR2I6VH5V82JTtKoIb9V9FxRzsfgXfWIeD+WUAAJuRHKBWISJ86IHbVzIXz3xQEquqbtR2NrVNqT1M7zAd1QUPrgWgxpMcWRjJayVMm5/488S9THF0h9hnFJxFJG2NrpHUuzlKST5tgH4/ANw3bZcMIOZYDQ7yv9pxzgfU/1XtEMUavHqVObzh9dz3b2hdbD71MZoFNKPhoaiCsdNqHdXnz/thxEaxSBGGVsthIr5m0Par0pVWYurowd1rN7xdsOdSBa2LMjSMXcsy6szi1k8lf1W/VIrPaC4irvqgFVOXviRUV6/kUmteRddv49m5dTVikeKD6hNrYCNzWU6jFW+GOlbS8kxQyXnW2j4AbVWDRmyV1M947FDNwOCmtjymjrYAkJnNKp1sF67VMTXrnOlL/FL7rb4Pun2DizlVcXusDkA0ZHz0Lb+Sx6+92ZDkIoWrCjT2QZMdpXythSG2Hyjbo6T+KaKzdOampsMjJasO6aC6txA7I5jX1GwB4Ll/I1vVrhLVQpgy7ujeC2Xv1ghkna10vYX8IPXR/ZEHaEa+w4XAYZdLfdEkso/8Z8vk2ypFswtHER1VCwz9v4aDOUEzANtoGgN7lvc15fiYYH6DepCbc3vsLvsdhU9LZ/5R4a8V5wkWG9FMNGiKg/G6S+6E2L5ygNgGBT1z0l+ko5ToDn3rrUu3114+S/xAxdN3Y4lbnlAWnlz+FaepIaZpAOr9+dzo0QCxjTF5nuCKK6Qkke71+pSdfSWjsLHj9pViQJT4cCQXndxK8e7t9RQ2AZC3YQgCQu6scgDolO0UIM4m2fHRKEJ3DeGI2wf8iXyz+Y5JEuvvmiD+PXmoXmh+yTPpZgASHgMAIdtoAIAYL/f5t0Wk70M/DYgDRDiyvsAfcy8VFxRRbKlk4n/R/d7UZ4ZFPzV1wQCVWrPQdKRiOr5J6KE0Qt5MLg8zlKPuesOMuBpVmCRZ42R/ilQmYpLYBgA0UxLLoOniiYqi3TaKXxv6ZITfwlfza9U9qrUadGsBAIj0CbKBVknXHX98t9q9hBZTHxbDfbUEItqdNTD48+YHf2bkamq6lzmo3rifOz/Ye60PYB/APoB9APsA9gH8Hweo7iwg5pfCxBgDSLhfCiB3jj5ABOScNb+c3CEhEsXmsP/4Swpe58CIDgdjsJ79BQF+dmrgv3vq6g8xwET6FwR40A99ra/1tb7W1/4/0v4fm4gxMKhoNHcAAAAASUVORK5CYII="
    },
    {
      "id": "tnd_14",
      "scbNum": 14,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 14",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "identify",
      "title": "Xác định tổ nối dây của máy biến áp (Y/Δ-9)",
      "prompt": "Hãy xác định tổ nối dây của máy biến áp trên hình sau:",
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
        "<b>Bước 1 (Đọc sơ đồ):</b> Sơ cấp đấu <b>Y</b> chuẩn (<b>A–B–C</b> trên, <b>X–Y–Z</b> chụm dưới) ⇒ <i>Ė</i><sub>AB</sub> = +30°. Thứ cấp đảo đầu–cuối (<b>z–x–y</b> trên, <b>c–a–b</b> dưới) và đấu <b>Δ</b> nối <b>(a,y) – (b,z) – (c,x)</b>.",
        "<b>Bước 2 (Xác định vectơ dây thứ cấp):</b> Trên trụ III có pha b đảo ngược ⇒ <i>Ė</i><sub>b</sub> = −<i>Ė</i><sub>C</sub> ⇒ <i>Ė</i><sub>ab</sub> = −<i>Ė</i><sub>b</sub> = +<i>Ė</i><sub>C</sub> = +120°.",
        "<b>Bước 3 (Đọc góc giờ):</b> So với <i>Ė</i><sub>AB</sub> (+30°), <i>Ė</i><sub>ab</sub> (+120°) chậm <b>270° = 9 giờ</b> ⇒ tổ nối dây <b>Y/Δ-9</b>."
      ],
      "answer": "Tổ nối dây của máy biến áp là <b>Y/Δ-9</b> (góc lệch 270°).",
      "tip": "Chú ý sơ đồ này chính là đáp án hình vẽ của Câu 11 (Y/Δ-9)!",
      "problemImg": "data:image/png;base64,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"
    },
    {
      "id": "tnd_15",
      "scbNum": 15,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 15",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn ứng với tổ nối dây Y/Y-10",
      "prompt": "Vẽ sơ đồ dây quấn ứng với tổ nối dây <b>Y/Y-10</b>.",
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
          "z",
          "x",
          "y"
        ],
        "secBot": [
          "c",
          "a",
          "b"
        ],
        "secConn": "Y"
      },
      "steps": [
        "<b>Bước 1 (Tách số giờ):</b> Ta có <b>10 = 4 + 6</b> ⇒ lấy cấu hình <b>Y/Y-4</b> (pha a đặt trụ II: c–a–b) rồi <b>đảo cực tính đầu–cuối</b> ở thứ cấp (+6 giờ).",
        "<b>Bước 2 (Đấu dây):</b> Sơ cấp đặt A–B–C trên, chụm X–Y–Z dưới. Thứ cấp nối chụm <b>z – x – y</b> phía trên và đưa 3 đầu pha <b>c – a – b</b> xuống phía dưới.",
        "<b>Bước 3 (Kiểm chứng):</b> <i>Ė</i><sub>a</sub> = −<i>Ė</i><sub>B</sub> (+60°) ⇒ <i>Ė</i><sub>ab</sub> sớm 60°, tức chậm <b>300° = 10 giờ</b> so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>Y/Y-10</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp nối chụm (z–x–y) trên và đưa (c–a–b) xuống dưới.",
      "tip": "Mẹo Y/Y giờ 6, 10, 2 (đảo cực tính): (a,b,c) đảo = 6h; (c,a,b) đảo = <b>10h</b>; (b,c,a) đảo = 2h!"
    },
    {
      "id": "tnd_16",
      "scbNum": 16,
      "part": "tnd",
      "partLabel": "Phần 1 · Tổ nối dây MBA 3 pha",
      "src": "SCB K23 · Phần 1 · Câu 16",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": true,
      "printLines": 4,
      "mode": "draw",
      "title": "Vẽ sơ đồ dây quấn ứng với tổ nối dây Y/Y-8",
      "prompt": "Vẽ sơ đồ dây quấn ứng với tổ nối dây <b>Y/Y-8</b>.",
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
        "<b>Bước 1 (Góc lệch pha):</b> Tổ <b>Y/Y-8</b> ⇒ <i>Ė</i><sub>ab</sub> chậm 8 × 30° = <b>240°</b> so với <i>Ė</i><sub>AB</sub> (tức pha a nằm trên trụ III cùng pha C).",
        "<b>Bước 2 (Đấu dây):</b> Sơ cấp đấu Y chuẩn (A–B–C trên, X–Y–Z chụm dưới). Thứ cấp không đảo cực tính, đặt <b>b – c – a</b> trên và chụm <b>y – z – x</b> dưới.",
        "<b>Bước 3 (Kiểm chứng):</b> <i>Ė</i><sub>a</sub> ∥ <i>Ė</i><sub>C</sub> (−240°) ⇒ <i>Ė</i><sub>ab</sub> chậm <b>240° = 8 giờ</b> so với <i>Ė</i><sub>AB</sub> ⇒ đúng <b>Y/Y-8</b>."
      ],
      "answer": "Sơ cấp đấu Y chuẩn (A–B–C / X–Y–Z); Thứ cấp đấu Y đặt (b–c–a) trên và chụm (y–z–x) dưới.",
      "tip": "Nhớ quy luật trụ chứa pha a (Y/Y không đảo): Trụ I = 12h, Trụ II = 4h, Trụ III = <b>8h</b>."
    },
    {
      "id": "mdmc_1",
      "scbNum": 1,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 1",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 9,
      "title": "Động cơ DC: Tính M<sub>đm</sub>, I<sub>đm</sub> và tổng tổn hao ΣΔP",
      "prompt": "Một động cơ điện một chiều có các số liệu sau: <i>P</i><sub>đm</sub> = 1,5 kW; điện áp định mức <i>U</i><sub>đm</sub> = 220 V; hiệu suất <i>η</i><sub>đm</sub> = 0,82; tốc độ <i>n</i><sub>đm</sub> = 1500 vòng/phút. Hãy xác định mô-men định mức, dòng điện định mức và tổng tổn hao trong máy.",
      "steps": [
        "<b>1. Mô-men định mức:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>1,5 × 10<sup>3</sup></span><span>1500</span></span> = <b>9,55 N·m</b></div>",
        "<b>2. Dòng điện định mức (Động cơ ⇒ chia thêm <i>η</i><sub>đm</sub>):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub>·<i>η</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>1500</span><span>220 × 0,82</span></span> ≈ <b>8,31 A</b></div>",
        "<b>3. Tổng tổn hao trong máy:</b><div class=\"sol-eq\">ΣΔ<i>P</i> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>η</i><sub>đm</sub></span></span> − <i>P</i><sub>đm</sub> = <span class=\"frac\"><span>1500</span><span>0,82</span></span> − 1500 ≈ <b>329,27 W</b></div>"
      ],
      "answer": "<i>M</i><sub>đm</sub> = 9,55 N·m; &nbsp;<i>I</i><sub>đm</sub> ≈ 8,31 A; &nbsp;ΣΔ<i>P</i> ≈ 329,27 W.",
      "tip": "Nhớ đổi kW → W (×10<sup>3</sup>). Với Động cơ, <i>I</i><sub>đm</sub> luôn có <i>η</i> ở mẫu."
    },
    {
      "id": "mdmc_2",
      "scbNum": 2,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 2",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 9,
      "title": "Máy phát DC 45 kW: Tính I<sub>đm</sub>, mô-men động cơ sơ cấp & M<sub>đm</sub>",
      "prompt": "Máy phát điện một chiều có công suất định mức <i>P</i><sub>đm</sub> = 45 kW; <i>U</i><sub>đm</sub> = 220 V; <i>n</i><sub>đm</sub> = 1385 v/phút; <i>η</i><sub>đm</sub> = 0,91. Tính:<br>a. Dòng điện định mức.<br>b. Mô-men của động cơ sơ cấp ở chế độ định mức.<br>c. Mô-men định mức.",
      "steps": [
        "<b>a. Dòng điện định mức (Máy phát ⇒ không chia <i>η</i>):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>220</span></span> ≈ <b>204,55 A</b></div>",
        "<b>b. Mô-men của động cơ sơ cấp (<i>P</i><sub>1</sub> = <i>P</i><sub>đm</sub>/<i>η</i><sub>đm</sub>):</b><div class=\"sol-eq\"><i>M</i><sub>sc</sub> = 9,55 · <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>n</i><sub>đm</sub>·<i>η</i><sub>đm</sub></span></span> = 9,55 · <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>1385 × 0,91</span></span> ≈ <b>340,98 N·m</b></div>",
        "<b>c. Mô-men định mức:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>45 × 10<sup>3</sup></span><span>1385</span></span> ≈ <b>310,29 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 204,55 A; &nbsp;b) <i>M</i><sub>sc</sub> ≈ 340,98 N·m; &nbsp;c) <i>M</i><sub>đm</sub> ≈ 310,29 N·m.",
      "tip": "Máy phát nhận cơ năng từ động cơ sơ cấp nên <i>M</i><sub>sc</sub> = <i>M</i><sub>đm</sub>/<i>η</i> &gt; <i>M</i><sub>đm</sub>."
    },
    {
      "id": "mdmc_3",
      "scbNum": 3,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 3",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "Động cơ DC kích từ song song 12 kW: Tính E<sub>ưđm</sub>, Φ<sub>đm</sub>, P<sub>đt</sub>, M<sub>đm</sub>",
      "prompt": "Một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 12 kW; <i>U</i><sub>đm</sub> = 250 V; điện trở kích từ <i>R</i><sub>t</sub> = 170 Ω; điện trở phần ứng <i>R</i><sub>ư</sub> = 0,25 Ω; <i>η</i> = 0,87; tốc độ định mức <i>n</i> = 1170 vòng/phút. Tổng số thanh dẫn <i>N</i> = 272, dây quấn xếp đơn <i>a</i> = 2. Tính s.đ.đ <i>E</i><sub>ưđm</sub>, từ thông <i>Φ</i><sub>đm</sub>, công suất điện từ <i>P</i><sub>đt</sub>, mô-men định mức <i>M</i><sub>đm</sub>.",
      "steps": [
        "<b>1. Dòng phần ứng (Động cơ // ⇒ trừ <i>I</i><sub>t</sub>):</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <span class=\"frac\"><span><i>P</i><sub>đm</sub></span><span><i>U</i><sub>đm</sub>·<i>η</i></span></span> − <span class=\"frac\"><span><i>U</i><sub>đm</sub></span><span><i>R</i><sub>t</sub></span></span> = <span class=\"frac\"><span>12000</span><span>250 × 0,87</span></span> − <span class=\"frac\"><span>250</span><span>170</span></span> ≈ <b>53,7 A</b></div>",
        "<b>2. Sức điện động định mức (Động cơ ⇒ dấu trừ):</b><div class=\"sol-eq\"><i>E</i><sub>ưđm</sub> = 250 − 53,7 × 0,25 ≈ <b>236,57 V</b></div>",
        "<b>3. Từ thông định mức (Xếp đơn ⇒ <i>p</i> = <i>a</i> = 2):</b><div class=\"sol-eq\"><i>Φ</i><sub>đm</sub> = <span class=\"frac\"><span>60<i>aE</i><sub>ưđm</sub></span><span><i>pNn</i></span></span> = <span class=\"frac\"><span>60 × 2 × 236,57</span><span>2 × 272 × 1170</span></span> ≈ <b>0,0446 Wb</b></div>",
        "<b>4. Công suất điện từ và mô-men định mức:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ưđm</sub>·<i>I</i><sub>ư</sub> ≈ <b>12704,48 W</b>; &nbsp; <i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>12000</span><span>1170</span></span> ≈ <b>97,95 N·m</b></div>"
      ],
      "answer": "<i>E</i><sub>ưđm</sub> ≈ 236,57 V; &nbsp;<i>Φ</i><sub>đm</sub> ≈ 0,0446 Wb; &nbsp;<i>P</i><sub>đt</sub> ≈ 12704,48 W; &nbsp;<i>M</i><sub>đm</sub> ≈ 97,95 N·m.",
      "tip": "Kiểm tra nhanh: Động cơ phải có <i>E</i><sub>ư</sub> &lt; <i>U</i><sub>đm</sub> và <i>P</i><sub>đt</sub> &gt; <i>P</i><sub>đm</sub>."
    },
    {
      "id": "mdmc_4",
      "scbNum": 4,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 4",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 9,
      "title": "Máy phát DC 85 kW: Tính I<sub>đm</sub>, mô-men động cơ sơ cấp & M<sub>đm</sub>",
      "prompt": "Máy phát điện một chiều có công suất định mức <i>P</i><sub>đm</sub> = 85 kW; <i>U</i><sub>đm</sub> = 230 V; <i>n</i><sub>đm</sub> = 1470 v/phút; <i>η</i><sub>đm</sub> = 0,895. Tính:<br>a. Dòng điện định mức.<br>b. Mô-men của động cơ sơ cấp ở chế độ định mức.<br>c. Mô-men định mức.",
      "steps": [
        "<b>a. Dòng điện định mức:</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>85 × 10<sup>3</sup></span><span>230</span></span> ≈ <b>369,57 A</b></div>",
        "<b>b. Mô-men động cơ sơ cấp:</b><div class=\"sol-eq\"><i>M</i><sub>sc</sub> = 9,55 · <span class=\"frac\"><span>85 × 10<sup>3</sup></span><span>1470 × 0,895</span></span> ≈ <b>617 N·m</b></div>",
        "<b>c. Mô-men định mức:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>85 × 10<sup>3</sup></span><span>1470</span></span> ≈ <b>552,21 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 369,57 A; &nbsp;b) <i>M</i><sub>sc</sub> ≈ 617 N·m; &nbsp;c) <i>M</i><sub>đm</sub> ≈ 552,21 N·m.",
      "tip": "Cùng dạng với Câu 2 — bấm máy kiểm tra <i>M</i><sub>đm</sub> / <i>M</i><sub>sc</sub> = 0,895 = <i>η</i><sub>đm</sub>!"
    },
    {
      "id": "mdmc_5",
      "scbNum": 5,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 5",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "Động cơ DC kích từ song song 96 kW: Tính M<sub>2</sub> và M<sub>đt</sub>",
      "prompt": "Một động cơ điện một chiều kích thích song song có số liệu sau: <i>P</i><sub>đm</sub> = 96 kW; <i>U</i><sub>đm</sub> = 440 V; <i>I</i><sub>đm</sub> = 255 A; <i>I</i><sub>t</sub> = 5 A; <i>n</i><sub>đm</sub> = 500 vg/ph; <i>R</i><sub>ư</sub> = 0,078 Ω.<br>Tính:<br>– Mô-men định mức ở đầu trục <i>M</i><sub>2</sub>.<br>– Mô-men điện từ lúc tải định mức <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>1. Mô-men định mức ở đầu trục <i>M</i><sub>2</sub>:</b><div class=\"sol-eq\"><i>M</i><sub>2</sub> = 9,55 · <span class=\"frac\"><span>96 × 10<sup>3</sup></span><span>500</span></span> = <b>1833,6 N·m</b></div>",
        "<b>2. Sức điện động và mô-men điện từ:</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = 255 − 5 = 250 A; &nbsp; <i>E</i><sub>ư</sub> = 440 − 250 × 0,078 = <b>420,5 V</b></div><div class=\"sol-eq\"><i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>420,5 × 250</span><span>500</span></span> ≈ <b>2007,89 N·m</b></div>"
      ],
      "answer": "<i>M</i><sub>2</sub> = 1833,6 N·m; &nbsp;<i>M</i><sub>đt</sub> ≈ 2007,89 N·m.",
      "tip": "Động cơ luôn có <i>M</i><sub>đt</sub> &gt; <i>M</i><sub>2</sub>."
    },
    {
      "id": "mdmc_6",
      "scbNum": 6,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 6",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "Máy phát DC kích từ song song 24 kW (sóng đơn): Tính E<sub>ư</sub>, Φ và M<sub>đt</sub>",
      "prompt": "Một máy phát điện một chiều kích từ song song có các số liệu sau: <i>P</i><sub>đm</sub> = 24 kW; <i>U</i><sub>đm</sub> = 230 V; <i>I</i><sub>đm</sub> = 104,5 A; <i>n</i> = 1300 vòng/ph; <i>I</i><sub>t</sub> = 1,5 A; <i>D</i><sub>ư</sub> = 294 mm; <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> = 19,4 V; 2<i>p</i> = 4, sóng đơn, <i>N</i> = 556. Tính:<br>a. <i>E</i><sub>ư</sub>, <i>Φ</i>.<br>b. Mô-men điện từ <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>a. Sức điện động <i>E</i><sub>ư</sub> và từ thông <i>Φ</i> (Máy phát ⇒ dấu cộng; sóng đơn ⇒ <i>a</i> = 1):</b><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> = 230 + 19,4 = <b>249,4 V</b></div><div class=\"sol-eq\"><i>Φ</i> = <span class=\"frac\"><span>60<i>aE</i><sub>ư</sub></span><span><i>pNn</i></span></span> = <span class=\"frac\"><span>60 × 1 × 249,4</span><span>2 × 556 × 1300</span></span> ≈ <b>0,0104 Wb</b></div>",
        "<b>b. Dòng phần ứng và mô-men điện từ:</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub> = 104,5 + 1,5 = <b>106 A</b></div><div class=\"sol-eq\"><i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span><i>E</i><sub>ư</sub><i>I</i><sub>ư</sub></span><span><i>n</i></span></span> = 9,55 · <span class=\"frac\"><span>249,4 × 106</span><span>1300</span></span> ≈ <b>194,21 N·m</b></div>"
      ],
      "answer": "a) <i>E</i><sub>ư</sub> = 249,4 V; <i>Φ</i> ≈ 0,0104 Wb; &nbsp;b) <i>M</i><sub>đt</sub> ≈ 194,21 N·m.",
      "tip": "Cẩn thận <b>sóng đơn ⇒ <i>a</i> = 1</b>! Dữ kiện <i>D</i><sub>ư</sub> = 294 mm là dữ kiện thừa."
    },
    {
      "id": "mdmc_7",
      "scbNum": 7,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "Máy phát DC kích từ song song 10 kW: Tính E<sub>ư</sub>, Φ, P<sub>đt</sub>, M<sub>đt</sub>",
      "prompt": "Một máy phát điện một chiều kích thích song song có <i>P</i><sub>đm</sub> = 10 kW; <i>U</i><sub>đm</sub> = 110 V; <i>R</i><sub>kt//</sub> = 6,5 Ω; <i>R</i><sub>ư</sub> = 0,1 Ω. Dây quấn xếp đơn, 2<i>p</i> = 4, <i>N</i> = 300, <i>n</i><sub>đm</sub> = 1500 v/phút. Tính <i>E</i><sub>ư</sub>, <i>Φ</i>, <i>P</i><sub>đt</sub>, <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>1. Dòng phần ứng (Máy phát //):</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <span class=\"frac\"><span>10000</span><span>110</span></span> + <span class=\"frac\"><span>110</span><span>6,5</span></span> ≈ <b>107,83 A</b></div>",
        "<b>2. Sức điện động và từ thông (Xếp đơn ⇒ <i>a</i> = <i>p</i> = 2):</b><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = 110 + 107,83 × 0,1 ≈ <b>120,78 V</b>; &nbsp; <i>Φ</i> = <span class=\"frac\"><span>60 × 2 × 120,78</span><span>2 × 300 × 1500</span></span> ≈ <b>0,0161 Wb</b></div>",
        "<b>3. Công suất điện từ và mô-men điện từ:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = 120,78 × 107,83 ≈ <b>13024,32 W</b>; &nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>13024,32</span><span>1500</span></span> ≈ <b>82,92 N·m</b></div>"
      ],
      "answer": "<i>E</i><sub>ư</sub> ≈ 120,78 V; &nbsp;<i>Φ</i> ≈ 0,0161 Wb; &nbsp;<i>P</i><sub>đt</sub> ≈ 13024,32 W; &nbsp;<i>M</i><sub>đt</sub> ≈ 82,92 N·m.",
      "tip": "Máy phát (+): <i>I</i><sub>ư</sub> = <i>I</i><sub>đm</sub> + <i>I</i><sub>t</sub> và <i>E</i><sub>ư</sub> = <i>U</i><sub>đm</sub> + <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub>."
    },
    {
      "id": "mdmc_8",
      "scbNum": 8,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 8",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "Phản ứng phần ứng MFĐ DC: Tính F<sub>ư</sub> trên đường TTHH & khi dịch 1 phiến góp",
      "prompt": "Một máy phát điện một chiều có <i>P</i><sub>đm</sub> = 13,3 kW; <i>U</i><sub>đm</sub> = 230 V; <i>I</i><sub>ưđm</sub> = 58 A; <i>D</i><sub>ư</sub> = 24,5 cm; 2<i>p</i> = 4; <i>N</i> = 834. Tính sức từ động phản ứng phần ứng khi chổi than nằm trên đường trung tính hình học (T2H2) và khi xê dịch chổi than đi 1 phiến góp, cho biết số phiến góp <i>G</i> = 139, dây quấn xếp đơn.",
      "steps": [
        "<b>1. Bước cực <i>τ</i>, tải đường <i>A</i> và biên độ s.t.đ phản ứng phần ứng <i>F</i><sub>ưmax</sub> (Xếp đơn ⇒ <i>a</i> = <i>p</i> = 2):</b><div class=\"sol-eq\"><i>τ</i> = <span class=\"frac\"><span>π<i>D</i><sub>ư</sub></span><span>2<i>p</i></span></span> = <span class=\"frac\"><span>π × 24,5</span><span>4</span></span> ≈ 19,24 cm; &nbsp; <i>A</i> = <span class=\"frac\"><span><i>I</i><sub>ưđm</sub>·<i>N</i></span><span>2<i>a</i>·π<i>D</i><sub>ư</sub></span></span> = <span class=\"frac\"><span>58 × 834</span><span>4 × π × 24,5</span></span> ≈ 157,12 A/cm</div><div class=\"sol-eq\"><i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span><i>A</i>·<i>τ</i></span><span>2</span></span> = <span class=\"frac\"><span><i>I</i><sub>ưđm</sub>·<i>N</i></span><span>8<i>ap</i></span></span> = <span class=\"frac\"><span>58 × 834</span><span>8 × 2 × 2</span></span> = <b>1511,62 A</b></div>",
        "<b>2. Khi chổi than nằm trên đường trung tính hình học (<i>β</i> = 0):</b><div class=\"sol-eq\"><i>F</i><sub>ưd</sub> = <b>0</b>; &nbsp; <i>F</i><sub>ưq</sub> = <i>F</i><sub>ưmax</sub> = <b>1511,62 A</b></div>",
        "<b>3. Khi xê dịch chổi than đi 1 phiến góp (<i>β</i> = π<i>D</i><sub>ư</sub>/<i>G</i> ⇒ 2<i>β</i>/<i>τ</i> = 4<i>p</i>/<i>G</i> = 8/139):</b><div class=\"sol-eq\"><i>F</i><sub>ưd</sub> = <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span>·<i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span>8</span><span>139</span></span> × 1511,62 ≈ <b>87 A</b></div><div class=\"sol-eq\"><i>F</i><sub>ưq</sub> = (1 − <span class=\"frac\"><span>2<i>β</i></span><span><i>τ</i></span></span>)·<i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span>131</span><span>139</span></span> × 1511,62 ≈ <b>1424,62 A</b></div>"
      ],
      "answer": "Trên TTHH: <i>F</i><sub>ưq</sub> = 1511,62 A, <i>F</i><sub>ưd</sub> = 0; &nbsp;Dịch 1 phiến góp: <i>F</i><sub>ưd</sub> ≈ 87 A, <i>F</i><sub>ưq</sub> ≈ 1424,62 A.",
      "tip": "Mẹo rút gọn cực hay: <i>F</i><sub>ưmax</sub> = <i>I</i><sub>ư</sub><i>N</i>/(8<i>ap</i>) và khi dịch <i>k</i> phiến góp thì 2<i>β</i>/<i>τ</i> = 4<i>pk</i>/<i>G</i>!"
    },
    {
      "id": "mdmc_9",
      "scbNum": 9,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 9",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "Động cơ DC 95 kW: Tính M<sub>đt</sub> và trị số dòng điện để η cực đại",
      "prompt": "Cho một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 95 kW; <i>U</i><sub>đm</sub> = 220 V; <i>I</i><sub>đm</sub> = 470 A; <i>I</i><sub>tđm</sub> = 4,25 A; <i>R</i><sub>ư</sub> = 0,0125 Ω; <i>n</i><sub>đm</sub> = 500 v/ph. Hãy xác định:<br>a. Mô-men điện từ của động cơ.<br>b. Trị số dòng điện để hiệu suất đạt cực đại.",
      "steps": [
        "<b>a. Công suất điện từ và mô-men điện từ:</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = 470 − 4,25 = 465,75 A; &nbsp; <i>E</i><sub>ư</sub> = 220 − 465,75 × 0,0125 ≈ 214,18 V</div><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>E</i><sub>ư</sub><i>I</i><sub>ư</sub> ≈ 99753,46 W &nbsp;⇒&nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>99753,46</span><span>500</span></span> ≈ <b>1905,29 N·m</b></div>",
        "<b>b. Dòng điện để hiệu suất đạt cực đại (<i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> = Δ<i>P</i><sub>không đổi</sub>):</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = 220 × 470 = 103400 W; &nbsp; Δ<i>P</i><sub>Cu.ư</sub> = 465,75<sup>2</sup> × 0,0125 ≈ 2711,54 W</div><div class=\"sol-eq\">Δ<i>P</i><sub>cđ</sub> = (<i>P</i><sub>1</sub> − <i>P</i><sub>đm</sub>) − Δ<i>P</i><sub>Cu.ư</sub> ≈ 5688,46 W</div><div class=\"sol-eq\"><i>I</i><sub>ư(ηmax)</sub> = √<span class=\"frac\"><span>5688,46</span><span>0,0125</span></span> ≈ 674,59 A &nbsp;⇒&nbsp; <i>I</i><sub>ηmax</sub> = <i>I</i><sub>ư(ηmax)</sub> + <i>I</i><sub>tđm</sub> ≈ <b>678,84 A</b></div>"
      ],
      "answer": "a) <i>M</i><sub>đt</sub> ≈ 1905,29 N·m; &nbsp;b) <i>I</i><sub>ηmax</sub> ≈ 678,84 A.",
      "tip": "<b>Đính chính SCB K23:</b> File SCB câu 9b đặt <i>η</i> = 1 rồi tính <i>I</i> = 431,82 A là <b>sai vật lý</b>. Điều kiện đúng của <i>η</i><sub>max</sub> là tổn hao biến đổi bằng tổn hao không đổi (<i>I</i><sub>ư</sub><sup>2</sup><i>R</i><sub>ư</sub> = Δ<i>P</i><sub>cđ</sub>)."
    },
    {
      "id": "mdmc_10",
      "scbNum": 10,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 10",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "Máy phát DC 4 cực 25 kW có ΔU<sub>tx</sub> = 2 V: Tính Φ và M<sub>đt</sub>",
      "prompt": "Một máy phát điện một chiều 4 cực, kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 25 kW; <i>U</i><sub>đm</sub> = 115 V; <i>n</i><sub>đm</sub> = 1300 vòng/phút; <i>N</i> = 300, <i>a</i> = 2; <i>r</i><sub>t</sub> = 12,5 Ω; <i>r</i><sub>ư</sub> = 0,0238 Ω; điện áp rơi trên chổi than là Δ<i>U</i><sub>tx</sub> = 2 V. Tính từ thông trên mỗi cực từ và mô-men điện từ.",
      "steps": [
        "<b>1. Dòng phần ứng và sức điện động (nhớ cộng Δ<i>U</i><sub>tx</sub> = 2 V):</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <span class=\"frac\"><span>25000</span><span>115</span></span> + <span class=\"frac\"><span>115</span><span>12,5</span></span> ≈ <b>226,59 A</b></div><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = 115 + 226,59 × 0,0238 + 2 ≈ <b>122,39 V</b></div>",
        "<b>2. Từ thông mỗi cực từ và mô-men điện từ (2<i>p</i> = 4 ⇒ <i>p</i> = 2):</b><div class=\"sol-eq\"><i>Φ</i> = <span class=\"frac\"><span>60 × 2 × 122,39</span><span>2 × 300 × 1300</span></span> ≈ <b>0,0188 Wb</b>; &nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>122,39 × 226,59</span><span>1300</span></span> ≈ <b>203,73 N·m</b></div>"
      ],
      "answer": "<i>Φ</i> ≈ 0,0188 Wb; &nbsp;<i>M</i><sub>đt</sub> ≈ 203,73 N·m.",
      "tip": "Điện áp rơi trên cặp chổi than đã cho tổng là 2 V nên cộng thẳng +2 V vào <i>E</i><sub>ư</sub>."
    },
    {
      "id": "mdmc_11",
      "scbNum": 11,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "Động cơ DC 45 kW: Tính η, ΔP<sub>Cu</sub> và điện trở phụ R<sub>f</sub> khi giảm Φ 25%",
      "prompt": "Cho một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 45 kW; <i>U</i><sub>đm</sub> = 220 V; <i>I</i><sub>đm</sub> = 223 A; <i>I</i><sub>tđm</sub> = 3,25 A; <i>R</i><sub>ư</sub> = 0,02 Ω; <i>n</i><sub>đm</sub> = 1350 v/ph. Hãy xác định:<br>a. Hiệu suất của động cơ.<br>b. Tổn hao đồng trong máy.<br>c. Điện trở <i>R</i><sub>f</sub> cần thiết để động cơ quay với <i>n</i> = <i>n</i><sub>đm</sub>, <i>I</i><sub>ư</sub>' = 0,85<i>I</i><sub>ưđm</sub> và từ thông giảm đi 25%.",
      "steps": [
        "<b>a. Hiệu suất động cơ:</b><div class=\"sol-eq\"><i>η</i> = <span class=\"frac\"><span>45000</span><span>220 × 223</span></span> × 100% ≈ <b>91,72%</b></div>",
        "<b>b. Tổn hao đồng trong máy (phần ứng + kích từ):</b><div class=\"sol-eq\"><i>I</i><sub>ưđm</sub> = 223 − 3,25 = 219,75 A; &nbsp; <i>E</i><sub>ưđm</sub> = 220 − 219,75 × 0,02 = 215,6 V</div><div class=\"sol-eq\">Δ<i>P</i><sub>Cu</sub> = 219,75<sup>2</sup> × 0,02 + 220 × 3,25 ≈ <b>1680,8 W</b></div>",
        "<b>c. Tìm <i>R</i><sub>f</sub> (<i>n</i> = <i>n</i><sub>đm</sub>, <i>Φ</i>' = 0,75<i>Φ</i>, <i>I</i><sub>ư</sub>' = 0,85<i>I</i><sub>ưđm</sub>):</b><div class=\"sol-eq\"><span class=\"frac\"><span><i>E</i><sub>ư</sub>'</span><span>0,75<i>Φ</i></span></span> = <span class=\"frac\"><span><i>E</i><sub>ưđm</sub></span><span><i>Φ</i></span></span> ⇒ <i>E</i><sub>ư</sub>' = 0,75 × 215,6 ≈ 161,7 V</div><div class=\"sol-eq\"><i>R</i><sub>f</sub> = <span class=\"frac\"><span>220 − 161,7</span><span>0,85 × 219,75</span></span> − 0,02 ≈ <b>0,292 Ω</b></div>"
      ],
      "answer": "a) <i>η</i> ≈ 91,72%; &nbsp;b) Δ<i>P</i><sub>Cu</sub> ≈ 1680,8 W; &nbsp;c) <i>R</i><sub>f</sub> ≈ 0,292 Ω.",
      "tip": "Lập tỉ số tốc độ <i>n</i>/<i>n</i><sub>đm</sub> = 1 giúp triệt tiêu ngay hằng số <i>C</i><sub>E</sub>."
    },
    {
      "id": "mdmc_12",
      "scbNum": 12,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 12",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "Động cơ DC 95 kW: Tính η, ΣΔP, ΔP₀, I₀ và M<sub>đm</sub>",
      "prompt": "Cho một động cơ điện một chiều kích thích song song có các số liệu sau: <i>P</i><sub>đm</sub> = 95 kW; <i>U</i><sub>đm</sub> = 220 V; <i>I</i><sub>đm</sub> = 470 A; <i>I</i><sub>tđm</sub> = 4,25 A; <i>R</i><sub>ư</sub> = 0,0125 Ω; <i>n</i><sub>đm</sub> = 500 v/ph. Hãy xác định:<br>a. Hiệu suất của động cơ.<br>b. Tổng tổn hao trong máy, tổn hao không tải và dòng điện không tải.<br>c. Mô-men định mức của động cơ.",
      "steps": [
        "<b>a. Hiệu suất động cơ:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = 220 × 470 = 103400 W ⇒ <i>η</i> = <span class=\"frac\"><span>95000</span><span>103400</span></span> × 100% ≈ <b>91,88%</b></div>",
        "<b>b. Tổng tổn hao, tổn hao không tải Δ<i>P</i><sub>0</sub> và dòng không tải <i>I</i><sub>0</sub>:</b><div class=\"sol-eq\">ΣΔ<i>P</i> = 103400 − 95000 = <b>8400 W</b>; &nbsp; Δ<i>P</i><sub>Cu</sub> = 465,75<sup>2</sup> × 0,0125 + 220 × 4,25 ≈ 3646,54 W</div><div class=\"sol-eq\">Δ<i>P</i><sub>0</sub> = ΣΔ<i>P</i> − Δ<i>P</i><sub>Cu</sub> ≈ <b>4753,46 W</b>; &nbsp; <i>I</i><sub>0</sub> ≈ <span class=\"frac\"><span>4753,46 + 935</span><span>220</span></span> ≈ <b>25,86 A</b></div>",
        "<b>c. Mô-men định mức:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>95000</span><span>500</span></span> = <b>1814,5 N·m</b></div>"
      ],
      "answer": "a) <i>η</i> ≈ 91,88%; &nbsp;b) ΣΔ<i>P</i> = 8400 W, Δ<i>P</i><sub>0</sub> ≈ 4753,46 W, <i>I</i><sub>0</sub> ≈ 25,86 A; &nbsp;c) <i>M</i><sub>đm</sub> = 1814,5 N·m.",
      "tip": "Tổn hao không tải Δ<i>P</i><sub>0</sub> gồm tổn hao sắt, cơ và phụ = ΣΔ<i>P</i> − Δ<i>P</i><sub>Cu</sub>."
    },
    {
      "id": "mdmc_13",
      "scbNum": 13,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 13",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "Động cơ DC kích từ hỗn hợp (sóng đơn): Tính E<sub>ư</sub>, Φ, P<sub>đt</sub>, M<sub>đt</sub>",
      "prompt": "Một động cơ điện một chiều kích thích hỗn hợp có <i>U</i><sub>đm</sub> = 230 V; <i>I</i><sub>đm</sub> = 94 A; <i>R</i><sub>kt//</sub> = 338 Ω; <i>R</i><sub>ư</sub> + <i>R</i><sub>tnt</sub> = 0,17 Ω. Dây quấn sóng đơn, 2<i>p</i> = 4, <i>N</i> = 372, <i>n</i><sub>đm</sub> = 1100 v/phút. Tính <i>E</i><sub>ư</sub>, <i>Φ</i>, <i>P</i><sub>đt</sub>, <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>1. Dòng phần ứng và sức điện động:</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = 94 − <span class=\"frac\"><span>230</span><span>338</span></span> ≈ <b>93,32 A</b>; &nbsp; <i>E</i><sub>ư</sub> = 230 − 93,32 × 0,17 ≈ <b>214,14 V</b></div>",
        "<b>2. Từ thông, công suất điện từ và mô-men điện từ (Sóng đơn ⇒ <i>a</i> = 1):</b><div class=\"sol-eq\"><i>Φ</i> = <span class=\"frac\"><span>60 × 1 × 214,14</span><span>2 × 372 × 1100</span></span> ≈ <b>0,0157 Wb</b></div><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = 214,14 × 93,32 ≈ <b>19983,04 W</b>; &nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>19983,04</span><span>1100</span></span> ≈ <b>173,49 N·m</b></div>"
      ],
      "answer": "<i>E</i><sub>ư</sub> ≈ 214,14 V; &nbsp;<i>Φ</i> ≈ 0,0157 Wb; &nbsp;<i>P</i><sub>đt</sub> ≈ 19983,04 W; &nbsp;<i>M</i><sub>đt</sub> ≈ 173,49 N·m.",
      "tip": "Cẩn thận <b>sóng đơn ⇒ <i>a</i> = 1</b> và cộng gộp <i>R</i><sub>ư</sub> + <i>R</i><sub>tnt</sub> = 0,17 Ω."
    },
    {
      "id": "mdmc_14",
      "scbNum": 14,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 14",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "Động cơ DC 550 kW (xếp phức m = 2): Tính F<sub>ưq</sub>, Φ và F<sub>ưd</sub>, F<sub>ưq</sub> khi dịch 10° điện",
      "prompt": "Một động cơ điện một chiều kích từ song song có các số liệu sau: <i>P</i><sub>đm</sub> = 550 kW; <i>U</i><sub>đm</sub> = 600 V; <i>I</i><sub>đm</sub> = 1000 A; <i>p</i> = 3; <i>n</i><sub>đm</sub> = 500 vòng/ph; <i>I</i><sub>t</sub> = 19 A; <i>A</i> = 270 A/cm; <i>D</i><sub>ư</sub> = 92 cm; dây quấn xếp phức với <i>m</i> = 2; điện áp giáng trên phần ứng <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> = 40 V. Tính:<br>a. <i>F</i><sub>ưq</sub> khi chổi điện nằm trên đường trung tính hình học.<br>b. Từ thông <i>Φ</i> của máy.<br>c. <i>F</i><sub>ưd</sub>, <i>F</i><sub>ưq</sub> khi xê dịch chổi điện 10° góc độ điện khỏi đường trung tính hình học.",
      "steps": [
        "<b>a. Sức từ động ngang trục trên đường trung tính hình học:</b><div class=\"sol-eq\"><i>τ</i> = <span class=\"frac\"><span>π<i>D</i><sub>ư</sub></span><span>2<i>p</i></span></span> = <span class=\"frac\"><span>π × 92</span><span>6</span></span> ≈ 48,17 cm &nbsp;⇒&nbsp; <i>F</i><sub>ưq</sub> = <i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span><i>A</i>·<i>τ</i></span><span>2</span></span> = <span class=\"frac\"><span>270 × 48,17</span><span>2</span></span> ≈ <b>6503,1 A</b></div>",
        "<b>b. Từ thông <i>Φ</i> (Xếp phức ⇒ <i>a</i> = <i>m</i>·<i>p</i> = 6; Động cơ ⇒ <i>E</i><sub>ư</sub> = <i>U</i> − <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub>):</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = 1000 − 19 = 981 A; &nbsp; <i>E</i><sub>ư</sub> = 600 − 40 = 560 V</div><div class=\"sol-eq\">Từ <i>A</i> = <span class=\"frac\"><span><i>I</i><sub>ư</sub><i>N</i></span><span>2<i>a</i>π<i>D</i><sub>ư</sub></span></span> ⇒ <i>N</i> = <span class=\"frac\"><span>270 × 12 × π × 92</span><span>981</span></span> ≈ 954,6 thanh dẫn</div><div class=\"sol-eq\"><i>Φ</i> = <span class=\"frac\"><span>60<i>aE</i><sub>ư</sub></span><span><i>pNn</i><sub>đm</sub></span></span> = <span class=\"frac\"><span>60 × 6 × 560</span><span>3 × 954,6 × 500</span></span> ≈ <b>0,1408 Wb</b></div>",
        "<b>c. Khi xê dịch chổi điện <i>α</i><sub>đ</sub> = 10° điện (ứng với 2<i>β</i>/<i>τ</i> = 2×10°/180° = 1/9):</b><div class=\"sol-eq\"><i>F</i><sub>ưd</sub> = <span class=\"frac\"><span>2 × 10°</span><span>180°</span></span>·<i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span>1</span><span>9</span></span> × 6503,1 ≈ <b>722,57 A</b></div><div class=\"sol-eq\"><i>F</i><sub>ưq</sub> = (1 − <span class=\"frac\"><span>1</span><span>9</span></span>)·<i>F</i><sub>ưmax</sub> = <span class=\"frac\"><span>8</span><span>9</span></span> × 6503,1 ≈ <b>5780,53 A</b></div>"
      ],
      "answer": "a) <i>F</i><sub>ưq</sub> ≈ 6503,1 A; &nbsp;b) <i>Φ</i> ≈ 0,1408 Wb; &nbsp;c) <i>F</i><sub>ưd</sub> ≈ 722,57 A, <i>F</i><sub>ưq</sub> ≈ 5780,53 A.",
      "tip": "Nhớ đổi góc dịch chổi than <i>α</i><sub>đ</sub> sang tỉ lệ bước cực: 1 bước cực <i>τ</i> = 180° điện ⇒ 2<i>β</i>/<i>τ</i> = 2<i>α</i><sub>đ</sub>/180°!"
    },
    {
      "id": "mdmc_15",
      "scbNum": 15,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 15",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "Máy phát DC kích từ song song (sóng đơn): Tính E<sub>ư</sub>, Φ và M<sub>đt</sub>",
      "prompt": "Một máy phát điện một chiều kích từ song song có các số liệu sau: <i>P</i><sub>đm</sub> = 2,4 kW; <i>U</i><sub>đm</sub> = 230 V; <i>I</i><sub>đm</sub> = 52,25 A; <i>n</i> = 1300 vòng/ph; <i>I</i><sub>t</sub> = 1,5 A; <i>D</i><sub>ư</sub> = 294 mm; <i>I</i><sub>ư</sub><i>R</i><sub>ư</sub> = 9,4 V; 2<i>p</i> = 4, sóng đơn, <i>N</i> = 500. Tính:<br>a. <i>E</i><sub>ư</sub>, <i>Φ</i>.<br>b. Mô-men điện từ <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>a. Sức điện động <i>E</i><sub>ư</sub> và từ thông <i>Φ</i> (Sóng đơn ⇒ <i>a</i> = 1):</b><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = 230 + 9,4 = <b>239,4 V</b>; &nbsp; <i>Φ</i> = <span class=\"frac\"><span>60 × 1 × 239,4</span><span>2 × 500 × 1300</span></span> ≈ <b>0,011 Wb</b></div>",
        "<b>b. Dòng phần ứng và mô-men điện từ:</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = 52,25 + 1,5 = <b>53,75 A</b>; &nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>239,4 × 53,75</span><span>1300</span></span> ≈ <b>94,53 N·m</b></div>"
      ],
      "answer": "a) <i>E</i><sub>ư</sub> = 239,4 V; <i>Φ</i> ≈ 0,011 Wb; &nbsp;b) <i>M</i><sub>đt</sub> ≈ 94,53 N·m.",
      "tip": "Lưu ý: đề SCB ghi <i>P</i><sub>đm</sub> = 2,4 kW (lỗi gõ của 12 kW vì 230×52,25 ≈ 12 kW), ta dùng trực tiếp <i>I</i><sub>đm</sub> = 52,25 A như Câu 6."
    },
    {
      "id": "mdmc_16",
      "scbNum": 16,
      "part": "mdmc",
      "partLabel": "Phần 2 · Máy điện một chiều",
      "src": "SCB K23 · Phần 2 · Câu 16",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "Máy phát DC kích từ song song 5 kW: Tính E<sub>ư</sub>, Φ, P<sub>đt</sub>, M<sub>đt</sub>",
      "prompt": "Một máy phát điện một chiều kích thích song song có <i>P</i><sub>đm</sub> = 5 kW; <i>U</i><sub>đm</sub> = 220 V; <i>R</i><sub>kt//</sub> = 6,5 Ω; <i>R</i><sub>ư</sub> = 0,2 Ω. Dây quấn xếp đơn, 2<i>p</i> = 4, <i>N</i> = 300, <i>n</i><sub>đm</sub> = 1500 v/phút. Tính <i>E</i><sub>ư</sub>, <i>Φ</i>, <i>P</i><sub>đt</sub>, <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>1. Dòng phần ứng (Máy phát //):</b><div class=\"sol-eq\"><i>I</i><sub>ư</sub> = <span class=\"frac\"><span>5000</span><span>220</span></span> + <span class=\"frac\"><span>220</span><span>6,5</span></span> ≈ 22,73 + 33,85 = <b>56,57 A</b></div>",
        "<b>2. Sức điện động và từ thông (Xếp đơn ⇒ <i>a</i> = <i>p</i> = 2):</b><div class=\"sol-eq\"><i>E</i><sub>ư</sub> = 220 + 56,57 × 0,2 ≈ <b>231,31 V</b>; &nbsp; <i>Φ</i> = <span class=\"frac\"><span>60 × 2 × 231,31</span><span>2 × 300 × 1500</span></span> ≈ <b>0,0308 Wb</b></div>",
        "<b>3. Công suất điện từ và mô-men điện từ:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> ≈ <b>13086,26 W</b>; &nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>13086,26</span><span>1500</span></span> ≈ <b>83,32 N·m</b></div>"
      ],
      "answer": "<i>E</i><sub>ư</sub> ≈ 231,31 V; &nbsp;<i>Φ</i> ≈ 0,0308 Wb; &nbsp;<i>P</i><sub>đt</sub> ≈ 13086,26 W; &nbsp;<i>M</i><sub>đt</sub> ≈ 83,32 N·m.",
      "tip": "Cùng form chuẩn Câu 7 (đừng ngại khi thấy <i>I</i><sub>t</sub> ≈ 33,85 A lớn do đề cho <i>R</i><sub>kt//</sub> = 6,5 Ω theo đúng số liệu SCB)."
    },
    {
      "id": "mba_1",
      "scbNum": 1,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 1",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "MBA 3 pha 5600 kVA: Tính ΔU% và hiệu suất η định mức",
      "prompt": "Một máy biến áp 3 pha có các số liệu sau: <i>S</i><sub>đm</sub> = 5600 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 35000/6600 V; <i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = 92,5/490 A; <i>P</i><sub>0</sub> = 18,5 kW; <i>I</i><sub>0</sub> = 4,5%<i>I</i><sub>1</sub>; <i>u</i><sub>n</sub>% = 7,5%; <i>P</i><sub>n</sub> = 57 kW; <i>f</i> = 50 Hz; Y/Δ-11; cos<i>φ</i><sub>2</sub> = 0,8. Hãy tính:<br>a. Độ thay đổi điện áp Δ<i>U</i>% khi tải định mức (<i>β</i> = 1).<br>b. Hiệu suất định mức của máy biến áp.",
      "steps": [
        "<b>a. Thành phần ngắn mạch và Δ<i>U</i>% khi <i>β</i> = 1 (cos<i>φ</i><sub>2</sub> = 0,8 ⇒ sin<i>φ</i><sub>2</sub> = 0,6):</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>57</span><span>5600</span></span> × 100% ≈ <b>1,018%</b>; &nbsp; <i>u</i><sub>nx</sub>% = √(7,5<sup>2</sup> − 1,018<sup>2</sup>) ≈ <b>7,431%</b></div><div class=\"sol-eq\">Δ<i>U</i>% = 1 × (1,018 × 0,8 + 7,431 × 0,6) ≈ <b>5,273%</b></div>",
        "<b>b. Hiệu suất định mức (<i>β</i> = 1):</b><div class=\"sol-eq\"><i>η</i>% = (1 − <span class=\"frac\"><span>18,5 + 57</span><span>5600 × 0,8 + 18,5 + 57</span></span>) × 100% ≈ <b>98,34%</b></div>"
      ],
      "answer": "a) Δ<i>U</i>% ≈ 5,273%; &nbsp;b) <i>η</i> ≈ 98,34%.",
      "tip": "Lưu ý file SCB gốc gõ nhầm đơn vị <i>P</i><sub>0</sub> = 18,5 kVA (đúng là kW) và 66000 V (đúng là 6600 V như Câu 10)."
    },
    {
      "id": "mba_2",
      "scbNum": 2,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 2",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "3 MBA làm việc song song (100 – 180 – 240 kVA): Phân bố tải & Tải cực đại",
      "prompt": "Cho 3 máy biến áp làm việc song song có các số liệu sau: <i>S</i><sub>đmI</sub> = 100 kVA, <i>S</i><sub>đmII</sub> = 180 kVA, <i>S</i><sub>đmIII</sub> = 240 kVA; <i>u</i><sub>nI</sub>% = 7%, <i>u</i><sub>nII</sub>% = 6,6%, <i>u</i><sub>nIII</sub>% = 6%; cùng tổ nối dây Y/Δ-11, cùng điện áp định mức sơ cấp và thứ cấp. Tính:<br>a. Tải của mỗi máy biến áp khi tải chung là 450 kVA.<br>b. Tải lớn nhất cung cấp cho hộ dùng điện với điều kiện không một máy biến áp nào bị quá tải.",
      "steps": [
        "<b>a. Hệ số tổng <i>a</i> và tải từng máy khi <i>S</i> = 450 kVA:</b><div class=\"sol-eq\"><i>a</i> = <span class=\"frac\"><span>100</span><span>7</span></span> + <span class=\"frac\"><span>180</span><span>6,6</span></span> + <span class=\"frac\"><span>240</span><span>6</span></span> ≈ <b>81,56</b></div><div class=\"sol-eq\"><i>S</i><sub>I</sub> = <span class=\"frac\"><span>450</span><span>7 × 81,56</span></span> × 100 ≈ <b>78,82 kVA</b>; &nbsp; <i>S</i><sub>II</sub> ≈ <b>150,48 kVA</b>; &nbsp; <i>S</i><sub>III</sub> ≈ <b>220,7 kVA</b></div>",
        "<b>b. Tải lớn nhất không quá tải (Máy III có <i>u</i><sub>nIII</sub>% = 6% nhỏ nhất ⇒ đầy tải trước):</b><div class=\"sol-eq\"><i>S</i><sub>max</sub> = <i>a</i> · <i>u</i><sub>nIII</sub>% = 81,56 × 6 ≈ <b>489,35 kVA</b></div>"
      ],
      "answer": "a) <i>S</i><sub>I</sub> ≈ 78,82 kVA; <i>S</i><sub>II</sub> ≈ 150,48 kVA; <i>S</i><sub>III</sub> ≈ 220,7 kVA; &nbsp;b) <i>S</i><sub>max</sub> ≈ 489,35 kVA.",
      "tip": "Máy có <i>u</i><sub>n</sub>% NHỎ nhất luôn bị quá tải đầu tiên!"
    },
    {
      "id": "mba_3",
      "scbNum": 3,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 3",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "MBA 3 pha 160 kVA: Tính hiệu suất η ở β = 0,75 và ΔU% ở đầy tải",
      "prompt": "Một máy biến áp 3 pha có các số liệu sau: <i>S</i><sub>đm</sub> = 160 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 15000/400 V; <i>P</i><sub>0</sub> = 460 W; <i>u</i><sub>n</sub>% = 4%; <i>P</i><sub>n</sub> = 2350 W; <i>f</i> = 50 Hz; Y/Y-12; cos<i>φ</i><sub>2</sub> = 0,8. Hãy tính:<br>a. Hiệu suất của máy biến áp khi <i>β</i> = 0,75.<br>b. Độ thay đổi điện áp Δ<i>U</i>% khi tải định mức (<i>β</i> = 1).",
      "steps": [
        "<b>a. Hiệu suất khi <i>β</i> = 0,75:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = 0,75 × 160 × 10<sup>3</sup> × 0,8 = 96000 W; &nbsp; Δ<i>P</i> = 460 + 0,75<sup>2</sup> × 2350 = 1781,88 W</div><div class=\"sol-eq\"><i>η</i>% = <span class=\"frac\"><span>96000</span><span>96000 + 1781,88</span></span> × 100% ≈ <b>98,18%</b></div>",
        "<b>b. Độ thay đổi điện áp khi <i>β</i> = 1:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>2350</span><span>10 × 160</span></span> ≈ 1,47%; &nbsp; <i>u</i><sub>nx</sub>% = √(4<sup>2</sup> − 1,47<sup>2</sup>) ≈ 3,72%</div><div class=\"sol-eq\">Δ<i>U</i>% = 1 × (1,47 × 0,8 + 3,72 × 0,6) ≈ <b>3,407%</b></div>"
      ],
      "answer": "a) <i>η</i> ≈ 98,18%; &nbsp;b) Δ<i>U</i>% ≈ 3,407%.",
      "tip": "Công thức siêu nhanh: <i>u</i><sub>nr</sub>% = <i>P</i><sub>n</sub>(W) / (10 · <i>S</i><sub>đm</sub>(kVA))."
    },
    {
      "id": "mba_4",
      "scbNum": 4,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 4",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "3 MBA song song (1000 – 1800 – 2400 kVA): Phân bố tải & Quá tải 20%",
      "prompt": "Cho ba máy biến áp làm việc song song với các số liệu:<div class=\"essay-tbl-wrap\"><table class=\"essay-data-tbl\"><thead><tr><th>Máy</th><th><i>S</i><sub>đm</sub> (kVA)</th><th><i>U</i><sub>1đm</sub> (kV)</th><th><i>U</i><sub>2đm</sub> (kV)</th><th><i>u</i><sub>ni</sub>%</th><th>Tổ nối dây</th></tr></thead><tbody><tr><td>I</td><td>1000</td><td>35</td><td>6,3</td><td>6,25</td><td>Y/Δ-11</td></tr><tr><td>II</td><td>1800</td><td>35</td><td>6,3</td><td>6,6</td><td>Y/Δ-11</td></tr><tr><td>III</td><td>2400</td><td>35</td><td>6,3</td><td>7</td><td>Y/Δ-11</td></tr></tbody></table></div>Tính:<br>a. Tải của máy biến áp khi tải chung là 4500 kVA.<br>b. Tải lớn nhất có thể cung cấp cho hộ dùng điện với điều kiện không một máy biến áp nào bị quá tải.<br>c. Giả sử máy I được phép quá tải 20% thì tải chung của các máy là bao nhiêu?",
      "steps": [
        "<b>a. Hệ số tổng <i>a</i> và tải từng máy khi <i>S</i> = 4500 kVA:</b><div class=\"sol-eq\"><i>a</i> = <span class=\"frac\"><span>1000</span><span>6,25</span></span> + <span class=\"frac\"><span>1800</span><span>6,6</span></span> + <span class=\"frac\"><span>2400</span><span>7</span></span> ≈ <b>775,58</b></div><div class=\"sol-eq\"><i>S</i><sub>I</sub> ≈ <b>928,33 kVA</b>; &nbsp; <i>S</i><sub>II</sub> ≈ <b>1582,38 kVA</b>; &nbsp; <i>S</i><sub>III</sub> ≈ <b>1989,28 kVA</b></div>",
        "<b>b. Tải lớn nhất không quá tải (Máy I có <i>u</i><sub>nI</sub>% = 6,25% nhỏ nhất):</b><div class=\"sol-eq\"><i>S</i><sub>max</sub> = 775,58 × 6,25 ≈ <b>4847,4 kVA</b></div>",
        "<b>c. Khi máy I quá tải 20% (<i>β</i><sub>I</sub> = 1,2):</b><div class=\"sol-eq\"><i>S</i><sub>chung</sub> = 1,2 × 4847,4 ≈ <b>5816,88 kVA</b></div>"
      ],
      "answer": "a) <i>S</i><sub>I</sub> ≈ 928,33 kVA; <i>S</i><sub>II</sub> ≈ 1582,38 kVA; <i>S</i><sub>III</sub> ≈ 1989,28 kVA; &nbsp;b) <i>S</i><sub>max</sub> ≈ 4847,4 kVA; &nbsp;c) <i>S</i><sub>chung</sub> ≈ 5816,88 kVA.",
      "tip": "Dạng tủ cuối kỳ! Luôn kiểm tra tổng <i>S</i><sub>I</sub> + <i>S</i><sub>II</sub> + <i>S</i><sub>III</sub> = 4500 kVA."
    },
    {
      "id": "mba_5",
      "scbNum": 5,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 5",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "MBA 3 pha 20 kVA (Δ/Y): Tính U<sub>n</sub>, U<sub>nr</sub>, U<sub>nx</sub> và η tại β = 0,25",
      "prompt": "Cho một MBA 3 pha với các số liệu sau: <i>S</i><sub>đm</sub> = 20 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 6/0,4 kV; <i>P</i><sub>n</sub> = 0,6 kW; <i>u</i><sub>n</sub>% = 5,5%; nối Δ/Y. Tính:<br>a. <i>U</i><sub>n</sub>, <i>U</i><sub>nr</sub>, <i>U</i><sub>nx</sub>.<br>b. Biết <i>P</i><sub>0</sub> = 0,18 kW, tính <i>η</i> của máy ở <i>β</i> = 0,25, cos<i>φ</i><sub>2</sub> = 0,8.",
      "steps": [
        "<b>a. Các thành phần ngắn mạch (dạng tương đối &amp; Vôn trên sơ cấp Δ, <i>U</i><sub>1p</sub> = 6000 V):</b><div class=\"sol-eq\"><i>u</i><sub>n</sub>* = 0,055 ⇒ <i>U</i><sub>n</sub> = <b>330 V</b>; &nbsp; <i>u</i><sub>nr</sub>* = <span class=\"frac\"><span>0,6</span><span>20</span></span> = 0,03 ⇒ <i>U</i><sub>nr</sub> = <b>180 V</b></div><div class=\"sol-eq\"><i>u</i><sub>nx</sub>* = √(0,055<sup>2</sup> − 0,03<sup>2</sup>) ≈ 0,0461 ⇒ <i>U</i><sub>nx</sub> ≈ <b>276,6 V</b></div>",
        "<b>b. Hiệu suất tại <i>β</i> = 0,25, cos<i>φ</i><sub>2</sub> = 0,8:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = 0,25 × 20 × 0,8 = 4 kW; &nbsp; Δ<i>P</i> = 0,18 + 0,25<sup>2</sup> × 0,6 = 0,2175 kW ⇒ <i>η</i> ≈ <b>94,84%</b></div>"
      ],
      "answer": "a) <i>U</i><sub>n</sub> = 330 V (0,055); <i>U</i><sub>nr</sub> = 180 V (0,03); <i>U</i><sub>nx</sub> ≈ 276,6 V (0,0461); &nbsp;b) <i>η</i> ≈ 94,84%.",
      "tip": "Nên ghi cả hệ tương đối (như SCB) và giá trị Vôn để trọn điểm barem."
    },
    {
      "id": "mba_6",
      "scbNum": 6,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 6",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 8,
      "title": "MBA 3 pha 180 kVA (Y/Y-12): Tính các thành phần điện áp ngắn mạch",
      "prompt": "Một máy biến áp ba pha Y/Y-12 có các số liệu sau đây: <i>S</i><sub>đm</sub> = 180 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 6000/400 V; dòng điện không tải <i>i</i><sub>0</sub>% = 6,4%; tổn hao không tải <i>P</i><sub>0</sub> = 1000 W; điện áp ngắn mạch <i>u</i><sub>n</sub>% = 5,5%; tổn hao ngắn mạch <i>P</i><sub>n</sub> = 4000 W. Giả sử <i>r</i><sub>1</sub> = <i>r</i>'<sub>2</sub>, <i>x</i><sub>1</sub> = <i>x</i>'<sub>2</sub>. Tính các thành phần của điện áp ngắn mạch.",
      "steps": [
        "<b>1. Thành phần tác dụng <i>u</i><sub>nr</sub>%:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span><i>P</i><sub>n</sub></span><span>10 · <i>S</i><sub>đm</sub>(kVA)</span></span> = <span class=\"frac\"><span>4000</span><span>10 × 180</span></span> ≈ <b>2,22%</b></div>",
        "<b>2. Thành phần phản kháng <i>u</i><sub>nx</sub>%:</b><div class=\"sol-eq\"><i>u</i><sub>nx</sub>% = √(<i>u</i><sub>n</sub>%<sup>2</sup> − <i>u</i><sub>nr</sub>%<sup>2</sup>) = √(5,5<sup>2</sup> − 2,22<sup>2</sup>) ≈ <b>5,03%</b></div>"
      ],
      "answer": "<i>u</i><sub>nr</sub>% ≈ 2,22%; &nbsp;<i>u</i><sub>nx</sub>% ≈ 5,03%.",
      "tip": "Câu ăn điểm cực nhanh — các thông số không tải <i>I</i><sub>0</sub>%, <i>P</i><sub>0</sub> là dữ kiện thừa."
    },
    {
      "id": "mba_7",
      "scbNum": 7,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "MBA 3 pha 5600 kVA: Tính u<sub>nr</sub>%, u<sub>nx</sub>% và ΔU% ở 3/4 tải",
      "prompt": "Cho một MBA 3 pha có <i>S</i><sub>đm</sub> = 5600 kVA; <i>P</i><sub>n</sub> = 57500 W; <i>u</i><sub>n</sub>% = 5,23%. Tính:<br>a. <i>u</i><sub>nr</sub>%, <i>u</i><sub>nx</sub>%.<br>b. Δ<i>U</i>% khi máy làm việc ở 3/4 tải định mức với cos<i>φ</i><sub>2</sub> = 0,8.",
      "steps": [
        "<b>a. Thành phần ngắn mạch:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>57500</span><span>10 × 5600</span></span> ≈ <b>1,027%</b>; &nbsp; <i>u</i><sub>nx</sub>% = √(5,23<sup>2</sup> − 1,027<sup>2</sup>) ≈ <b>5,128%</b></div>",
        "<b>b. Độ thay đổi điện áp khi <i>β</i> = 0,75, cos<i>φ</i><sub>2</sub> = 0,8, sin<i>φ</i><sub>2</sub> = 0,6:</b><div class=\"sol-eq\">Δ<i>U</i>% = 0,75 × (1,027 × 0,8 + 5,128 × 0,6) ≈ <b>2,92%</b></div>"
      ],
      "answer": "a) <i>u</i><sub>nr</sub>% ≈ 1,027%; <i>u</i><sub>nx</sub>% ≈ 5,128%; &nbsp;b) Δ<i>U</i>% ≈ 2,92%.",
      "tip": "Tải cảm (mặc định khi đề không ghi rõ) dùng dấu (+)."
    },
    {
      "id": "mba_8",
      "scbNum": 8,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 8",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 9,
      "title": "MBA 20000 kVA: Tính số vòng dây sơ cấp và thứ cấp",
      "prompt": "Cho một máy biến áp có dung lượng <i>S</i><sub>đm</sub> = 20000 kVA; <i>U</i><sub>1</sub> = 126,8 kV; <i>U</i><sub>2</sub> = 11 kV; <i>f</i> = 50 Hz; diện tích tiết diện lõi thép <i>S</i> = 35,95 cm<sup>2</sup>; mật độ từ thông <i>B</i> = 1,35 T. Tính số vòng dây của dây quấn sơ cấp và thứ cấp.",
      "steps": [
        "<b>1. Số vòng dây sơ cấp (đổi <i>S</i> = 35,95 × 10<sup>−4</sup> m<sup>2</sup>):</b><div class=\"sol-eq\"><i>W</i><sub>1</sub> = <span class=\"frac\"><span><i>U</i><sub>1</sub></span><span>4,44·<i>f</i>·<i>B</i>·<i>S</i></span></span> = <span class=\"frac\"><span>126,8 × 10<sup>3</sup></span><span>4,44 × 50 × 1,35 × 35,95 × 10<sup>−4</sup></span></span> ≈ <b>117688 vòng</b></div>",
        "<b>2. Số vòng dây thứ cấp:</b><div class=\"sol-eq\"><i>W</i><sub>2</sub> = <i>W</i><sub>1</sub>·<span class=\"frac\"><span><i>U</i><sub>2</sub></span><span><i>U</i><sub>1</sub></span></span> = 117688 × <span class=\"frac\"><span>11</span><span>126,8</span></span> ≈ <b>10210 vòng</b></div>"
      ],
      "answer": "<i>W</i><sub>1</sub> ≈ 117688 vòng; &nbsp;<i>W</i><sub>2</sub> ≈ 10210 vòng.",
      "tip": "Nhớ đổi cm<sup>2</sup> → m<sup>2</sup> (×10<sup>−4</sup>)!"
    },
    {
      "id": "mba_9",
      "scbNum": 9,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 9",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "MBA 3 pha 100 kVA (Y/Y₀-0): Tính u<sub>nr</sub>%, u<sub>nx</sub>% và ΔU ở 1/2 tải",
      "prompt": "Cho một máy biến áp ba pha có <i>S</i><sub>đm</sub> = 100 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 10/0,4 kV; đấu Y/Y<sub>0</sub>-0; <i>u</i><sub>n</sub>% = 5,5%; <i>P</i><sub>n</sub> = 1250 W. Tính:<br>a. <i>u</i><sub>nr</sub>%, <i>u</i><sub>nx</sub>%.<br>b. Δ<i>U</i> khi máy biến áp làm việc ở 1/2 tải định mức với cos<i>φ</i><sub>2</sub> = 0,8.",
      "steps": [
        "<b>a. Thành phần ngắn mạch:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>1250</span><span>10 × 100</span></span> = <b>1,25%</b>; &nbsp; <i>u</i><sub>nx</sub>% = √(5,5<sup>2</sup> − 1,25<sup>2</sup>) ≈ <b>5,36%</b></div>",
        "<b>b. Độ thay đổi điện áp khi <i>β</i> = 0,5:</b><div class=\"sol-eq\">Δ<i>U</i>% = 0,5 × (1,25 × 0,8 + 5,36 × 0,6) ≈ <b>2,107%</b> &nbsp;(Δ<i>U</i> ≈ <b>8,43 V</b>)</div>"
      ],
      "answer": "a) <i>u</i><sub>nr</sub>% = 1,25%; <i>u</i><sub>nx</sub>% ≈ 5,36%; &nbsp;b) Δ<i>U</i>% ≈ 2,107% (≈ 8,43 V).",
      "tip": "Ghi cả Δ<i>U</i>% lẫn giá trị Vôn để chắc chắn đủ điểm."
    },
    {
      "id": "mba_10",
      "scbNum": 10,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 10",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 14,
      "title": "MBA 3 pha Y/Δ-11: Tính Z₀, r₀, x₀ và Zₙ, rₙ, xₙ, u<sub>nr</sub>%, u<sub>nx</sub>%",
      "prompt": "Cho một máy biến áp có các số liệu sau: <i>S</i><sub>đm</sub> = 5600 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 35000/6600 V; <i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = 92,5/490 A; <i>P</i><sub>0</sub> = 18,5 kW; <i>I</i><sub>0</sub> = 4,5%<i>I</i><sub>đm</sub>; <i>u</i><sub>n</sub> = 7,5%<i>U</i><sub>đm</sub>; <i>P</i><sub>n</sub> = 57 kW; <i>f</i> = 50 Hz; Y/Δ-11. Tính:<br>a. <i>Z</i><sub>0</sub>, <i>r</i><sub>0</sub>, <i>x</i><sub>0</sub>.<br>b. <i>Z</i><sub>n</sub>, <i>r</i><sub>n</sub>, <i>x</i><sub>n</sub> và <i>u</i><sub>nr</sub>%, <i>u</i><sub>nx</sub>%.",
      "steps": [
        "<b>a. Tham số không tải (Sơ cấp đấu Y ⇒ <i>U</i><sub>1p</sub> = 35000/√3 ≈ 20207,26 V; <i>I</i><sub>1p</sub> = 92,5 A):</b><div class=\"sol-eq\"><i>I</i><sub>0p</sub> = 4,5% × 92,5 ≈ 4,162 A; &nbsp; <i>Z</i><sub>0</sub> = <span class=\"frac\"><span>20207,26</span><span>4,162</span></span> ≈ <b>4854,6 Ω</b></div><div class=\"sol-eq\"><i>r</i><sub>0</sub> = <span class=\"frac\"><span>18500</span><span>3 × 4,162<sup>2</sup></span></span> ≈ <b>355,91 Ω</b>; &nbsp; <i>x</i><sub>0</sub> = √(<i>Z</i><sub>0</sub><sup>2</sup> − <i>r</i><sub>0</sub><sup>2</sup>) ≈ <b>4841,53 Ω</b></div>",
        "<b>b. Tham số ngắn mạch:</b><div class=\"sol-eq\"><i>U</i><sub>1np</sub> = 20207,26 × 7,5% ≈ 1515,54 V; &nbsp; <i>Z</i><sub>n</sub> = <span class=\"frac\"><span>1515,54</span><span>92,5</span></span> ≈ <b>16,38 Ω</b></div><div class=\"sol-eq\"><i>r</i><sub>n</sub> = <span class=\"frac\"><span>57000</span><span>3 × 92,5<sup>2</sup></span></span> ≈ <b>2,22 Ω</b>; &nbsp; <i>x</i><sub>n</sub> ≈ <b>16,23 Ω</b>; &nbsp; <i>u</i><sub>nr</sub>% ≈ <b>1,018%</b>; &nbsp; <i>u</i><sub>nx</sub>% ≈ <b>7,431%</b></div>"
      ],
      "answer": "a) <i>Z</i><sub>0</sub> ≈ 4854,6 Ω; <i>r</i><sub>0</sub> ≈ 355,91 Ω; <i>x</i><sub>0</sub> ≈ 4841,53 Ω; &nbsp;b) <i>Z</i><sub>n</sub> ≈ 16,38 Ω; <i>r</i><sub>n</sub> ≈ 2,22 Ω; <i>x</i><sub>n</sub> ≈ 16,23 Ω; <i>u</i><sub>nr</sub>% ≈ 1,018%; <i>u</i><sub>nx</sub>% ≈ 7,431%.",
      "tip": "So sánh với Câu 12 (đấu Δ/Δ-11) để thấy sự khác nhau của hệ số √3 trên điện áp pha và dòng pha!"
    },
    {
      "id": "mba_11",
      "scbNum": 11,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "MBA 1 pha 2500 VA: Tính hiệu suất và độ biến thiên điện áp thứ cấp",
      "prompt": "Một máy biến áp 1 pha <i>S</i><sub>đm</sub> = 2500 VA; <i>U</i><sub>1đm</sub> = 220 V; <i>U</i><sub>2đm</sub> = 127 V. Thí nghiệm không tải: <i>U</i><sub>0</sub> = 220 V, <i>I</i><sub>0</sub> = 1,4 A, <i>P</i><sub>0</sub> = 30 W. Thí nghiệm ngắn mạch: <i>I</i><sub>n</sub> = <i>I</i><sub>1đm</sub> = 11,35 A, <i>U</i><sub>n</sub> = 8,8 V, <i>P</i><sub>n</sub> = 80 W. Khi tải R, L có cos<i>φ</i> = 0,8, xác định hiệu suất và độ biến thiên điện áp thứ cấp khi hệ số tải là 1.",
      "steps": [
        "<b>1. Hiệu suất khi <i>β</i> = 1:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = 2500 × 0,8 = 2000 W; &nbsp; <i>η</i>% = <span class=\"frac\"><span>2000</span><span>2000 + 30 + 80</span></span> × 100% ≈ <b>94,79%</b></div>",
        "<b>2. Độ biến thiên điện áp thứ cấp:</b><div class=\"sol-eq\"><i>u</i><sub>n</sub>% = <span class=\"frac\"><span>8,8</span><span>220</span></span> × 100% = 4%; &nbsp; <i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>80</span><span>2500</span></span> × 100% = 3,2%; &nbsp; <i>u</i><sub>nx</sub>% = √(4<sup>2</sup> − 3,2<sup>2</sup>) = 2,4%</div><div class=\"sol-eq\">Δ<i>U</i>% = 1 × (3,2 × 0,8 + 2,4 × 0,6) = <b>4%</b> &nbsp;⇒&nbsp; Δ<i>U</i> = 127 × 4% = <b>5,08 V</b></div>"
      ],
      "answer": "<i>η</i> ≈ 94,79%; &nbsp;Δ<i>U</i>% = 4% (Δ<i>U</i> = 5,08 V).",
      "tip": "Bộ số Pythagore rất đẹp: 3,2 – 2,4 – 4,0!"
    },
    {
      "id": "mba_12",
      "scbNum": 12,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 12",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 14,
      "title": "MBA 3 pha Δ/Δ-11: Tính Z₀, r₀, x₀ và Zₙ, rₙ, xₙ, u<sub>nr</sub>%, u<sub>nx</sub>%",
      "prompt": "Cho một máy biến áp 3 pha có các số liệu sau: <i>S</i><sub>đm</sub> = 5600 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 35000/6600 V; <i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = 92,5/490 A; <i>P</i><sub>0</sub> = 18,5 kW; <i>I</i><sub>0</sub> = 4,5%<i>I</i><sub>đm</sub>; <i>u</i><sub>n</sub> = 7,5%<i>U</i><sub>đm</sub>; <i>P</i><sub>n</sub> = 57 kW; <i>f</i> = 50 Hz; Δ/Δ-11. Tính:<br>a. <i>Z</i><sub>0</sub>, <i>r</i><sub>0</sub>, <i>x</i><sub>0</sub>.<br>b. <i>Z</i><sub>n</sub>, <i>r</i><sub>n</sub>, <i>x</i><sub>n</sub> và <i>u</i><sub>nr</sub>%, <i>u</i><sub>nx</sub>%.",
      "steps": [
        "<b>a. Tham số không tải (Sơ cấp đấu Δ ⇒ <i>U</i><sub>1p</sub> = 35000 V; <i>I</i><sub>1p</sub> = 92,5/√3 ≈ 53,405 A):</b><div class=\"sol-eq\"><i>I</i><sub>0p</sub> = 4,5% × <i>I</i><sub>1p</sub> ≈ 2,403 A; &nbsp; <i>Z</i><sub>0</sub> = <span class=\"frac\"><span>35000</span><span>2,403</span></span> ≈ <b>14563,79 Ω</b></div><div class=\"sol-eq\"><i>r</i><sub>0</sub> = <span class=\"frac\"><span>18500</span><span>3 × 2,403<sup>2</sup></span></span> ≈ <b>1067,73 Ω</b>; &nbsp; <i>x</i><sub>0</sub> = √(<i>Z</i><sub>0</sub><sup>2</sup> − <i>r</i><sub>0</sub><sup>2</sup>) ≈ <b>14524,6 Ω</b></div>",
        "<b>b. Tham số ngắn mạch:</b><div class=\"sol-eq\"><i>U</i><sub>1np</sub> = 35000 × 7,5% = 2625 V; &nbsp; <i>Z</i><sub>n</sub> = <span class=\"frac\"><span>2625</span><span>53,405</span></span> ≈ <b>49,15 Ω</b></div><div class=\"sol-eq\"><i>r</i><sub>n</sub> = <span class=\"frac\"><span>57000</span><span>3 × 53,405<sup>2</sup></span></span> ≈ <b>6,66 Ω</b>; &nbsp; <i>x</i><sub>n</sub> ≈ <b>48,7 Ω</b>; &nbsp; <i>u</i><sub>nr</sub>% ≈ <b>1,018%</b>; &nbsp; <i>u</i><sub>nx</sub>% ≈ <b>7,431%</b></div>"
      ],
      "answer": "a) <i>Z</i><sub>0</sub> ≈ 14563,79 Ω; <i>r</i><sub>0</sub> ≈ 1067,73 Ω; <i>x</i><sub>0</sub> ≈ 14524,6 Ω; &nbsp;b) <i>Z</i><sub>n</sub> ≈ 49,15 Ω; <i>r</i><sub>n</sub> ≈ 6,66 Ω; <i>x</i><sub>n</sub> ≈ 48,7 Ω; <i>u</i><sub>nr</sub>% ≈ 1,018%; <i>u</i><sub>nx</sub>% ≈ 7,431%.",
      "tip": "<b>Đính chính SCB K23:</b> File SCB câu 12a lấy <i>I</i><sub>0p</sub> = 4,5%×92,5 (quên chia √3 khi đấu Δ), trong khi câu 12b lại chia √3 đúng! Lưu ý thêm: Δ/Δ luôn là giờ chẵn (SCB gõ nhầm 11)."
    },
    {
      "id": "mba_13",
      "scbNum": 13,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 13",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "MBA 3 pha 160 kVA: Tính hiệu suất đầy tải và ΔU% ở 3/4 tải",
      "prompt": "Một máy biến áp 3 pha có các số liệu sau: <i>S</i><sub>đm</sub> = 160 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 15000/400 V; <i>P</i><sub>0</sub> = 460 W; <i>u</i><sub>n</sub>% = 4%; <i>P</i><sub>n</sub> = 2350 W; <i>f</i> = 50 Hz; Y/Y-12; cos<i>φ</i><sub>2</sub> = 0,8. Hãy tính:<br>a. Hiệu suất định mức của máy biến áp khi đầy tải.<br>b. Độ thay đổi điện áp Δ<i>U</i>% khi làm việc ở 3/4 tải.",
      "steps": [
        "<b>a. Hiệu suất khi đầy tải (<i>β</i> = 1):</b><div class=\"sol-eq\"><i>η</i>% = (1 − <span class=\"frac\"><span>460 + 2350</span><span>160000 × 0,8 + 460 + 2350</span></span>) × 100% ≈ <b>97,85%</b></div>",
        "<b>b. Độ thay đổi điện áp khi <i>β</i> = 0,75:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% ≈ 1,47%; &nbsp; <i>u</i><sub>nx</sub>% ≈ 3,72% &nbsp;⇒&nbsp; Δ<i>U</i>% = 0,75 × (1,47 × 0,8 + 3,72 × 0,6) ≈ <b>2,556%</b></div>"
      ],
      "answer": "a) <i>η</i> ≈ 97,85%; &nbsp;b) Δ<i>U</i>% ≈ 2,556%.",
      "tip": "Cặp song sinh với Câu 3 — đảo vị trí <i>β</i> = 1 và <i>β</i> = 0,75 giữa hai câu a và b."
    },
    {
      "id": "mba_14",
      "scbNum": 14,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 14",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "MBA 1 pha 2500 VA nối tải z<sub>t</sub> = 5,8 + j5,17 Ω",
      "prompt": "Một máy biến áp 1 pha <i>S</i><sub>đm</sub> = 2500 VA; <i>U</i><sub>1đm</sub> = 220 V; <i>U</i><sub>2đm</sub> = 127 V. Dòng điện thứ cấp (chưa quy đổi) <i>I</i><sub>2</sub> = 15,8 A, thứ cấp nối với tải có tổng trở phức <i>z</i><sub>t</sub> = 5,8 + j5,17 Ω; <i>I</i><sub>1</sub> = 9,13 A; cos<i>φ</i><sub>1</sub> = 0,747. Tính: <i>(Lưu ý: đề SCB gốc in thiếu vế hỏi sau chữ \"Tính:\", thường yêu cầu tính U<sub>2</sub>, P<sub>2</sub>, P<sub>1</sub> và hiệu suất η)</i>.",
      "steps": [
        "<b>1. Tổng trở tải, điện áp thứ cấp <i>U</i><sub>2</sub> và hệ số công suất tải cos<i>φ</i><sub>2</sub>:</b><div class=\"sol-eq\"><i>Z</i><sub>t</sub> = √(5,8<sup>2</sup> + 5,17<sup>2</sup>) ≈ 7,77 Ω; &nbsp; <i>U</i><sub>2</sub> = <i>I</i><sub>2</sub>·<i>Z</i><sub>t</sub> = 15,8 × 7,77 ≈ <b>122,76 V</b>; &nbsp; cos<i>φ</i><sub>2</sub> = <span class=\"frac\"><span>5,8</span><span>7,77</span></span> ≈ 0,746</div>",
        "<b>2. Công suất đầu ra <i>P</i><sub>2</sub>, công suất đầu vào <i>P</i><sub>1</sub> và hiệu suất <i>η</i>:</b><div class=\"sol-eq\"><i>P</i><sub>2</sub> = <i>I</i><sub>2</sub><sup>2</sup>·<i>R</i><sub>t</sub> = 15,8<sup>2</sup> × 5,8 ≈ <b>1447,91 W</b></div><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <i>U</i><sub>1đm</sub>·<i>I</i><sub>1</sub>·cos<i>φ</i><sub>1</sub> = 220 × 9,13 × 0,747 ≈ <b>1500,42 W</b> &nbsp;⇒&nbsp; <i>η</i> = <span class=\"frac\"><span>1447,91</span><span>1500,42</span></span> × 100% ≈ <b>96,5%</b></div>"
      ],
      "answer": "<i>U</i><sub>2</sub> ≈ 122,76 V; &nbsp;<i>P</i><sub>2</sub> ≈ 1447,91 W; &nbsp;<i>P</i><sub>1</sub> ≈ 1500,42 W; &nbsp;<i>η</i> ≈ 96,5%.",
      "tip": "Câu 14 trong file PDF SCB K23 gốc bị mất dòng liệt kê yêu cầu và không có đáp án; lời giải trên tính đầy đủ 4 đại lượng chuẩn của bài này trong giáo trình Máy điện."
    },
    {
      "id": "mba_15",
      "scbNum": 15,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 15",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "MBA 3 pha 60 kVA: Tính I<sub>1đm</sub>, I<sub>2đm</sub>, I₀, cosφ₀, u<sub>nr</sub>%, u<sub>nx</sub>%, cosφₙ",
      "prompt": "Một máy biến áp 3 pha nối Y/Δ có: <i>S</i><sub>đm</sub> = 60 kVA; <i>U</i><sub>1</sub>/<i>U</i><sub>2</sub> = 35000/400 V; <i>I</i><sub>0</sub> = 11%<i>I</i><sub>1đm</sub>; <i>u</i><sub>n</sub>% = 4,55%; <i>P</i><sub>0</sub> = 502 W; <i>P</i><sub>n</sub> = 1200 W; <i>f</i> = 50 Hz; cos<i>φ</i><sub>2</sub> = 0,8. Hãy tính:<br>a. Dòng điện định mức sơ cấp và thứ cấp.<br>b. Dòng điện không tải, hệ số công suất không tải, điện áp ngắn mạch và hệ số công suất ngắn mạch.",
      "steps": [
        "<b>a. Dòng điện dây định mức sơ cấp và thứ cấp (MBA 3 pha ⇒ chia √3):</b><div class=\"sol-eq\"><i>I</i><sub>1đm</sub> = <span class=\"frac\"><span>60000</span><span>√3 × 35000</span></span> ≈ <b>0,9897 A</b>; &nbsp; <i>I</i><sub>2đm</sub> = <span class=\"frac\"><span>60000</span><span>√3 × 400</span></span> ≈ <b>86,6 A</b></div>",
        "<b>b. Không tải và ngắn mạch:</b><div class=\"sol-eq\"><i>I</i><sub>0</sub> = 11% × 0,9897 ≈ <b>0,1089 A</b>; &nbsp; cos<i>φ</i><sub>0</sub> = <span class=\"frac\"><span><i>P</i><sub>0</sub></span><span>√3·<i>U</i><sub>1</sub>·<i>I</i><sub>0</sub></span></span> = <span class=\"frac\"><span>502</span><span>√3 × 35000 × 0,1089</span></span> ≈ <b>0,0761</b></div><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>1200</span><span>10 × 60</span></span> = <b>2%</b>; &nbsp; <i>u</i><sub>nx</sub>% = √(4,55<sup>2</sup> − 2<sup>2</sup>) ≈ <b>4,087%</b>; &nbsp; cos<i>φ</i><sub>n</sub> = <span class=\"frac\"><span>2</span><span>4,55</span></span> ≈ <b>0,4396</b></div>"
      ],
      "answer": "a) <i>I</i><sub>1đm</sub> ≈ 0,9897 A; <i>I</i><sub>2đm</sub> ≈ 86,6 A; &nbsp;b) <i>I</i><sub>0</sub> ≈ 0,1089 A; cos<i>φ</i><sub>0</sub> ≈ 0,0761; <i>u</i><sub>nr</sub>% = 2%; <i>u</i><sub>nx</sub>% ≈ 4,087%; cos<i>φ</i><sub>n</sub> ≈ 0,4396.",
      "tip": "<b>Đính chính SCB K23:</b> File SCB tính cos<i>φ</i><sub>0</sub> = <i>P</i><sub>0</sub>/(<i>U</i><sub>1</sub><i>I</i><sub>0</sub>) ≈ 0,1317 bị <b>thiếu √3</b> vì đây là MBA 3 pha (đúng là ≈ 0,0761)!"
    },
    {
      "id": "mba_16",
      "scbNum": 16,
      "part": "mba",
      "partLabel": "Phần 3 · Máy biến áp",
      "src": "SCB K23 · Phần 3 · Câu 16",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "MBA 1 pha 6667 kVA: Tính I<sub>1đm</sub>, I<sub>2đm</sub>, điện áp U<sub>2</sub> thực tế & η",
      "prompt": "Máy biến áp một pha có <i>S</i><sub>đm</sub> = 6667 kVA; <i>U</i><sub>1đm</sub> = 35 kV; <i>U</i><sub>2đm</sub> = 10 kV; <i>P</i><sub>n</sub> = 53,5 kW; <i>P</i><sub>0</sub> = 17 kW; <i>u</i><sub>n</sub> = 8%; <i>i</i><sub>0</sub> = 3%. Hãy xác định:<br>a. Dòng điện định mức cuộn dây sơ cấp và thứ cấp.<br>b. Điện áp thứ cấp <i>U</i><sub>2</sub> khi hệ số tải <i>β</i> = 1/2 và cos<i>φ</i><sub>2</sub> = 0,8 (phụ tải có tính chất điện cảm).<br>c. Hiệu suất MBA khi hệ số tải <i>β</i> = 3/4 và cos<i>φ</i><sub>2</sub> = 0,9.",
      "steps": [
        "<b>a. Dòng điện định mức (MBA 1 pha ⇒ không chia √3):</b><div class=\"sol-eq\"><i>I</i><sub>1đm</sub> = <span class=\"frac\"><span>6667</span><span>35</span></span> ≈ <b>190,49 A</b>; &nbsp; <i>I</i><sub>2đm</sub> = <span class=\"frac\"><span>6667</span><span>10</span></span> = <b>666,7 A</b></div>",
        "<b>b. Điện áp thứ cấp <i>U</i><sub>2</sub> tại <i>β</i> = 0,5, tải cảm cos<i>φ</i><sub>2</sub> = 0,8:</b><div class=\"sol-eq\"><i>u</i><sub>nr</sub>% = <span class=\"frac\"><span>53,5</span><span>6667</span></span> × 100% ≈ 0,802%; &nbsp; <i>u</i><sub>nx</sub>% = √(8<sup>2</sup> − 0,802<sup>2</sup>) ≈ 7,96%</div><div class=\"sol-eq\">Δ<i>U</i>% = 0,5 × (0,802 × 0,8 + 7,96 × 0,6) ≈ 2,71% &nbsp;⇒&nbsp; <i>U</i><sub>2</sub> = 10000(1 − <span class=\"frac\"><span>2,71</span><span>100</span></span>) ≈ <b>9729,1 V</b></div>",
        "<b>c. Hiệu suất khi <i>β</i> = 0,75, cos<i>φ</i><sub>2</sub> = 0,9:</b><div class=\"sol-eq\"><i>η</i>% = (1 − <span class=\"frac\"><span>17 + 0,75<sup>2</sup> × 53,5</span><span>0,75 × 6667 × 0,9 + 17 + 0,75<sup>2</sup> × 53,5</span></span>) × 100% ≈ <b>98,96%</b></div>"
      ],
      "answer": "a) <i>I</i><sub>1đm</sub> ≈ 190,49 A; <i>I</i><sub>2đm</sub> = 666,7 A; &nbsp;b) <i>U</i><sub>2</sub> ≈ 9729,1 V; &nbsp;c) <i>η</i> ≈ 98,96%.",
      "tip": "<b>Đính chính SCB K23:</b> File SCB câu 16b ra 10000 V (quên sụt áp Δ<i>U</i>%) và bỏ trống câu c — lời giải trên đã tính đủ và chuẩn."
    },
    {
      "id": "kdb_1",
      "scbNum": 1,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 1",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "ĐC KĐB 6 cực 28 kW: Tính s, ΔP<sub>Cu2</sub>, η, I<sub>1</sub>, f<sub>2</sub>",
      "prompt": "Một động cơ điện không đồng bộ ba pha 6 cực, điện áp định mức 380 V, đấu Y, tần số 50 Hz, <i>P</i><sub>đm</sub> = 28 kW, tốc độ định mức 980 vòng/phút; lúc tải định mức cos<i>φ</i> = 0,88, tổn hao đồng và sắt trên stator là 2,2 kW, tổn hao cơ là 1,1 kW, tổn hao phụ bằng 1%<i>P</i><sub>2</sub>. Tính hệ số trượt, tổn hao đồng trên rotor, hiệu suất, dòng điện stator, tần số dòng điện rotor.",
      "steps": [
        "<b>1. Tốc độ đồng bộ <i>n</i><sub>1</sub> và hệ số trượt <i>s</i>:</b><div class=\"sol-eq\"><i>n</i><sub>1</sub> = <span class=\"frac\"><span>60 × 50</span><span>3</span></span> = 1000 vg/ph &nbsp;⇒&nbsp; <i>s</i> = <span class=\"frac\"><span>1000 − 980</span><span>1000</span></span> = <b>0,02 (2%)</b></div>",
        "<b>2. Công suất cơ, <i>P</i><sub>đt</sub> và tổn hao đồng rotor:</b><div class=\"sol-eq\"><i>P</i><sub>cơ</sub> = 28000 + 1100 + 280 = 29380 W; &nbsp; <i>P</i><sub>đt</sub> = <span class=\"frac\"><span>29380</span><span>0,98</span></span> ≈ 29979,59 W ⇒ Δ<i>P</i><sub>Cu2</sub> = <i>sP</i><sub>đt</sub> ≈ <b>599,59 W</b></div>",
        "<b>3. Hiệu suất, dòng stator và tần số rotor:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = 29979,59 + 2200 ≈ 32179,59 W ⇒ <i>η</i> ≈ <b>87,01%</b>; &nbsp; <i>I</i><sub>1</sub> = <span class=\"frac\"><span>32179,59</span><span>√3 × 380 × 0,88</span></span> ≈ <b>55,56 A</b>; &nbsp; <i>f</i><sub>2</sub> = 0,02 × 50 = <b>1 Hz</b></div>"
      ],
      "answer": "<i>s</i> = 2%; &nbsp;Δ<i>P</i><sub>Cu2</sub> ≈ 599,59 W; &nbsp;<i>η</i> ≈ 87,01%; &nbsp;<i>I</i><sub>1</sub> ≈ 55,56 A; &nbsp;<i>f</i><sub>2</sub> = 1 Hz.",
      "tip": "Luôn kiểm tra chuỗi công suất: <i>P</i><sub>1</sub> &gt; <i>P</i><sub>đt</sub> &gt; <i>P</i><sub>cơ</sub> &gt; <i>P</i><sub>2</sub>."
    },
    {
      "id": "kdb_2",
      "scbNum": 2,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 2",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "ĐC KĐB rotor dây quấn 155 kW: Chế độ định mức & Khi thêm r'<sub>f</sub> = 0,1 Ω",
      "prompt": "Cho một động cơ không đồng bộ rotor dây quấn có <i>P</i><sub>đm</sub> = 155 kW; <i>p</i> = 2; <i>f</i> = 50 Hz; cos<i>φ</i><sub>1</sub> = 0,88; <i>η</i> = 0,87; <i>U</i> = 380 V, đấu Y; Δ<i>P</i><sub>Cu2</sub> = 2210 W; Δ<i>P</i><sub>cơ</sub> = 2640 W; Δ<i>P</i><sub>f</sub> = 310 W; <i>r</i>'<sub>2</sub> = 0,012 Ω.<br>a. Lúc tải định mức tính: <i>P</i><sub>đt</sub>, <i>s</i><sub>đm</sub>%, <i>n</i><sub>đm</sub>, <i>M</i><sub>đm</sub>, <i>I</i><sub>đm</sub>.<br>b. Giả sử mô-men tải không đổi, nếu cho vào dây quấn phần quay một điện trở quy đổi <i>r</i>'<sub>f</sub> = 0,1 Ω thì hệ số trượt, tốc độ quay và tổn hao đồng rotor sẽ bằng bao nhiêu?",
      "steps": [
        "<b>a. Chế độ định mức (<i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = 155000 + 2640 + 310 + 2210 = <b>160160 W</b>; &nbsp; <i>s</i><sub>đm</sub> = <span class=\"frac\"><span>2210</span><span>160160</span></span> ≈ <b>1,38%</b>; &nbsp; <i>n</i><sub>đm</sub> ≈ <b>1479,3 vg/ph</b></div><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>155000</span><span>1479,3</span></span> ≈ <b>1000,64 N·m</b>; &nbsp; <i>I</i><sub>đm</sub> = <span class=\"frac\"><span>155000</span><span>√3 × 380 × 0,88 × 0,87</span></span> ≈ <b>307,6 A</b></div>",
        "<b>b. Khi thêm <i>r</i>'<sub>f</sub> = 0,1 Ω (<i>M</i><sub>tải</sub> = const ⇒ <i>s</i>'/<i>s</i><sub>đm</sub> = (<i>r</i>'<sub>2</sub> + <i>r</i>'<sub>f</sub>)/<i>r</i>'<sub>2</sub>):</b><div class=\"sol-eq\"><i>s</i>' = <i>s</i><sub>đm</sub> · <span class=\"frac\"><span>0,112</span><span>0,012</span></span> ≈ <b>12,88%</b>; &nbsp; <i>n</i>' ≈ <b>1306,82 vg/ph</b>; &nbsp; Δ<i>P</i>'<sub>Cu2</sub> = <i>s</i>'·<i>P</i><sub>đt</sub> ≈ <b>20626,67 W</b></div>"
      ],
      "answer": "a) <i>P</i><sub>đt</sub> = 160160 W; <i>s</i><sub>đm</sub> ≈ 1,38%; <i>n</i><sub>đm</sub> ≈ 1479,3 vg/ph; <i>M</i><sub>đm</sub> ≈ 1000,64 N·m; <i>I</i><sub>đm</sub> ≈ 307,6 A; &nbsp;b) <i>s</i>' ≈ 12,88%; <i>n</i>' ≈ 1306,82 vg/ph; Δ<i>P</i>'<sub>Cu2</sub> ≈ 20626,67 W.",
      "tip": "Khi <i>M</i><sub>tải</sub> = const, cả <i>s</i> và Δ<i>P</i><sub>Cu2</sub> đều tăng tỉ lệ với (<i>r</i>'<sub>2</sub> + <i>r</i>'<sub>f</sub>)/<i>r</i>'<sub>2</sub>."
    },
    {
      "id": "kdb_3",
      "scbNum": 3,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 3",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "ĐC KĐB 4,5 kW (nhãn Δ/Y 380/660 V, lưới 380 V): Tính I<sub>đm</sub>, P<sub>1</sub>, Q<sub>đm</sub>, n, M<sub>đt</sub>",
      "prompt": "Một động cơ điện không đồng bộ ba pha rotor lồng sóc có: <i>P</i><sub>đm</sub> = 4,5 kW; 380/660 V – Δ/Y; <i>f</i> = 50 Hz; 2<i>p</i> = 4; <i>η</i><sub>đm</sub> = 88%; cos<i>φ</i><sub>đm</sub> = 0,84; Δ<i>P</i><sub>Fe</sub> = 200 W; Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub> = 120 W; <i>R</i><sub>1</sub> = 0,6 Ω. Động cơ làm việc ở lưới <i>U</i><sub>đm</sub> = 380 V. Tính:<br>a. Dòng điện định mức <i>I</i><sub>đm</sub>, công suất tác dụng <i>P</i><sub>1</sub>, công suất phản kháng <i>Q</i><sub>đm</sub>.<br>b. Tốc độ quay <i>n</i>, mô-men điện từ <i>M</i><sub>đt</sub>.",
      "steps": [
        "<b>a. Công suất <i>P</i><sub>1</sub>, dòng dây <i>I</i><sub>đm</sub> và công suất phản kháng <i>Q</i><sub>đm</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span>4500</span><span>0,88</span></span> ≈ <b>5113,64 W</b>; &nbsp; <i>I</i><sub>đm</sub> = <span class=\"frac\"><span>5113,64</span><span>√3 × 380 × 0,84</span></span> ≈ <b>9,25 A</b>; &nbsp; <i>Q</i><sub>đm</sub> = <i>P</i><sub>1</sub>tan<i>φ</i> ≈ <b>3303,08 VAr</b></div>",
        "<b>b. Tốc độ quay <i>n</i> và mô-men điện từ <i>M</i><sub>đt</sub> (Lưới 380 V ⇒ đấu Δ ⇒ <i>I</i><sub>1p</sub> = <i>I</i><sub>đm</sub>/√3):</b><div class=\"sol-eq\">Δ<i>P</i><sub>Cu1</sub> = 3<i>I</i><sub>1p</sub><sup>2</sup><i>R</i><sub>1</sub> = <i>I</i><sub>đm</sub><sup>2</sup><i>R</i><sub>1</sub> ≈ 51,33 W ⇒ <i>P</i><sub>đt</sub> = <i>P</i><sub>1</sub> − Δ<i>P</i><sub>Cu1</sub> − 200 ≈ 4862,31 W</div><div class=\"sol-eq\"><i>P</i><sub>cơ</sub> = 4500 + 120 = 4620 W ⇒ <i>n</i> = 1500 · <span class=\"frac\"><span>4620</span><span>4862,31</span></span> ≈ <b>1425,25 vg/ph</b>; &nbsp; <i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>4862,31</span><span>1500</span></span> ≈ <b>30,96 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 9,25 A; <i>P</i><sub>1</sub> ≈ 5113,64 W; <i>Q</i><sub>đm</sub> ≈ 3303,08 VAr; &nbsp;b) <i>n</i> ≈ 1425,25 vg/ph; <i>M</i><sub>đt</sub> ≈ 30,96 N·m.",
      "tip": "Nhớ 2 bẫy: đấu Δ thì Δ<i>P</i><sub>Cu1</sub> = <i>I</i><sub>đm</sub><sup>2</sup><i>R</i><sub>1</sub> và <i>M</i><sub>đt</sub> luôn chia <b><i>n</i><sub>1</sub> = 1500</b>!"
    },
    {
      "id": "kdb_4",
      "scbNum": 4,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 4",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 13,
      "title": "ĐC KĐB 7 kW (nhãn Δ/Y 220/380 V, lưới 220 V): Tính I<sub>1đm</sub>, P<sub>1</sub>, Q<sub>1</sub>, n",
      "prompt": "Cho một động cơ điện không đồng bộ 3 pha rotor lồng sóc: <i>P</i><sub>đm</sub> = 7 kW; máy đấu Δ/Y – 220/380 V; mắc vào lưới điện <i>U</i> = 220 V; <i>f</i> = 50 Hz; <i>p</i> = 2; <i>η</i><sub>đm</sub> = 0,85; cos<i>φ</i><sub>đm</sub> = 0,8; Δ<i>P</i><sub>Fe</sub> = 200 W; Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub> = 140 W; <i>R</i><sub>1</sub> = 0,7 Ω. Tính:<br>a. Dòng điện định mức <i>I</i><sub>1đm</sub>.<br>b. Công suất tác dụng <i>P</i><sub>1</sub>.<br>c. Công suất phản kháng <i>Q</i><sub>1</sub>.<br>d. Tốc độ quay <i>n</i>.",
      "steps": [
        "<b>a &amp; b. Công suất tác dụng <i>P</i><sub>1</sub> và dòng điện dây định mức <i>I</i><sub>1đm</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span>7000</span><span>0,85</span></span> ≈ <b>8235,29 W</b>; &nbsp; <i>I</i><sub>1đm</sub> = <span class=\"frac\"><span>8235,29</span><span>√3 × 220 × 0,8</span></span> ≈ <b>27,02 A</b></div>",
        "<b>c. Công suất phản kháng <i>Q</i><sub>1</sub> (cos<i>φ</i> = 0,8 ⇒ tan<i>φ</i> = 0,75):</b><div class=\"sol-eq\"><i>Q</i><sub>1</sub> = <i>P</i><sub>1</sub>·tan<i>φ</i> ≈ 8235,29 × 0,75 ≈ <b>6176,47 VAr</b></div>",
        "<b>d. Tốc độ quay <i>n</i> (Lưới 220 V ⇒ đấu Δ ⇒ Δ<i>P</i><sub>Cu1</sub> = <i>I</i><sub>1đm</sub><sup>2</sup><i>R</i><sub>1</sub>):</b><div class=\"sol-eq\">Δ<i>P</i><sub>Cu1</sub> ≈ 510,87 W ⇒ <i>P</i><sub>đt</sub> = 8235,29 − 510,87 − 200 ≈ 7524,42 W</div><div class=\"sol-eq\"><i>P</i><sub>cơ</sub> = 7000 + 140 = 7140 W ⇒ <i>n</i> = 1500 · <span class=\"frac\"><span>7140</span><span>7524,42</span></span> ≈ <b>1423,36 vg/ph</b></div>"
      ],
      "answer": "a) <i>I</i><sub>1đm</sub> ≈ 27,02 A; &nbsp;b) <i>P</i><sub>1</sub> ≈ 8235,29 W; &nbsp;c) <i>Q</i><sub>1</sub> ≈ 6176,47 VAr; &nbsp;d) <i>n</i> ≈ 1423,36 vg/ph.",
      "tip": "Giống hệt form Câu 3: mắc lưới 220 V với nhãn 220/380 V nên máy đấu <b>Δ</b>!"
    },
    {
      "id": "kdb_5",
      "scbNum": 5,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 5",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "ĐC KĐB 17 kW (đấu Δ, 380 V): Tính I<sub>đm</sub>, Q<sub>1</sub>, n<sub>đm</sub>, P<sub>1</sub>",
      "prompt": "Động cơ không đồng bộ 3 pha rotor lồng sóc có các số liệu: Δ/Y 380/660 V, đấu Δ, <i>P</i><sub>đm</sub> = 17 kW; cos<i>φ</i> = 0,82; <i>η</i> = 0,85; <i>f</i> = 50 Hz; <i>s</i> = 0,03; 2<i>p</i> = 4. Hãy xác định:<br>a. Dòng điện tiêu thụ của động cơ.<br>b. Công suất phản kháng tiêu thụ từ lưới.<br>c. Tốc độ quay định mức.<br>d. Công suất điện tiêu thụ từ lưới.",
      "steps": [
        "<b>1. Công suất điện tiêu thụ <i>P</i><sub>1</sub> (câu d):</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span>17</span><span>0,85</span></span> = <b>20 kW</b></div>",
        "<b>2. Dòng dây <i>I</i><sub>đm</sub> (câu a), <i>Q</i><sub>1</sub> (câu b) và <i>n</i><sub>đm</sub> (câu c):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>20000</span><span>√3 × 380 × 0,82</span></span> ≈ <b>37,06 A</b>; &nbsp; <i>Q</i><sub>1</sub> = 20 · tan(arccos 0,82) ≈ <b>13,96 kVAr</b>; &nbsp; <i>n</i><sub>đm</sub> = 1500(1 − 0,03) = <b>1455 vg/ph</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 37,06 A; &nbsp;b) <i>Q</i><sub>1</sub> ≈ 13,96 kVAr; &nbsp;c) <i>n</i><sub>đm</sub> = 1455 vg/ph; &nbsp;d) <i>P</i><sub>1</sub> = 20 kW.",
      "tip": "Nên tính <i>P</i><sub>1</sub> trước rồi suy ra <i>I</i><sub>đm</sub> và <i>Q</i><sub>1</sub>."
    },
    {
      "id": "kdb_6",
      "scbNum": 6,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 6",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "ĐC KĐB 3 pha nối Y (P₁ = 145 kW, n = 965 vg/ph): Tính M<sub>đt</sub> và ΔP<sub>Cu2</sub>",
      "prompt": "Một động cơ không đồng bộ 3 pha nối sao, <i>U</i><sub>đm</sub> = 380 V, <i>R</i><sub>1</sub> = 0,07 Ω; khi quay không tải <i>I</i><sub>0</sub> = 30 A, cos<i>φ</i><sub>0</sub> = 0,9. Khi quay với tốc độ <i>n</i> = 965 vòng/phút, tiêu thụ công suất điện <i>P</i><sub>1</sub> = 145 kW, cos<i>φ</i><sub>1</sub> = 0,88. Tính <i>M</i><sub>đt</sub> và Δ<i>P</i><sub>Cu2</sub>.",
      "steps": [
        "<b>1. Dòng stator <i>I</i><sub>1</sub> và tổn hao đồng stator Δ<i>P</i><sub>Cu1</sub> (đấu Y ⇒ <i>I</i><sub>1p</sub> = <i>I</i><sub>1</sub>):</b><div class=\"sol-eq\"><i>I</i><sub>1</sub> = <span class=\"frac\"><span>145000</span><span>√3 × 380 × 0,88</span></span> ≈ 250,35 A &nbsp;⇒&nbsp; Δ<i>P</i><sub>Cu1</sub> = 3<i>I</i><sub>1</sub><sup>2</sup><i>R</i><sub>1</sub> = 3 × 250,35<sup>2</sup> × 0,07 ≈ 13161,38 W</div>",
        "<b>2. Tổn hao sắt (từ chế độ không tải, bỏ qua Δ<i>P</i><sub>cơ</sub> vì đề không cho):</b><div class=\"sol-eq\"><i>P</i><sub>0</sub> = √3·<i>U</i><sub>đm</sub>·<i>I</i><sub>0</sub>·cos<i>φ</i><sub>0</sub> = √3 × 380 × 30 × 0,9 ≈ 17770,84 W; &nbsp; Δ<i>P</i><sub>Fe</sub> ≈ <i>P</i><sub>0</sub> − 3<i>I</i><sub>0</sub><sup>2</sup><i>R</i><sub>1</sub> ≈ 17581,84 W</div>",
        "<b>3. Công suất điện từ, <i>M</i><sub>đt</sub> và Δ<i>P</i><sub>Cu2</sub> (<i>n</i> = 965 ⇒ <i>n</i><sub>1</sub> = 1000 vg/ph, <i>s</i> = 0,035):</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>P</i><sub>1</sub> − Δ<i>P</i><sub>Cu1</sub> − Δ<i>P</i><sub>Fe</sub> ≈ 114256,78 W</div><div class=\"sol-eq\"><i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>114256,78</span><span>1000</span></span> ≈ <b>1091,15 N·m</b>; &nbsp; Δ<i>P</i><sub>Cu2</sub> = 0,035 × 114256,78 ≈ <b>3998,99 W</b></div>"
      ],
      "answer": "<i>M</i><sub>đt</sub> ≈ 1091,15 N·m; &nbsp;Δ<i>P</i><sub>Cu2</sub> ≈ 3998,99 W.",
      "tip": "Nhớ suy <i>n</i><sub>1</sub> = 1000 vg/ph từ <i>n</i> = 965 vg/ph ở lưới 50 Hz ⇒ <i>s</i> = 3,5%."
    },
    {
      "id": "kdb_7",
      "scbNum": 7,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 7",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "ĐC KĐB 7,5 kW: Tính I<sub>đm</sub>, I<sub>mm</sub>, s<sub>đm</sub> và M<sub>đm</sub>, M<sub>mm</sub>, M<sub>max</sub>",
      "prompt": "Một động cơ điện không đồng bộ ba pha rotor lồng sóc có: <i>P</i><sub>đm</sub> = 7,5 kW; Δ/Y – 220/380 V; <i>f</i> = 50 Hz; <i>p</i> = 2; đấu Y; <i>η</i><sub>đm</sub> = 88,3%; cos<i>φ</i><sub>đm</sub> = 0,885; <i>n</i><sub>đm</sub> = 1460 vòng/phút. Biết <i>I</i><sub>mm</sub>/<i>I</i><sub>đm</sub> = 5,2; <i>M</i><sub>max</sub>/<i>M</i><sub>đm</sub> = 2,1; <i>M</i><sub>mm</sub>/<i>M</i><sub>đm</sub> = 1,44. Tính:<br>a. <i>I</i><sub>đm</sub>, <i>I</i><sub>mm</sub>, <i>s</i><sub>đm</sub>.<br>b. <i>M</i><sub>đm</sub>, <i>M</i><sub>mm</sub>, <i>M</i><sub>max</sub>.",
      "steps": [
        "<b>a. Dòng điện và hệ số trượt (đấu Y ⇒ <i>U</i><sub>d</sub> = 380 V, <i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>7500</span><span>√3 × 380 × 0,885 × 0,883</span></span> ≈ <b>14,58 A</b>; &nbsp; <i>I</i><sub>mm</sub> = 5,2 × 14,58 ≈ <b>75,83 A</b>; &nbsp; <i>s</i><sub>đm</sub> = <span class=\"frac\"><span>40</span><span>1500</span></span> ≈ <b>2,67%</b></div>",
        "<b>b. Các mô-men:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>7500</span><span>1460</span></span> ≈ <b>49,06 N·m</b>; &nbsp; <i>M</i><sub>mm</sub> ≈ <b>70,64 N·m</b>; &nbsp; <i>M</i><sub>max</sub> ≈ <b>103,02 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 14,58 A; <i>I</i><sub>mm</sub> ≈ 75,83 A; <i>s</i><sub>đm</sub> ≈ 2,67%; &nbsp;b) <i>M</i><sub>đm</sub> ≈ 49,06 N·m; <i>M</i><sub>mm</sub> ≈ 70,64 N·m; <i>M</i><sub>max</sub> ≈ 103,02 N·m.",
      "tip": "Đấu Y trên nhãn 220/380 V ⇒ <i>U</i><sub>d</sub> = 380 V."
    },
    {
      "id": "kdb_8",
      "scbNum": 8,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 8",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "ĐC KĐB 45 kW: Tính P<sub>đt</sub>, s<sub>đm</sub>%, n<sub>đm</sub>, M<sub>đm</sub>, I<sub>đm</sub>",
      "prompt": "Cho một động cơ không đồng bộ 3 pha rotor lồng sóc có <i>P</i><sub>đm</sub> = 45 kW; <i>p</i> = 2; <i>f</i> = 50 Hz; cos<i>φ</i><sub>1</sub> = 0,91; <i>η</i> = 0,92; điện áp 220/380 V (Δ/Y); Δ<i>P</i><sub>Cu2</sub> = 788 W; Δ<i>P</i><sub>cơ</sub> = 530 W; Δ<i>P</i><sub>f</sub> = 231 W; <i>r</i>'<sub>2</sub> = 0,051 Ω. Khi làm việc đấu Y, lúc tải định mức tính: <i>P</i><sub>đt</sub>, <i>s</i><sub>đm</sub>%, <i>n</i><sub>đm</sub>, <i>M</i><sub>đm</sub>, <i>I</i><sub>đm</sub>.",
      "steps": [
        "<b>1. Công suất điện từ, hệ số trượt và tốc độ định mức:</b><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = 45000 + 530 + 231 + 788 = <b>46549 W</b>; &nbsp; <i>s</i><sub>đm</sub>% = <span class=\"frac\"><span>788</span><span>46549</span></span> × 100% ≈ <b>1,69%</b>; &nbsp; <i>n</i><sub>đm</sub> ≈ <b>1474,61 vg/ph</b></div>",
        "<b>2. Mô-men và dòng điện định mức:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>45000</span><span>1474,61</span></span> ≈ <b>291,43 N·m</b>; &nbsp; <i>I</i><sub>đm</sub> = <span class=\"frac\"><span>45000</span><span>√3 × 380 × 0,91 × 0,92</span></span> ≈ <b>81,67 A</b></div>"
      ],
      "answer": "<i>P</i><sub>đt</sub> = 46549 W; &nbsp;<i>s</i><sub>đm</sub> ≈ 1,69%; &nbsp;<i>n</i><sub>đm</sub> ≈ 1474,61 vg/ph; &nbsp;<i>M</i><sub>đm</sub> ≈ 291,43 N·m; &nbsp;<i>I</i><sub>đm</sub> ≈ 81,67 A.",
      "tip": "<i>r</i>'<sub>2</sub> = 0,051 Ω là dữ kiện nhiễu không dùng tới ở chế độ định mức."
    },
    {
      "id": "kdb_9",
      "scbNum": 9,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 9",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "ĐC KĐB 20 kW (n<sub>đm</sub> = 970 vg/ph): Tính I<sub>đm</sub>, I<sub>k</sub>, s<sub>đm</sub>, M và ΣΔP",
      "prompt": "Một động cơ điện không đồng bộ ba pha rotor lồng sóc có: <i>P</i><sub>đm</sub> = 20 kW; <i>U</i><sub>1</sub> = 380 V, đấu Y; <i>η</i> = 88%; cos<i>φ</i> = 0,84; <i>n</i><sub>đm</sub> = 970 vg/ph. Biết <i>I</i><sub>k</sub>/<i>I</i><sub>đm</sub> = 4,5; <i>M</i><sub>k</sub>/<i>M</i><sub>đm</sub> = 1,2; <i>M</i><sub>max</sub>/<i>M</i><sub>đm</sub> = 1,8. Tính:<br>a. <i>I</i><sub>đm</sub>, <i>I</i><sub>k</sub>, <i>s</i><sub>đm</sub>.<br>b. <i>M</i><sub>đm</sub>, <i>M</i><sub>k</sub>, <i>M</i><sub>max</sub> và tổng tổn hao trong động cơ lúc định mức.",
      "steps": [
        "<b>a. Dòng định mức, dòng mở máy và hệ số trượt (<i>n</i><sub>đm</sub> = 970 ⇒ <i>n</i><sub>1</sub> = 1000 vg/ph):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>20000</span><span>√3 × 380 × 0,84 × 0,88</span></span> ≈ <b>41,11 A</b>; &nbsp; <i>I</i><sub>k</sub> ≈ <b>184,98 A</b>; &nbsp; <i>s</i><sub>đm</sub> = <b>3%</b></div>",
        "<b>b. Các mô-men và tổng tổn hao:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> ≈ <b>196,91 N·m</b>; &nbsp; <i>M</i><sub>k</sub> ≈ <b>236,29 N·m</b>; &nbsp; <i>M</i><sub>max</sub> ≈ <b>354,43 N·m</b>; &nbsp; ΣΔ<i>P</i> = <span class=\"frac\"><span>20000</span><span>0,88</span></span> − 20000 ≈ <b>2727,27 W</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 41,11 A; <i>I</i><sub>k</sub> ≈ 184,98 A; <i>s</i><sub>đm</sub> = 3%; &nbsp;b) <i>M</i><sub>đm</sub> ≈ 196,91 N·m; <i>M</i><sub>k</sub> ≈ 236,29 N·m; <i>M</i><sub>max</sub> ≈ 354,43 N·m; ΣΔ<i>P</i> ≈ 2727,27 W.",
      "tip": "Câu này xuất hiện nguyên văn trong Đề thi mẫu cuối kỳ!"
    },
    {
      "id": "kdb_10",
      "scbNum": 10,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 10",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "ĐC KĐB 11,9 kW (6 cực): Từ I'<sub>2</sub> và r'<sub>2</sub> tính P<sub>đt</sub>, M<sub>đt</sub>, n<sub>đm</sub>",
      "prompt": "Cho một động cơ điện không đồng bộ 3 pha rotor lồng sóc: <i>P</i><sub>đm</sub> = 11,9 kW; <i>U</i><sub>đm</sub> = 380 V; <i>I</i><sub>đm</sub> = 25 A; <i>f</i> = 50 Hz; đấu Y; 2<i>p</i> = 6; Δ<i>P</i><sub>Cu1</sub> = 745 W; <i>r</i>'<sub>2</sub> = 0,391 Ω; Δ<i>P</i><sub>Fe</sub> = 235 W; Δ<i>P</i><sub>cơ</sub> = 180 W; Δ<i>P</i><sub>f</sub> = 60 W; <i>I</i>'<sub>2</sub> = 20,25 A; <i>x</i><sub>1</sub> + <i>x</i>'<sub>2</sub> = 2,18 Ω. Tính <i>P</i><sub>đt</sub>, <i>M</i><sub>đt</sub>, <i>n</i><sub>đm</sub>.",
      "steps": [
        "<b>1. Tổn hao đồng rotor Δ<i>P</i><sub>Cu2</sub> và công suất điện từ <i>P</i><sub>đt</sub>:</b><div class=\"sol-eq\">Δ<i>P</i><sub>Cu2</sub> = 3<i>I</i>'<sub>2</sub><sup>2</sup><i>r</i>'<sub>2</sub> = 3 × 20,25<sup>2</sup> × 0,391 ≈ 481 W</div><div class=\"sol-eq\"><i>P</i><sub>đt</sub> = <i>P</i><sub>đm</sub> + Δ<i>P</i><sub>cơ</sub> + Δ<i>P</i><sub>f</sub> + Δ<i>P</i><sub>Cu2</sub> = 11900 + 180 + 60 + 481 ≈ <b>12621 W</b></div>",
        "<b>2. Mô-men điện từ <i>M</i><sub>đt</sub> và tốc độ định mức <i>n</i><sub>đm</sub> (2<i>p</i> = 6 ⇒ <i>n</i><sub>1</sub> = 1000 vg/ph):</b><div class=\"sol-eq\"><i>M</i><sub>đt</sub> = 9,55 · <span class=\"frac\"><span>12621</span><span>1000</span></span> ≈ <b>120,53 N·m</b>; &nbsp; <i>s</i><sub>đm</sub> = <span class=\"frac\"><span>481</span><span>12621</span></span> ≈ 3,81% &nbsp;⇒&nbsp; <i>n</i><sub>đm</sub> = 1000(1 − 0,0381) ≈ <b>961,89 vg/ph</b></div>"
      ],
      "answer": "<i>P</i><sub>đt</sub> ≈ 12621 W; &nbsp;<i>M</i><sub>đt</sub> ≈ 120,53 N·m; &nbsp;<i>n</i><sub>đm</sub> ≈ 961,89 vg/ph.",
      "tip": "Mẹo: tính Δ<i>P</i><sub>Cu2</sub> = 3<i>I</i>'<sub>2</sub><sup>2</sup><i>r</i>'<sub>2</sub> rồi đi ngược từ <i>P</i><sub>2</sub> lên <i>P</i><sub>đt</sub> cực gọn!"
    },
    {
      "id": "kdb_11",
      "scbNum": 11,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 11",
      "points": "1,5 điểm",
      "isSampleExam": true,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "ĐC KĐB 15 kW: Mở máy trực tiếp & Qua điện kháng k = 0,6",
      "prompt": "Cho một động cơ không đồng bộ rotor lồng sóc có <i>P</i><sub>đm</sub> = 15 kW; <i>U</i><sub>đm</sub> = 380 V; 2<i>p</i> = 4; <i>f</i> = 50 Hz; stator đấu Δ; <i>η</i> = 88%; cos<i>φ</i> = 0,9; <i>n</i><sub>đm</sub> = 1450 vòng/phút. Biết khi mở máy trực tiếp có <i>M</i><sub>max</sub>/<i>M</i><sub>đm</sub> = 1,8; <i>M</i><sub>mm</sub>/<i>M</i><sub>đm</sub> = 1,2; <i>I</i><sub>mm</sub>/<i>I</i><sub>đm</sub> = 4,5. Tính:<br>a. <i>I</i><sub>đm</sub>, <i>s</i><sub>đm</sub>, <i>I</i><sub>mm</sub>.<br>b. <i>M</i><sub>đm</sub>, <i>M</i><sub>mm</sub>. Để giảm dòng mở máy, mắc nối tiếp động cơ với một điện kháng <i>k</i> = 0,6; tính mô-men mở máy lúc này.",
      "steps": [
        "<b>a. Dòng định mức, hệ số trượt và dòng mở máy (<i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>15000</span><span>√3 × 380 × 0,9 × 0,88</span></span> ≈ <b>28,78 A</b>; &nbsp; <i>s</i><sub>đm</sub> = <span class=\"frac\"><span>50</span><span>1500</span></span> ≈ <b>3,33%</b>; &nbsp; <i>I</i><sub>mm</sub> ≈ <b>129,49 A</b></div>",
        "<b>b. Mô-men định mức, mở máy trực tiếp và qua điện kháng <i>k</i> = 0,6:</b><div class=\"sol-eq\"><i>M</i><sub>đm</sub> = 9,55 · <span class=\"frac\"><span>15000</span><span>1450</span></span> ≈ <b>98,79 N·m</b>; &nbsp; <i>M</i><sub>mm</sub> = 1,2 × 98,79 ≈ <b>118,55 N·m</b></div><div class=\"sol-eq\"><i>M</i><sub>mm.dk</sub> = <i>k</i><sup>2</sup>·<i>M</i><sub>mm</sub> = 0,6<sup>2</sup> × 118,55 ≈ <b>42,68 N·m</b></div>"
      ],
      "answer": "a) <i>I</i><sub>đm</sub> ≈ 28,78 A; <i>s</i><sub>đm</sub> ≈ 3,33%; <i>I</i><sub>mm</sub> ≈ 129,49 A; &nbsp;b) <i>M</i><sub>đm</sub> ≈ 98,79 N·m; <i>M</i><sub>mm</sub> ≈ 118,55 N·m; <i>M</i><sub>mm.dk</sub> ≈ 42,68 N·m.",
      "tip": "Bẫy kinh điển: mở máy giảm áp qua điện kháng hệ số <i>k</i> ⇒ <i>M</i><sub>mm</sub> giảm <b><i>k</i><sup>2</sup></b> lần!"
    },
    {
      "id": "kdb_12",
      "scbNum": 12,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 12",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "ĐC KĐB 10 kW (220/380 V, 6 cực): Tính I<sub>đm</sub>, tổng tổn hao và hệ số trượt s",
      "prompt": "Cho 1 ĐCĐ không đồng bộ 3 pha rotor lồng sóc có <i>P</i><sub>đm</sub> = 10 kW; <i>U</i><sub>đm</sub> = 220/380 V (Δ/Y); <i>n</i><sub>đm</sub> = 960 vg/ph; 2<i>p</i> = 6; <i>f</i> = 50 Hz; cos<i>φ</i> = 0,8; <i>η</i> = 0,85.<br>1. Tính dòng điện định mức của động cơ.<br>2. Tính tổng tổn hao công suất trong động cơ.<br>3. Hệ số trượt <i>s</i>.",
      "steps": [
        "<b>1. Dòng điện định mức (ghi đủ cả 2 cấp điện áp theo nhãn Δ/Y):</b><div class=\"sol-eq\">Nếu đấu Y (<i>U</i><sub>d</sub> = 380 V): <i>I</i><sub>đmY</sub> = <span class=\"frac\"><span>10000</span><span>√3 × 380 × 0,8 × 0,85</span></span> ≈ <b>22,34 A</b></div><div class=\"sol-eq\">Nếu đấu Δ (<i>U</i><sub>d</sub> = 220 V): <i>I</i><sub>đmΔ</sub> = <span class=\"frac\"><span>10000</span><span>√3 × 220 × 0,8 × 0,85</span></span> ≈ <b>38,59 A</b></div>",
        "<b>2 &amp; 3. Tổng tổn hao và hệ số trượt (<i>n</i><sub>1</sub> = 1000 vg/ph):</b><div class=\"sol-eq\">ΣΔ<i>P</i> = <span class=\"frac\"><span>10000</span><span>0,85</span></span> − 10000 ≈ <b>1764,71 W</b>; &nbsp; <i>s</i> = <span class=\"frac\"><span>1000 − 960</span><span>1000</span></span> = <b>0,04 (4%)</b></div>"
      ],
      "answer": "1) <i>I</i><sub>đm</sub> ≈ 22,34 A (đấu Y, 380 V) hoặc ≈ 38,59 A (đấu Δ, 220 V); &nbsp;2) ΣΔ<i>P</i> ≈ 1764,71 W; &nbsp;3) <i>s</i> = 4%.",
      "tip": "Vì đề cho nhãn 220/380 V mà chưa chỉ rõ lưới nào, tính cả 2 cấp áp (ưu tiên lưới công nghiệp 380 V đấu Y) sẽ không bao giờ mất điểm!"
    },
    {
      "id": "kdb_13",
      "scbNum": 13,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 13",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "ĐC KĐB đấu Δ (220 V, I₁ = 21 A): Tính n, P₁, tổng tổn hao và P₂",
      "prompt": "Cho 1 động cơ điện không đồng bộ 3 pha dây quấn stator nối hình tam giác, điện áp lưới 220 V, <i>f</i> = 50 Hz. Số liệu động cơ: <i>p</i> = 2 đôi cực; <i>I</i><sub>1</sub> = 21 A; cos<i>φ</i> = 0,82; <i>η</i> = 0,837; <i>s</i> = 0,053. Tính tốc độ động cơ, công suất điện động cơ tiêu thụ <i>P</i><sub>1</sub>, tổng tổn hao, công suất hữu ích <i>P</i><sub>2</sub>.",
      "steps": [
        "<b>1. Tốc độ động cơ (<i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>n</i> = 1500(1 − 0,053) = <b>1420,5 vg/ph</b></div>",
        "<b>2. Công suất tiêu thụ <i>P</i><sub>1</sub>, công suất hữu ích <i>P</i><sub>2</sub> và tổng tổn hao:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = √3·<i>U</i><sub>d</sub>·<i>I</i><sub>1</sub>·cos<i>φ</i> = √3 × 220 × 21 × 0,82 ≈ <b>6561,7 W</b></div><div class=\"sol-eq\"><i>P</i><sub>2</sub> = <i>P</i><sub>1</sub>·<i>η</i> ≈ <b>5492,14 W</b>; &nbsp; ΣΔ<i>P</i> = <i>P</i><sub>1</sub> − <i>P</i><sub>2</sub> ≈ <b>1069,56 W</b></div>"
      ],
      "answer": "<i>n</i> = 1420,5 vg/ph; &nbsp;<i>P</i><sub>1</sub> ≈ 6561,7 W; &nbsp;ΣΔ<i>P</i> ≈ 1069,56 W; &nbsp;<i>P</i><sub>2</sub> ≈ 5492,14 W.",
      "tip": "Dù đấu Y hay Δ, công thức theo đại lượng dây luôn là <i>P</i><sub>1</sub> = √3·<i>U</i><sub>d</sub>·<i>I</i><sub>d</sub>·cos<i>φ</i>."
    },
    {
      "id": "kdb_14",
      "scbNum": 14,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 14",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 10,
      "title": "ĐC KĐB 75 kW (2930 vg/ph, p = 1): Tính P₁, Q₁, I<sub>đm</sub>, s",
      "prompt": "Một ĐCĐ không đồng bộ 3 pha rotor lồng sóc có các thông số ghi trên nhãn: <i>P</i><sub>đm</sub> = 75 kW; <i>n</i><sub>đm</sub> = 2930 vg/ph; <i>f</i> = 50 Hz; cos<i>φ</i><sub>đm</sub> = 0,91; <i>η</i><sub>đm</sub> = 91%; đấu Y/Δ – 380 V/220 V; điện áp lưới <i>U</i><sub>d</sub> = 380 V.<br>1. Tính công suất tác dụng và phản kháng động cơ tiêu thụ.<br>2. Tính dòng điện, hệ số trượt, cho <i>p</i> = 1.",
      "steps": [
        "<b>1. Công suất tác dụng <i>P</i><sub>1</sub> và phản kháng <i>Q</i><sub>1</sub>:</b><div class=\"sol-eq\"><i>P</i><sub>1</sub> = <span class=\"frac\"><span>75</span><span>0,91</span></span> ≈ <b>82,42 kW</b>; &nbsp; <i>Q</i><sub>1</sub> = <i>P</i><sub>1</sub>·tan(arccos 0,91) ≈ <b>37,55 kVAr</b></div>",
        "<b>2. Dòng điện và hệ số trượt (<i>p</i> = 1 ⇒ <i>n</i><sub>1</sub> = 3000 vg/ph):</b><div class=\"sol-eq\"><i>I</i><sub>đm</sub> = <span class=\"frac\"><span>82418</span><span>√3 × 380 × 0,91</span></span> ≈ <b>137,61 A</b>; &nbsp; <i>s</i><sub>đm</sub> = <span class=\"frac\"><span>3000 − 2930</span><span>3000</span></span> ≈ <b>2,33%</b></div>"
      ],
      "answer": "1) <i>P</i><sub>1</sub> ≈ 82,42 kW; <i>Q</i><sub>1</sub> ≈ 37,55 kVAr; &nbsp;2) <i>I</i><sub>đm</sub> ≈ 137,61 A; <i>s</i><sub>đm</sub> ≈ 2,33%.",
      "tip": "Kiểm tra <i>p</i> = 1 ⇒ <i>n</i><sub>1</sub> = 3000 vg/ph khớp với <i>n</i><sub>đm</sub> = 2930 vg/ph."
    },
    {
      "id": "kdb_15",
      "scbNum": 15,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 15",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 11,
      "title": "ĐC KĐB rotor dây quấn: Giảm tốc từ 1485 xuống 1050 vg/ph bằng r<sub>f</sub> và giảm áp U",
      "prompt": "Cho một động cơ điện không đồng bộ 3 pha rotor dây quấn <i>p</i> = 2; <i>f</i> = 50 Hz; <i>r</i><sub>2</sub> = 0,02 Ω; <i>n</i> = 1485 vòng/phút. Nếu mô-men tải không đổi, muốn có <i>n</i>' = 1050 vòng/phút thì phải thêm điện trở phụ vào rotor là bao nhiêu? Nếu thay đổi điện áp đặt vào dây quấn stator để có được tốc độ nói trên (không có điện trở phụ vào rotor) thì phải đặt vào stator một điện áp là bao nhiêu?",
      "steps": [
        "<b>1. Hai hệ số trượt (<i>n</i><sub>1</sub> = 1500 vg/ph):</b><div class=\"sol-eq\"><i>s</i> = <span class=\"frac\"><span>1500 − 1485</span><span>1500</span></span> = <b>0,01</b>; &nbsp; <i>s</i>' = <span class=\"frac\"><span>1500 − 1050</span><span>1500</span></span> = <b>0,30</b></div>",
        "<b>2. Điện trở phụ cần thêm vào rotor (<i>M</i> = const ⇒ <i>s</i>'/<i>s</i> = (<i>r</i><sub>2</sub> + <i>r</i><sub>f</sub>)/<i>r</i><sub>2</sub>):</b><div class=\"sol-eq\"><i>r</i><sub>f</sub> = 0,02 × (<span class=\"frac\"><span>0,30</span><span>0,01</span></span> − 1) = <b>0,58 Ω</b></div>",
        "<b>3. Thay đổi điện áp stator (đoạn tuyến tính <i>M</i> ∝ <i>U</i><sup>2</sup><i>s</i> = const):</b><div class=\"sol-eq\"><span class=\"frac\"><span><i>U</i>'</span><span><i>U</i><sub>đm</sub></span></span> = √<span class=\"frac\"><span><i>s</i></span><span><i>s</i>'</span></span> = √<span class=\"frac\"><span>0,01</span><span>0,30</span></span> ≈ <b>0,1826</b> (<i>U</i>' ≈ <b>18,26% <i>U</i><sub>đm</sub></b>)</div>"
      ],
      "answer": "<i>r</i><sub>f</sub> = 0,58 Ω; &nbsp;<i>U</i>' ≈ 0,1826·<i>U</i><sub>đm</sub> (≈ 18,26% <i>U</i><sub>đm</sub>).",
      "tip": "Vì đề không cho trị số cụ thể của <i>U</i><sub>đm</sub> nên biểu diễn <i>U</i>' theo tỉ số % của <i>U</i><sub>đm</sub>."
    },
    {
      "id": "kdb_16",
      "scbNum": 16,
      "part": "kdb",
      "partLabel": "Phần 4 · Máy điện không đồng bộ",
      "src": "SCB K23 · Phần 4 · Câu 16",
      "points": "1,5 điểm",
      "isSampleExam": false,
      "hasDrawBox": false,
      "printLines": 12,
      "title": "ĐC KĐB 100 kW (6 cực): Giảm tốc bằng r<sub>f</sub> từ 980 xuống 750 vg/ph — Tính P<sub>rf</sub> & P'<sub>2</sub>",
      "prompt": "Một động cơ điện không đồng bộ ba pha 50 Hz, 6 cực, <i>P</i><sub>đm</sub> = 100 kW, tốc độ quay <i>n</i> = 980 vòng/phút. Giả thiết tổn hao cơ của máy bằng 1% công suất định mức đưa ra và mô-men tải luôn giữ không đổi. Trong mạch rotor nối thêm điện trở phụ để tốc độ giảm xuống còn 750 vòng/phút. Hãy tính công suất tiêu hao trên điện trở phụ và công suất đưa ra của động cơ khi giảm tốc độ.",
      "steps": [
        "<b>1. Hai hệ số trượt và công suất điện từ (2<i>p</i> = 6 ⇒ <i>n</i><sub>1</sub> = 1000 vg/ph):</b><div class=\"sol-eq\"><i>s</i> = <span class=\"frac\"><span>1000 − 980</span><span>1000</span></span> = 0,02; &nbsp; <i>s</i>' = <span class=\"frac\"><span>1000 − 750</span><span>1000</span></span> = 0,25</div><div class=\"sol-eq\">Δ<i>P</i><sub>cơ</sub> = 1% × 100 = 1 kW ⇒ <i>P</i><sub>cơ</sub> = 101 kW ⇒ <i>P</i><sub>đt</sub> = <span class=\"frac\"><span>101</span><span>0,98</span></span> ≈ 103,06 kW</div>",
        "<b>2. Công suất tiêu hao trên điện trở phụ Δ<i>P</i><sub>rf</sub> (<i>M</i><sub>tải</sub> = const ⇒ <i>P</i><sub>đt</sub> = const, <i>I</i><sub>2</sub> = const):</b><div class=\"sol-eq\">Δ<i>P</i><sub>Cu2</sub> = <i>sP</i><sub>đt</sub> ≈ 2,06 kW; &nbsp; Δ<i>P</i>'<sub>Cu2.tổng</sub> = <i>s</i>'<i>P</i><sub>đt</sub> ≈ 25,77 kW</div><div class=\"sol-eq\">Δ<i>P</i><sub>rf</sub> = Δ<i>P</i>'<sub>Cu2.tổng</sub> − Δ<i>P</i><sub>Cu2</sub> = (<i>s</i>' − <i>s</i>)<i>P</i><sub>đt</sub> = 0,23 × 103,06 ≈ <b>23,7 kW</b></div>",
        "<b>3. Công suất đưa ra của động cơ khi giảm tốc độ (do <i>M</i><sub>2</sub> = const ⇒ <i>P</i>'<sub>2</sub>/<i>P</i><sub>2</sub> = <i>n</i>'/<i>n</i>):</b><div class=\"sol-eq\"><i>P</i>'<sub>2</sub> = <i>P</i><sub>đm</sub> · <span class=\"frac\"><span><i>n</i>'</span><span><i>n</i></span></span> = 100 × <span class=\"frac\"><span>750</span><span>980</span></span> ≈ <b>76,53 kW</b></div>"
      ],
      "answer": "Δ<i>P</i><sub>rf</sub> ≈ 23,7 kW; &nbsp;<i>P</i>'<sub>2</sub> ≈ 76,53 kW.",
      "tip": "Công thức siêu gọn: khi giảm tốc bằng <i>r</i><sub>f</sub> với <i>M</i><sub>tải</sub> = const thì tổn hao trên điện trở phụ bằng đúng <b>(<i>s</i>' − <i>s</i>)·<i>P</i><sub>đt</sub></b> và <i>P</i>'<sub>2</sub> tỉ lệ thuận với tốc độ <i>n</i>'!"
    }
  ]
};
