// ✅ GGO 카테고리에 해당하는 캐릭터 목록 출력 컴포넌트

import CharacterLayout from '../components/CharacterLayout';
import ggoCharacters from '../data/ggoData';

function GGO() {
    // ✨ 버튼 클릭 시 해당 설명 위치로 스크롤 이동
    const handleScroll = (id) => {
        const el = document.getElementById(id); //id에 해당하는 요소 탐색
        if (el) el.scrollIntoView({ behavior: 'smooth'}); //부드럽게 이동
    };

    return (
        <CharacterLayout
          title="📌 GGO 캐릭터"
          characters={ggoCharacters}
          onScroll={handleScroll}
        />
    );
}

export default GGO;