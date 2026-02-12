 // components/CharacterLayout.js

 import CharacterDetail from "./CharacterDetail";

 function CharacterLayout ({ title, characters, onScroll }) {
    return (
        <section 
          //전체 페이지 레이아웃을 가운데 정렬하고 배경색을 지정
          style={{ 
            display: 'flex',  //내부를 가로로 배치
            justifyContent: 'center',   //콘텐츠를 수평 중앙 정렬
            padding: '2rem',   //바깥 여백
            backgroundColor: '#f0f8ff' //연한 파란색 배경
          }}
        >
            <div
              //메인 콘텐츠와 버튼 영역을 담는 컨테이너
              style={{
                display: 'flex',   //main과 aside를 가로 배치
                maxWidth: '1200px',    //전체 너비 제한
                width: '100%',   //반응형 너비 설정
                gap: '2rem'    //main과 aside 간격
              }}
            >
                <main 
                  //캐릭터 설명이 들어가는 메인 콘텐츠 영역
                  style={{ 
                    flex: 1,
                    minWidth: 0,
                    backgroundColor: '#ffffff', // 배경 흰색
                    padding: '0.5rem 2rem 2rem',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)', // 살짝 그림자
                    border: '1px solid #ddd'
                  }}
                >
                    <h2 
                      //페이지 제목 스타일
                      style={{ 
                        fontSize: '1.8rem', 
                        marginBottom: '1.5rem' 
                      }}
                    >
                        {/* 캐릭터 설명 레이아웃 맨 위(SAO 캐릭터, ALO 캐릭터 등) */}
                        {title}    
                    </h2>

                    {/* 📝 캐릭터 설명 틀 - 세로로 배치 */}
                    {characters.map((character) => (
                      <CharacterDetail
                        key={character.id}
                        id={character.id}   //스크롤 이동을 위한 고유 id
                        name={character.name}
                        mbti={character.mbti}
                        scene={character.scene}
                        profile={character.profile}
                        personality={character.personality}
                      />
                    ))}
                </main>

                {/* 👉 캐릭터 이름 오른쪽 세로 버튼 목록 */}
              <aside
                style={{
                  width: '180px',    //버튼 영역 너비
                  position: 'sticky',   //스크롤 시 고정
                  top: '6rem',    //고정 위치 오프셋
                  alignSelf: 'flex-start',    //main보다 위로 붙게 설정 *****
                  backgroundColor: '#e6f3ff',    //버튼 영역 배경 파란톤
                  border: '1px solid #b3d9ff',    //테두리 파란 계열
                  borderRadius: '8px',    //테두리 둥글게
                  padding: '1rem',    //내부 여백
                  boxShadow: '0 0 10px rgba(0, 0, 0, 0.05',    //그림자 효과
                  height: 'fit-content',   //내용만큼 높이 설정
                  display: 'flex',    //flexDirection가 적용되려면 선행되어야 함
                  flexDirection: 'column',    //세로 정렬
                  gap: '0.5rem'  //버튼 사이 거리
                }}
              >
                {characters.map((character) => (
                    <button
                        key={character.id}
                        onClick={() => onScroll(character.id)}
                        style={{
                            padding: '0.5rem 0.8rem',
                            backgroundColor: '#e0f0ff',    //버튼 색
                            color: '#003f7f',   //버튼 글자 색
                            border: '1px solid #b3d9ff',    //버튼 테두리 색
                            borderRadius: '6px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '0.95rem',
                            //transition: 'all 0.2s ease-in-out', //버튼에 커서가 올라갔을 때 색이 바뀌는 모션?
                            fontWeight: 'bold'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.backgroundColor = '#007acc';
                          e.currentTarget.style.color = 'white';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.backgroundColor = '#e0f0ff';
                          e.currentTarget.style.color = '#003f7f';
                        }}
                    >
                        {character.name}
                    </button>
                ))}
              </aside>
            </div>
        </section>
    );
 }

 export default CharacterLayout;