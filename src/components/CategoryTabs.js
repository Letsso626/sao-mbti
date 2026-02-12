// ✅ 페이지 간 이동을 위한 NavLink 컴포넌트를 react-router-dom에서 불러옴
import { NavLink } from "react-router-dom";

// ✅ 상단의 카테고리 탭 버튼 (SAO / ALO / GGO / OS / UW)을 렌더링
function CategoryTabs() {
    return (
        //🧭 중앙 정렬된 탭 네비게이션 바
        <nav style={{ textAlign: 'center', margin: '1rem 0', marginBottom: '2rem' }}>
            {/* ✅ 현재 경로에 따라 활성 스타일이 적용되는 NavLink 사용 */}
            <NavLink 
              to="/" style={({ isActive }) => ({
                margin: "0 1rem",
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? '#1976d2' : '#000',
                })}>
            SAO
            </NavLink>
            <NavLink 
              to="/alo" style={({ isActive }) => ({
                margin: "0 1rem",
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? '#1976d2' : '#000',
                })}>
            ALO
            </NavLink>
            <NavLink 
              to="/ggo" style={({ isActive }) => ({
                margin: "0 1rem",
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? '#1976d2' : '#000',
                })}>
            GGO
            </NavLink>
            <NavLink to="/os" style={({ isActive }) => ({
                margin: "0 1rem",
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? '#1976d2' : '#000',
                })}>
            OS
            </NavLink>
            <NavLink to="/uw" style={({ isActive }) => ({
                margin: "0 1rem",
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? '#1976d2' : '#000',
                })}>
            UW
            </NavLink>
        </nav>
    );
}

export default CategoryTabs;