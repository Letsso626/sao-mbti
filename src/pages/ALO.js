// ✅ ALO 카테고리에 해당하는 캐릭터 목록 출력 컴포넌트

import CharacterLayout from '../components/CharacterLayout';
import aloCharacters from '../data/aloData';

function ALO() {
    // ✨ 클릭 시 해당 설명 위치로 스크롤 이동
    const handleScroll = (id) => {
        const el = document.getElementById(id); //id값에 해당하는 DOM 요소 찾기
        if (el) el.scrollIntoView({ behavior: 'smooth'}); //부드러운 스크롤 이동
    };

    return (
        <CharacterLayout
          title="📌 ALO 캐릭터"
          characters={aloCharacters}
          onScroll={handleScroll}
        />
    );
}

export default ALO;