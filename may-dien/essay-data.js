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
      "tip": "Sơ cấp Δ và thứ cấp Y khác kiểu nên số giờ chắc chắn là <b>số LẺ</b>."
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
      "tip": "Kiểm tra nhanh: cả hai phía đều đấu Δ kiểu (A–Y, B–Z, C–X); thứ cấp dịch vòng (b,c,a) (+8h) và đảo đầu–cuối (+6h) ⇒ 12 + 8 + 6 ≡ <b>2 giờ</b>!"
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
      "tip": "Nhẩm cực nhanh: cùng kiểu đấu Δ nên chuẩn là 12h; thứ cấp đặt (c,a,b) (+4h) và đảo đầu–cuối (+6h) ⇒ 4 + 6 = <b>10 giờ</b>!"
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
      "tip": "Mẹo nhớ Y/Y không đảo đầu–cuối: a ở trụ I = <b>12h</b>, a ở trụ II (c,a,b) = <b>4h</b>, a ở trụ III (b,c,a) = <b>8h</b>!"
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
      "tip": "Hai cuộn đấu giống hệt nhau về kiểu đấu, thứ tự pha và cực tính luôn cho tổ <b>12 giờ</b> (Y/Y-12 hoặc Δ/Δ-12)."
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
      "tip": "Nhớ ghi chỉ số <b>0</b> ở Y<sub>0</sub> vì sơ đồ có kéo dây trung tính 0 ra ngoài!"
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
      "tip": "Kiểm tra nhanh: cùng kiểu đấu Δ, không đảo đầu–cuối, pha a sang trụ II ⇒ <b>4 giờ</b> (giống hệt quy luật Y/Y-4)!"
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
      "tip": "Chú ý sơ đồ này chính là đáp án hình vẽ của Câu 11 (Y/Δ-9)!"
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
      "prompt": "Cho 3 máy biến áp làm việc song song cùng điện áp 35/6,3 kV, tổ nối dây Y/Δ-11:<br>• Máy I: <i>S</i><sub>đmI</sub> = 1000 kVA, <i>u</i><sub>nI</sub>% = 6,25%<br>• Máy II: <i>S</i><sub>đmII</sub> = 1800 kVA, <i>u</i><sub>nII</sub>% = 6,6%<br>• Máy III: <i>S</i><sub>đmIII</sub> = 2400 kVA, <i>u</i><sub>nIII</sub>% = 7%<br>Tính:<br>a. Tải của mỗi máy biến áp khi tải chung là 4500 kVA.<br>b. Tải lớn nhất có thể cung cấp với điều kiện không một máy nào bị quá tải.<br>c. Giả sử máy I được phép quá tải 20% thì tải chung của các máy là bao nhiêu?",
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
