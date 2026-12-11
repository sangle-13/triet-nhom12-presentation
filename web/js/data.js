/* ==========================================================================
   Mind-Map Data & Presentation Flight Script — Nhóm 12 (Triết học Mác - Lênin)
   Bám sát Giáo trình Triết học Mác - Lênin (2021) và 4 phần nội dung nhóm soạn.
   ========================================================================== */

window.MINDMAP_DATA = (() => {
  const NODES = [
    /* ===================== ROOT NODE ===================== */
    {
      id: 'root',
      parentId: null,
      branch: 'root',
      level: 'root',
      x: 0,
      y: 0,
      cx: 0,
      cy: -35,
      zoom: 1.6,
      mapBadge: 'NHÓM 12 · TRIẾT HỌC',
      mapTitle: 'Con đường đi lên CNXH ở Việt Nam',
      image: 'assets/illus-vietnam-path.jpg',
      imageCaption: 'Từ Học thuyết Hình thái KT-XH đến 40 năm Đổi mới',
      eyebrow: 'Luận điểm trung tâm · Nhóm 12',
      title: 'Việt Nam quá độ lên CNXH, bỏ qua chế độ tư bản chủ nghĩa',
      subtitle: 'Sự lựa chọn đúng đắn, được chứng minh từ Học thuyết Hình thái kinh tế - xã hội và thực tiễn 40 năm Đổi mới (1986–2026).',
      bodyHtml: `
        <div class="root-pillars">
          <div class="pillar-chip">
            <strong>1. Quy luật khách quan</strong>
            <span>Phù hợp quá trình lịch sử - tự nhiên và phát triển rút ngắn.</span>
          </div>
          <div class="pillar-chip">
            <strong>2. Thực tiễn Việt Nam</strong>
            <span>Xuất phát điểm thấp, khảo nghiệm lịch sử dân tộc, ổn định phát triển.</span>
          </div>
          <div class="pillar-chip">
            <strong>3. Xu thế thời đại</strong>
            <span>CMCN 4.0, toàn cầu hóa, đối thoại, hợp tác và hội nhập tự chủ.</span>
          </div>
        </div>
      `,
      footerHint: '4 nhánh lập luận: Lý luận → Tất yếu → Kinh tế & Chính trị → Văn hóa, Xã hội, Đối ngoại',
      detailTitle: 'Cấu trúc chứng minh luận điểm Nhóm 12',
      detailTag: 'Tổng quan đề tài',
      detailHtml: `
        <h4>Đề bài thuyết trình</h4>
        <p>“Việt Nam bỏ qua chủ nghĩa tư bản, quá độ đi lên chủ nghĩa xã hội là sự lựa chọn đúng đắn phù hợp với quy luật khách quan, phù hợp với thực tiễn Việt Nam và xu thế của thời đại.” Bằng lý luận về hình thái kinh tế - xã hội và thực tiễn sự nghiệp đổi mới ở Việt Nam, hãy phân tích và chứng minh luận điểm trên.</p>
        <h4>Mạch logic của sơ đồ tư duy</h4>
        <ul>
          <li><strong>Nhánh I (Cơ sở lý luận):</strong> Làm rõ khái niệm, kết cấu 3 yếu tố, 2 quy luật biện chứng của hình thái KT-XH và hai con đường phát triển (tuần tự và rút ngắn).</li>
          <li><strong>Nhánh II (Tính tất yếu ở Việt Nam):</strong> Làm rõ bản chất phủ định biện chứng của việc “bỏ qua chế độ TBCN”, 4 điều kiện khách quan và 4 nhân tố chủ quan quyết định.</li>
          <li><strong>Nhánh III (Thực tiễn 40 năm Đổi mới — Kinh tế &amp; Chính trị):</strong> Chứng minh hiệu quả điều chỉnh quan hệ sản xuất phù hợp lực lượng sản xuất và đổi mới kiến trúc thượng tầng.</li>
          <li><strong>Nhánh IV (Văn hóa, Xã hội, Đối ngoại &amp; Tổng kết):</strong> Chứng minh định hướng xã hội chủ nghĩa vì con người, hội nhập tự chủ, đối chiếu 3 vế luận điểm và chỉ rõ thách thức hiện nay.</li>
        </ul>
        <div class="drawer-citation">Nguồn chuẩn: Bộ Giáo dục và Đào tạo (2021), <em>Giáo trình Triết học Mác - Lênin</em>, Chương 3: Chủ nghĩa duy vật lịch sử.</div>
      `
    },

    /* ===================== NHÁNH 1: CƠ SỞ LÝ LUẬN ===================== */
    {
      id: 'b1',
      parentId: 'root',
      branch: 'b1',
      level: 'branch',
      x: -1050,
      y: -760,
      cx: -575,
      cy: -355,
      zoom: 1.6,
      mapTitle: 'I. CƠ SỞ LÝ LUẬN VỀ HTKT-XH',
      image: 'assets/illus-theory.jpg',
      imageCaption: 'Học thuyết Hình thái kinh tế - xã hội',
      eyebrow: 'Nhánh I · Phần 1',
      title: 'Cơ sở lý luận về Hình thái kinh tế - xã hội',
      subtitle: 'Học thuyết cốt lõi của chủ nghĩa duy vật lịch sử giúp nhận thức xã hội như một chỉnh thể vận động theo quy luật khách quan.',
      bodyHtml: `
        <ul class="mm-list">
          <li><strong>1.1 Khái niệm:</strong> Phạm trù chỉ xã hội ở từng nấc thang lịch sử nhất định.</li>
          <li><strong>1.2 Kết cấu &amp; Quy luật:</strong> 3 yếu tố (LLSX – QHSX – KTTT) và 2 quy luật biện chứng.</li>
          <li><strong>1.3 Hai con đường:</strong> Quá trình lịch sử - tự nhiên gồm phát triển tuần tự và rút ngắn.</li>
        </ul>
      `,
      footerHint: 'Chương 3, Mục I · Giáo trình 2021',
      detailTitle: 'Vị trí của Học thuyết Hình thái KT-XH',
      detailTag: 'Nhánh I · Cơ sở lý luận',
      detailHtml: `
        <h4>Ý nghĩa phương pháp luận</h4>
        <p>Thay vì xem xã hội như một tập hợp rời rạc, ngẫu nhiên của các cá nhân hay sự kiện, học thuyết hình thái kinh tế - xã hội giúp nhận thức xã hội như một <strong>chỉnh thể thống nhất</strong>, có cấu trúc chặt chẽ gồm cả mặt vật chất và mặt tinh thần - chính trị.</p>
        <p>Từ đó, khoa học xã hội có căn cứ để phân kỳ lịch sử, chỉ ra động lực sâu xa của sự phát triển và giải thích vì sao một số quốc gia có thể phát triển theo con đường rút ngắn.</p>
        <div class="drawer-citation">Nguồn: Giáo trình Triết học Mác - Lênin (2021), Chương 3, Mục I, tr. 306–324.</div>
      `
    },
    {
      id: 'b1_1',
      parentId: 'b1',
      branch: 'b1',
      level: 'leaf',
      x: -2100,
      y: -1380,
      cx: -575,
      cy: -278,
      zoom: 1.6,
      mapTitle: '1.1 Khái niệm HTKT-XH',
      image: 'assets/illus-theory.jpg',
      imageCaption: 'Xã hội là một chỉnh thể thống nhất',
      eyebrow: 'Mục 1.1 · Khái niệm',
      title: 'Khái niệm Hình thái kinh tế - xã hội',
      subtitle: 'Phạm trù cơ bản của chủ nghĩa duy vật lịch sử.',
      bodyHtml: `
        <div class="quote-box">
          “Dùng để chỉ xã hội ở từng nấc thang lịch sử nhất định với một kiểu <strong>quan hệ sản xuất</strong> đặc trưng, phù hợp với một trình độ nhất định của <strong>lực lượng sản xuất</strong> và với một <strong>kiến trúc thượng tầng</strong> tương ứng.”
        </div>
        <ul class="mm-list">
          <li><strong>Chỉnh thể thống nhất:</strong> Gắn kết cả mặt vật chất (LLSX, QHSX) lẫn tinh thần - chính trị (KTTT).</li>
          <li><strong>Cơ sở phân kỳ lịch sử:</strong> Vạch ra nguồn gốc, động lực và xu hướng phát triển khách quan của xã hội.</li>
        </ul>
      `,
      footerHint: 'Định nghĩa chuẩn Giáo trình (2021)',
      detailTitle: '1.1. Khái niệm Hình thái kinh tế - xã hội',
      detailTag: 'Nhánh I · Mục 1.1',
      detailHtml: `
        <h4>Định nghĩa chuẩn theo Giáo trình (2021)</h4>
        <p>“Hình thái kinh tế - xã hội là một phạm trù cơ bản của chủ nghĩa duy vật lịch sử dùng để chỉ xã hội ở từng nấc thang lịch sử nhất định với một kiểu quan hệ sản xuất đặc trưng cho xã hội đó, phù hợp với một trình độ nhất định của lực lượng sản xuất và với một kiến trúc thượng tầng tương ứng được xây dựng trên những quan hệ sản xuất ấy.”</p>
        <h4>Gợi ý trình bày</h4>
        <ul>
          <li>Nhấn mạnh 3 từ khóa: <strong>nấc thang lịch sử</strong>, <strong>chỉnh thể cấu trúc</strong>, và <strong>quy luật khách quan</strong>.</li>
          <li>Dẫn chuyển trực tiếp sang mục 1.2: Vậy cấu trúc bên trong của chỉnh thể đó gồm những yếu tố nào?</li>
        </ul>
        <div class="drawer-citation">Nguồn: Bộ GD&amp;ĐT (2021), Giáo trình Triết học Mác - Lênin; Tài liệu Phần 1.</div>
      `
    },
    {
      id: 'b1_2',
      parentId: 'b1',
      branch: 'b1',
      level: 'leaf',
      wide: true,
      x: -2280,
      y: -820,
      cx: -575,
      cy: -214,
      zoom: 1.6,
      mapTitle: '1.2 Kết cấu & 2 Quy luật',
      image: 'assets/illus-theory.jpg',
      imageCaption: 'Biện chứng LLSX – QHSX – KTTT',
      eyebrow: 'Mục 1.2 · Kết cấu &amp; Quy luật',
      title: 'Kết cấu 3 yếu tố &amp; 2 Quy luật biện chứng',
      subtitle: 'Ba yếu tố gắn bó chặt chẽ, vận động qua hai quy luật cơ bản nhất.',
      bodyHtml: `
        <div class="tier-stack">
          <div class="tier-item">
            <span class="tier-badge">KTTT</span>
            <span class="tier-desc"><strong>Kiến trúc thượng tầng:</strong> Quan điểm + thiết chế (Nhà nước mạnh nhất) → bảo vệ, tác động lại CSHT.</span>
          </div>
          <div class="tier-item">
            <span class="tier-badge">QHSX</span>
            <span class="tier-desc"><strong>Quan hệ sản xuất:</strong> Sở hữu TLSX (quyết định), quản lý, phân phối → tạo thành <strong>Cơ sở hạ tầng</strong>.</span>
          </div>
          <div class="tier-item">
            <span class="tier-badge">LLSX</span>
            <span class="tier-desc"><strong>Lực lượng sản xuất:</strong> Người lao động + TLSX (công cụ lao động động nhất) → <strong>quyết định xét đến cùng</strong>.</span>
          </div>
        </div>
        <div class="two-col-grid">
          <div class="mini-box mini-box--accent">
            <h4>Quy luật 1</h4>
            <p>QHSX phù hợp với trình độ phát triển của LLSX (thúc đẩy hoặc kìm hãm).</p>
          </div>
          <div class="mini-box mini-box--accent">
            <h4>Quy luật 2</h4>
            <p>CSHT quyết định KTTT; KTTT độc lập tương đối, tác động trở lại CSHT.</p>
          </div>
        </div>
      `,
      footerHint: 'Nền tảng giải thích đổi mới kinh tế & chính trị ở VN',
      detailTitle: '1.2. Kết cấu và mối quan hệ biện chứng',
      detailTag: 'Nhánh I · Mục 1.2',
      detailHtml: `
        <h4>Ba yếu tố cơ bản</h4>
        <table class="drawer-table">
          <thead>
            <tr><th>Yếu tố</th><th>Thành phần cốt lõi</th><th>Vai trò</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>LLSX</strong></td><td>Người lao động (thể lực, trí lực, kỹ năng) + Tư liệu sản xuất (công cụ lao động động nhất).</td><td>Nền tảng vật chất - kỹ thuật; quyết định xét đến cùng sự vận động của HTKT-XH.</td></tr>
            <tr><td><strong>QHSX</strong></td><td>Sở hữu TLSX (quyết định), tổ chức quản lý sản xuất, phân phối sản phẩm.</td><td>Quan hệ cơ bản nhất; hợp thành Cơ sở hạ tầng; phân biệt bản chất các chế độ xã hội.</td></tr>
            <tr><td><strong>KTTT</strong></td><td>Hệ thống quan điểm (chính trị, pháp quyền, triết học, đạo đức...) và thiết chế (Nhà nước, Đảng phái...).</td><td>Bảo vệ, củng cố, định hướng CSHT; Nhà nước có quyền lực mạnh và tác động trực tiếp nhất.</td></tr>
          </tbody>
        </table>
        <h4>Hai quy luật chi phối</h4>
        <ul>
          <li><strong>QHSX phù hợp trình độ LLSX:</strong> LLSX là nội dung vật chất, năng động; QHSX là hình thức xã hội, ổn định tương đối. Khi QHSX lỗi thời hoặc đi quá xa trình độ LLSX đều kìm hãm sản xuất.</li>
          <li><strong>Biện chứng CSHT – KTTT:</strong> CSHT quyết định nguồn gốc, tính chất KTTT; KTTT tác động trở lại thông qua đường lối, pháp luật, chính sách.</li>
        </ul>
        <div class="drawer-citation">Nguồn: Giáo trình Triết học Mác - Lênin (2021); Tài liệu Phần 1.</div>
      `
    },
    {
      id: 'b1_3',
      parentId: 'b1',
      branch: 'b1',
      level: 'leaf',
      wide: true,
      x: -2020,
      y: -260,
      cx: -575,
      cy: -150,
      zoom: 1.6,
      mapTitle: '1.3 Hai con đường phát triển',
      image: 'assets/illus-theory.jpg',
      imageCaption: 'Phát triển tuần tự & Phát triển rút ngắn',
      eyebrow: 'Mục 1.3 · Quá trình lịch sử - tự nhiên',
      title: 'Sự phát triển các HTKT-XH &amp; Hai con đường',
      subtitle: 'Sự thay thế các HTKT-XH tuân theo quy luật khách quan, nhưng biểu hiện đa dạng ở từng quốc gia.',
      bodyHtml: `
        <div class="chain-flow">
          <span>CS nguyên thủy</span><span class="chain-arrow">→</span>
          <span>Chiếm hữu nô lệ</span><span class="chain-arrow">→</span>
          <span>Phong kiến</span><span class="chain-arrow">→</span>
          <span>Tư bản chủ nghĩa</span><span class="chain-arrow">→</span>
          <span>Cộng sản chủ nghĩa</span>
        </div>
        <div class="two-col-grid">
          <div class="mini-box">
            <h4>1. Con đường tuần tự</h4>
            <p>Trải qua đầy đủ, lần lượt từng HTKT-XH từ thấp đến cao theo trật tự chung của nhân loại.</p>
          </div>
          <div class="mini-box mini-box--accent">
            <h4>2. Con đường rút ngắn (“bỏ qua”)</h4>
            <p>Bỏ qua một hoặc vài HTKT-XH nhờ điều kiện lịch sử và giao lưu quốc tế. <em>VD: Mỹ, Úc bỏ qua phong kiến; Việt Nam bỏ qua TBCN.</em></p>
          </div>
        </div>
      `,
      footerHint: 'Lưu ý: “Bỏ qua” vẫn tuân theo quy luật khách quan',
      detailTitle: '1.3. Quá trình lịch sử - tự nhiên và Hai con đường phát triển',
      detailTag: 'Nhánh I · Mục 1.3',
      detailHtml: `
        <h4>Vì sao gọi là “quá trình lịch sử - tự nhiên”?</h4>
        <p>Vì sự vận động và thay thế nhau của các hình thái kinh tế - xã hội tuân theo các <strong>quy luật khách quan</strong> (bắt nguồn từ sự phát triển không ngừng của LLSX), không phụ thuộc vào ý muốn chủ quan của con người.</p>
        <h4>Hai con đường phát triển của các quốc gia</h4>
        <ul>
          <li><strong>Phát triển tuần tự:</strong> Đi qua đầy đủ các nấc thang lịch sử từ thấp đến cao.</li>
          <li><strong>Phát triển rút ngắn (“bỏ qua”):</strong> Do đặc thù địa lý, lịch sử, tương quan giai cấp và đặc biệt là giao lưu quốc tế, một số quốc gia có thể bỏ qua một hoặc vài hình thái để tiến lên hình thái cao hơn.</li>
        </ul>
        <h4>Dẫn chứng lịch sử thế giới</h4>
        <p><strong>Mỹ và Úc</strong> đã bỏ qua chế độ phong kiến để phát triển thẳng lên chủ nghĩa tư bản nhờ kế thừa trực tiếp LLSX và thành tựu từ châu Âu. Trong thời đại ngày nay, <strong>Việt Nam</strong> quá độ lên CNXH bỏ qua chế độ TBCN trên cơ sở kế thừa thành tựu khoa học, công nghệ, quản lý của nhân loại.</p>
        <div class="drawer-citation">Nguồn: Giáo trình Triết học Mác - Lênin (2021), tr. 315–324; Tài liệu Phần 1.</div>
      `
    },

    /* ===================== NHÁNH 2: TÍNH TẤT YẾU Ở VIỆT NAM ===================== */
    {
      id: 'b2',
      parentId: 'root',
      branch: 'b2',
      level: 'branch',
      x: -1050,
      y: 760,
      cx: -575,
      cy: 35,
      zoom: 1.6,
      mapTitle: 'II. TÍNH TẤT YẾU Ở VIỆT NAM',
      image: 'assets/illus-vietnam-path.jpg',
      imageCaption: 'Con đường quá độ gián tiếp ở Việt Nam',
      eyebrow: 'Nhánh II · Phần 2',
      title: 'Tính tất yếu &amp; Cơ sở của con đường đi lên CNXH ở Việt Nam',
      subtitle: 'Sự thống nhất biện chứng giữa quy luật lịch sử - tự nhiên, điều kiện khách quan và nhân tố chủ quan.',
      bodyHtml: `
        <ul class="mm-list">
          <li><strong>2.1 Thực chất rút ngắn:</strong> “Bỏ qua chế độ TBCN” theo tinh thần phủ định biện chứng.</li>
          <li><strong>2.2 Điều kiện khách quan:</strong> 4 căn cứ từ quy luật lịch sử, thời đại và đặc thù dân tộc.</li>
          <li><strong>2.3 Nhân tố chủ quan:</strong> 4 nhân tố biến khả năng thành hiện thực.</li>
        </ul>
      `,
      footerHint: 'Cái chung (quy luật nhân loại) & Cái riêng (thực tiễn VN)',
      detailTitle: 'Cơ sở phương pháp luận của Nhánh II',
      detailTag: 'Nhánh II · Tính tất yếu',
      detailHtml: `
        <h4>Vận dụng cặp phạm trù Cái chung – Cái riêng và Khả năng – Hiện thực</h4>
        <p>Quy luật chung của lịch sử nhân loại không bao giờ biểu hiện đồng nhất, máy móc ở mọi dân tộc. Phát triển rút ngắn ở Việt Nam là biểu hiện đặc thù hợp quy luật, được quy định bởi sự thống nhất giữa <strong>điều kiện khách quan</strong> (tạo ra khả năng) và <strong>nhân tố chủ quan</strong> (chuyển hóa khả năng thành hiện thực).</p>
        <div class="drawer-citation">Nguồn: Tài liệu Phần 2; Giáo trình Triết học Mác - Lênin (2021).</div>
      `
    },
    {
      id: 'b2_1',
      parentId: 'b2',
      branch: 'b2',
      level: 'leaf',
      wide: true,
      x: -2020,
      y: 260,
      cx: -575,
      cy: 112,
      zoom: 1.6,
      mapTitle: '2.1 Thực chất “bỏ qua” TBCN',
      image: 'assets/illus-vietnam-path.jpg',
      imageCaption: 'Phủ định biện chứng: Bỏ qua & Kế thừa',
      eyebrow: 'Mục 2.1 · Phủ định biện chứng',
      title: 'Thực chất “bỏ qua chế độ TBCN” ở Việt Nam',
      subtitle: 'Kế thừa quan điểm Mác – Ăngghen – Lênin – Hồ Chí Minh; chuẩn hóa từ Đại hội IX (2001) &amp; Cương lĩnh 2011.',
      bodyHtml: `
        <div class="two-col-grid">
          <div class="mini-box">
            <h4>BỎ QUA điều gì?</h4>
            <p>Bỏ qua việc <strong>xác lập vị trí thống trị</strong> của QHSX TBCN (tư hữu tư bản, bóc lột) và KTTT TBCN (nhà nước tư sản, đa nguyên đối lập).</p>
          </div>
          <div class="mini-box mini-box--accent">
            <h4>KẾ THỪA điều gì?</h4>
            <p>Tiếp thu thành tựu nhân loại dưới CNTB: <strong>khoa học - công nghệ, kinh tế thị trường, quản trị</strong> để phát triển nhanh LLSX.</p>
          </div>
        </div>
        <ul class="mm-list" style="margin-top:10px;">
          <li><strong>Quá độ gián tiếp hợp quy luật:</strong> Không đốt cháy giai đoạn duy ý chí; diễn ra lâu dài qua nhiều bước trung gian.</li>
        </ul>
      `,
      footerHint: 'Chống 2 sai lầm: phủ định sạch trơn & nóng vội chủ quan',
      detailTitle: '2.1. Cơ sở kinh điển và 4 nội dung phủ định biện chứng',
      detailTag: 'Nhánh II · Mục 2.1',
      detailHtml: `
        <h4>Cơ sở lý luận từ các nhà kinh điển</h4>
        <ul>
          <li><strong>C. Mác &amp; Ph. Ăngghen:</strong> Trong <em>Thư gửi Vêra Daxulich</em> (1881) và <em>Lời tựa bản tiếng Nga Tuyên ngôn của Đảng Cộng sản</em> (1882), hai ông nêu khả năng nước tiền tư bản hấp thụ thành quả tích cực của CNTB để tiến lên hình thái cao hơn mà không qua trọn vẹn tích lũy nguyên thủy tư bản.</li>
          <li><strong>V.I. Lênin (Đại hội II QTCS, 7/1920):</strong> Phân biệt quá độ trực tiếp và <strong>quá độ gián tiếp</strong>; khẳng định các nước lạc hậu có thể tiến lên CNXH không qua giai đoạn phát triển TBCN.</li>
          <li><strong>Hồ Chí Minh &amp; Đảng CSVN (Cương lĩnh 2/1930):</strong> Xác định “làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản”.</li>
        </ul>
        <h4>4 nội dung cốt lõi (Đại hội IX - 2001, Cương lĩnh 2011)</h4>
        <ul>
          <li>1. Khẳng định tính tất yếu khách quan của con đường quá độ gián tiếp.</li>
          <li>2. Bỏ qua vị trí thống trị của QHSX và KTTT TBCN (vẫn tồn tại nhiều thành phần kinh tế, trong đó kinh tế nhà nước chủ đạo; xây dựng Nhà nước pháp quyền XHCN).</li>
          <li>3. Kế thừa biện chứng thành tựu KH-CN, kinh tế thị trường, quản lý để giải phóng LLSX.</li>
          <li>4. Biến đổi về chất lâu dài, phức tạp (tích lũy về lượng qua các bước trung gian).</li>
        </ul>
        <div class="drawer-citation">Nguồn: Văn kiện Đại hội IX (2001), Cương lĩnh 2011; Mác &amp; Ăngghen Toàn tập (T.19, 21); Lênin Toàn tập (T.41).</div>
      `
    },
    {
      id: 'b2_2',
      parentId: 'b2',
      branch: 'b2',
      level: 'leaf',
      wide: true,
      x: -2280,
      y: 820,
      cx: -575,
      cy: 176,
      zoom: 1.6,
      mapTitle: '2.2 Bốn điều kiện khách quan',
      image: 'assets/illus-vietnam-path.jpg',
      imageCaption: 'Quy luật thời đại & đặc thù lịch sử VN',
      eyebrow: 'Mục 2.2 · Điều kiện khách quan',
      title: '4 Điều kiện khách quan quy định tính tất yếu',
      subtitle: 'Xuất phát từ quy luật lịch sử, bối cảnh thời đại và thực tiễn dân tộc.',
      bodyHtml: `
        <ul class="mm-list">
          <li><strong>1. Mâu thuẫn nội tại của CNTB:</strong> LLSX xã hội hóa rất cao >< chiếm hữu tư nhân TBCN → CNTB mang tính lịch sử tạm thời.</li>
          <li><strong>2. Xu thế thời đại &amp; CMCN 4.0:</strong> Toàn cầu hóa, hội nhập mở ra cơ hội để nước đi sau tiếp cận công nghệ, vốn, quản trị.</li>
          <li><strong>3. Khảo nghiệm lịch sử dân tộc:</strong> Con đường phong kiến &amp; dân chủ tư sản thất bại; chỉ độc lập dân tộc gắn CNXH giành thắng lợi (1945, 1954, 1975).</li>
          <li><strong>4. Xuất phát điểm thấp:</strong> Nông nghiệp lạc hậu, hậu quả chiến tranh → cần công nghiệp hóa rút ngắn, tránh vị thế TBCN ngoại vi lệ thuộc.</li>
        </ul>
      `,
      footerHint: 'Khách quan tạo ra khả năng thực hiện phát triển rút ngắn',
      detailTitle: '2.2. Phân tích 4 điều kiện khách quan',
      detailTag: 'Nhánh II · Mục 2.2',
      detailHtml: `
        <h4>1. Quy luật lịch sử &amp; mâu thuẫn nội tại CNTB</h4>
        <p>Dù CNTB hiện đại có điều chỉnh cục bộ về quản trị và phúc lợi, mâu thuẫn giữa tính xã hội hóa ngày càng cao của LLSX (chuỗi cung ứng toàn cầu, kinh tế tri thức, AI) với chế độ chiếm hữu tư nhân TBCN vẫn bộc lộ qua khủng hoảng chu kỳ, phân hóa giàu nghèo và khủng hoảng sinh thái.</p>
        <h4>2. Thời đại mới &amp; “cửa sổ cơ hội” công nghệ</h4>
        <p>Sự sụp đổ ở Liên Xô và Đông Âu (1989–1991) là sự sụp đổ của một mô hình thực thi giáo điều, không làm thay đổi quy luật tiến hóa của thời đại. CMCN lần thứ tư và hội nhập quốc tế tạo điều kiện cho nước đi sau rút ngắn khoảng cách LLSX.</p>
        <h4>3. Cuộc khảo nghiệm lịch sử ở Việt Nam</h4>
        <p>Cuối thế kỷ XIX – đầu thế kỷ XX, các phong trào phong kiến (Cần Vương, Yên Thế) và dân chủ tư sản (Phan Bội Châu, Phan Châu Trinh, VNQDĐ) đều bế tắc. Chỉ con đường cách mạng vô sản mới giải phóng được dân tộc.</p>
        <h4>4. Xuất phát điểm kinh tế thấp</h4>
        <p>Nếu đi lại con đường TBCN cổ điển khi vốn và công nghệ yếu, đất nước dễ rơi vào vị thế tư bản ngoại vi, lệ thuộc và bất ổn xã hội.</p>
        <div class="drawer-citation">Nguồn: Tài liệu Phần 2; Giáo trình Triết học Mác - Lênin (2021).</div>
      `
    },
    {
      id: 'b2_3',
      parentId: 'b2',
      branch: 'b2',
      level: 'leaf',
      wide: true,
      x: -2100,
      y: 1380,
      cx: -575,
      cy: 240,
      zoom: 1.6,
      mapTitle: '2.3 Bốn nhân tố chủ quan',
      image: 'assets/illus-vietnam-path.jpg',
      imageCaption: 'Biến khả năng thành hiện thực lịch sử',
      eyebrow: 'Mục 2.3 · Nhân tố chủ quan',
      title: '4 Nhân tố chủ quan quyết định thắng lợi',
      subtitle: 'Điều kiện khách quan mới tạo ra khả năng; nhân tố chủ quan biến khả năng thành hiện thực.',
      bodyHtml: `
        <div class="two-col-grid">
          <div class="mini-box mini-box--accent">
            <h4>1. Đảng Cộng sản Việt Nam</h4>
            <p>Nhân tố quyết định hàng đầu: nhận thức quy luật, vạch đường lối Đổi mới, tự chỉnh đốn.</p>
          </div>
          <div class="mini-box">
            <h4>2. Nền tảng tư tưởng</h4>
            <p>Chủ nghĩa Mác - Lênin &amp; Tư tưởng Hồ Chí Minh (“độc lập dân tộc gắn CNXH”, “lấy dân làm gốc”).</p>
          </div>
          <div class="mini-box">
            <h4>3. Nhà nước pháp quyền XHCN</h4>
            <p>Thể chế hóa đường lối, tinh gọn bộ máy, điều tiết vĩ mô, hạn chế khuyết tật thị trường.</p>
          </div>
          <div class="mini-box mini-box--accent">
            <h4>4. Khối đại đoàn kết &amp; Con người</h4>
            <p>Liên minh công - nông - trí thức; quần chúng nhân dân là chủ thể sáng tạo lịch sử.</p>
          </div>
        </div>
      `,
      footerHint: 'Tiểu kết: Kiên định khách quan + Phát huy năng động chủ quan',
      detailTitle: '2.3. Nhân tố chủ quan và Bài học phương pháp luận',
      detailTag: 'Nhánh II · Mục 2.3',
      detailHtml: `
        <h4>Vai trò chuyển hóa khả năng thành hiện thực</h4>
        <ul>
          <li><strong>Đảng Cộng sản Việt Nam:</strong> Thể hiện bản lĩnh qua Đổi mới (1986), Cương lĩnh 2011 (8 đặc trưng, 8 phương hướng), tầm nhìn Đại hội XIV (2026) và công tác phòng, chống tham nhũng.</li>
          <li><strong>Nền tảng tư tưởng:</strong> Giúp thống nhất lý luận với thực tiễn, tổng kết 40 năm Đổi mới để khắc phục cả giáo điều lẫn chủ quan duy ý chí.</li>
          <li><strong>Nhà nước pháp quyền XHCN:</strong> Là bộ phận tác động mạnh và trực tiếp nhất của KTTT tới CSHT (thể hiện rõ qua cải cách thể chế và tinh gọn bộ máy 2024–2026).</li>
          <li><strong>Nhân tố con người &amp; đại đoàn kết:</strong> Phát huy liên minh công - nông - trí thức và nguồn lực con người trong kinh tế tri thức.</li>
        </ul>
        <h4>Bác bỏ 2 khuynh hướng nhận thức sai lệch</h4>
        <ul>
          <li>Bác bỏ quan điểm cho rằng bỏ qua TBCN là trái quy luật Mác - Lênin.</li>
          <li>Bác bỏ luận điệu xuyên tạc rằng phát triển kinh tế thị trường, kinh tế tư nhân là “từ bỏ CNXH”.</li>
        </ul>
        <div class="drawer-citation">Nguồn: Tài liệu Phần 2; Giáo trình Triết học Mác - Lênin &amp; CNXHKH (2021).</div>
      `
    },

    /* ===================== NHÁNH 3: KINH TẾ & CHÍNH TRỊ ===================== */
    {
      id: 'b3',
      parentId: 'root',
      branch: 'b3',
      level: 'branch',
      x: 1050,
      y: -760,
      cx: 575,
      cy: -355,
      zoom: 1.6,
      mapTitle: 'III. KINH TẾ & CHÍNH TRỊ (40 NĂM)',
      image: 'assets/illus-economy.jpg',
      imageCaption: 'Thực tiễn 40 năm Đổi mới (1986–2026)',
      eyebrow: 'Nhánh III · Phần 3',
      title: 'Thực tiễn 40 năm Đổi mới: Kinh tế &amp; Chính trị',
      subtitle: 'Kiểm chứng trực tiếp quy luật QHSX phù hợp LLSX và biện chứng CSHT – KTTT (1986–2026).',
      bodyHtml: `
        <ul class="mm-list">
          <li><strong>3.1 Bước ngoặt 1986:</strong> Nhìn thẳng sai lầm bao cấp, mở đường đổi mới tư duy.</li>
          <li><strong>3.2 Kinh tế:</strong> Kinh tế thị trường định hướng XHCN; GDP tăng hơn 60 lần; nhóm thu nhập trung bình cao.</li>
          <li><strong>3.3 Chính trị:</strong> Tinh gọn bộ máy 2024–2025, Nhà nước pháp quyền, Chính phủ số.</li>
        </ul>
      `,
      footerHint: 'Thực tiễn là tiêu chuẩn kiểm nghiệm chân lý',
      detailTitle: 'Ý nghĩa thực tiễn của Nhánh III',
      detailTag: 'Nhánh III · Kinh tế & Chính trị',
      detailHtml: `
        <h4>Vì sao cần bắt đầu từ Kinh tế và Chính trị?</h4>
        <p>Theo Học thuyết Hình thái KT-XH, sự phát triển của nền kinh tế (LLSX và QHSX) quyết định sự vận động của toàn xã hội, đồng thời đòi hỏi hệ thống chính trị (KTTT) phải tự đổi mới tương ứng để mở đường cho LLSX phát triển.</p>
        <div class="drawer-citation">Nguồn: Tài liệu Phần 3; Cục Thống kê, World Bank, UN E-Government Survey.</div>
      `
    },
    {
      id: 'b3_1',
      parentId: 'b3',
      branch: 'b3',
      level: 'leaf',
      x: 2020,
      y: -1380,
      cx: 575,
      cy: -278,
      zoom: 1.6,
      mapTitle: '3.1 Bước ngoặt Đổi mới 1986',
      image: 'assets/illus-economy.jpg',
      imageCaption: 'Đại hội VI (1986) – Đổi mới tư duy',
      eyebrow: 'Mục 3.1 · Bước ngoặt 1986',
      title: 'Khủng hoảng trước 1986 &amp; Đường lối Đổi mới',
      subtitle: 'Đại hội VI (12/1986): Nhìn thẳng vào sự thật, hành động theo quy luật khách quan.',
      bodyHtml: `
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-val">774,7%</span>
            <span class="kpi-lbl">Lạm phát cuối năm 1986</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">~8 tỷ $</span>
            <span class="kpi-lbl">Quy mô GDP năm 1986</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">~74–86 $</span>
            <span class="kpi-lbl">GDP / người năm 1986</span>
          </div>
        </div>
        <ul class="mm-list">
          <li><strong>Nguyên nhân sâu xa:</strong> Thiết lập QHSX bao cấp đi quá xa trình độ còn thấp của LLSX → triệt tiêu động lực sản xuất.</li>
          <li><strong>Quyết sách Đại hội VI:</strong> Xóa bỏ bao cấp → kinh tế hàng hóa nhiều thành phần theo cơ chế thị trường có quản lý của Nhà nước.</li>
          <li><strong>Bản chất:</strong> Đổi mới mô hình phát triển, giữ vững mục tiêu độc lập dân tộc gắn liền CNXH.</li>
        </ul>
      `,
      footerHint: 'Bài học trực tiếp về tôn trọng quy luật khách quan',
      detailTitle: '3.1. Bước ngoặt Đổi mới (Đại hội VI - 1986)',
      detailTag: 'Nhánh III · Mục 3.1',
      detailHtml: `
        <h4>Bối cảnh trước năm 1986</h4>
        <p>Giữa thập niên 1980, hậu quả chiến tranh, bao vây cấm vận cộng hưởng với bất cập của cơ chế kế hoạch hóa tập trung, quan liêu, bao cấp đẩy đất nước vào khủng hoảng kinh tế - xã hội nghiêm trọng: sản xuất trì trệ, hàng hóa thiết yếu khan hiếm, lạm phát chạm mức <strong>774,7%</strong> cuối năm 1986.</p>
        <h4>Đột phá lý luận của Đại hội VI</h4>
        <p>Đảng thẳng thắn chỉ ra sai lầm chủ quan giai đoạn 1975–1985, khẳng định thời kỳ quá độ là quá trình lâu dài, cần sử dụng hợp lý kinh tế thị trường và khoa học - công nghệ dưới sự lãnh đạo của Đảng và quản lý của Nhà nước pháp quyền XHCN.</p>
        <div class="drawer-citation">Nguồn: Tài liệu Phần 3; Tổng cục Thống kê.</div>
      `
    },
    {
      id: 'b3_2',
      parentId: 'b3',
      branch: 'b3',
      level: 'leaf',
      wide: true,
      x: 2280,
      y: -820,
      cx: 575,
      cy: -214,
      zoom: 1.6,
      mapTitle: '3.2 Thành tựu Kinh tế',
      image: 'assets/illus-economy.jpg',
      imageCaption: 'KTTT định hướng XHCN · Thu nhập TB cao',
      eyebrow: 'Mục 3.2 · Thành tựu Kinh tế',
      title: 'Kinh tế thị trường định hướng XHCN (1986–2026)',
      subtitle: 'Quy mô kinh tế mở rộng hơn 60 lần; chính thức vào nhóm thu nhập trung bình cao.',
      bodyHtml: `
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-val">514 tỷ $</span>
            <span class="kpi-lbl">GDP 2025 (+8,02%); 9T/2026 +9,01%</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">5.026 $</span>
            <span class="kpi-lbl">GDP/người 2025 (WB: TB cao 07/2026)</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">930 tỷ $</span>
            <span class="kpi-lbl">XNK 2025 · Xuất siêu 10 năm liền</span>
          </div>
        </div>
        <div class="chart-wrap">
          <div class="chart-caption">
            <span>Chuyển dịch cơ cấu GDP (%)</span>
            <span>1986 vs 2025</span>
          </div>
          <svg viewBox="0 0 460 76" width="100%" height="76" role="img" aria-label="Biểu đồ chuyển dịch cơ cấu GDP 1986 và 2025">
            <!-- 1986 Bar -->
            <text x="0" y="16" fill="currentColor" font-size="11" font-weight="600" opacity="0.85">1986</text>
            <rect x="44" y="5" width="156" height="16" rx="3" fill="#d45d5d"/>
            <text x="122" y="16.5" fill="#fff" font-size="9.5" font-weight="600" text-anchor="middle">NN 38,1%</text>
            <rect x="202" y="5" width="118" height="16" rx="3" fill="#e2b354"/>
            <text x="261" y="16.5" fill="#14110a" font-size="9.5" font-weight="700" text-anchor="middle">CN-XD 28,9%</text>
            <rect x="322" y="5" width="136" height="16" rx="3" fill="#42a89a"/>
            <text x="390" y="16.5" fill="#fff" font-size="9.5" font-weight="600" text-anchor="middle">DV 33,0%</text>

            <!-- 2025 Bar -->
            <text x="0" y="48" fill="currentColor" font-size="11" font-weight="600" opacity="0.85">2025</text>
            <rect x="44" y="37" width="48" height="16" rx="3" fill="#d45d5d"/>
            <text x="68" y="48.5" fill="#fff" font-size="8.5" font-weight="600" text-anchor="middle">11,6%</text>
            <rect x="94" y="37" width="154" height="16" rx="3" fill="#e2b354"/>
            <text x="171" y="48.5" fill="#14110a" font-size="9.5" font-weight="700" text-anchor="middle">CN-XD 37,65%</text>
            <rect x="250" y="37" width="175" height="16" rx="3" fill="#42a89a"/>
            <text x="337" y="48.5" fill="#fff" font-size="9.5" font-weight="600" text-anchor="middle">Dịch vụ 42,75%</text>
            <rect x="427" y="37" width="31" height="16" rx="3" fill="#768ce0"/>
            <text x="442.5" y="48.5" fill="#fff" font-size="8" font-weight="600" text-anchor="middle">8%</text>

            <!-- Legend -->
            <text x="44" y="70" fill="currentColor" font-size="9.5" opacity="0.68">■ Nông nghiệp   ■ Công nghiệp - Xây dựng   ■ Dịch vụ   ■ Thuế sản phẩm (7,96%)</text>
          </svg>
        </div>
        <ul class="mm-list">
          <li><strong>Đa dạng sở hữu:</strong> Kinh tế nhà nước chủ đạo; kinh tế tư nhân (~1 triệu DN, &gt;5 triệu hộ) đóng góp ~50% GDP, ~82% lao động (NQ 68-NQ/TW).</li>
          <li><strong>Hội nhập sâu:</strong> 17/20 FTA có hiệu lực; FDI đăng ký 2025 đạt 38,42 tỷ USD (thực hiện 27,62 tỷ USD).</li>
        </ul>
      `,
      footerHint: 'Bấm Chi tiết để xem trọn Bảng 1 số liệu kinh tế',
      detailTitle: '3.2. Bảng tổng hợp chỉ tiêu kinh tế qua 40 năm Đổi mới',
      detailTag: 'Nhánh III · Mục 3.2',
      detailHtml: `
        <h4>Bảng 1. Các chỉ tiêu kinh tế chủ yếu (1986–2026)</h4>
        <table class="drawer-table">
          <thead>
            <tr><th>Chỉ tiêu</th><th>Đầu Đổi mới</th><th>Mới nhất (2025–2026)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Quy mô &amp; tăng trưởng GDP</strong></td><td>~8 tỷ USD; lạm phát 774,7% (1986)</td><td>514 tỷ USD (+8,02% năm 2025); 9T/2026 ước +9,01%</td></tr>
            <tr><td><strong>Thu nhập / người</strong></td><td>~74–86 USD (1986)</td><td>GDP: 5.026 USD (2025); GNI Atlas: 4.970 USD (vượt ngưỡng 4.636 USD — WB 01/7/2026)</td></tr>
            <tr><td><strong>Cơ cấu GDP</strong></td><td>NN 38,1%; CN-XD 28,9%; DV 33,0%</td><td>NN 11,64%; CN-XD 37,65%; DV 42,75%; Thuế SP 7,96%</td></tr>
            <tr><td><strong>Xuất nhập khẩu</strong></td><td>Khép kín, nhập siêu kéo dài</td><td>930,05 tỷ USD, xuất siêu 20,03 tỷ USD (2025); 1.137,17 tỷ USD (11T/2026)</td></tr>
            <tr><td><strong>Vốn FDI</strong></td><td>Chưa đáng kể (trước Luật 1987)</td><td>2025: 38,42 tỷ đăng ký / 27,62 tỷ thực hiện; 11T/2026: 58,11 tỷ đăng ký</td></tr>
          </tbody>
        </table>
        <h4>Điểm cần lưu ý khách quan</h4>
        <p>Khu vực FDI đóng góp <strong>77,3%</strong> kim ngạch xuất khẩu năm 2025 — cho thấy sức hút hội nhập lớn, đồng thời đặt ra yêu cầu nâng cao năng lực tự chủ cho doanh nghiệp nội địa.</p>
        <div class="drawer-citation">Nguồn: Cục Thống kê (2026a, 2026b, 2026c); World Bank (01/7/2026); Bộ Công Thương (2026).</div>
      `
    },
    {
      id: 'b3_3',
      parentId: 'b3',
      branch: 'b3',
      level: 'leaf',
      wide: true,
      x: 2020,
      y: -260,
      cx: 575,
      cy: -150,
      zoom: 1.6,
      mapTitle: '3.3 Thành tựu Chính trị',
      image: 'assets/illus-economy.jpg',
      imageCaption: 'Nhà nước pháp quyền & Tinh gọn bộ máy',
      eyebrow: 'Mục 3.3 · Thành tựu Chính trị',
      title: 'Đổi mới hệ thống chính trị &amp; Nhà nước pháp quyền',
      subtitle: 'Đổi mới kinh tế làm trọng tâm đi đôi cải cách chính trị vững chắc, giữ ổn định lâu dài.',
      bodyHtml: `
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-val">14 + 3</span>
            <span class="kpi-lbl">Bộ &amp; cơ quan ngang bộ sau tinh gọn</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">63 → 34</span>
            <span class="kpi-lbl">Tỉnh, thành; chính quyền ĐP 2 cấp</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">71 / 193</span>
            <span class="kpi-lbl">EGDI 2024 (0,7709 · Nhóm Rất cao)</span>
          </div>
        </div>
        <ul class="mm-list">
          <li><strong>Tinh gọn bộ máy (2024–2025):</strong> Bỏ tầng trung gian cấp huyện (từ 01/7/2025), giảm chi thường xuyên, tăng phân cấp cơ sở.</li>
          <li><strong>Nhà nước pháp quyền XHCN:</strong> Phân công, phối hợp, kiểm soát quyền lực; hiến định bảo đảm quyền con người (HP 2013 sửa đổi 2025; NQ 27-NQ/TW).</li>
          <li><strong>Đổi mới lãnh đạo của Đảng:</strong> Lãnh đạo bằng đường lối và thể chế hóa thành pháp luật; kiểm soát quyền lực, phòng chống tham nhũng (NQ 28-NQ/TW; Đại hội XIV).</li>
        </ul>
      `,
      footerHint: 'KTTT tự đổi mới để đồng bộ với CSHT mới',
      detailTitle: '3.3. Dấu mốc đổi mới lĩnh vực chính trị (1986–2026)',
      detailTag: 'Nhánh III · Mục 3.3',
      detailHtml: `
        <h4>Bảng 2. Kết quả tiêu biểu trong đổi mới chính trị</h4>
        <table class="drawer-table">
          <thead>
            <tr><th>Trụ cột</th><th>Kết quả chính</th><th>Văn bản dẫn chiếu</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Tinh gọn bộ máy</strong></td><td>Chính phủ còn 14 bộ và 3 cơ quan ngang bộ; sắp xếp 63 xuống 34 tỉnh, thành; chính quyền địa phương 2 cấp từ 01/7/2025.</td><td>NQ 18-NQ/TW; NQ 202 &amp; 203/2025/QH15</td></tr>
            <tr><td><strong>Nhà nước pháp quyền</strong></td><td>Hiến định khái niệm (2001), kiểm soát quyền lực &amp; Chương II quyền con người (2013), 8 đặc trưng (2022).</td><td>HP 1992 (sửa 2001), HP 2013 (sửa 2025); NQ 27-NQ/TW</td></tr>
            <tr><td><strong>Phương thức lãnh đạo</strong></td><td>Khắc phục bao biện làm thay; kiểm soát quyền lực; triển khai nhiệm kỳ Đại hội XIV (01/2026).</td><td>NQ 28-NQ/TW (2022)</td></tr>
            <tr><td><strong>Chính phủ số &amp; Dân chủ</strong></td><td>Cổng DVCQG, Đề án 06 (VNeID); EGDI 2024 đạt 0,7709 (+15 bậc, hạng 71/193); phương châm “dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng”.</td><td>UN E-Government Survey (2024)</td></tr>
          </tbody>
        </table>
        <div class="drawer-citation">Nguồn: Tài liệu Phần 3; Văn kiện Đảng; Báo cáo LHQ (2024).</div>
      `
    },

    /* ===================== NHÁNH 4: VĂN HÓA, XÃ HỘI, ĐỐI NGOẠI & TỔNG KẾT ===================== */
    {
      id: 'b4',
      parentId: 'root',
      branch: 'b4',
      level: 'branch',
      x: 1050,
      y: 760,
      cx: 575,
      cy: 20,
      zoom: 1.6,
      mapTitle: 'IV. VH - XH - ĐỐI NGOẠI & TỔNG KẾT',
      image: 'assets/illus-culture-world.jpg',
      imageCaption: 'Định hướng XHCN vì con người & hội nhập',
      eyebrow: 'Nhánh IV · Phần 4',
      title: 'Văn hóa, Xã hội, Đối ngoại &amp; Tổng kết luận điểm',
      subtitle: 'Chứng minh tính định hướng XHCN vì con người, bản sắc trong hội nhập và kiểm chứng cả 3 vế luận điểm.',
      bodyHtml: `
        <ul class="mm-list">
          <li><strong>4.1 Văn hóa:</strong> Nền tảng tinh thần, đặt con người làm trung tâm, hội nhập không “hòa tan”.</li>
          <li><strong>4.2 Xã hội:</strong> Tăng trưởng gắn công bằng; nghèo đa chiều ~1,3%, HDI đạt 0,769.</li>
          <li><strong>4.3 Đối ngoại:</strong> Từ bị bao vây → quan hệ ngoại giao 194 quốc gia.</li>
          <li><strong>4.4 Tổng kết:</strong> Đối chiếu 3 vế luận điểm &amp; nhận diện thẳng thách thức.</li>
        </ul>
      `,
      footerHint: 'Khép kín mạch chứng minh từ lý luận đến thực tiễn',
      detailTitle: 'Vai trò của Nhánh IV trong toàn bài',
      detailTag: 'Nhánh IV · Phần 4',
      detailHtml: `
        <h4>Chứng minh bản chất XHCN của con đường phát triển</h4>
        <p>Nếu tăng trưởng kinh tế thuần túy chưa đủ để phân biệt bản chất chế độ, thì thành tựu về <strong>văn hóa</strong> (ý thức xã hội mới), <strong>xã hội</strong> (giảm nghèo, an sinh, HDI) và <strong>đối ngoại</strong> (hội nhập mà giữ vững độc lập, tự chủ) là minh chứng trực tiếp cho mục tiêu và định hướng xã hội chủ nghĩa.</p>
        <div class="drawer-citation">Nguồn: Tài liệu Phần 4; Giáo trình Triết học Mác - Lênin (2021), Chương 3.</div>
      `
    },
    {
      id: 'b4_1',
      parentId: 'b4',
      branch: 'b4',
      level: 'leaf',
      x: 2020,
      y: 260,
      cx: 575,
      cy: 96,
      zoom: 1.6,
      mapTitle: '4.1 Thành tựu Văn hóa',
      image: 'assets/illus-culture-world.jpg',
      imageCaption: 'Bản sắc dân tộc – Hội nhập không hòa tan',
      eyebrow: 'Mục 4.1 · Văn hóa',
      title: 'Xây dựng KTTT &amp; Ý thức xã hội XHCN',
      subtitle: 'Văn hóa là nền tảng tinh thần, động lực phát triển và “căn cước” của dân tộc.',
      bodyHtml: `
        <ul class="mm-list">
          <li><strong>Giữ vững nền tảng tư tưởng:</strong> Chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh tác động tích cực trở lại đời sống kinh tế.</li>
          <li><strong>Con người là trung tâm:</strong> Vừa là mục tiêu, vừa là động lực (hướng đến chân – thiện – mỹ, NQ TW 9 khóa XI).</li>
          <li><strong>Hội nhập không “hòa tan”:</strong> Kế thừa tinh hoa nhân loại song song bảo vệ bản sắc dân tộc và giáo dục ý thức pháp luật.</li>
        </ul>
      `,
      footerHint: 'Bác bỏ thuyết kỹ trị, thuyết hội tụ xóa nhòa bản chất chế độ',
      detailTitle: '4.1. Cơ sở lý luận, thành tựu và hạn chế về Văn hóa',
      detailTag: 'Nhánh IV · Mục 4.1',
      detailHtml: `
        <h4>Cơ sở lý luận</h4>
        <p>Ý thức xã hội tác động trở lại tồn tại xã hội (Ph. Ăngghen chỉ rõ chính trị, pháp luật, triết học, văn học, nghệ thuật đều dựa trên cơ sở kinh tế nhưng tác động ngược lại cơ sở kinh tế).</p>
        <h4>Ý nghĩa đối với luận điểm</h4>
        <p>Cho thấy Việt Nam bỏ qua sự thống trị của kiến trúc thượng tầng TBCN nhưng vẫn tiếp thu tinh hoa văn minh nhân loại; bác bỏ thuyết kỹ trị, thuyết hội tụ vốn tuyệt đối hóa kỹ thuật và xóa nhòa sự khác biệt về bản chất chế độ.</p>
        <h4>Hạn chế cần nhìn nhận</h4>
        <p>Tàn dư tư tưởng, tâm lý lạc hậu của xã hội cũ còn tồn tại; mặt trái của kinh tế thị trường làm nảy sinh lối sống thực dụng, cá nhân chủ nghĩa.</p>
        <div class="drawer-citation">Nguồn: Giáo trình (2021), tr. 429, 446–447, 484–488; Tài liệu Phần 4.</div>
      `
    },
    {
      id: 'b4_2',
      parentId: 'b4',
      branch: 'b4',
      level: 'leaf',
      wide: true,
      x: 2300,
      y: 800,
      cx: 575,
      cy: 158,
      zoom: 1.6,
      mapTitle: '4.2 Thành tựu Xã hội',
      image: 'assets/illus-culture-world.jpg',
      imageCaption: 'Con người là trung tâm · HDI 0,769',
      eyebrow: 'Mục 4.2 · Xã hội',
      title: 'Tăng trưởng gắn tiến bộ &amp; công bằng xã hội',
      subtitle: 'Con người là mục tiêu cao nhất: dân giàu, nước mạnh, dân chủ, công bằng, văn minh.',
      bodyHtml: `
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-val">~1,3%</span>
            <span class="kpi-lbl">Hộ nghèo đa chiều 2025 (từ 58,1% năm 1993)</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">0,769</span>
            <span class="kpi-lbl">HDI 2025 (+55% từ 1990 · Hạng 96/193)</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">1,1 triệu tỷ</span>
            <span class="kpi-lbl">Chi an sinh 2021–2025 (17% tổng chi)</span>
          </div>
        </div>
        <div class="chart-wrap">
          <div class="chart-caption">
            <span>Tiến trình Chỉ số Phát triển Con người (HDI)</span>
            <span>UNDP (1990 → 2025)</span>
          </div>
          <svg viewBox="0 0 460 54" width="100%" height="54" role="img" aria-label="Biểu đồ tăng trưởng HDI từ 0.496 năm 1990 lên 0.769 năm 2025">
            <text x="0" y="16" fill="currentColor" font-size="11" font-weight="600" opacity="0.8">1990</text>
            <rect x="46" y="6" width="350" height="12" rx="6" fill="currentColor" opacity="0.1"/>
            <rect x="46" y="6" width="174" height="12" rx="6" fill="#768ce0" opacity="0.65"/>
            <text x="406" y="16" fill="currentColor" font-size="11" font-weight="700">0,496</text>

            <text x="0" y="42" fill="currentColor" font-size="11" font-weight="600" opacity="0.8">2025</text>
            <rect x="46" y="32" width="350" height="12" rx="6" fill="currentColor" opacity="0.1"/>
            <rect x="46" y="32" width="269" height="12" rx="6" fill="#768ce0"/>
            <text x="406" y="42" fill="#768ce0" font-size="11.5" font-weight="700">0,769</text>
          </svg>
        </div>
        <ul class="mm-list">
          <li><strong>Cơ cấu giai cấp:</strong> Giai cấp công nhân lớn mạnh; củng cố liên minh công - nông - trí thức và ổn định chính trị - xã hội.</li>
        </ul>
      `,
      footerHint: 'Lưu ý: Vẫn còn phân hóa (HDI điều chỉnh bất bình đẳng giảm 16,3%)',
      detailTitle: '4.2. Thành tựu và thách thức về Xã hội',
      detailTag: 'Nhánh IV · Mục 4.2',
      detailHtml: `
        <h4>Ý nghĩa đối với luận điểm</h4>
        <p>Kinh tế thị trường tự nó không bảo đảm công bằng xã hội. Việc giảm mạnh tỷ lệ hộ nghèo (từ <strong>58,1%</strong> năm 1993 xuống <strong>4,4%</strong> năm 2021 và còn khoảng <strong>1,3%</strong> năm 2025 theo chuẩn đa chiều), dành 17% tổng chi ngân sách cho an sinh xã hội và nâng HDI lên nhóm cao (<strong>0,769</strong>) chứng tỏ QHSX và KTTT đang được định hướng theo mục tiêu XHCN.</p>
        <h4>Hạn chế cần nêu thẳng</h4>
        <p>Nền kinh tế nhiều thành phần vẫn còn cơ sở nảy sinh khuynh hướng tự phát lên TBCN. Theo UNDP, khi điều chỉnh theo bất bình đẳng, HDI Việt Nam năm 2023 giảm <strong>16,3%</strong> do chênh lệch tiếp cận y tế, giáo dục và thu nhập.</p>
        <div class="drawer-citation">Nguồn: Giáo trình (2021), tr. 357–361, 394; UNDP (HDR 2026); VietnamPlus; VOV.</div>
      `
    },
    {
      id: 'b4_3',
      parentId: 'b4',
      branch: 'b4',
      level: 'leaf',
      wide: true,
      x: 2100,
      y: 1340,
      cx: 575,
      cy: 220,
      zoom: 1.6,
      mapTitle: '4.3 Thành tựu Đối ngoại',
      image: 'assets/illus-culture-world.jpg',
      imageCaption: 'Quan hệ ngoại giao 194 quốc gia',
      eyebrow: 'Mục 4.3 · Đối ngoại',
      title: 'Hội nhập quốc tế sâu rộng, giữ vững tự chủ',
      subtitle: 'Từ bị bao vây, cấm vận → kết hợp sức mạnh dân tộc với sức mạnh thời đại.',
      bodyHtml: `
        <div class="timeline-row">
          <div class="tl-item"><div class="tl-year">1995</div><div class="tl-text">Gia nhập ASEAN (thành viên thứ 7)</div></div>
          <div class="tl-item"><div class="tl-year">2006–2007</div><div class="tl-text">Đăng cai APEC; gia nhập WTO</div></div>
          <div class="tl-item"><div class="tl-year">2008–2010</div><div class="tl-text">Ủy viên HĐBA LHQ; Chủ tịch ASEAN</div></div>
        </div>
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-val">194</span>
            <span class="kpi-lbl">Quốc gia có quan hệ ngoại giao</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">5 / 5</span>
            <span class="kpi-lbl">Đối tác CLTD với 5 nước P5 HĐBA</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-val">42 · 70+</span>
            <span class="kpi-lbl">Đối tác toàn diện trở lên · Tổ chức QT</span>
          </div>
        </div>
        <ul class="mm-list">
          <li><strong>Hiện thực hóa phát triển rút ngắn:</strong> Giao lưu quốc tế giúp tiếp thu vốn, công nghệ, quản trị mà không đánh mất độc lập, tự chủ.</li>
        </ul>
      `,
      footerHint: 'Bằng chứng trực tiếp cho vế “phù hợp xu thế thời đại”',
      detailTitle: '4.3. Cơ sở lý luận và thành tựu Đối ngoại',
      detailTag: 'Nhánh IV · Mục 4.3',
      detailHtml: `
        <h4>Cơ sở lý luận trong giáo trình</h4>
        <ul>
          <li><strong>Quy luật kế thừa &amp; giao lưu quốc tế:</strong> Mở cửa, hợp tác giúp nước đi sau rút ngắn tiến trình lịch sử.</li>
          <li><strong>Đối nội – Đối ngoại bổ trợ nhau:</strong> Ổn định đối nội tạo uy tín đối ngoại; uy tín đối ngoại tạo môi trường hòa bình, thu hút đầu tư phục vụ đối nội.</li>
          <li><strong>Xu thế thời đại (GT, tr. 418):</strong> Đối thoại, hòa giải và tôn trọng độc lập, tự chủ ngày càng chiếm ưu thế.</li>
        </ul>
        <h4>Số liệu cuối năm 2025</h4>
        <p>Việt Nam có quan hệ ngoại giao với <strong>194 quốc gia</strong> (gồm toàn bộ 193 thành viên LHQ), <strong>42 nước</strong> từ Đối tác toàn diện trở lên, Đối tác chiến lược toàn diện với cả <strong>5 thành viên thường trực HĐBA LHQ</strong> và là thành viên hơn <strong>70 tổ chức</strong> khu vực, quốc tế.</p>
        <div class="drawer-citation">Nguồn: Giáo trình (2021), tr. 369–371, 383–384, 394–396, 418; Báo cáo tổng kết 40 năm Đổi mới.</div>
      `
    },
    {
      id: 'b4_4',
      parentId: 'b4',
      branch: 'b4',
      level: 'leaf',
      wide: true,
      x: 1280,
      y: 1520,
      cx: 575,
      cy: 282,
      zoom: 1.6,
      mapTitle: '4.4 Tổng kết & Thách thức',
      image: 'assets/illus-culture-world.jpg',
      imageCaption: 'Kiểm chứng 3 vế luận điểm Nhóm 12',
      eyebrow: 'Mục 4.4 · Tổng kết &amp; Thách thức',
      title: 'Khẳng định 3 vế luận điểm &amp; Thách thức hiện nay',
      subtitle: '40 năm Đổi mới đạt thành tựu to lớn, có ý nghĩa lịch sử, song vẫn là quá trình lâu dài, nhiều thử thách.',
      bodyHtml: `
        <div class="tier-stack">
          <div class="tier-item">
            <span class="tier-badge">Quy luật</span>
            <span class="tier-desc">Tác động đồng bộ <strong>LLSX – QHSX – KTTT</strong> theo quy luật phát triển rút ngắn.</span>
          </div>
          <div class="tier-item">
            <span class="tier-badge">Thực tiễn VN</span>
            <span class="tier-desc">Kinh tế làm trung tâm + chính trị vững chắc; giữ <strong>đổi mới – ổn định – phát triển</strong>.</span>
          </div>
          <div class="tier-item">
            <span class="tier-badge">Thời đại</span>
            <span class="tier-desc">Kết hợp sức mạnh dân tộc &amp; thời đại; <strong>194 quốc gia</strong>, đối thoại, hội nhập tự chủ.</span>
          </div>
        </div>
        <div class="mini-box" style="margin-top:6px;">
          <h4>Thách thức cần tiếp tục giải quyết</h4>
          <p>Nguy cơ tụt hậu &amp; bẫy thu nhập trung bình; năng lực DN nội địa (FDI chiếm 77,3% XK); suy thoái, tham nhũng; mặt trái kinh tế thị trường; “diễn biến hòa bình” &amp; biến đổi khí hậu.</p>
        </div>
      `,
      footerHint: 'Kết luận: Lựa chọn đúng đắn, có cơ sở khoa học & thực tiễn',
      detailTitle: '4.4. Đối chiếu 3 vế luận điểm, Thách thức và Kết luận',
      detailTag: 'Nhánh IV · Tổng kết',
      detailHtml: `
        <h4>Đối chiếu 3 vế của luận điểm</h4>
        <table class="drawer-table">
          <thead>
            <tr><th>Vế luận điểm</th><th>Căn cứ lý luận</th><th>Bằng chứng thực tiễn 40 năm</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Phù hợp quy luật khách quan</strong></td><td>Tính quy luật “bỏ qua” HTKT-XH; đồng bộ LLSX – QHSX – KTTT.</td><td>KTTT &amp; ý thức xã hội mới xây dựng song song kinh tế thị trường định hướng XHCN.</td></tr>
            <tr><td><strong>Phù hợp thực tiễn VN</strong></td><td>Xuất phát điểm thấp; đổi mới kinh tế trung tâm, chính trị từng bước vững chắc.</td><td>Ổn định chính trị - xã hội; củng cố liên minh công - nông - trí; giảm nghèo mạnh.</td></tr>
            <tr><td><strong>Phù hợp xu thế thời đại</strong></td><td>CMCN hiện đại, toàn cầu hóa, đối thoại thay đối đầu.</td><td>Quan hệ 194 quốc gia, 17 FTA hiệu lực, vị thế tăng mà vẫn giữ độc lập, tự chủ.</td></tr>
          </tbody>
        </table>
        <h4>Những thách thức nhìn thẳng</h4>
        <ul>
          <li><strong>Bên ngoài:</strong> “Diễn biến hòa bình”, biến động địa chính trị, biến đổi khí hậu, an ninh mạng.</li>
          <li><strong>Bên trong:</strong> Suy thoái tư tưởng, tham nhũng; mặt trái thị trường; bẫy thu nhập trung bình; năng suất lao động và tính tự chủ của doanh nghiệp nội địa; lợi thế lao động giá rẻ giảm dần.</li>
        </ul>
        <h4>Kết luận</h4>
        <p>Thực tiễn 40 năm không chỉ cho thấy Việt Nam <em>có thể</em> bỏ qua chế độ TBCN, mà còn chỉ rõ cách làm: tôn trọng quy luật, xuất phát từ thực tiễn, kế thừa thành tựu nhân loại và đặt con người ở vị trí trung tâm.</p>
        <div class="drawer-citation">Nguồn: Giáo trình Triết học Mác - Lênin (2021); Văn kiện Đại hội XIV (2026) &amp; Báo cáo tổng kết 40 năm Đổi mới.</div>
      `
    }
  ];

  /* ===================== 23-STEP PRESENTATION FLIGHT SCRIPT =====================
     Trượt dọc sơ đồ: Toàn cảnh → Trung tâm → Khai thác Nhánh 1 → Trượt ngược về
     → Khai thác Nhánh 2 → Trượt ngược về → Khai thác Nhánh 3 → Trượt ngược về
     → Khai thác Nhánh 4 → Toàn cảnh Kết thúc.
  ============================================================================== */
  const STEPS = [
    { type: 'intro', target: null, label: 'Mở đầu · Thuyết trình Nhóm 12', branch: 'overview' },
    { type: 'overview', target: null, label: 'Toàn cảnh sơ đồ tư duy · Nhóm 12', branch: 'overview' },
    { type: 'node', target: 'root', label: 'Trung tâm: Luận điểm Nhóm 12', branch: 'overview' },

    // Nhánh 1
    { type: 'node', target: 'b1', label: 'Nhánh I: Cơ sở lý luận Hình thái KT-XH', branch: 'b1' },
    { type: 'node', target: 'b1_1', label: '1.1 Khái niệm Hình thái kinh tế - xã hội', branch: 'b1' },
    { type: 'node', target: 'b1_2', label: '1.2 Kết cấu 3 yếu tố & 2 Quy luật biện chứng', branch: 'b1' },
    { type: 'node', target: 'b1_3', label: '1.3 Quá trình lịch sử - tự nhiên & Hai con đường', branch: 'b1' },
    { type: 'return', target: 'root', label: 'Trở về trung tâm · Từ Lý luận sang Thực tiễn VN', branch: 'overview', zoomFactor: 0.42 },

    // Nhánh 2
    { type: 'node', target: 'b2', label: 'Nhánh II: Tính tất yếu & Cơ sở ở Việt Nam', branch: 'b2' },
    { type: 'node', target: 'b2_1', label: '2.1 Thực chất “bỏ qua chế độ TBCN”', branch: 'b2' },
    { type: 'node', target: 'b2_2', label: '2.2 Bốn điều kiện khách quan', branch: 'b2' },
    { type: 'node', target: 'b2_3', label: '2.3 Bốn nhân tố chủ quan quyết định', branch: 'b2' },
    { type: 'return', target: 'root', label: 'Trở về trung tâm · Kiểm chứng qua 40 năm Đổi mới', branch: 'overview', zoomFactor: 0.42 },

    // Nhánh 3
    { type: 'node', target: 'b3', label: 'Nhánh III: 40 năm Đổi mới — Kinh tế & Chính trị', branch: 'b3' },
    { type: 'node', target: 'b3_1', label: '3.1 Bước ngoặt Đổi mới (Đại hội VI - 1986)', branch: 'b3' },
    { type: 'node', target: 'b3_2', label: '3.2 Thành tựu Kinh tế & Chuyển dịch cơ cấu', branch: 'b3' },
    { type: 'node', target: 'b3_3', label: '3.3 Thành tựu Chính trị & Tinh gọn bộ máy', branch: 'b3' },
    { type: 'return', target: 'root', label: 'Trở về trung tâm · Tiếp tục Nhánh Văn hóa - Xã hội - Đối ngoại', branch: 'overview', zoomFactor: 0.42 },

    // Nhánh 4
    { type: 'node', target: 'b4', label: 'Nhánh IV: Văn hóa, Xã hội, Đối ngoại & Tổng kết', branch: 'b4' },
    { type: 'node', target: 'b4_1', label: '4.1 Thành tựu Văn hóa & Hệ tư tưởng', branch: 'b4' },
    { type: 'node', target: 'b4_2', label: '4.2 Thành tựu Xã hội: Giảm nghèo & HDI', branch: 'b4' },
    { type: 'node', target: 'b4_3', label: '4.3 Thành tựu Đối ngoại & Hội nhập 194 nước', branch: 'b4' },
    { type: 'node', target: 'b4_4', label: '4.4 Tổng kết 3 vế luận điểm & Thách thức', branch: 'b4' },

    // Grand Finale Overview -> Outro Thank You Slide
    { type: 'finale', target: null, label: 'Tổng thể sơ đồ tư duy · Khép kín luận điểm', branch: 'overview' },
    { type: 'outro', target: null, label: 'Kết thúc · Cảm ơn lắng nghe', branch: 'overview' }
  ];

  return { NODES, STEPS };
})();
