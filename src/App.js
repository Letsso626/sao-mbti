// ✅ 라우팅을 설정하고 각 컴포넌트를 연결하는 메인 컴포넌트 = App 컴포넌트

// ✅ 리액트 라우터 기능을 불러옴
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ 공통 컴포넌트 (상단 헤더, 카테고리 탭)
import Header from "./components/Header";
import CategoryTabs from "./components/CategoryTabs";

// ✅ 각 카테고리별 페이지 (SAO, ALO, GGO, OS, UW)
import SAO from "./pages/SAO";
import ALO from "./pages/ALO";
import GGO from "./pages/GGO";
import OS from "./pages/OS";
import UW from "./pages/UW";

// ✅ App 컴포넌트는 전체 SPA 구조의 뼈대 역할
function App() {
  return (
    // 🌐 전체를 라우터로 감싸서 SPA 라우팅 기능 활성화, 최상위 라우터 컴포넌트
    <Router>

      {/* 🔝 상단에 항상 고정되어 보일 Header, 공통 상단 헤더 컴포넌트 */}
      <Header />

      {/* 🧭 카테고리 탭 (SAO / ALO / GGO / OS / UW) */}
      <CategoryTabs />

      {/* 🗺️ URL 경로에 따라 보여줄 컴포넌트를 설정하는 부분, 각 경로별로 다른 컴포넌트를 렌더링 */}
      <Routes>
        {/* ✅ 루트 경로("/")일 경우 SAO 페이지 보여줌 */}
        <Route path="/" element={<SAO />} />
        {/* ✅ 다른 카테고리 경로일 경우 해당 컴포넌트 출력 */}
        <Route path="/alo" element={<ALO />} />
        <Route path="/ggo" element={<GGO />} />
        <Route path="/os" element={<OS />} />
        <Route path="/uw" element={<UW />} />
      </Routes>
    </Router>
  );
}

export default App;
