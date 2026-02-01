'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';
import { ResumeData } from '@/store/useResumeStore';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENAI_API_KEY || '');

// ... existing analyzeResumeWithAI function ...

export async function analyzeResumeWithAI(formData: FormData) {
  try {
    const file = formData.get('file') as File;
    if (!file) {
      throw new Error('파일이 업로드되지 않았습니다.');
    }

    // 파일을 base64로 변환
    const buffer = await file.arrayBuffer();
    const base64Data = Buffer.from(buffer).toString('base64');
    const mimeType = file.type;

    // Gemini Flash Latest 모델 사용 (Quota limit bypass attempt)
    const model = genAI.getGenerativeModel({
      model: 'gemini-flash-latest',
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const prompt = `
      당신은 전문 이력서 분석가입니다. 제공되는 이력서 파일을 분석하여 아래의 JSON 구조에 맞춰 한글로 데이터를 추출해 주세요.
      
      주의사항:
      1. 반드시 제공된 JSON 구조를 엄격히 지켜주세요.
      2. 날짜 형식은 가능한 "YYYY.MM" 또는 "YYYY.MM - YYYY.MM" 형식을 유지해 주세요.
      3. 경력(workExperiences)과 프로젝트(projects)의 roles 항목은 반드시 배열 형태로, title과 description을 구분해 주세요.
      4. 프로젝트의 troubleshooting(문제 해결) 항목은 STAR(Situation, Task, Action, Result) 기법에 따라 내용을 채워주세요. 만약 이력이 명확하지 않다면 상황에 맞게 유추해서 채우되, 빈 객체로 두지 마세요.
      5. 기술 스택은 카테고리별로 분류해 주세요 (예: Frontend, Backend, Database 등).
      
      JSON 구조:
      {
        "personalInfo": {
          "name": "이름",
          "role": "희망 직무 또는 현재 직무",
          "email": "이메일",
          "phone": "연락처",
          "links": [
            { "label": "GitHub", "url": "주소" },
            { "label": "Portfolio", "url": "주소" },
            { "label": "Blog", "url": "주소" }
          ],
          "summary": "자기소개 요약 (3-4문장)"
        },
        "techStacks": [
          { "category": "카테고리명", "items": ["기술1", "기술2"] }
        ],
        "workExperiences": [
          {
            "id": "임의의 문자열",
            "company": "회사명",
            "position": "직무",
            "period": "재직 기간",
            "isCurrent": false,
            "subDescription": "회사 한줄 소개",
            "roles": [{ "title": "주요 역할", "description": "상세 설명" }],
            "achievements": "주요 성과 (불렛 포인트 줄바꿈 포함)"
          }
        ],
        "projects": [
          {
            "id": "임의의 문자열",
            "title": "프로젝트명",
            "role": "나의 역할",
            "techStack": "사용 기술",
            "period": "진행 기간",
            "summary": "프로젝트 한줄 요약",
            "roles": [{ "title": "담당 기능", "description": "상세 설명" }],
            "achievements": "프로젝트 성과",
            "troubleshooting": [
              {
                "title": "해결한 문제 제목",
                "situation": "상황",
                "task": "과제",
                "action": "과정",
                "result": "결과"
              }
            ]
          }
        ],
        "educations": [
          {
            "id": "임의의 문자열",
            "organization": "학교 또는 기관명",
            "major": "전공 또는 과정명",
            "period": "기간",
            "description": "상세 내용"
          }
        ]
      }
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType,
        },
      },
    ]);

    const responseText = result.response.text();

    const cleanedText = responseText.replace(/```json|```/g, '').trim();

    try {
      return JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('[AI Analysis] JSON Parse Error:', parseError);
      throw new Error('AI 응답을 JSON으로 변환하는데 실패했습니다.');
    }
  } catch (error: any) {
    console.error('AI 분석 상세 오류:', error);
    throw new Error(`이력서 분석 실패: ${error.message}`);
  }
}

export async function enhanceResumeWithAI(currentData: ResumeData) {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-flash-latest',
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const prompt = `
      당신은 2026년 IT 채용 트렌드를 선도하는 최고의 테크 리크루터이자 커리어 코치입니다.
      제공된 이력서 데이터를 바탕으로, 서류 합격률을 획기적으로 높일 수 있도록 내용을 "고도화(Enhance)"해 주세요.

      **2026 채용 트렌드 핵심 전략:**
      1.  **Numeric Results (수치 기반 성과)**: 모호한 표현을 피하고, 구체적인 수치(%, 원, 배수, 시간 단축 등)를 포함하여 성과를 명시해 주세요. 만약 구체적 수치가 없다면, 가장 그럴듯한 맥락을 추론하여 작성하되 사용자가 수정할 수 있음을 염두에 두세요.
      2.  **STAR Method**: 트러블슈팅 및 주요 경험 서술 시 Situation-Task-Action-Result 구조를 명확히 하여 문제 해결 능력을 돋보이게 하세요.
      3.  **ATS Optimization**: ${currentData.personalInfo.role || '개발자'} 직무에 맞는 최신 기술 키워드와 액션 동사를 문맥에 자연스럽게 배치하세요.
      4.  **Conciseness & Professional Tone**: 문체는 간결하고 힘 있는 "개조식(~함, ~음, ~달성)"으로 통일하세요. "열심히 했습니다"와 같은 수동적인 표현은 "주도적으로 수행하여 ~성과를 달성함"과 같이 능동적으로 바꾸세요.

      **입력 데이터:**
      ${JSON.stringify(currentData, null, 2)}

      **출력 요구사항:**
      - 입력된 데이터 구조(JSON)를 그대로 유지하세요.
      - 내용은 한국어로 작성하세요.
      - 모든 ID 값은 변경하지 마세요.
      - \`personalInfo.summary\`: 3~4줄의 강력한 Elevator Pitch로 재작성하세요.
      - \`workExperiences\` 및 \`projects\`의 설명과 성과를 위 전략에 맞춰 대폭 업그레이드하세요.
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const cleanedText = responseText.replace(/```json|```/g, '').trim();

    try {
      const enhancedData: ResumeData = JSON.parse(cleanedText);
      return enhancedData;
    } catch (parseError) {
      console.error('[AI Enhance] JSON Parse Error:', parseError);
      throw new Error('AI 응답을 JSON으로 변환하는데 실패했습니다.');
    }
  } catch (error: any) {
    console.error('이력서 고도화 실패:', error);
    throw new Error(`이력서 고도화 중 오류 발생: ${error.message}`);
  }
}
