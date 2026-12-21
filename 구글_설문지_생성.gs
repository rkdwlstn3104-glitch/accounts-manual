/**
 * 회계의 종 업무 매뉴얼 맞춤화를 위한 구글 설문지(Google Forms) 자동 생성 스크립트
 * 사용법:
 * 1. https://script.google.com 접속 후 [새 프로젝트] 클릭
 * 2. 이 파일의 전체 코드를 복사해 붙여넣고 저장 (Ctrl + S)
 * 3. 상단 실행 버튼(▶ createAccountingManualSurvey) 클릭 및 Google 권한 허용
 * 4. 하단 [실행 로그]에 출력된 편집 링크 / 응답 링크 확인
 */
function createAccountingManualSurvey() {
  const form = FormApp.create('회계의 종 업무 매뉴얼 맞춤화 설문 (3개 회중 · 운영위 겸임)');
  form.setDescription(
    'S-27b(회중 회계 지침) 및 S-42b(왕국회관 운영 위원회 회계 지침)를 바탕으로, ' +
    '우리 왕국회관(3개 회중 공동 사용 · 연락 담당 회중) 실정에 맞는 업무 매뉴얼을 완성하기 위한 설문입니다.\n' +
    '모르시거나 추후 결정할 항목은 비워두셔도 됩니다.'
  );
  form.setProgressBar(true);
  form.setConfirmationMessage('응답해 주셔서 감사합니다. 제출하신 내용을 바탕으로 업무 매뉴얼을 맞춤 보완하겠습니다.');

  // [기본 정보]
  form.addSectionHeaderItem().setTitle('기본 정보');

  form.addMultipleChoiceItem()
    .setTitle('1. 응답자 직책(역할)을 선택해 주세요.')
    .setChoiceValues([
      '회중 서기 (또는 연락 담당 회중 서기)',
      '장로의 회 조정자',
      '왕국회관 운영 위원회 조정자',
      '회계의 종',
      '주 계좌 지불 권한 형제'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('2. 소속 구분을 선택해 주세요.')
    .setChoiceValues([
      '연락 담당 회중',
      '공동 사용 회중 (다른 회중)',
      '왕국회관 운영 위원회 전체 대표'
    ])
    .setRequired(true);

  // [섹션 1]
  form.addPageBreakItem().setTitle('1. 장부 작성 및 전자 시스템 현황');

  form.addMultipleChoiceItem()
    .setTitle('3. 회계 장부(S-26) 및 월 회계 보고(S-30 / S-44)는 주로 어떤 방식으로 작성하시나요?')
    .setChoiceValues([
      'JW Hub 회계 기능 사용',
      '공식 PDF 양식에 타이핑 후 인쇄하여 보관',
      '인쇄된 종이 양식에 수기로 작성',
      '전자 파일(엑셀/PDF)과 종이 인쇄물 병행'
    ])
    .showOtherOption(true);

  form.addMultipleChoiceItem()
    .setTitle('4. donate.jw.org 등 전자 송금 헌금(TO-60 위임 동의서)을 사용하고 계신가요?')
    .setChoiceValues([
      '예, 사용 중입니다 (회중 및/또는 운영위)',
      '아니오, 사용하지 않습니다',
      '도입 예정입니다'
    ]);

  form.addMultipleChoiceItem()
    .setTitle('5. 헌금 「입출금 기록」(S-24) 원본은 어떻게 관리하고 계신가요?')
    .setChoiceValues([
      '서기가 3개월간 보관 후 분기 검사 완료 시 사본 파기 (종이 방식)',
      'JW Hub 온라인 확인 후 원본 폐기 (S-27b 12항)',
      '확인이 필요합니다'
    ]);

  // [섹션 2]
  form.addPageBreakItem().setTitle('2. 계좌 · 입금 주기 · 승인 한도 및 목표 잔고');

  form.addMultipleChoiceItem()
    .setTitle('6. 회중 헌금함에서 수거한 현금의 주 계좌 입금 주기는 어떻게 되나요?')
    .setChoiceValues([
      '원칙대로 매주 입금',
      '장로의 회 승인을 받아 월 1회(또는 격주) 입금',
      '아직 정해진 주기가 없음'
    ])
    .showOtherOption(true);

  form.addTextItem()
    .setTitle('7. 조정자(회중 / 운영위)의 비정기 지출 1회 승인 한도 금액은 얼마인가요?')
    .setHelpText('예: 회중 30만원 / 운영위 50만원 (모르시면 비워두세요)');

  form.addTextItem()
    .setTitle('8. 현재 승인된 목표 잔고(회중 목표 잔고 / 운영위 목표 잔고)는 얼마인가요?')
    .setHelpText('예: 회중 200만원 / 운영위 300만원');

  form.addParagraphTextItem()
    .setTitle('9. 매달 정기 결의액(세계적인 활동 월 헌금액)과 3개 회중별 왕국회관 월 부담금 현황을 적어 주세요.')
    .setHelpText('구체적 금액이나 산출 방식(예: 전도인 수 비례)을 간단히 적어 주세요.');

  form.addMultipleChoiceItem()
    .setTitle('10. 주 계좌 연결 체크카드 사용 및 서기 알림 설정이 되어 있나요?')
    .setChoiceValues([
      '예, 주/보조 카드 소지자 지정 및 서기 결제 알림 설정 완료',
      '카드는 사용 중이나 알림/소지자 명단 점검 필요',
      '체크카드를 사용하지 않음'
    ]);

  form.addCheckboxItem()
    .setTitle('11. 주 계좌에서 자동이체(CMS / 전자 출금)로 처리되는 항목을 모두 선택해 주세요.')
    .setChoiceValues([
      '지부 사무실 송금 (TO-62, CMS)',
      '회중 → 왕국회관 운영 위원회 월 부담금',
      '전기 · 수도 · 가스 등 공과금',
      '인터넷 · 전화 등 통신비',
      '해당 없음 (모두 수동 이체)'
    ])
    .showOtherOption(true);

  // [섹션 3]
  form.addPageBreakItem().setTitle('3. 담당자 · 특수 지출 · 보관 및 자동화');

  form.addMultipleChoiceItem()
    .setTitle('12. 매뉴얼에 담당자(지불 권한 형제 2~5명, 서기, 조정자 등)를 어떻게 표기할까요?')
    .setChoiceValues([
      '직책명만 표기 (개인정보 보호)',
      '별도 권한자 명단표(성함·연락처 기입란)를 부록으로 추가'
    ]);

  form.addParagraphTextItem()
    .setTitle('13. 현재 지정된 지불 권한 형제 수, 헌금 수거 형제 로테이션 방식, 대리 장로 지정 여부를 적어 주세요.')
    .setHelpText('예: 지불 권한 3명, 헌금 수거는 매월 봉사의 종 로테이션 배정 등');

  form.addMultipleChoiceItem()
    .setTitle('14. 방문 공개강연 연사 교통비 지급 기준 및 현금 지급 방식은 어떻게 운영하시나요?')
    .setChoiceValues([
      '실비 변상 + 계좌 이체(또는 형제 선지불 후 변상)',
      '실비 변상 + 수거한 헌금에서 즉시 현금 변상 (S-24 확증)',
      '회중 내 정해진 기준(대중교통 기준 등) 적용',
      '아직 통일된 관행이 없음'
    ])
    .showOtherOption(true);

  form.addTextItem()
    .setTitle('15. 3종 서류철(최근·승인·보관용)의 실제 보관 장소 및 전자 백업 위치를 적어 주세요.')
    .setHelpText('예: 왕국회관 서기실 잠금 캐비닛 / Google Drive 암호화 폴더');

  form.addMultipleChoiceItem()
    .setTitle('16. 회계 검사 자동화 도구(스캔/촬영 OCR 대사) 절차를 매뉴얼 부록에 포함할까요?')
    .setChoiceValues([
      '예, 포함해 주세요',
      '아니오, 지침 기준 수동 매뉴얼만 유지',
      '추후 자동화 구축 후 추가'
    ]);

  form.addParagraphTextItem()
    .setTitle('17. 그 밖에 매뉴얼에 꼭 반영하고 싶은 회중 내 규칙이나 건의사항이 있다면 적어 주세요.');

  Logger.log('=== 구글 설문지 생성 완료 ===');
  Logger.log('설문지 편집 링크 (관리자용): ' + form.getEditUrl());
  Logger.log('설문지 응답 링크 (공유용): ' + form.getPublishedUrl());
}
