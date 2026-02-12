// ✅ UW 카테고리에 해당하는 캐릭터 목록 출력 컴포넌트

import CharacterLayout from '../components/CharacterLayout';
import uwCharacters from '../data/uwData';

function UW() {
    //✨ 클릭한 캐릭터 설명 위치로 부드럽게 스크롤 이동
    const handleScroll = (id) => {
        const el = document.getElementById(id); // DOM에서 해당 id 요소 탐색
        if (el) el.scrollIntoView({ behavior: 'smooth' }); // 스크롤 이동
    };

    return (
        <CharacterLayout
          title="📌 UW 캐릭터"
          characters={uwCharacters}
          onScroll={handleScroll}
        />
    );
}

export default UW;