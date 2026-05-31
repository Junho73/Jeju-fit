const express = require('express');
const cors = require('cors');
const Parser = require('rss-parser');
const { execFile } = require('child_process');
const path = require('path');
const { OpenAI } = require('openai');

const app = express();
const port = 3000;
const parser = new Parser();

// OpenAI 초기화 (환경 변수 사용)
require('dotenv').config();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json()); // JSON 바디 파싱용

app.get('/api/news', async (req, res) => {
  try {
    // 제주 지역 언론사 RSS 주소 모음
    const feeds = [
      { name: '제주의소리', url: 'http://www.jejusori.net/rss/allArticle.xml' },
      { name: '제주일보', url: 'http://www.jejunews.com/rss/allArticle.xml' },
    ];

    let allNews = [];

    for (const feed of feeds) {
      try {
        const feedData = await parser.parseURL(feed.url);
        const articles = feedData.items.slice(0, 5).map(item => ({
          title: item.title,
          link: item.link,
          pubDate: item.pubDate,
          contentSnippet: item.contentSnippet || item.content || '요약 내용이 없습니다.',
          source: feed.name
        }));
        allNews = allNews.concat(articles);
      } catch (err) {
        console.error(`Error parsing RSS for ${feed.name}:`, err);
      }
    }

    // 날짜순 정렬 (최신순)
    allNews.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

    // 혹시 RSS를 못 불러올 경우를 대비한 Fallback (제주MBC, 제주뉴스 biz 등 RSS가 막혀있을 수 있음)
    if (allNews.length === 0) {
      allNews = [
        {
          title: '[임시 데이터] 제주지역 상권, 연말 특수 기대감 상승',
          link: 'https://www.jejunews.biz/',
          pubDate: new Date().toISOString(),
          contentSnippet: '제주도 주요 상권의 방문객이 전년 대비 15% 증가하며 소상공인들의 기대감이 커지고 있습니다.',
          source: '제주뉴스'
        },
        {
          title: '[임시 데이터] 내년도 제주 청년 창업 지원금 대폭 확대',
          link: 'http://www.jejunews.com/',
          pubDate: new Date().toISOString(),
          contentSnippet: '제주도는 내년 청년 창업 지원 예산을 50억원 증액하여 초기 창업 생존율을 높이겠다고 발표했습니다.',
          source: '제주일보'
        }
      ];
    }

    res.json(allNews);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// AI 상권 분석 API (LSTM + GPT-4o)
app.post('/api/analyze', async (req, res) => {
  const { capital, location, industry } = req.body;
  
  if (!capital || !location || !industry) {
    return res.status(400).json({ error: 'Missing parameters' });
  }

  // 1. Python LSTM 스크립트 실행
  const scriptPath = path.join(__dirname, 'ml', 'predict.py');
  
  execFile('python', [scriptPath, '--location', location, '--industry', industry, '--capital', capital], async (error, stdout, stderr) => {
    if (error) {
      console.error('Python execution error:', error, stderr);
      return res.status(500).json({ error: 'AI 모델 추론에 실패했습니다.' });
    }

    try {
      // Python 스크립트의 JSON 출력 파싱
      const mlResult = JSON.parse(stdout);
      
      // 2. OpenAI GPT-4o에 프롬프트 전송
      const prompt = `당신은 제주도 상권 분석 및 창업 컨설턴트 AI인 'Jeju-Fit'입니다.
      
사용자가 다음 조건으로 창업을 고려 중입니다:
- 자본금: ${capital}
- 지역: ${location}
- 업종: ${industry}

내부 딥러닝(LSTM) 분석 결과, 이 창업의 종합 성공 가능성은 ${mlResult.success_rate}%로 예측되었습니다.
세부 지표: 상권 매력도 ${mlResult.kpi.attractiveness}점, 유동 인구 ${mlResult.kpi.floating_pop}점, 관광 수요 ${mlResult.kpi.tourist_demand}점, 경쟁 강도 ${mlResult.kpi.competition}점 (점수가 낮을수록 경쟁 치열).

이 데이터를 바탕으로 예비 창업자에게 친절하고 신뢰감 있는 1단락짜리 종합 의견 리포트를 마크다운 형식으로 작성해주세요. 분석의 핵심적인 이유를 논리적으로 설명해주세요.`;

      let reportText = "";
      try {
        const gptResponse = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            { role: "system", content: "당신은 전문적인 데이터 기반 제주도 창업 컨설턴트입니다." },
            { role: "user", content: prompt }
          ],
          temperature: 0.7,
        });
        reportText = gptResponse.choices[0].message.content;
      } catch (gptError) {
        console.error("OpenAI API Error:", gptError.message);
        // Fallback dummy text if OpenAI API fails (e.g., Quota Exceeded)
        reportText = `🚨 **현재 AI 분석 서버(OpenAI)의 할당량이 초과되어 임시 결과가 출력됩니다.**\n\n해당 상권(${location})은 관광객 비중이 높아 유동인구가 활발합니다. **${industry}** 창업 시 초기 예산 ${capital} 내에서 성공 가능성이 높게(${mlResult.success_rate}%) 예측되었습니다.\n\n_이 텍스트는 API 키의 잔액이 부족하여 표시되는 기본 메시지입니다._`;
      }

      // 최종 결과 반환
      res.json({
        success_rate: mlResult.success_rate,
        kpi: mlResult.kpi,
        report: reportText
      });

    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      res.status(500).json({ error: '분석 결과 처리 중 오류가 발생했습니다.' });
    }
  });
});

app.listen(port, () => {
  console.log(`Jeju-Fit scraping server running at http://localhost:${port}`);
});
