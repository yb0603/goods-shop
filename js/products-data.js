// 상품 데이터는 DB 테이블 없이 여기에 하드코딩한다 (관리자 상품 관리 기능은 요청되지 않음).
// 이미지는 davelee-fun.github.io(강의용 공개 이미지 목록)가 사용하는 이미지를 그대로 사용.
// 가격은 원본에 없어서 임의로 정한 금액.
const PRODUCTS = [
  {
    id: "p1",
    name: "보몽드 순면스퀘어 솔리드 누빔매트커버, 다크블루",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2018/09/18/11/8/6964dd11-7ff2-448d-8462-db07e3ca2a5f.jpg",
    price: 39000,
  },
  {
    id: "p2",
    name: "슈에뜨룸 선인장 리플 침구 세트, 베이지",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2017/05/15/16/3/cd40fc67-e838-4f5d-b90a-45b0f0336729.jpg",
    price: 45000,
  },
  {
    id: "p3",
    name: "선우랜드 레인보우 2단 문걸이용 옷걸이, 화이트",
    imageUrl: "https://static.coupangcdn.com/image/product/image/vendoritem/2015/10/16/3000156691/82761df2-59fb-4970-a67e-cea8bfcd8cac.jpg",
    price: 15000,
  },
  {
    id: "p4",
    name: "보드래 헬로우 누빔 매트리스커버, 핑크",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2020/02/25/12/2/a775b261-1ad7-4bad-873e-85ed4221f091.jpg",
    price: 32000,
  },
  {
    id: "p5",
    name: "보드래 퍼펙트 누빔 매트리스커버, 차콜",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2017/10/11/16/6/bf3b2157-528d-4b24-9991-b601a24f4c6f.jpg",
    price: 35000,
  },
  {
    id: "p6",
    name: "피아블 클래식 방수 매트리스커버, 화이트",
    imageUrl: "https://static.coupangcdn.com/image/product/image/vendoritem/2018/11/28/3647689009/d72a996d-1e4e-42be-a23c-f9f6872214bb.jpg",
    price: 29000,
  },
  {
    id: "p7",
    name: "더자리 에코항균 마이크로 매트리스커버, 밀키차콜그레이",
    imageUrl: "https://static.coupangcdn.com/image/product/image/vendoritem/2019/06/11/3361297461/699c49cc-5f9f-4927-ab26-b184f90c1571.jpg",
    price: 33000,
  },
  {
    id: "p8",
    name: "더자리 프레쉬 퓨어 매트리스 커버, 퓨어 차콜그레이",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2018/10/26/16/9/c6dfa004-442c-4f48-9ff1-b76d81bae046.jpg",
    price: 31000,
  },
  {
    id: "p9",
    name: "몽쉐어 알러스킨 항균 매트리스 커버, 카키그레이",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2019/04/01/22/6/f9566f49-cf8c-48dd-bc73-b543a3f47f62.jpg",
    price: 37000,
  },
  {
    id: "p10",
    name: "코멧 홈 40수 트윌 순면 100% 홑겹 매트리스커버, 그레이",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/12859794410743-0ab1b2fe-1cd4-4599-b38a-3fb22f3bf620.jpg",
    price: 27000,
  },
  {
    id: "p11",
    name: "패브릭아트 항균 마이크로 원단 매트리스 커버, 아이보리",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2019/03/28/19/3/2d9f9b52-0cc9-424f-8639-8f298429d244.jpg",
    price: 28000,
  },
  {
    id: "p12",
    name: "바숨 순면 누빔 침대 매트리스커버, 차콜",
    imageUrl: "https://static.coupangcdn.com/image/retail/images/2017/10/19/15/4/95b93d25-7014-458a-a2a5-9b93189cdcef.jpg",
    price: 34000,
  },
];
