// Union 타입 추가
export type LoadStatus = "loading" | "success" | "error"; // 불러오기 상태
export type ViewMode = "list" | "detail"; // 지금 보이는 화면

// 리뷰 작성 폼용 타입
export type ReviewInput = {
  author: string;
  rating: number;
  content: string;
};

// ① Union 타입
export type Genre =
  | "SF/판타지"
  | "공포/스릴러"
  | "애니메이션"
  | "코미디"
  | "액션"
  | "드라마";

export type AgeRating = "ALL" | "12" | "15" | "18";

export type ShowStatus = "상영 예정" | "상영 중" | "상영 종료";

// ② 객체 타입

// 영화 정보
export type Movie = {
  id: number;
  title: string; // 제목
  englishTitle: string; // 영어 제목
  tagline: string; // 홍보문구
  genres: Genre[]; // 장르
  ageRating: AgeRating; // 등급
  status: ShowStatus; // 상영 여부
  releaseDate: string; // 개봉일 "YYYY-MM-DD"
  runtime: number; // 분 단위
  director: string; // 감독
  synopsis: string; // 줄거리
  posterUrl: string; // 포스터 배경 Tailwind 클래스
  cast: CastMember[]; // 출연진
  reviews: Review[]; // 리뷰
};

/* 출연진 정보 */
export type CastMember = {
  id: number;
  character: string; // 역할
  isLead: boolean; // 주연 여부
  photoUrl: string; // 출연진 사진
};

/** 관람객 리뷰 정보 */
export type Review = {
  id: number;
  author: string; // 닉네임
  rating: number; // 평점
  content: string; // 의견
  createdAt: string; // 작성일
  likes: number; // 좋아요! 수
};
