import type { Movie } from "../types";

import daybreakPoster from "./images/daybreak.jpg";
import avengersPoster from "./images/avengers-wide.jpg";
import snowPoster from "./images/snow-wide.jpg";
import chiikawaPoster from "./images/chiikawa-wide.jpg";
import Henderson from "./images/henderson.jpg";
import kane from "./images/kane.jpg";
import Dave from "./images/dave.jpg";

export const movies: Movie[] = [
  // ── 메인 영화 ──
  {
    id: 1,
    title: "SCP-001/여명이 밝아올 때",
    englishTitle: "When Day Breaks",
    tagline: "태양이 뜨는 순간,인류의 재앙이 시작된다.",
    genres: ["SF/판타지", "공포/스릴러"],
    ageRating: "15",
    status: "상영 중",
    releaseDate: "2026-11-25",
    runtime: 38,
    director: "괴물연구소",
    synopsis:
      "태양이 뜨는 순간 세상은 녹아내리고 인간은 괴물이 된다. \n 햇빛이 곧 죽음인 지옥, 인류 멸망의 카운트다운이 지금 시작된다.",
    posterUrl: daybreakPoster,
    cast: [
      { id: 1, character: "데이브", isLead: true, photoUrl: Dave },
      { id: 2, character: "케인 박사", isLead: false, photoUrl: kane },
      { id: 3, character: "핸더슨", isLead: false, photoUrl: Henderson },
    ],
    reviews: [
      {
        id: 1,
        author: "우주덕후",
        rating: 5,
        content:
          "마지막에 노래가 나오는 장면의 연출이 사면초가를 떠올리게 할 만큼 좋았다. 이번 작품이 최고였고, 보고 나서도 여운이 남는다",
        createdAt: "2026-11-27",
        likes: 128,
      },
      {
        id: 2,
        author: "주말영화관",
        rating: 4,
        content: "SCP 시리즈 전체의 마지막을 보는것 같았다..",
        createdAt: "2026-11-30",
        likes: 76,
      },
      {
        id: 3,
        author: "popcorn_lee",
        rating: 4,
        content:
          "원작 설정과 조금 다른 부분은 있지만 영화 한 편을 본 것 같았다! 대만족",
        createdAt: "2026-12-03",
        likes: 41,
      },
    ],
  },

  // ── 추천 영화 ──
  {
    id: 2,
    title: "어벤져스: 둠스데이",
    englishTitle: "Avengers: Doomsday",
    tagline: "'닥터 둠'에 맞서 새로운 어벤져스가 다시 뭉친다",
    genres: ["액션", "SF/판타지"],
    ageRating: "12",
    status: "상영 예정",
    releaseDate: "2026-12-16",
    runtime: 150,
    director: "안소니 루소, 조 루소",
    synopsis:
      "천재 과학자 빅터에서 절대적 존재로 거듭난 '닥터 둠'의 등장으로 전 세계가 사상 초유의 위기에 빠지고, 서로 다른 세계의 히어로들이 새로운 어벤져스로 다시 뭉쳐 모두의 운명을 건 전쟁에 나선다.",
    posterUrl: avengersPoster,
    cast: [],
    reviews: [],
  },
  {
    id: 3,
    title: "폭설",
    englishTitle: "Heavy Snow",
    tagline: "눈 속에 고립된 간이역, 그리고 의문의 시신",
    genres: ["드라마", "공포/스릴러"],
    ageRating: "15",
    status: "상영 중",
    releaseDate: "2026-11-18",
    runtime: 89,
    director: "홍의정, 박선우",
    synopsis:
      "퇴직을 하루 앞둔 역장 갑수는 폭설로 고립된 설오역에서 뒤늦게 도착한 수상한 후임과 인수인계를 이어가던 중, 두 사람 앞에 의문의 시신이 나타난다.",
    posterUrl: snowPoster,
    cast: [],
    reviews: [],
  },
  {
    id: 4,
    title: "극장판 치이카와: 인어 섬의 비밀",
    englishTitle: "Chiikawa the Movie: The Secret of Mermaid Island",
    tagline: "수상한 초대장, 특별한 섬에 숨겨진 비밀은?",
    genres: ["애니메이션", "코미디"],
    ageRating: "ALL",
    status: "상영 중",
    releaseDate: "2026-09-30",
    runtime: 99,
    director: "오이카와 케이",
    synopsis:
      "'특별한 섬으로의 초대' 전단지에 이끌린 치이카와와 친구들이 섬에서 열리는 행사에 참가하기로 하고, 모두가 기대를 안은 채 도착한 섬에서 숨겨진 비밀과 마주한다.",
    posterUrl: chiikawaPoster,
    cast: [],
    reviews: [],
  },
];

/** 메인 영화 1편 */
export const mainMovie: Movie = movies[0];

/** 추천 영화 3편 */
export const recommendedMovies: Movie[] = movies.slice(1);
