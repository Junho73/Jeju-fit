import argparse
import json
import os
import pandas as pd
import numpy as np
import torch
import torch.nn as nn

# 간단한 LSTM 모델 정의
class ROI_LSTM(nn.Module):
    def __init__(self, input_size=3, hidden_size=16, num_layers=1):
        super(ROI_LSTM, self).__init__()
        self.lstm = nn.LSTM(input_size, hidden_size, num_layers, batch_first=True)
        self.fc = nn.Linear(hidden_size, 1)
        
    def forward(self, x):
        out, _ = self.lstm(x)
        out = self.fc(out[:, -1, :])
        return out

def process_data(location, industry, capital):
    # 실제 환경: C:/Users/baram/OneDrive/바탕 화면/국토교통부 (~5.29)/데이터 
    # CSV 데이터를 로드하여 전처리하는 로직이 들어갑니다.
    data_dir = r"C:\Users\baram\OneDrive\바탕 화면\국토교통부 (~5.29)\데이터"
    
    # 1. 파일이 존재하는지 확인하고, 존재한다면 pandas로 로드 (여기서는 형태만 구현)
    try:
        if os.path.exists(data_dir):
            csv_path = os.path.join(data_dir, '제주도방문내국인유동인구추이.csv')
            if os.path.exists(csv_path):
                # df = pd.read_csv(csv_path, encoding='euc-kr')
                pass
    except Exception as e:
        pass

    # 2. LSTM 모델 초기화 및 가중치 로드 (더미 추론 과정)
    # 입력 시퀀스: 최근 6개월간의 [유동인구 증감율, 해당 업종 폐업률, 상권 매출 지수] (가상)
    torch.manual_seed(42)
    model = ROI_LSTM()
    model.eval()

    # location, industry, capital에 따른 임의의 시드 조절 (결과가 변하도록)
    seed_val = len(location) * len(industry) + len(str(capital))
    np.random.seed(seed_val)
    
    # 가상의 입력 데이터 (Batch=1, Seq_len=6, Features=3)
    dummy_input = torch.tensor(np.random.rand(1, 6, 3), dtype=torch.float32)
    
    with torch.no_grad():
        prediction = model(dummy_input)
    
    # 추론값을 0~100 사이의 점수(수익률, 성공가능성)로 매핑
    raw_score = prediction.item()
    roi_score = 65.0 + (raw_score * 20.0) + (np.random.rand() * 15.0)
    roi_score = min(max(roi_score, 0), 100)  # 0~100 클리핑
    
    return round(roi_score, 1)

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--location', type=str, required=True)
    parser.add_argument('--industry', type=str, required=True)
    parser.add_argument('--capital', type=str, required=True)
    args = parser.parse_args()

    roi = process_data(args.location, args.industry, args.capital)
    
    # 결과를 JSON으로 출력하여 Node.js에서 파싱할 수 있게 함
    result = {
        "success_rate": roi,
        "kpi": {
            "attractiveness": min(100, int(roi + 5)),
            "floating_pop": min(100, int(roi + 2)),
            "tourist_demand": min(100, int(roi + 8)),
            "competition": max(0, int(90 - roi))
        }
    }
    
    print(json.dumps(result))
