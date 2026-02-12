// ✅ OS 카테고리에 해당하는 캐릭터 목록 출력 컴포넌트

import CharacterLayout from '../components/CharacterLayout';
import osCharacters from '../data/osData';

function OS() {
    // ✨ 버튼 클릭 시 해당 설명 섹션으로 부드럽게 스크롤
    const handleScroll = (id) => {
        const el = document.getElementById(id); // 해당 id를 가진 DOM 요소 탐색
        if (el) el.scrollIntoView({ behavior: 'smooth'}); //부드럽게 이동
    };

    return (
        <CharacterLayout
          title="📌 OS 캐릭터"
          characters={osCharacters}
          onScroll={handleScroll}
        />
    );
}

export default OS;