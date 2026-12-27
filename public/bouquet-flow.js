(() => {
  const storageKey = 'bouquetDesign';
  function readFlow() {
    try { return JSON.parse(sessionStorage.getItem(storageKey) || '{}'); }
    catch { return {}; }
  }
  let flow = readFlow();
  if (flow.style === '混搭') flow.style = '自選';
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
      '雛菊', '玫瑰', '向日葵', '勿忘草', '鬱金香', '百合', '康乃馨', '洋桔梗',
      '滿天星', '薰衣草', '芍藥', '繡球花', '桔梗', '風信子', '鳶尾花', '非洲菊', '鈴蘭'
    ].map((name, index) => [name, name, '', index]).concat([
      ['隨機', '隨機', '', 'mixed'], ['自選', '自選', '', 'custom']
    ])
  };
  const countOutput = document.getElementById('flowerCount');
  const aiFlorist = document.getElementById('aiFlorist');
  const mixedPicker = document.getElementById('mixedPicker');
  function updateMixedPicker() {
    mixedPicker.hidden = flow.style !== '自選';
    const selected = flow.mixedFlowers || [];
    document.getElementById('mixedHint').textContent = '請選擇 2～3 種花材。已選擇 ' + selected.length + ' 種花材';
    document.querySelectorAll('[data-options="style"] .choice').forEach(button => {
      const isMixed = flow.style === '自選';
      const active = isMixed ? button.dataset.value === '自選' || selected.includes(button.dataset.value) : button.dataset.value === flow.style;
      button.setAttribute('aria-pressed', String(active));
      button.disabled = isMixed && selected.length >= 3 && !active;
    });
  }
  function updateAiSelection() {
    aiFlorist.setAttribute('aria-pressed', String(flow.style === 'AI 自由搭配'));
  }
  aiFlorist.addEventListener('click', () => {
    flow.style = 'AI 自由搭配';
    persist();
    updateAiSelection();
    updateMixedPicker();
    document.querySelectorAll('[data-options="style"] .choice').forEach(item => item.setAttribute('aria-pressed', 'false'));
  });
  function setCount(value) {
    flow.count = String(Math.max(1, Math.min(24, Number(value) || 12)));
    countOutput.textContent = flow.count + ' 朵';
    document.getElementById('minusFlower').disabled = Number(flow.count) <= 1;
    document.getElementById('plusFlower').disabled = Number(flow.count) >= 24;
    document.querySelectorAll('[data-options="count"] .choice').forEach(item =>
      item.setAttribute('aria-pressed', String(item.dataset.value === flow.count)));
    persist();
  }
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
        button.setAttribute('aria-label', label);
      } else {
        art.className = 'flower-art';
        const images = visual === 'mixed' ? [3, 0, 11] : visual === 'custom' ? [1, 4] : [visual];
        images.forEach(index => {
          const image = document.createElement('img');
          image.src = 'flowers/' + index + '.png';
          image.alt = '';
          art.append(image);
        });
        if (visual === 'mixed' || visual === 'custom') art.classList.add('mixed-flowers');
      }
      art.setAttribute('aria-hidden', 'true');
      const copy = document.createElement('span');
      copy.className = 'choice-copy';
      const title = document.createElement('strong');
      title.textContent = label;
      const subtitle = document.createElement('small');
      subtitle.textContent = description;
      copy.append(title, subtitle);
      if (!description) subtitle.hidden = true;
      button.append(art, copy);
      button.addEventListener('click', () => {
        if (field === 'count') { setCount(value); return; }
        if (field === 'style' && flow.style === '自選') {
          if (value === '自選') {
            flow.style = '';
          } else if (value === '隨機') {
            flow.style = value;
          } else {
            const selected = [...(flow.mixedFlowers || [])];
            const index = selected.indexOf(value);
            if (index >= 0) selected.splice(index, 1);
            else if (selected.length < 3) selected.push(value);
            flow.mixedFlowers = selected;
          }
        } else {
          flow[field] = value;
        }
        persist();
        if (field === 'style') {
          updateAiSelection();
          updateMixedPicker();
        } else {
          group.querySelectorAll('.choice').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        }
        document.getElementById('stepStatus').textContent = '';
      });
      group.append(button);
    });
    FloralUI.decorate(group);
  });
  document.querySelector('[data-options="style"]').append(aiFlorist);
  document.getElementById('minusFlower').addEventListener('click', () => setCount(Number(flow.count || 12) - 1));
  document.getElementById('plusFlower').addEventListener('click', () => setCount(Number(flow.count || 12) + 1));

  const pages = [...document.querySelectorAll('.page')];
  const previous = document.getElementById('previousButton');
  const next = document.getElementById('nextButton');
  const skip = document.getElementById('skipPageButton');
  const controls = document.getElementById('flowControls');
  const status = document.getElementById('stepStatus');
  let current = 0;
  let loading = false;
  let giftMode = false;
  function updateSummary() {
    document.getElementById('summaryProfile').textContent = flow.recipientDescription
      ? '送給' + (flow.recipientType || '重要的人') + '：' + flow.recipientDescription
      : flow.recipientType ? '送給' + flow.recipientType + '（略過特徵描述）' : '未指定送禮對象';
    document.getElementById('summaryColor').textContent = flow.color || '未指定';
    document.getElementById('summaryCount').textContent = flow.count ? flow.count + ' 朵' : '未指定';
    document.getElementById('summaryStyle').textContent = flow.style === '自選'
      ? '自選：' + (flow.mixedFlowers || []).join('、') : flow.style || '未指定';
  }
  function render(focus = false) {
    pages.forEach((page, index) => {
      page.hidden = index !== current;
      page.classList.toggle('active', index === current);
    });
    FloralUI.progress(current + 1);
    status.textContent = '';
    controls.hidden = loading || giftMode;
    previous.textContent = current === 0 ? '← 修改送禮對象' : '← 上一步';
    skip.hidden = current !== 0;
    next.textContent = current === 2 ? '確認設計，生成花束' : '下一步 →';
    if (current === 1) {
      if (flow.style !== 'AI 自由搭配' && !choices.style.some(([value]) => value === flow.style)) {
        flow.style = '';
      }
      document.querySelectorAll('[data-options="style"] .choice').forEach(item =>
        item.setAttribute('aria-pressed', String(item.dataset.value === flow.style)));
      updateAiSelection();
      updateMixedPicker();
      setCount(flow.count || 12);
    }
    if (current === 2 && !giftMode) updateSummary();
    if (focus) {
      const heading = pages[current].querySelector('h1');
      if (heading) heading.focus();
    }
  }
  previous.addEventListener('click', () => {
    if (current === 0) {
      window.location.href = 'index.html';
    } else {
      current -= 1;
      render(true);
    }
  });
  next.addEventListener('click', () => {
    if (current === 2) { generateBouquet(); return; }
    const field = pages[current].dataset.field;
    if (!flow[field]) {
      status.textContent = '請先選一個選項，或按「略過」。';
      return;
    }
    if (field === 'style' && flow.style === '自選' && (flow.mixedFlowers || []).length < 2) {
      status.textContent = '請選擇 2～3 種花材。';
      document.querySelector('[data-options="style"] .choice').focus();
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
    window.HanaLoading.show();
    document.getElementById('reviewState').hidden = true;
    document.getElementById('noteState').hidden = true;
    document.getElementById('doneState').hidden = true;
    document.getElementById('loadingState').hidden = false;
    render();
    const recipientPrompt = flow.recipientDescription
      ? '送花對象：' + (flow.recipientType || '未指定') + '。對象描述：' + flow.recipientDescription + '。請讓花束氛圍呼應對方的個性與喜好。'
      : flow.recipientType ? '送花對象：' + flow.recipientType + '。沒有其他特徵描述，請以花束選項進行設計。'
      : '未指定送花對象，請以花束選項為主進行設計。';
    const prompt = '請根據以下花束條件，生成一張精緻、寫實、適合送禮的花束商品攝影圖。' + recipientPrompt
      + '色系：' + (flow.color || '未指定，請自由搭配')
      + '。花朵數量：' + (flow.count ? '約' + flow.count + '朵' : '未指定，請選擇合適數量')
      + '。' + (flow.style === 'AI 自由搭配'
        ? '請以專業花藝師的角度，根據送禮對象、描述與色系，自由推薦並搭配適合的花種。花種不限於選單中的花朵，請自行決定主花、配花與比例。'
        : flow.style === '隨機' ? '隨機搭配這一頁的花材，請只從以下花種中隨機選擇搭配：' + choices.style.filter(([, , , visual]) => typeof visual === 'number').map(([name]) => name).join('、')
        : flow.style === '自選' ? '自選花材：' + (flow.mixedFlowers || []).join('、')
        : '主要花朵：' + (flow.style || '未指定，請自由設計'))
      + '。花朵清楚、構圖置中、自然柔和光線、簡潔背景。只呈現一束完整花束，不要加文字、水印或邊框。';
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (!response.ok || !data.image) throw new Error(data.error || '生成失敗，請稍後再試。');
      const image = 'data:' + (data.mimeType || 'image/png') + ';base64,' + data.image;
      giftMode = true;
      window.dispatchEvent(new CustomEvent('bouquet:generated', { detail: { image, flow: { ...flow } } }));
    } catch (error) {
      document.getElementById('reviewState').hidden = false;
      resultStatus.textContent = error.message || '連線失敗，請稍後再試。';
    } finally {
      loading = false;
      window.HanaLoading.hide();
      document.getElementById('loadingState').hidden = true;
      render();
      if (giftMode) FloralUI.progress(document.getElementById('doneState').hidden ? 4 : 5);
    }
  }
  window.addEventListener('bouquet:edit', () => {
    giftMode = false;
    document.getElementById('noteState').hidden = true;
    document.getElementById('doneState').hidden = true;
    document.getElementById('reviewState').hidden = false;
    current = 1;
    render(true);
  });
  render();
})();
