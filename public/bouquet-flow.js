(() => {
  const storageKey = 'bouquetDesign';
  function readFlow() {
    try { return JSON.parse(sessionStorage.getItem(storageKey) || '{}'); }
    catch { return {}; }
  }
  let flow = readFlow();
  if (!flow.recipientDescription && !flow.skipRecipient) {
    window.location.replace('index.html');
    return;
  }
  function persist() { sessionStorage.setItem(storageKey, JSON.stringify(flow)); }

  const choices = {
    color: [
      ['柔霧粉色系，溫柔浪漫', '柔霧粉', '溫柔、浪漫', ['#fae4df', '#eab4b1', '#d28e98']],
      ['奶油白與米色的大地色系', '奶油大地', '自然、沉靜', ['#fff9e9', '#e6d9bf', '#c8b89b']],
      ['明亮活潑的橘黃色系', '暖陽橘黃', '明亮、開朗', ['#fff0b1', '#ffd179', '#ee965e']],
      ['清新優雅的紫色系', '薄暮紫', '清新、優雅', ['#eee4f3', '#cbb7de', '#9e83b6']],
      ['清爽自然的白綠色系', '清新白綠', '乾淨、自在', ['#fffefa', '#d9e6d0', '#a6bc9e']],
      ['藍色與白色的清透色系', '晴空藍白', '清透、安靜', ['#f2f7f6', '#c4dce0', '#91b7c0']]
    ],
    count: [
      ['3', '3 朵', '小小心意'], ['6', '6 朵', '恰好浪漫'],
      ['9', '9 朵', '長長久久'], ['12', '12 朵', '滿滿祝福'],
      ['18', '18 朵', '盛開心意'], ['24', '24 朵', '豐盛花園']
    ],
    style: [
      ['以玫瑰為主角的經典浪漫花束', '玫瑰', '經典、浪漫', 'rose'],
      ['以向日葵為主角的明亮花束', '向日葵', '陽光、開朗', 'sunflower'],
      ['以鬱金香為主角的簡約花束', '鬱金香', '溫柔、簡約', 'tulip'],
      ['多種花材自然混搭的田園花束', '自然混合', '豐富、有層次', 'mixed'],
      ['以百合為主角的優雅花束', '百合', '清雅、大方', 'lily'],
      ['以滿天星為主的輕盈花束', '滿天星', '細緻、輕盈', 'gypsophila']
    ]
  };
  document.querySelectorAll('[data-options]').forEach(group => {
    const field = group.dataset.options;
    choices[field].forEach(([value, label, description, visual]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      button.dataset.value = value;
      button.setAttribute('aria-pressed', String(flow[field] === value));
      const art = document.createElement('span');
      if (field === 'color') {
        art.className = 'color-band';
        art.style.background = 'linear-gradient(115deg,' + visual.join(',') + ')';
      } else if (field === 'count') {
        art.className = 'count-number';
        art.textContent = value;
      } else {
        art.className = 'illustration';
        art.dataset.illustration = visual;
      }
      art.setAttribute('aria-hidden', 'true');
      const copy = document.createElement('span');
      copy.className = 'choice-copy';
      const title = document.createElement('strong');
      title.textContent = label;
      const subtitle = document.createElement('small');
      subtitle.textContent = description;
      copy.append(title, subtitle);
      button.append(art, copy);
      button.addEventListener('click', () => {
        flow[field] = value;
        persist();
        group.querySelectorAll('.choice').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        document.getElementById('stepStatus').textContent = '';
      });
      group.append(button);
    });
    FloralUI.decorate(group);
  });

  const pages = [...document.querySelectorAll('.page')];
  const previous = document.getElementById('previousButton');
  const next = document.getElementById('nextButton');
  const skip = document.getElementById('skipPageButton');
  const controls = document.getElementById('flowControls');
  const status = document.getElementById('stepStatus');
  let current = 0;
  let loading = false;
  let output = false;
  function updateSummary() {
    document.getElementById('summaryProfile').textContent = flow.recipientDescription
      ? '送給' + (flow.recipientType || '重要的人') + '：' + flow.recipientDescription
      : flow.recipientType ? '送給' + flow.recipientType + '（略過特徵描述）' : '未指定送禮對象';
    document.getElementById('summaryColor').textContent = flow.color || '未指定';
    document.getElementById('summaryCount').textContent = flow.count ? flow.count + ' 朵' : '未指定';
    document.getElementById('summaryStyle').textContent = flow.style || '未指定';
  }
  function render(focus = false) {
    pages.forEach((page, index) => {
      page.hidden = index !== current;
      page.classList.toggle('active', index === current);
    });
    FloralUI.progress(current + 1);
    status.textContent = '';
    controls.hidden = loading;
    previous.textContent = output ? '← 返回確認' : current === 0 ? '← 修改送禮對象' : '← 上一步';
    skip.hidden = current === 3;
    next.hidden = output;
    next.textContent = current === 3 ? '確認設計，生成花束' : '下一步 →';
    if (current === 3) updateSummary();
    if (focus) {
      const heading = output ? document.getElementById('outputTitle') : pages[current].querySelector('h1');
      if (heading) heading.focus();
    }
  }
  previous.addEventListener('click', () => {
    if (output) {
      output = false;
      document.getElementById('outputState').hidden = true;
      document.getElementById('reviewState').hidden = false;
      render(true);
    } else if (current === 0) {
      window.location.href = 'index.html';
    } else {
      current -= 1;
      render(true);
    }
  });
  next.addEventListener('click', () => {
    if (current === 3) { generateBouquet(); return; }
    const field = pages[current].dataset.field;
    if (!flow[field]) {
      status.textContent = '請先選一個選項，或按「略過」。';
      return;
    }
    current += 1;
    render(true);
  });
  skip.addEventListener('click', () => {
    const field = pages[current].dataset.field;
    if (!field) return;
    delete flow[field];
    persist();
    document.querySelector('[data-options="' + field + '"]').querySelectorAll('.choice')
      .forEach(item => item.setAttribute('aria-pressed', 'false'));
    current += 1;
    render(true);
  });

  async function generateBouquet() {
    if (loading) return;
    const resultStatus = document.getElementById('resultStatus');
    resultStatus.textContent = '';
    if (location.protocol === 'file:') {
      resultStatus.textContent = '請先執行 npm start，再從 http://localhost:3000 開啟網站以生成圖片。';
      return;
    }
    loading = true;
    output = false;
    document.getElementById('reviewState').hidden = true;
    document.getElementById('outputState').hidden = true;
    document.getElementById('loadingState').hidden = false;
    render();
    const recipientPrompt = flow.recipientDescription
      ? '送花對象：' + (flow.recipientType || '未指定') + '。對象描述：' + flow.recipientDescription + '。請讓花束氛圍呼應對方的個性與喜好。'
      : flow.recipientType ? '送花對象：' + flow.recipientType + '。沒有其他特徵描述，請以花束選項進行設計。'
      : '未指定送花對象，請以花束選項為主進行設計。';
    const prompt = '請根據以下花束條件，生成一張精緻、寫實、適合送禮的花束商品攝影圖。' + recipientPrompt
      + '色系：' + (flow.color || '未指定，請自由搭配')
      + '。花朵數量：' + (flow.count ? '約' + flow.count + '朵' : '未指定，請選擇合適數量')
      + '。花束風格：' + (flow.style || '未指定，請自由設計')
      + '。花朵清楚、構圖置中、自然柔和光線、簡潔背景。只呈現一束完整花束，不要加文字、水印或邊框。';
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (!response.ok || !data.image) throw new Error(data.error || '生成失敗，請稍後再試。');
      const image = document.createElement('img');
      image.src = 'data:' + (data.mimeType || 'image/png') + ';base64,' + data.image;
      image.alt = '依照送禮對象喜好設計的花束';
      document.getElementById('outputPreview').replaceChildren(image);
      document.getElementById('outputReply').textContent = data.reply || '這是依照前面回答設計的花束。';
      document.getElementById('outputState').hidden = false;
      output = true;
    } catch (error) {
      document.getElementById('reviewState').hidden = false;
      resultStatus.textContent = error.message || '連線失敗，請稍後再試。';
    } finally {
      loading = false;
      document.getElementById('loadingState').hidden = true;
      render(output);
    }
  }
  document.getElementById('regenerateButton').addEventListener('click', generateBouquet);
  render();
})();
