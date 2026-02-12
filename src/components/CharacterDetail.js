// CharacterDetail.js - 캐릭터 설명 섹션 컴포넌트
// 캐릭터 설명 내용 코드가 길어져서 유지보수에 어려움이 생기는걸 방지하기 위함

import React from "react";

// ✅ 캐릭터 설명용 컴포넌트 (이름과 내용이 담긴 section)
// 특정 섹션에 아이디를 부여해서 클릭 시 해당 아이디로 스크롤 이동하게 함
function CharacterDetail({ id, name, mbti, scene, profile, personality }) {
    return (
        <section 
          id={id} 
          style={{
              border: '1px solid #ccc',
              padding: '1rem',
              marginTop: '1rem',
              background: '#f9f9f9'
            }}
        >
            <h3>{name}</h3>
            <p>💬 MBTI: {mbti}</p>
            <p>🎬 대표 장면: {scene}</p>
            <p>📇 프로필: {profile}</p>
            <p>🧠 성격 분석: {personality}</p>
        </section>
    );
}

export default CharacterDetail;