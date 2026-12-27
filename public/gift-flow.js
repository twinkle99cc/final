(() => {
  const byId = id => document.getElementById(id);
  const studio = document.querySelector('.studio');
  const paper = byId('notePaper');
  const to = byId('noteTo');
  const message = byId('noteMessage');
  const from = byId('noteFrom');
  let imageSource = '';
  let design = {};
  let note = { to: '', message: '', from: '', paper: 'ivory', included: false };

  function choosePaper(color) {
    note.paper = color;
    paper.dataset.paper = color;
    document.querySelectorAll('[data-paper-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.paperChoice === color));
    });
  }
  function readNote() {
    note.to = to.value.trim();
    note.message = message.value.trim();
    note.from = from.value.trim();
  }
  function showNote() {
    byId('noteState').hidden = false;
    byId('doneState').hidden = true;
    byId('noteTitle').focus();
    FloralUI.progress(4);
  }
  function showDone() {
    byId('noteState').hidden = true;
    byId('doneState').hidden = false;
    byId('giftSummaryTitle').textContent = (design.color || '自由配色') + '　·　' + (design.count || '未指定') + ' 朵';
    byId('giftSummaryFlowers').textContent = design.style === '自選'
      ? '自選花材：' + (design.mixedFlowers || []).join('、')
      : '主要花朵：' + (design.style || '混搭');
    byId('giftStatus').textContent = '';
    byId('doneTitle').focus();
    FloralUI.progress(5);
  }
  window.addEventListener('bouquet:generated', event => {
    imageSource = event.detail.image;
    design = event.detail.flow;
    byId('generatedBouquet').src = imageSource;
    byId('giftPreview').hidden = false;
    studio.classList.add('showing-gift');
    showNote();
  });
  document.querySelectorAll('[data-paper-choice]').forEach(button => {
    button.addEventListener('click', () => choosePaper(button.dataset.paperChoice));
  });
  message.addEventListener('input', () => {
    byId('noteCount').textContent = message.value.length + ' / 36';
    byId('sealNote').disabled = !message.value.trim();
  });
  byId('sealNote').addEventListener('click', () => {
    readNote();
    if (!note.message) {
      message.focus();
      return;
    }
    note.included = true;
    showDone();
  });
  byId('skipNote').addEventListener('click', () => { note.included = false; showDone(); });
  byId('editNote').addEventListener('click', showNote);
  byId('editBouquet').addEventListener('click', () => {
    studio.classList.remove('showing-gift');
    byId('giftPreview').hidden = true;
    window.dispatchEvent(new Event('bouquet:edit'));
  });
  byId('restartGift').addEventListener('click', () => {
    sessionStorage.removeItem('bouquetDesign');
    window.location.href = 'index.html';
  });

  const reader = byId('giftReader');
  function fold() {
    byId('readerNote').hidden = true;
    byId('openEnvelope').hidden = !note.included;
  }
  byId('viewGift').addEventListener('click', () => {
    byId('readerImage').src = imageSource;
    byId('readerTo').textContent = note.to ? '給 ' + note.to : '給收到花的你';
    byId('readerMessage').textContent = note.message;
    byId('readerFrom').textContent = note.from ? '來自 ' + note.from : '';
    byId('readerNote').dataset.paper = note.paper;
    fold();
    reader.showModal();
  });
  byId('openEnvelope').addEventListener('click', () => {
    byId('openEnvelope').hidden = true;
    byId('readerNote').hidden = false;
    byId('foldEnvelope').focus();
  });
  byId('foldEnvelope').addEventListener('click', () => { fold(); byId('openEnvelope').focus(); });
  byId('closeReader').addEventListener('click', () => reader.close());

  function download(url, name) {
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
  }
  async function pngBlob() {
    const image = byId('generatedBouquet');
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext('2d').drawImage(image, 0, 0);
    return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  }
  byId('saveImage').addEventListener('click', async () => {
    const blob = await pngBlob();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    download(url, 'Maison-Fleur.png');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  byId('shareImage').addEventListener('click', async () => {
    const status = byId('giftStatus');
    const blob = await pngBlob();
    if (!blob) return;
    const file = new File([blob], 'Maison-Fleur.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'Maison Fleur 花束' }); }
      catch (error) { if (error.name !== 'AbortError') status.textContent = '分享失敗，請使用儲存 PNG。'; }
    } else {
      status.textContent = '此瀏覽器無法直接分享圖片，請先儲存 PNG。';
    }
  });

  byId('downloadGift').addEventListener('click', () => {
    const doc = document.implementation.createHTMLDocument('Maison Fleur｜互動花信');
    doc.documentElement.lang = 'zh-TW';
    const meta = doc.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1';
    doc.head.append(meta);
    const style = doc.createElement('style');
    style.textContent = `body{margin:0;padding:20px;background:#f6f1e8;color:#294635;font-family:Georgia,"Microsoft JhengHei",serif;text-align:center}main{max-width:620px;margin:auto}img{display:block;width:100%;border-radius:16px}button{padding:10px 20px;border:1px solid #8c9c83;border-radius:30px;background:#fffaf0;color:#294635;cursor:pointer;margin:12px}article{padding:24px;background:#fffaf0;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:12px}article[data-paper=pink]{background:#f9e2e2}article[data-paper=sage]{background:#e2ebd9}[hidden]{display:none!important}`;
    doc.head.append(style);
    const main = doc.createElement('main');
    const heading = doc.createElement('h1');
    heading.textContent = '有一束花想送給你';
    const image = doc.createElement('img');
    image.src = imageSource;
    image.alt = '送給你的花束';
    main.append(heading, image);
    if (note.included) {
      const button = doc.createElement('button');
      button.textContent = '✉ 點我拆信';
      const card = doc.createElement('article');
      card.hidden = true;
      card.dataset.paper = note.paper;
      const title = doc.createElement('h2');
      title.textContent = note.to ? '給 ' + note.to : '給收到花的你';
      const words = doc.createElement('p');
      words.textContent = note.message;
      const signature = doc.createElement('p');
      signature.textContent = note.from ? '來自 ' + note.from : '';
      card.append(title, words, signature);
      main.append(button, card);
      const script = doc.createElement('script');
      script.textContent = `const button=document.querySelector('button'),card=document.querySelector('article');button.onclick=()=>{card.hidden=!card.hidden;button.textContent=card.hidden?'✉ 點我拆信':'收起小卡'};`;
      doc.body.append(script);
    }
    doc.body.prepend(main);
    const url = URL.createObjectURL(new Blob(['<!doctype html>\n' + doc.documentElement.outerHTML], { type: 'text/html;charset=utf-8' }));
    download(url, 'Maison-Fleur-花信.html');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
