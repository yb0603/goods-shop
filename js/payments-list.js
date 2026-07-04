// 결제내역 조회+렌더링 공용 함수. my-payments.js / admin.js 둘 다 사용한다.
// 쿼리는 항상 동일하고, DB의 RLS 정책이 "본인 것만" 또는 "전체"로 알아서 필터링해준다.

async function renderPayments(containerEl, { showEmailColumn }) {
  const { data, error } = await supabaseClient
    .from("payments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    containerEl.innerHTML = `<p class="empty-state">결제내역을 불러오지 못했습니다: ${error.message}</p>`;
    return;
  }

  if (!data || data.length === 0) {
    containerEl.innerHTML = `<p class="empty-state">결제내역이 없습니다.</p>`;
    return;
  }

  const emailHeader = showEmailColumn ? "<th>구매자</th>" : "";
  const rows = data
    .map((p) => {
      const emailCell = showEmailColumn ? `<td>${p.user_email}</td>` : "";
      const date = new Date(p.created_at).toLocaleString("ko-KR");
      return `
        <tr>
          ${emailCell}
          <td>${p.product_name}</td>
          <td>${Number(p.amount).toLocaleString("ko-KR")}원</td>
          <td><span class="badge">${p.status}</span></td>
          <td>${date}</td>
        </tr>
      `;
    })
    .join("");

  containerEl.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            ${emailHeader}
            <th>상품명</th>
            <th>금액</th>
            <th>상태</th>
            <th>결제일시</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}
