// ✅ 사이트 상단 제목(Header)을 렌더링하는 컴포넌트
function Header() {
    return (
        //🔝 중앙 정렬된 사이트 제목 출력
        <header style={{ textAlign: "center", marginTop: "1.5rem"}}>
            <h1>SAO 캐릭터 MBTI</h1>
        </header>
    );
}

export default Header;