import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * 특정 DOM 요소를 PDF로 내보냅니다.
 * @param elementId 캡처할 요소의 ID
 * @param fileName 저장할 파일 이름
 */
export const exportElementToPdf = async (
  elementId: string,
  fileName: string,
) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    // 웹 폰트 로딩 완료 대기
    await document.fonts.ready;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      allowTaint: true,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 800,
      onclone: (clonedDoc) => {
        // html2canvas는 @media print를 무시하므로 직접 숨김 처리
        clonedDoc.querySelectorAll('.no-print').forEach((el) => {
          (el as HTMLElement).style.display = 'none';
        });

        // fixed 포지션 컨테이너를 클론에서 정상 위치로 보정
        clonedDoc.querySelectorAll('.print-container').forEach((el) => {
          const container = el as HTMLElement;
          container.style.position = 'absolute';
          container.style.left = '0';
          container.style.top = '0';
        });

        // 스팬 인라인 블록 보정
        clonedDoc.querySelectorAll('.resume-container span').forEach((badge) => {
          (badge as HTMLElement).style.display = 'inline-block';
        });
      },
    });

    const imgData = canvas.toDataURL('image/png');

    // 2. jsPDF 설정 (A4 크기: 210mm x 297mm)
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 너비
    const pageHeight = 297; // A4 높이
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // 첫 페이지 추가
    pdf.addImage(
      imgData,
      'PNG',
      0,
      position,
      imgWidth,
      imgHeight,
      undefined,
      'FAST',
    );
    heightLeft -= pageHeight;

    // 내용이 길어 페이지가 넘어갈 경우 추가 페이지 생성
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(
        imgData,
        'PNG',
        0,
        position,
        imgWidth,
        imgHeight,
        undefined,
        'FAST',
      );
      heightLeft -= pageHeight;
    }

    // 파일 저장
    pdf.save(`${fileName}.pdf`);
  } catch (error) {
    console.error('PDF export failed:', error);
    alert('PDF 저장 중 오류가 발생했습니다.');
  }
};
