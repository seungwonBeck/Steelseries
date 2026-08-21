import { assetUrl } from '../utils/assetUrl'

export const catalogMeta = {
  source: 'SteelSeries Korea',
  sourceUrl: 'https://steelseries.com/ko-kr',
  checkedAt: '2026-08-21',
  sourcePriceCurrency: 'USD',
  exchangeRate: 1416.06,
  exchangeRateSource: 'Korea Customs Service',
  exchangeRateCheckedAt: '2026-08-21',
  priceNote: '공식 USD 표시 가격에 1 USD = ₩1,416.06을 적용하고 100원 단위로 반올림한 참고 가격입니다.',
}

const catalogProducts = [
  {
    "id": 1,
    "code": "H-01",
    "name": "Arctis GameBuds",
    "category": "헤드셋",
    "bestSeller": true,
    "price": "₩257,700",
    "tagline": "액티브 노이즈 캔슬링 + 360° 공간 오디오",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 액티브 노이즈 캔슬링 + 360° 공간 오디오, 고속 2.4GHz 무선 + 블루투스 5.3, 모바일 컴패니언 앱을 통한 100개 이상의 게임 오디오 프리셋 등의 특징을 제공합니다.",
    "imageFile": "products/001-arctis-gamebuds.webp",
    "specs": [
      "액티브 노이즈 캔슬링 + 360° 공간 오디오",
      "고속 2.4GHz 무선 + 블루투스 5.3",
      "모바일 컴패니언 앱을 통한 100개 이상의 게임 오디오 프리셋"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-in-ear-headsets/arctis-gamebuds?color=black&primaryPlatform=ps5"
  },
  {
    "id": 2,
    "code": "H-02",
    "name": "Arctis GameBuds for PlayStation",
    "category": "헤드셋",
    "bestSeller": true,
    "price": "₩257,700",
    "tagline": "Arctis GameBuds™ for PlayStation",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, Arctis GameBuds™ for PlayStation, 액티브 노이즈 캔슬링 + 360° 공간 오디오, 고속 2.4GHz 무선 + 블루투스 5.3 등의 특징을 제공합니다.",
    "imageFile": "products/002-arctis-gamebuds-for-playstation.webp",
    "specs": [
      "Arctis GameBuds™ for PlayStation",
      "액티브 노이즈 캔슬링 + 360° 공간 오디오",
      "고속 2.4GHz 무선 + 블루투스 5.3",
      "모바일 컴패니언 앱을 통한 100개 이상의 게임 오디오 프리셋"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-gamebuds?color=black&primaryPlatform=ps5"
  },
  {
    "id": 3,
    "code": "H-03",
    "name": "Arctis GameBuds for Xbox",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩257,700",
    "tagline": "Arctis GameBuds™ for Xbox",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, Arctis GameBuds™ for Xbox, 액티브 노이즈 캔슬링 + 360° 공간 오디오, 고속 2.4GHz 무선 + 블루투스 5.3 등의 특징을 제공합니다.",
    "imageFile": "products/003-arctis-gamebuds-for-xbox.webp",
    "specs": [
      "Arctis GameBuds™ for Xbox",
      "액티브 노이즈 캔슬링 + 360° 공간 오디오",
      "고속 2.4GHz 무선 + 블루투스 5.3",
      "모바일 컴패니언 앱을 통한 100개 이상의 게임 오디오 프리셋"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-gamebuds?color=black&primaryPlatform=xbox"
  },
  {
    "id": 4,
    "code": "H-04",
    "name": "Arctis Nova 1",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩99,100",
    "tagline": "뛰어난 오디오를 위한 노바 어쿠스틱 시스템",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 뛰어난 오디오를 위한 노바 어쿠스틱 시스템, 컴포트맥스 시스템으로 가벼운 무게, 3.5mm 연결로 모든 플랫폼 지원 등의 특징을 제공합니다.",
    "imageFile": "products/004-arctis-nova-1.webp",
    "specs": [
      "뛰어난 오디오를 위한 노바 어쿠스틱 시스템",
      "컴포트맥스 시스템으로 가벼운 무게",
      "3.5mm 연결로 모든 플랫폼 지원"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-1?color=black&primaryPlatform=pc"
  },
  {
    "id": 5,
    "code": "H-05",
    "name": "Arctis Nova 3 Wireless",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩155,800",
    "tagline": "200개 이상의 게임 프리셋이 포함된 모바일 앱 컨트롤",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 200개 이상의 게임 프리셋이 포함된 모바일 앱 컨트롤, 최적화된 고속 충전으로 40시간 배터리 사용 가능, 퀵-스위치 블루투스 + 2.4GHz 등의 특징을 제공합니다.",
    "imageFile": "products/005-arctis-nova-3-wireless.webp",
    "specs": [
      "200개 이상의 게임 프리셋이 포함된 모바일 앱 컨트롤",
      "최적화된 고속 충전으로 40시간 배터리 사용 가능",
      "퀵-스위치 블루투스 + 2.4GHz"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-3?connectivityType=wireless&color=black&primaryPlatform=ps5"
  },
  {
    "id": 6,
    "code": "H-06",
    "name": "Arctis Nova 5",
    "category": "헤드셋",
    "bestSeller": true,
    "price": "₩212,400",
    "tagline": "컴패니언 앱이 포함된 100개 이상의 게임 오디오 프리셋",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 컴패니언 앱이 포함된 100개 이상의 게임 오디오 프리셋, 60시간 배터리 수명, 퀵-스위치 무선 등의 특징을 제공합니다.",
    "imageFile": "products/006-arctis-nova-5.webp",
    "specs": [
      "컴패니언 앱이 포함된 100개 이상의 게임 오디오 프리셋",
      "60시간 배터리 수명",
      "퀵-스위치 무선"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-5?color=black&primaryPlatform=pc"
  },
  {
    "id": 7,
    "code": "H-07",
    "name": "Arctis Nova 7",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩303,000",
    "tagline": "뛰어난 오디오를 위한 네오디뮴 마그네틱 드라이버",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 뛰어난 오디오를 위한 네오디뮴 마그네틱 드라이버, 듀얼 무선 - 2.4GHz 및 블루투스 혼합, USB-C 동글을 통한 멀티 플랫폼 기능 등의 특징을 제공합니다.",
    "imageFile": "products/007-arctis-nova-7.webp",
    "specs": [
      "뛰어난 오디오를 위한 네오디뮴 마그네틱 드라이버",
      "듀얼 무선 - 2.4GHz 및 블루투스 혼합",
      "USB-C 동글을 통한 멀티 플랫폼 기능"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/root/arctis-nova-7?color=black&primaryPlatform=ps5"
  },
  {
    "id": 8,
    "code": "H-08",
    "name": "Arctis Nova 7 Wireless Gen 2",
    "category": "헤드셋",
    "bestSeller": true,
    "price": "₩283,200",
    "tagline": "모바일 앱을 통한 실시간 오디오 제어",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 모바일 앱을 통한 실시간 오디오 제어, 최적화된 고속 충전으로 50시간 사용 가능, 듀얼 무선 — 2.4GHz 및 블루투스 혼용 등의 특징을 제공합니다.",
    "imageFile": "products/008-arctis-nova-7-wireless-gen-2.webp",
    "specs": [
      "모바일 앱을 통한 실시간 오디오 제어",
      "최적화된 고속 충전으로 50시간 사용 가능",
      "듀얼 무선 — 2.4GHz 및 블루투스 혼용"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-7-gen-2?color=black&primaryPlatform=pc"
  },
  {
    "id": 9,
    "code": "H-09",
    "name": "Arctis Nova 7P Wireless - White",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩303,000",
    "tagline": "우수한 오디오 성능을 위한 네오디뮴 마그네틱 드라이버",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 우수한 오디오 성능을 위한 네오디뮴 마그네틱 드라이버, 듀얼 무선 - 2.4GHz 및 블루투스 혼합 지원, USB-C 동글을 통한 멀티 플랫폼 지원 등의 특징을 제공합니다.",
    "imageFile": "products/009-arctis-nova-7p-wireless-white.webp",
    "specs": [
      "우수한 오디오 성능을 위한 네오디뮴 마그네틱 드라이버",
      "듀얼 무선 - 2.4GHz 및 블루투스 혼합 지원",
      "USB-C 동글을 통한 멀티 플랫폼 지원"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-7?color=white&primaryPlatform=ps5"
  },
  {
    "id": 10,
    "code": "H-10",
    "name": "Arctis Nova Elite",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩920,400",
    "tagline": "Hi-Res wireless audio for 96kHz/24bit sound",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, Hi-Res wireless audio for 96kHz/24bit sound, Carbon fiber speaker drivers, GameHub works with all systems 등의 특징을 제공합니다.",
    "imageFile": "products/010-arctis-nova-elite.webp",
    "specs": [
      "Hi-Res wireless audio for 96kHz/24bit sound",
      "Carbon fiber speaker drivers",
      "GameHub works with all systems"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-elite?color=sage-and-gold"
  },
  {
    "id": 11,
    "code": "H-11",
    "name": "Arctis Nova Pro",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩424,800",
    "tagline": "고해상도 오디오 인증을 받은 프리미엄 하이파이",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 고해상도 오디오 인증을 받은 프리미엄 하이파이, ESS 세이버 쿼드 DAC, 가 탑재된 GameDAC 2세대 등의 특징을 제공합니다.",
    "imageFile": "products/011-arctis-nova-pro.webp",
    "specs": [
      "고해상도 오디오 인증을 받은 프리미엄 하이파이",
      "ESS 세이버 쿼드 DAC",
      "가 탑재된 GameDAC 2세대",
      "듀얼 USB 입력을 통한 멀티 시스템 연결"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-pro?connectivityType=wired&color=black&primaryPlatform=xbox"
  },
  {
    "id": 12,
    "code": "H-12",
    "name": "Arctis Nova Pro Omni",
    "category": "헤드셋",
    "bestSeller": true,
    "price": "₩566,400",
    "tagline": "하이레졸루션 무선 인증 96kHz/24비트",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 하이레졸루션 무선 인증 96kHz/24비트, OmniPlay - 모든 시스템과 호환, AI 노이즈 제거 기능이 탑재된 ClearCast Pro 마이크 등의 특징을 제공합니다.",
    "imageFile": "products/012-arctis-nova-pro-omni.webp",
    "specs": [
      "하이레졸루션 무선 인증 96kHz/24비트",
      "OmniPlay - 모든 시스템과 호환",
      "AI 노이즈 제거 기능이 탑재된 ClearCast Pro 마이크"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-pro-omni?color=black"
  },
  {
    "id": 13,
    "code": "H-13",
    "name": "Arctis Nova Pro Wireless",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩538,100",
    "tagline": "360° 공간 오디오가 포함된 프리미엄 하이파이",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 360° 공간 오디오가 포함된 프리미엄 하이파이, 투명 모드가 포함된 액티브 노이즈 캔슬링, 무제한 게임 플레이를 위한 인피니티 파워 시스템 등의 특징을 제공합니다.",
    "imageFile": "products/013-arctis-nova-pro-wireless.webp",
    "specs": [
      "360° 공간 오디오가 포함된 프리미엄 하이파이",
      "투명 모드가 포함된 액티브 노이즈 캔슬링",
      "무제한 게임 플레이를 위한 인피니티 파워 시스템"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-headsets/arctis-nova-pro?connectivityType=wireless&color=white&primaryPlatform=pc%2Fps"
  },
  {
    "id": 14,
    "code": "H-14",
    "name": "Tusq",
    "category": "헤드셋",
    "bestSeller": false,
    "price": "₩60,900",
    "tagline": "이동 중에도 뛰어난 게이밍 오디오",
    "description": "SteelSeries 공식 카탈로그의 헤드셋 제품으로, 이동 중에도 뛰어난 게이밍 오디오, 탈착식 듀얼 마이크 시스템, 인체공학적 귀 주변 디자인 등의 특징을 제공합니다.",
    "imageFile": "products/014-tusq.webp",
    "specs": [
      "이동 중에도 뛰어난 게이밍 오디오",
      "탈착식 듀얼 마이크 시스템",
      "인체공학적 귀 주변 디자인"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-in-ear-headsets/tusq"
  },
  {
    "id": 15,
    "code": "M-01",
    "name": "Aerox 3",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩99,100",
    "tagline": "눈부신 3-존 RGB 디자인",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 눈부신 3-존 RGB 디자인, 59g 초경량 게이밍 마우스, 360° 보호를 위한 아쿠아베리어™ 등의 특징을 제공합니다.",
    "imageFile": "products/015-aerox-3.webp",
    "specs": [
      "눈부신 3-존 RGB 디자인",
      "59g 초경량 게이밍 마우스",
      "360° 보호를 위한 아쿠아베리어™"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/aerox-3-2022?connectivityType=wired&color=snow"
  },
  {
    "id": 16,
    "code": "M-02",
    "name": "Aerox 3 Wireless",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩155,800",
    "tagline": "눈부신 3-존 RGB 디자인",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 눈부신 3-존 RGB 디자인, 68g 초경량 게이밍 마우스, 360° 보호를 위한 아쿠아베리어™ 등의 특징을 제공합니다.",
    "imageFile": "products/016-aerox-3-wireless.webp",
    "specs": [
      "눈부신 3-존 RGB 디자인",
      "68g 초경량 게이밍 마우스",
      "360° 보호를 위한 아쿠아베리어™"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/aerox-3-2022?connectivityType=wireless&color=onyx"
  },
  {
    "id": 17,
    "code": "M-03",
    "name": "Aerox 3 Wireless Gen 2",
    "category": "마우스",
    "bestSeller": true,
    "price": "₩155,800",
    "tagline": "4K 무선 폴링",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 4K 무선 폴링, 초고속 클릭, 개인 맞춤 조준 도구 등의 특징을 제공합니다.",
    "imageFile": "products/017-aerox-3-wireless-gen-2.webp",
    "specs": [
      "4K 무선 폴링",
      "초고속 클릭",
      "개인 맞춤 조준 도구"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/aerox-3-wireless-gen-2?color=shadow"
  },
  {
    "id": 18,
    "code": "M-04",
    "name": "Aerox 5",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩127,400",
    "tagline": "66g의 초경량 9버튼 마우스",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 66g의 초경량 9버튼 마우스, 트루무브 에어 정밀 옵티컬 센서, 360° 보호를 위한 아쿠아베리어™(AquaBarrier™) 등의 특징을 제공합니다.",
    "imageFile": "products/018-aerox-5.webp",
    "specs": [
      "66g의 초경량 9버튼 마우스",
      "트루무브 에어 정밀 옵티컬 센서",
      "360° 보호를 위한 아쿠아베리어™(AquaBarrier™)"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/aerox-5?connectivityType=wired&color=black"
  },
  {
    "id": 19,
    "code": "M-05",
    "name": "Aerox 5 Wireless",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩212,400",
    "tagline": "74g의 초경량 9버튼 디자인",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 74g의 초경량 9버튼 디자인, 180시간 배터리 사용 시간 및 고속 충전, 360° 보호를 위한 AquaBarrier™ 기능 등의 특징을 제공합니다.",
    "imageFile": "products/019-aerox-5-wireless.webp",
    "specs": [
      "74g의 초경량 9버튼 디자인",
      "180시간 배터리 사용 시간 및 고속 충전",
      "360° 보호를 위한 AquaBarrier™ 기능"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/aerox-5?connectivityType=wireless&color=black"
  },
  {
    "id": 20,
    "code": "M-06",
    "name": "Aerox 9 Wireless",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩226,600",
    "tagline": "초경량 89g 18버튼 MMO/MOBA 마우스 디자인",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 초경량 89g 18버튼 MMO/MOBA 마우스 디자인, 180시간 배터리 수명 및 고속 충전, 360° 보호를 위한 AquaBarrier™ 등의 특징을 제공합니다.",
    "imageFile": "products/020-aerox-9-wireless.webp",
    "specs": [
      "초경량 89g 18버튼 MMO/MOBA 마우스 디자인",
      "180시간 배터리 수명 및 고속 충전",
      "360° 보호를 위한 AquaBarrier™"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/aerox-9?color=black"
  },
  {
    "id": 21,
    "code": "M-07",
    "name": "Rival 3 Gen 2 - Wired",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩56,600",
    "tagline": "초고속 응답성",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 초고속 응답성, 트루무브 코어 옵티컬 센서, 60M 클릭 내구성 등의 특징을 제공합니다.",
    "imageFile": "products/021-rival-3-gen-2-wired.webp",
    "specs": [
      "초고속 응답성",
      "트루무브 코어 옵티컬 센서",
      "60M 클릭 내구성"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/rival-3-gen-2?connectivityType=wired&color=black"
  },
  {
    "id": 22,
    "code": "M-08",
    "name": "Rival 3 Gen 2 - Wireless",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩84,900",
    "tagline": "낮은 지연 응답성",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 낮은 지연 응답성, 트루무브 에어 18K 광학 센서, 2.4GHz 및 Bluetooth 무선 등의 특징을 제공합니다.",
    "imageFile": "products/022-rival-3-gen-2-wireless.webp",
    "specs": [
      "낮은 지연 응답성",
      "트루무브 에어 18K 광학 센서",
      "2.4GHz 및 Bluetooth 무선"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/rival-3-gen-2?connectivityType=wireless&color=black"
  },
  {
    "id": 23,
    "code": "M-09",
    "name": "Rival 5",
    "category": "마우스",
    "bestSeller": true,
    "price": "₩99,100",
    "tagline": "다중 장르 게이밍 마우스",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 다중 장르 게이밍 마우스, 9개의 프로그래밍 가능한 버튼, 85g의 경량 설계로 경쟁력 있는 가벼움과 뛰어난 내구성을 갖추었습니다 등의 특징을 제공합니다.",
    "imageFile": "products/023-rival-5.webp",
    "specs": [
      "다중 장르 게이밍 마우스",
      "9개의 프로그래밍 가능한 버튼",
      "85g의 경량 설계로 경쟁력 있는 가벼움과 뛰어난 내구성을 갖추었습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/rival-5"
  },
  {
    "id": 24,
    "code": "M-10",
    "name": "SteelSeries Wireless Gaming Mouse CS2 Dragon Lore Edition",
    "category": "마우스",
    "bestSeller": false,
    "price": "₩184,100",
    "tagline": "공식 라이선스를 받은 Dragon Lore 아트 게이밍 마우스",
    "description": "SteelSeries 공식 카탈로그의 마우스 제품으로, 공식 라이선스를 받은 Dragon Lore 아트 게이밍 마우스, 2.4GHz 및 Bluetooth 무선 연결, 최대 200시간 배터리 수명 등의 특징을 제공합니다.",
    "imageFile": "products/024-steelseries-wireless-gaming-mouse-cs2-dragon-lore-edition.webp",
    "specs": [
      "공식 라이선스를 받은 Dragon Lore 아트 게이밍 마우스",
      "2.4GHz 및 Bluetooth 무선 연결",
      "최대 200시간 배터리 수명"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mice/wireless-gaming-mouse-cs2-dragon-lore"
  },
  {
    "id": 25,
    "code": "K-01",
    "name": "Apex 3",
    "category": "키보드",
    "bestSeller": false,
    "price": "공식 사이트 확인",
    "tagline": "IP32 방수",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, IP32 방수, 저소음 위스퍼 게이밍 스위치, 전용 멀티미디어 컨트롤 등의 특징을 제공합니다.",
    "imageFile": "products/025-apex-3.webp",
    "specs": [
      "IP32 방수",
      "저소음 위스퍼 게이밍 스위치",
      "전용 멀티미디어 컨트롤",
      "6개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-3?color=black&keyboardSize=fullSize&keyboardLanguage=english"
  },
  {
    "id": 26,
    "code": "K-02",
    "name": "Apex 3 TKL",
    "category": "키보드",
    "bestSeller": true,
    "price": "₩84,900",
    "tagline": "위스퍼 저소음 게이밍 스위치",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, 위스퍼 저소음 게이밍 스위치, 멀티미디어 컨트롤, IP32 방수 등의 특징을 제공합니다.",
    "imageFile": "products/026-apex-3-tkl.webp",
    "specs": [
      "위스퍼 저소음 게이밍 스위치",
      "멀티미디어 컨트롤",
      "IP32 방수",
      "2개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-3?color=black&keyboardSize=tkl&keyboardLanguage=english"
  },
  {
    "id": 27,
    "code": "K-03",
    "name": "Apex 5",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩169,900",
    "tagline": "하이브리드 청축 기계식 스위치",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, 하이브리드 청축 기계식 스위치, OLED 스마트 디스플레이, 2개 언어로 제공됩니다. 등의 특징을 제공합니다.",
    "imageFile": "products/027-apex-5.webp",
    "specs": [
      "하이브리드 청축 기계식 스위치",
      "OLED 스마트 디스플레이",
      "2개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-5?keyboardLanguage=english"
  },
  {
    "id": 28,
    "code": "K-04",
    "name": "Apex 9 Mini",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩159,300",
    "tagline": "옵티포인트 옵티컬 스위치",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, 옵티포인트 옵티컬 스위치, 페이드프루프 PBT 키캡, 항공기 등급 알루미늄 상판 등의 특징을 제공합니다.",
    "imageFile": "products/028-apex-9-mini.webp",
    "specs": [
      "옵티포인트 옵티컬 스위치",
      "페이드프루프 PBT 키캡",
      "항공기 등급 알루미늄 상판",
      "2개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-9?color=black&keyboardSize=mini&keyboardLanguage=english"
  },
  {
    "id": 29,
    "code": "K-05",
    "name": "Apex 9 TKL",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩240,700",
    "tagline": "옵티포인트 옵티컬 스위치",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, 옵티포인트 옵티컬 스위치, 페이드프루프 PBT 키캡, 항공기 등급 알루미늄 상판 등의 특징을 제공합니다.",
    "imageFile": "products/029-apex-9-tkl.webp",
    "specs": [
      "옵티포인트 옵티컬 스위치",
      "페이드프루프 PBT 키캡",
      "항공기 등급 알루미늄 상판",
      "2개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-9?color=black&keyboardSize=tkl&keyboardLanguage=english"
  },
  {
    "id": 30,
    "code": "K-06",
    "name": "Apex Pro",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩223,000",
    "tagline": "옴니포인트 2.0 조절식 하이퍼마그네틱 스위치",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, 옴니포인트 2.0 조절식 하이퍼마그네틱 스위치, OLED 스마트 디스플레이, 래피드 트리거 등의 특징을 제공합니다.",
    "imageFile": "products/030-apex-pro.webp",
    "specs": [
      "옴니포인트 2.0 조절식 하이퍼마그네틱 스위치",
      "OLED 스마트 디스플레이",
      "래피드 트리거",
      "4개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-pro?connectivityType=wired&keyboardSize=fullSize&keyboardLanguage=english"
  },
  {
    "id": 31,
    "code": "K-07",
    "name": "Apex Pro Gen 3",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩382,300",
    "tagline": "OmniPoint 3.0 조절식 하이퍼마그네틱 스위치",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, OmniPoint 3.0 조절식 하이퍼마그네틱 스위치, 래피드 트리거, 보호 모드, 래피드 탭, GG QuickSet 게임 프리셋 등의 특징을 제공합니다.",
    "imageFile": "products/031-apex-pro-gen-3.webp",
    "specs": [
      "OmniPoint 3.0 조절식 하이퍼마그네틱 스위치",
      "래피드 트리거, 보호 모드, 래피드 탭",
      "GG QuickSet 게임 프리셋",
      "2개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-pro-gen-3?connectivityType=wired&color=black&keyboardSize=fullSize&keyboardLanguage=english"
  },
  {
    "id": 32,
    "code": "K-08",
    "name": "Apex Pro Mini Gen 3",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩325,700",
    "tagline": "OmniPoint 3.0 조정 가능 하이퍼마그네틱 스위치",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, OmniPoint 3.0 조정 가능 하이퍼마그네틱 스위치, 신속 트리거, 보호 모드 및 신속 탭, GG 퀵셋 게임 프리셋 등의 특징을 제공합니다.",
    "imageFile": "products/032-apex-pro-mini-gen-3.webp",
    "specs": [
      "OmniPoint 3.0 조정 가능 하이퍼마그네틱 스위치",
      "신속 트리거, 보호 모드 및 신속 탭",
      "GG 퀵셋 게임 프리셋",
      "2개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-pro-gen-3?connectivityType=wired&color=black&keyboardSize=mini&keyboardLanguage=english"
  },
  {
    "id": 33,
    "code": "K-09",
    "name": "Apex Pro TKL Gen 3 - White",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩354,000",
    "tagline": "래피드 트리거, 보호 모드 및 래피드 탭",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, 래피드 트리거, 보호 모드 및 래피드 탭, QuickSet 게임 프리셋 자동 로드, 아날로그 마그네틱 스위치 등의 특징을 제공합니다.",
    "imageFile": "products/033-apex-pro-tkl-gen-3-white.webp",
    "specs": [
      "래피드 트리거, 보호 모드 및 래피드 탭",
      "QuickSet 게임 프리셋 자동 로드",
      "아날로그 마그네틱 스위치",
      "3개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-pro-gen-3?connectivityType=wired&color=white&keyboardSize=tkl&keyboardLanguage=english"
  },
  {
    "id": 34,
    "code": "K-10",
    "name": "Apex Pro TKL Wireless Gen 3",
    "category": "키보드",
    "bestSeller": false,
    "price": "₩424,800",
    "tagline": "래피드 트리거, 보호 모드 및 래피드 탭",
    "description": "SteelSeries 공식 카탈로그의 키보드 제품으로, 래피드 트리거, 보호 모드 및 래피드 탭, QuickSet 게임 프리셋 자동 로드, 아날로그 마그네틱 스위치 등의 특징을 제공합니다.",
    "imageFile": "products/034-apex-pro-tkl-wireless-gen-3.webp",
    "specs": [
      "래피드 트리거, 보호 모드 및 래피드 탭",
      "QuickSet 게임 프리셋 자동 로드",
      "아날로그 마그네틱 스위치"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-keyboards/apex-pro-gen-3?connectivityType=wireless&color=black&keyboardSize=tkl&keyboardLanguage=english"
  },
  {
    "id": 35,
    "code": "P-01",
    "name": "QcK - Large",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩21,200",
    "tagline": "독점 QcK 마이크로 직물",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 독점 QcK 마이크로 직물, e스포츠 프로 선수들이 가장 선호하는 제품, 450x400x2mm 등의 특징을 제공합니다.",
    "imageFile": "products/035-qck-large.webp",
    "specs": [
      "독점 QcK 마이크로 직물",
      "e스포츠 프로 선수들이 가장 선호하는 제품",
      "450x400x2mm"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=black&mousepadSize=large"
  },
  {
    "id": 36,
    "code": "P-02",
    "name": "QcK - Medium",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩17,000",
    "tagline": "독점 QcK 마이크로 직물",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 독점 QcK 마이크로 직물, e스포츠 프로 선수들이 가장 선호하는 제품, 320x270x2mm 등의 특징을 제공합니다.",
    "imageFile": "products/036-qck-medium.webp",
    "specs": [
      "독점 QcK 마이크로 직물",
      "e스포츠 프로 선수들이 가장 선호하는 제품",
      "320x270x2mm"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=black&mousepadSize=medium"
  },
  {
    "id": 37,
    "code": "P-03",
    "name": "QcK - Small",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩11,300",
    "tagline": "독점 QcK 마이크로 직물",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 독점 QcK 마이크로 직물, e스포츠 프로 선수들이 가장 선호하는 제품, 250x210x2mm 등의 특징을 제공합니다.",
    "imageFile": "products/037-qck-small.webp",
    "specs": [
      "독점 QcK 마이크로 직물",
      "e스포츠 프로 선수들이 가장 선호하는 제품",
      "250x210x2mm"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=black&mousepadSize=small"
  },
  {
    "id": 38,
    "code": "P-04",
    "name": "QcK - XXL",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩42,500",
    "tagline": "완벽한 데스크톱 커버리지",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 완벽한 데스크톱 커버리지, 내구성이 뛰어난 마이크로 우븐 천, e스포츠 프로들의 신뢰받는 선택 등의 특징을 제공합니다.",
    "imageFile": "products/038-qck-xxl.webp",
    "specs": [
      "완벽한 데스크톱 커버리지",
      "내구성이 뛰어난 마이크로 우븐 천",
      "e스포츠 프로들의 신뢰받는 선택"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=black&mousepadSize=xxl"
  },
  {
    "id": 39,
    "code": "P-05",
    "name": "QcK Heavy - Large",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩36,800",
    "tagline": "두께 6mm의 미끄럼 방지 고무 받침대",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 두께 6mm의 미끄럼 방지 고무 받침대, 독점 QcK 마이크로 직조 천, 450x400x6mm 등의 특징을 제공합니다.",
    "imageFile": "products/039-qck-heavy-large.webp",
    "specs": [
      "두께 6mm의 미끄럼 방지 고무 받침대",
      "독점 QcK 마이크로 직조 천",
      "450x400x6mm"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck-heavy?color=black&mousepadSize=large"
  },
  {
    "id": 40,
    "code": "P-06",
    "name": "QcK Heavy - XXL",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩56,600",
    "tagline": "두께 4mm의 미끄럼 방지 고무 받침대",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 두께 4mm의 미끄럼 방지 고무 받침대, 독점 QcK 마이크로 직조 천, 900x400x4mm 등의 특징을 제공합니다.",
    "imageFile": "products/040-qck-heavy-xxl.webp",
    "specs": [
      "두께 4mm의 미끄럼 방지 고무 받침대",
      "독점 QcK 마이크로 직조 천",
      "900x400x4mm"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck-heavy?color=black&mousepadSize=xxl"
  },
  {
    "id": 41,
    "code": "P-07",
    "name": "QcK L - Pride Flag Edition",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩42,500",
    "tagline": "프라이드 컬렉션 2026",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 프라이드 컬렉션 2026, 최상의 컨트롤을 위한 독점 QcK 마이크로 위브 천, 수익금 100%를 'It Gets Better'에 기부 등의 특징을 제공합니다.",
    "imageFile": "products/041-qck-l-pride-flag-edition.webp",
    "specs": [
      "프라이드 컬렉션 2026",
      "최상의 컨트롤을 위한 독점 QcK 마이크로 위브 천",
      "수익금 100%를 'It Gets Better'에 기부"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=pride-flag&mousepadSize=large"
  },
  {
    "id": 42,
    "code": "P-08",
    "name": "QcK L - South Park Boys Edition",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩49,500",
    "tagline": "스탠, 카일, 카트맨, 케니가 등장하는 사우스 파크 공식 라이선스 마우스패드",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 스탠, 카일, 카트맨, 케니가 등장하는 사우스 파크 공식 라이선스 마우스패드, 최상의 컨트롤을 위한 독점 QcK 마이크로 위브 천, 낮은 CPI와 높은 CPI 트래킹 동작에 최적화됨 등의 특징을 제공합니다.",
    "imageFile": "products/042-qck-l-south-park-boys-edition.webp",
    "specs": [
      "스탠, 카일, 카트맨, 케니가 등장하는 사우스 파크 공식 라이선스 마우스패드",
      "최상의 컨트롤을 위한 독점 QcK 마이크로 위브 천",
      "낮은 CPI와 높은 CPI 트래킹 동작에 최적화됨"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=south-park-boys&mousepadSize=large"
  },
  {
    "id": 43,
    "code": "P-09",
    "name": "QcK L - South Park Towelie Edition",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩49,500",
    "tagline": "타월리가 그려진 사우스 파크 공식 라이선스 마우스패드",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 타월리가 그려진 사우스 파크 공식 라이선스 마우스패드, 최상의 컨트롤을 위한 독점 QcK 마이크로 위브 원단, 낮은 CPI 및 높은 CPI 트래킹 동작에 최적화됨 등의 특징을 제공합니다.",
    "imageFile": "products/043-qck-l-south-park-towelie-edition.webp",
    "specs": [
      "타월리가 그려진 사우스 파크 공식 라이선스 마우스패드",
      "최상의 컨트롤을 위한 독점 QcK 마이크로 위브 원단",
      "낮은 CPI 및 높은 CPI 트래킹 동작에 최적화됨"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=south-park-towelie&mousepadSize=large"
  },
  {
    "id": 44,
    "code": "P-10",
    "name": "QcK Performance - Balance",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩63,700",
    "tagline": "균형 잡힌 밀도 높은 표면 소재",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 균형 잡힌 밀도 높은 표면 소재, 밀도가 높고 두꺼우며, 가장자리는 초슬림 스티치 처리, L 사이즈: 490 mm x 420 mm 등의 특징을 제공합니다.",
    "imageFile": "products/044-qck-performance-balance.webp",
    "specs": [
      "균형 잡힌 밀도 높은 표면 소재",
      "밀도가 높고 두꺼우며, 가장자리는 초슬림 스티치 처리",
      "L 사이즈: 490 mm x 420 mm",
      "2가지 사이즈로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck-performance?mousepadSize=xl&model=Balance"
  },
  {
    "id": 45,
    "code": "P-11",
    "name": "QcK Performance - Control",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩63,700",
    "tagline": "컨트롤에 최적화된 고밀도 표면",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 컨트롤에 최적화된 고밀도 표면, 밀도가 높고 두꺼우며, 초슬림형 스티치 마감 처리된 가장자리, L 사이즈: 490 mm x 420 mm 등의 특징을 제공합니다.",
    "imageFile": "products/045-qck-performance-control.webp",
    "specs": [
      "컨트롤에 최적화된 고밀도 표면",
      "밀도가 높고 두꺼우며, 초슬림형 스티치 마감 처리된 가장자리",
      "L 사이즈: 490 mm x 420 mm",
      "2가지 사이즈로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck-performance?mousepadSize=large&model=Control"
  },
  {
    "id": 46,
    "code": "P-12",
    "name": "QcK Performance - Speed",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩63,700",
    "tagline": "속도를 위한 초매끄러운 표면",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 속도를 위한 초매끄러운 표면, 밀도가 높고 두꺼우며, 가장자리는 초슬림 스티치 처리, L 사이즈: 490 mm x 420 mm 등의 특징을 제공합니다.",
    "imageFile": "products/046-qck-performance-speed.webp",
    "specs": [
      "속도를 위한 초매끄러운 표면",
      "밀도가 높고 두꺼우며, 가장자리는 초슬림 스티치 처리",
      "L 사이즈: 490 mm x 420 mm",
      "2가지 사이즈로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck-performance?mousepadSize=large&model=Speed"
  },
  {
    "id": 47,
    "code": "P-13",
    "name": "QcK Prism - Medium",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩42,500",
    "tagline": "2-Zone RGB 조명",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 2-Zone RGB 조명, 게임 내 조명 알림 설정 간편, 320x270x4mm 등의 특징을 제공합니다.",
    "imageFile": "products/047-qck-prism-medium.webp",
    "specs": [
      "2-Zone RGB 조명",
      "게임 내 조명 알림 설정 간편",
      "320x270x4mm"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck-prism?color=black&mousepadSize=medium"
  },
  {
    "id": 48,
    "code": "P-14",
    "name": "QcK Prism - XL",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩63,700",
    "tagline": "2-Zone RGB 조명",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 2-Zone RGB 조명, 게임 내 조명 설정 간편, 900x300x4mm 등의 특징을 제공합니다.",
    "imageFile": "products/048-qck-prism-xl.webp",
    "specs": [
      "2-Zone RGB 조명",
      "게임 내 조명 설정 간편",
      "900x300x4mm"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck-prism?color=black&mousepadSize=xl"
  },
  {
    "id": 49,
    "code": "P-15",
    "name": "QcK XXL CS2 Dragon Lore Edition",
    "category": "마우스패드",
    "bestSeller": false,
    "price": "₩63,700",
    "tagline": "공식 라이선스 획득한 Dragon Lore 아트 게이밍 마우스 패드",
    "description": "SteelSeries 공식 카탈로그의 마우스패드 제품으로, 공식 라이선스 획득한 Dragon Lore 아트 게이밍 마우스 패드, 최대 제어력을 위한 독점 QcK 마이크로 위브 천, 저속 및 고속 CPI 추적 움직임에 최적화되었습니다 등의 특징을 제공합니다.",
    "imageFile": "products/049-qck-xxl-cs2-dragon-lore-edition.webp",
    "specs": [
      "공식 라이선스 획득한 Dragon Lore 아트 게이밍 마우스 패드",
      "최대 제어력을 위한 독점 QcK 마이크로 위브 천",
      "저속 및 고속 CPI 추적 움직임에 최적화되었습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/qck?color=cs2-dragon-lore&mousepadSize=xxl"
  },
  {
    "id": 50,
    "code": "MIC-01",
    "name": "Alias",
    "category": "마이크",
    "bestSeller": true,
    "price": "₩254,900",
    "tagline": "USB 콘덴서 마이크",
    "description": "SteelSeries 공식 카탈로그의 마이크 제품으로, USB 콘덴서 마이크, 3배 더 커진 캡슐, 5단계 LED 레벨 미터 등의 특징을 제공합니다.",
    "imageFile": "products/050-alias.webp",
    "specs": [
      "USB 콘덴서 마이크",
      "3배 더 커진 캡슐",
      "5단계 LED 레벨 미터"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-microphones/alias?powerPlugType=usb&model=Regular"
  },
  {
    "id": 51,
    "code": "MIC-02",
    "name": "Alias Pro",
    "category": "마이크",
    "bestSeller": false,
    "price": "₩538,100",
    "tagline": "XLR 마이크 + 스트림 믹서",
    "description": "SteelSeries 공식 카탈로그의 마이크 제품으로, XLR 마이크 + 스트림 믹서, 3배 더 커진 캡슐, 단일 또는 듀얼 PC 설정에서 작동 등의 특징을 제공합니다.",
    "imageFile": "products/051-alias-pro.webp",
    "specs": [
      "XLR 마이크 + 스트림 믹서",
      "3배 더 커진 캡슐",
      "단일 또는 듀얼 PC 설정에서 작동"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-microphones/alias?powerPlugType=apac&model=Pro"
  },
  {
    "id": 52,
    "code": "S-01",
    "name": "Arena 3",
    "category": "스피커",
    "bestSeller": false,
    "price": "₩240,700",
    "tagline": "풀레인지 2.0 게이밍 스피커",
    "description": "SteelSeries 공식 카탈로그의 스피커 제품으로, 풀레인지 2.0 게이밍 스피커, 대형 4인치 드라이버, 유선 및 블루투스를 포함한 다양한 연결 등의 특징을 제공합니다.",
    "imageFile": "products/052-arena-3.webp",
    "specs": [
      "풀레인지 2.0 게이밍 스피커",
      "대형 4인치 드라이버",
      "유선 및 블루투스를 포함한 다양한 연결"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-speakers/arena?powerSupplyType=us-type-plug&model=3"
  },
  {
    "id": 53,
    "code": "S-02",
    "name": "Arena 7",
    "category": "스피커",
    "bestSeller": false,
    "price": "₩538,100",
    "tagline": "서브우퍼가 있는 양방향 스피커",
    "description": "SteelSeries 공식 카탈로그의 스피커 제품으로, 서브우퍼가 있는 양방향 스피커, 반응형 프리즘싱크 RGB, USB, 블루투스, 광, Aux로 연결 등의 특징을 제공합니다.",
    "imageFile": "products/053-arena-7.webp",
    "specs": [
      "서브우퍼가 있는 양방향 스피커",
      "반응형 프리즘싱크 RGB",
      "USB, 블루투스, 광, Aux로 연결"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-speakers/arena?powerSupplyType=us-type-plug&model=7"
  },
  {
    "id": 54,
    "code": "S-03",
    "name": "Arena 9",
    "category": "스피커",
    "bestSeller": false,
    "price": "₩962,900",
    "tagline": "USB를 통한 서라운드 사운드를 지원하는 5.1 게이밍 스피커",
    "description": "SteelSeries 공식 카탈로그의 스피커 제품으로, USB를 통한 서라운드 사운드를 지원하는 5.1 게이밍 스피커, 반응형 프리즘싱크 RGB, 무선 후면 스피커 등의 특징을 제공합니다.",
    "imageFile": "products/054-arena-9.webp",
    "specs": [
      "USB를 통한 서라운드 사운드를 지원하는 5.1 게이밍 스피커",
      "반응형 프리즘싱크 RGB",
      "무선 후면 스피커"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-speakers/arena?powerSupplyType=china-type-plug&model=9"
  },
  {
    "id": 55,
    "code": "C-01",
    "name": "Nimbus Cloud",
    "category": "컨트롤러",
    "bestSeller": true,
    "price": "₩212,400",
    "tagline": "Apple/Android용 듀얼 모드 무선 컨트롤러",
    "description": "SteelSeries 공식 카탈로그의 컨트롤러 제품으로, Apple/Android용 듀얼 모드 무선 컨트롤러 등의 특징을 제공합니다.",
    "imageFile": "products/055-nimbus-cloud.webp",
    "specs": [
      "Apple/Android용 듀얼 모드 무선 컨트롤러"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-controllers/nimbus?model=cloud"
  },
  {
    "id": 56,
    "code": "C-02",
    "name": "Stratus+",
    "category": "컨트롤러",
    "bestSeller": false,
    "price": "₩99,100",
    "tagline": "Android™ 및 크롬북 기기용 무선 컨트롤러",
    "description": "SteelSeries 공식 카탈로그의 컨트롤러 제품으로, Android™ 및 크롬북 기기용 무선 컨트롤러 등의 특징을 제공합니다.",
    "imageFile": "products/056-stratus.webp",
    "specs": [
      "Android™ 및 크롬북 기기용 무선 컨트롤러"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-controllers/stratus?model=Plus"
  },
  {
    "id": 57,
    "code": "C-03",
    "name": "Stratus+ Phone Mount",
    "category": "컨트롤러",
    "bestSeller": true,
    "price": "₩14,100",
    "tagline": "2가지 모델로 제공됩니다.",
    "description": "SteelSeries 공식 카탈로그의 컨트롤러 제품으로, 2가지 모델로 제공됩니다. 등의 특징을 제공합니다.",
    "imageFile": "products/057-stratus-phone-mount.webp",
    "specs": [
      "2가지 모델로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/stratus-plus-accessories?model=phone-mount"
  },
  {
    "id": 58,
    "code": "C-04",
    "name": "Universal No-Slip Thumb Grips",
    "category": "컨트롤러",
    "bestSeller": false,
    "price": "₩18,400",
    "tagline": "컨트롤러 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 컨트롤러 제품입니다.",
    "imageFile": "products/058-universal-no-slip-thumb-grips.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "컨트롤러",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/universal-no-slip-thumb-grips?universal-no-slip-thumb-grips-model=aqua-lavender-black-white"
  },
  {
    "id": 59,
    "code": "A-01",
    "name": "Alias Boom Arm",
    "category": "액세서리",
    "bestSeller": true,
    "price": "₩141,600",
    "tagline": "히든 채널 케이블 관리",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 히든 채널 케이블 관리, 360° 회전이 가능한 시저스 암, 히든 스프링이 있는 프리미엄 메탈 튜브 구조 등의 특징을 제공합니다.",
    "imageFile": "products/059-alias-boom-arm.webp",
    "specs": [
      "히든 채널 케이블 관리",
      "360° 회전이 가능한 시저스 암",
      "히든 스프링이 있는 프리미엄 메탈 튜브 구조"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/alias-accessories?accessory=boomArm"
  },
  {
    "id": 60,
    "code": "A-02",
    "name": "Arctis 1 Microphone",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩10,600",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/060-arctis-1-microphone.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-1-microphone"
  },
  {
    "id": 61,
    "code": "A-03",
    "name": "Arctis 7+ USB-C Dongle",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩31,800",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/061-arctis-7-usb-c-dongle.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-dongle?arctis-dongle-model=arctis-7-plus"
  },
  {
    "id": 62,
    "code": "A-04",
    "name": "Arctis Cable - headset to 4-pole 3.5mm",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩11,300",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/062-arctis-cable-headset-to-4-pole-3-5mm.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-cable?arctisCableType=headset-to-4-pole-35mm"
  },
  {
    "id": 63,
    "code": "A-05",
    "name": "Arctis Carrying Bag",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩21,200",
    "tagline": "2가지 모델로 제공됩니다.",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 2가지 모델로 제공됩니다. 등의 특징을 제공합니다.",
    "imageFile": "products/063-arctis-carrying-bag.webp",
    "specs": [
      "2가지 모델로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/carry-case?model=carrying-bag"
  },
  {
    "id": 64,
    "code": "A-06",
    "name": "Arctis Ear Cushions",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩21,200",
    "tagline": "3가지 소재로 제공됩니다.",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 3가지 소재로 제공됩니다. 등의 특징을 제공합니다.",
    "imageFile": "products/064-arctis-ear-cushions.webp",
    "specs": [
      "3가지 소재로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-ear-cushions?material=airweave&model=Arctis"
  },
  {
    "id": 65,
    "code": "A-07",
    "name": "Arctis Nova 3P Wireless Dongle",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩21,200",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/065-arctis-nova-3p-wireless-dongle.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-dongle?arctis-nova-dongle-model=arctis-nova-3PW&arctis-nova-dongle-color=black"
  },
  {
    "id": 66,
    "code": "A-08",
    "name": "Arctis Nova Cable",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩11,300",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/066-arctis-nova-cable.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-cable?color=black&arctisNovaCableType=usb-c-to-usb-c"
  },
  {
    "id": 67,
    "code": "A-09",
    "name": "Arctis Nova Dongle",
    "category": "액세서리",
    "bestSeller": false,
    "price": "공식 사이트 확인",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/067-arctis-nova-dongle.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-dongle?arctis-nova-dongle-model=arctis-nova-7&arctis-nova-dongle-color=black"
  },
  {
    "id": 68,
    "code": "A-10",
    "name": "Arctis Nova Hard Case",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩49,500",
    "tagline": "2가지 모델로 제공됩니다.",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 2가지 모델로 제공됩니다. 등의 특징을 제공합니다.",
    "imageFile": "products/068-arctis-nova-hard-case.webp",
    "specs": [
      "2가지 모델로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/carry-case?model=hard-case"
  },
  {
    "id": 69,
    "code": "A-11",
    "name": "Arctis Nova Headband",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩8,500",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/069-arctis-nova-headband.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-headband?color=black&nova-headband-pattern=nova-pro-pattern"
  },
  {
    "id": 70,
    "code": "A-12",
    "name": "Arctis Nova Pro Wireless Base Station",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩240,700",
    "tagline": "아크티스 노바 프로 무선용(PC 및 플레이스테이션)",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 아크티스 노바 프로 무선용(PC 및 플레이스테이션) 등의 특징을 제공합니다.",
    "imageFile": "products/070-arctis-nova-pro-wireless-base-station.webp",
    "specs": [
      "아크티스 노바 프로 무선용(PC 및 플레이스테이션)"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-pro-wireless-base-station?color=black&primaryPlatform=pc"
  },
  {
    "id": 71,
    "code": "A-13",
    "name": "Arctis Nova Pro Wireless Ear Cushions",
    "category": "액세서리",
    "bestSeller": true,
    "price": "₩21,200",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/071-arctis-nova-pro-wireless-ear-cushions.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-ear-cushions?material=leatherette&color=black&nova-ear-cushions-model=nova-pro-wireless"
  },
  {
    "id": 72,
    "code": "A-14",
    "name": "Booster Pack Pride Flag Edition",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩56,600",
    "tagline": "프라이드 컬렉션 2026",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 프라이드 컬렉션 2026, 모든 Arctis Nova Pro/Elite/7 시리즈에 호환, 수익금 100%를 'It Gets Better'에 기부합니다 등의 특징을 제공합니다.",
    "imageFile": "products/072-booster-pack-pride-flag-edition.webp",
    "specs": [
      "프라이드 컬렉션 2026",
      "모든 Arctis Nova Pro/Elite/7 시리즈에 호환",
      "수익금 100%를 'It Gets Better'에 기부합니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/nova-booster-pack?color=pride-flag"
  },
  {
    "id": 73,
    "code": "A-15",
    "name": "GameBuds Dongle",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩56,600",
    "tagline": "GameBuds™ Dongle",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, GameBuds™ Dongle, 아크티스 게임버즈™, 용 교체용 동글입니다. 등의 특징을 제공합니다.",
    "imageFile": "products/073-gamebuds-dongle.webp",
    "specs": [
      "GameBuds™ Dongle",
      "아크티스 게임버즈™",
      "용 교체용 동글입니다.",
      "Xbox 버전과 2.4GHz 고속 연결에 사용."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/gamebuds-replacement-parts?color=black&primaryPlatform=xbox&model=dongle"
  },
  {
    "id": 74,
    "code": "A-16",
    "name": "GameBuds Ear Tips",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩17,000",
    "tagline": "GameBuds™ Ear Tips",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, GameBuds™ Ear Tips 등의 특징을 제공합니다.",
    "imageFile": "products/074-gamebuds-ear-tips.webp",
    "specs": [
      "GameBuds™ Ear Tips"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/gamebuds-replacement-parts?color=orange&primaryPlatform=universal&model=ear-tips"
  },
  {
    "id": 75,
    "code": "A-17",
    "name": "Keyboard Keycap Set",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩21,200",
    "tagline": "5개 언어로 제공됩니다.",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 5개 언어로 제공됩니다. 등의 특징을 제공합니다.",
    "imageFile": "products/075-keyboard-keycap-set.webp",
    "specs": [
      "5개 언어로 제공됩니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/keyboard-keycap-set?keyboardLanguage=english"
  },
  {
    "id": 76,
    "code": "A-18",
    "name": "Nova Booster Pack",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩49,500",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/076-nova-booster-pack.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/nova-booster-pack?color=cherry-red"
  },
  {
    "id": 77,
    "code": "A-19",
    "name": "PBT Keycaps",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩42,500",
    "tagline": "고품질 더블샷 PBT 키캡",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 고품질 더블샷 PBT 키캡, 61키 미국식 레이아웃, 대부분의 기계식 키보드와 호환 등의 특징을 제공합니다.",
    "imageFile": "products/077-pbt-keycaps.webp",
    "specs": [
      "고품질 더블샷 PBT 키캡",
      "61키 미국식 레이아웃",
      "대부분의 기계식 키보드와 호환"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/pbt-keycaps?color=white"
  },
  {
    "id": 78,
    "code": "A-20",
    "name": "Replacement Ear Cushions for Arctis Nova Pro Omni",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩21,200",
    "tagline": "Arctis Nova Pro Omni용 교체용 이어 쿠션",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, Arctis Nova Pro Omni용 교체용 이어 쿠션, 프리미엄 비건 가죽 등의 특징을 제공합니다.",
    "imageFile": "products/078-replacement-ear-cushions-for-arctis-nova-pro-omni.webp",
    "specs": [
      "Arctis Nova Pro Omni용 교체용 이어 쿠션",
      "프리미엄 비건 가죽"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-pro-omni-ear-cushion?color=black"
  },
  {
    "id": 79,
    "code": "A-21",
    "name": "Replacement Fabric Headband for Arctis Nova Pro Omni",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩8,500",
    "tagline": "Arctis Nova Pro Omni용 교체용 헤드밴드 (블랙)",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, Arctis Nova Pro Omni용 교체용 헤드밴드 (블랙), 다른 Arctis Nova 헤드셋과 호환 가능, 편안한 착용감을 위한 신축성 있는 소재 등의 특징을 제공합니다.",
    "imageFile": "products/079-replacement-fabric-headband-for-arctis-nova-pro-omni.webp",
    "specs": [
      "Arctis Nova Pro Omni용 교체용 헤드밴드 (블랙)",
      "다른 Arctis Nova 헤드셋과 호환 가능",
      "편안한 착용감을 위한 신축성 있는 소재"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-pro-omni-headband?color=black"
  },
  {
    "id": 80,
    "code": "A-22",
    "name": "Replacement Speaker Plate for Arctis Nova Pro Omni",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩14,100",
    "tagline": "교체용 스피커 플레이트",
    "description": "SteelSeries 공식 카탈로그의 액세서리 제품으로, 교체용 스피커 플레이트, 자석 부착 방식, Arctis Nova Pro Omni 전용으로 설계됨 등의 특징을 제공합니다.",
    "imageFile": "products/080-replacement-speaker-plate-for-arctis-nova-pro-omni.webp",
    "specs": [
      "교체용 스피커 플레이트",
      "자석 부착 방식",
      "Arctis Nova Pro Omni 전용으로 설계됨"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/arctis-nova-pro-omni-speaker-plate?color=black"
  },
  {
    "id": 81,
    "code": "A-23",
    "name": "Sensei Ten Mouse Feet",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩7,100",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/081-sensei-ten-mouse-feet.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/sensei-ten-mouse-feet"
  },
  {
    "id": 82,
    "code": "A-24",
    "name": "Tusq Replacement Microphone",
    "category": "액세서리",
    "bestSeller": false,
    "price": "₩10,600",
    "tagline": "액세서리 라인업의 공식 제품.",
    "description": "SteelSeries 공식 카탈로그에 등록된 액세서리 제품입니다.",
    "imageFile": "products/082-tusq-replacement-microphone.webp",
    "specs": [
      "SteelSeries 공식 제품",
      "액세서리",
      "상세 사양은 공식 페이지 참고"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-accessories/tusq-replacement-parts?Model=replacement-microphone"
  },
  {
    "id": 83,
    "code": "B-01",
    "name": "Apex 3 US + Rival 3 Gen 2 + QcK - L",
    "category": "번들",
    "bestSeller": false,
    "price": "₩198,200",
    "tagline": "This bundle contains Apex 3 US, Rival 3 Gen 2, and QcK - L",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, This bundle contains Apex 3 US, Rival 3 Gen 2, and QcK - L 등의 특징을 제공합니다.",
    "imageFile": "products/083-apex-3-us-rival-3-gen-2-qck-l.webp",
    "specs": [
      "This bundle contains Apex 3 US, Rival 3 Gen 2, and QcK - L"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/bundle-apex3-rival3gen2-qckl"
  },
  {
    "id": 84,
    "code": "B-02",
    "name": "Arctis Nova 1 + Rival 3 Gen 2",
    "category": "번들",
    "bestSeller": false,
    "price": "₩155,700",
    "tagline": "본 번들에는 Arctis Nova 1과 Rival 3 Gen 2가 포함되어 있습니다",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, 본 번들에는 Arctis Nova 1과 Rival 3 Gen 2가 포함되어 있습니다 등의 특징을 제공합니다.",
    "imageFile": "products/084-arctis-nova-1-rival-3-gen-2.webp",
    "specs": [
      "본 번들에는 Arctis Nova 1과 Rival 3 Gen 2가 포함되어 있습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/bundle-nova1-rival3gen2"
  },
  {
    "id": 85,
    "code": "B-03",
    "name": "Arctis Nova 1P + FPS Thumbsticks for PS5",
    "category": "번들",
    "bestSeller": false,
    "price": "₩123,200",
    "tagline": "본 번들에는 Arctis Nova 1P와 PS5용 FPS 썸스틱이 포함되어 있습니다",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, 본 번들에는 Arctis Nova 1P와 PS5용 FPS 썸스틱이 포함되어 있습니다 등의 특징을 제공합니다.",
    "imageFile": "products/085-arctis-nova-1p-fps-thumbsticks-for-ps5.webp",
    "specs": [
      "본 번들에는 Arctis Nova 1P와 PS5용 FPS 썸스틱이 포함되어 있습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/bundle-nova1p-fpsthumbsticksps5"
  },
  {
    "id": 86,
    "code": "B-04",
    "name": "Arctis Nova 1X + FPS Thumbsticks for Xbox",
    "category": "번들",
    "bestSeller": false,
    "price": "₩123,200",
    "tagline": "이 번들에는 Arctis Nova 1X와 Xbox용 FPS 썸스틱이 포함되어 있습니다",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, 이 번들에는 Arctis Nova 1X와 Xbox용 FPS 썸스틱이 포함되어 있습니다 등의 특징을 제공합니다.",
    "imageFile": "products/086-arctis-nova-1x-fps-thumbsticks-for-xbox.webp",
    "specs": [
      "이 번들에는 Arctis Nova 1X와 Xbox용 FPS 썸스틱이 포함되어 있습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/bundle-nova1x-fpsthumbsticksxbox"
  },
  {
    "id": 87,
    "code": "B-05",
    "name": "Arctis Nova 3X Wireless + Apex 3 US + Aerox 3 Wireless (2022)",
    "category": "번들",
    "bestSeller": false,
    "price": "₩410,600",
    "tagline": "This bundle contains Arctis Nova 3X Wireless, Apex 3 US, and Aerox 3 Wireless (2022)",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, This bundle contains Arctis Nova 3X Wireless, Apex 3 US, and Aerox 3 Wireless (2022) 등의 특징을 제공합니다.",
    "imageFile": "products/087-arctis-nova-3x-wireless-apex-3-us-aerox-3-wireless-2022.webp",
    "specs": [
      "This bundle contains Arctis Nova 3X Wireless, Apex 3 US, and Aerox 3 Wireless (2022)"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/promotion-products-zh-SG/bundle-nova3x-apex3-aerox3wl"
  },
  {
    "id": 88,
    "code": "B-06",
    "name": "Arctis Nova 3X Wireless + FPS Thumbsticks for Xbox",
    "category": "번들",
    "bestSeller": false,
    "price": "₩179,800",
    "tagline": "본 번들에는 Xbox용 Arctis Nova 3X Wireless 헤드셋과 FPS 썸스틱이 포함되어 있습니다",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, 본 번들에는 Xbox용 Arctis Nova 3X Wireless 헤드셋과 FPS 썸스틱이 포함되어 있습니다 등의 특징을 제공합니다.",
    "imageFile": "products/088-arctis-nova-3x-wireless-fps-thumbsticks-for-xbox.webp",
    "specs": [
      "본 번들에는 Xbox용 Arctis Nova 3X Wireless 헤드셋과 FPS 썸스틱이 포함되어 있습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/bundle-nova3x-fpsthumbsticksxbox"
  },
  {
    "id": 89,
    "code": "B-07",
    "name": "Arctis Nova 5 + Aerox 3 Wireless (2022)",
    "category": "번들",
    "bestSeller": false,
    "price": "₩368,100",
    "tagline": "이 번들에는 Arctis Nova 5와 Aerox 3 Wireless (2022)가 포함되어 있습니다",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, 이 번들에는 Arctis Nova 5와 Aerox 3 Wireless (2022)가 포함되어 있습니다 등의 특징을 제공합니다.",
    "imageFile": "products/089-arctis-nova-5-aerox-3-wireless-2022.webp",
    "specs": [
      "이 번들에는 Arctis Nova 5와 Aerox 3 Wireless (2022)가 포함되어 있습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/bundle-nova5-aerox3wl"
  },
  {
    "id": 90,
    "code": "B-08",
    "name": "Arctis Nova 5 + Apex 3 US + Aerox 3 Wireless (2022)",
    "category": "번들",
    "bestSeller": false,
    "price": "₩467,300",
    "tagline": "This bundle contains Arctis Nova 5, Apex 3 US, and Aerox 3 Wireless (2022)",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, This bundle contains Arctis Nova 5, Apex 3 US, and Aerox 3 Wireless (2022) 등의 특징을 제공합니다.",
    "imageFile": "products/090-arctis-nova-5-apex-3-us-aerox-3-wireless-2022.webp",
    "specs": [
      "This bundle contains Arctis Nova 5, Apex 3 US, and Aerox 3 Wireless (2022)"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/bundle-nova5-apex3-aerox3wl"
  },
  {
    "id": 91,
    "code": "B-09",
    "name": "Arctis Nova Pro Omni + Aerox 3 Wireless Gen 2 Shadow",
    "category": "번들",
    "bestSeller": false,
    "price": "₩566,400",
    "tagline": "Arctis Nova Pro Omni Black 및 Aerox 3 Wireless Gen 2 Shadow가 포함되어 있습니다.",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, Arctis Nova Pro Omni Black 및 Aerox 3 Wireless Gen 2 Shadow가 포함되어 있습니다. 등의 특징을 제공합니다.",
    "imageFile": "products/091-arctis-nova-pro-omni-aerox-3-wireless-gen-2-shadow.webp",
    "specs": [
      "Arctis Nova Pro Omni Black 및 Aerox 3 Wireless Gen 2 Shadow가 포함되어 있습니다."
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/bundle-arctis-nova-pro-omni-aerox-3-wireless-gen-2-shadow"
  },
  {
    "id": 92,
    "code": "B-10",
    "name": "Content Creator Bundle",
    "category": "번들",
    "bestSeller": false,
    "price": "₩317,200",
    "tagline": "Alias 마이크 및 Alias 붐 암 포함",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, Alias 마이크 및 Alias 붐 암 포함 등의 특징을 제공합니다.",
    "imageFile": "products/092-content-creator-bundle.webp",
    "specs": [
      "Alias 마이크 및 Alias 붐 암 포함"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/content-creator-bundle"
  },
  {
    "id": 93,
    "code": "B-11",
    "name": "CS2 Dragon Lore Edition Bundle",
    "category": "번들",
    "bestSeller": false,
    "price": "₩204,600",
    "tagline": "SteelSeries 무선 게이밍 마우스 CS2 Dragon Lore 에디션과 QcK XXL CS2 Dragon Lore 에디션을 포함합니다",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, SteelSeries 무선 게이밍 마우스 CS2 Dragon Lore 에디션과 QcK XXL CS2 Dragon Lore 에디션을 포함합니다 등의 특징을 제공합니다.",
    "imageFile": "products/093-cs2-dragon-lore-edition-bundle.webp",
    "specs": [
      "SteelSeries 무선 게이밍 마우스 CS2 Dragon Lore 에디션과 QcK XXL CS2 Dragon Lore 에디션을 포함합니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/cs2-dragon-lore-edition-bundle"
  },
  {
    "id": 94,
    "code": "B-12",
    "name": "PlayStation: Power-Up Pack",
    "category": "번들",
    "bestSeller": false,
    "price": "₩198,200",
    "tagline": "Nova 5P 및 KontrolFreek FPS - Galaxy PS5 포함",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, Nova 5P 및 KontrolFreek FPS - Galaxy PS5 포함 등의 특징을 제공합니다.",
    "imageFile": "products/094-playstation-power-up-pack.webp",
    "specs": [
      "Nova 5P 및 KontrolFreek FPS - Galaxy PS5 포함"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/console-bundles?primaryPlatform=ps5&console-bundles-model=playstation-power-up-pack"
  },
  {
    "id": 95,
    "code": "B-13",
    "name": "Rival 3 Gen 2 + QcK - L",
    "category": "번들",
    "bestSeller": false,
    "price": "₩99,100",
    "tagline": "이 번들에는 QCK L과 Rival 3 Gen 2가 포함되어 있습니다",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, 이 번들에는 QCK L과 Rival 3 Gen 2가 포함되어 있습니다 등의 특징을 제공합니다.",
    "imageFile": "products/095-rival-3-gen-2-qck-l.webp",
    "specs": [
      "이 번들에는 QCK L과 Rival 3 Gen 2가 포함되어 있습니다"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-mousepads/bundle-rival3gen2-qckl"
  },
  {
    "id": 96,
    "code": "B-14",
    "name": "Xbox: XP Boost Bundle",
    "category": "번들",
    "bestSeller": false,
    "price": "₩198,200",
    "tagline": "Nova 5X 및 KontrolFreek FPS - Galaxy Xbox 포함",
    "description": "SteelSeries 공식 카탈로그의 번들 제품으로, Nova 5X 및 KontrolFreek FPS - Galaxy Xbox 포함 등의 특징을 제공합니다.",
    "imageFile": "products/096-xbox-xp-boost-bundle.webp",
    "specs": [
      "Nova 5X 및 KontrolFreek FPS - Galaxy Xbox 포함"
    ],
    "sourceUrl": "https://steelseries.com/ko-kr/gaming-bundles/console-bundles?primaryPlatform=xbox&console-bundles-model=xbox-xp-boost-bundle"
  }
]

export const products = catalogProducts.map(({ imageFile, ...product }) => ({
  ...product,
  image: assetUrl(imageFile),
}))
