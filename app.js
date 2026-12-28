(() => {
  const LIMIT = 3;
  const KEY = "shar-2027";

  const PREDICTIONS = [
    "В 2027 году вас ждёт радостная новость, о которой захочется рассказать всем.",
    "Давняя мечта станет ближе. Сделайте к ней первый шаг уже в январе.",
    "В этом году рядом окажется человек, с которым легко и тепло.",
    "Ваш труд заметят и оценят по достоинству.",
    "Впереди путешествие, которое подарит счастливые воспоминания.",
    "Деньги придут вовремя, и на приятное тоже хватит.",
    "Вы научитесь тому, что давно хотели, и удивитесь своим успехам.",
    "Дом наполнится смехом, уютом и запахом домашней выпечки.",
    "Одна случайная встреча откроет для вас новую дверь.",
    "Здоровье порадует, а сил хватит на всё задуманное.",
    "То, что долго не получалось, вдруг сложится легко.",
    "Старый друг напомнит о себе, и это будет очень кстати.",
    "Вас ждёт приятный подарок, о котором вы даже не просили.",
    "Год принесёт новое дело, от которого загорятся глаза.",
    "Семья станет ещё ближе. Берегите тихие вечера вместе.",
    "Вы услышите слова благодарности, которые согреют надолго.",
    "Смелое решение окажется верным. Доверьтесь себе.",
    "Удача будет заходить в гости чаще обычного.",
    "В вашей жизни появится повод гордиться собой.",
    "Лето подарит день, который вы будете вспоминать с улыбкой.",
    "Приятные перемены придут мягко и ровно тогда, когда вы готовы.",
    "Ваша доброта вернётся к вам с неожиданной стороны.",
    "Вопрос, который вас тревожит, решится благополучно.",
    "Вас ждёт вдохновение. Держите под рукой блокнот.",
    "Ваша мечта об обновлении дома исполнится.",
    "Вы найдёте занятие, рядом с которым время летит незаметно.",
    "2027 год подарит вам больше спокойствия и уверенности.",
    "Хорошие люди поддержат вашу идею.",
    "Весной начнётся история с очень счастливым продолжением.",
    "Вас ждёт праздник, на котором вы будете по-настоящему счастливы.",
    "Всё, что вы посеяли раньше, начнёт приносить плоды.",
    "Однажды утром вы поймёте: жизнь стала такой, как хотелось.",
    "Вас ждёт щедрый на радости месяц, и начнётся он неожиданно.",
    "Ваш талант найдёт применение и принесёт удовольствие.",
    "В доме появится вещь, которая будет радовать вас каждый день.",
    "Новое знакомство перерастёт в крепкую дружбу.",
    "Вы выспитесь, отдохнёте и почувствуете себя обновлёнными.",
    "Дело, которое вы начнёте весной, пойдёт в гору.",
    "Кто-то очень ждёт встречи с вами, и она состоится.",
    "Ваша улыбка откроет больше дверей, чем любые уговоры.",
    "Осень принесёт приятную прибавку к вашему бюджету.",
    "Вы окажетесь в нужном месте в самое подходящее время.",
    "Старая забота уйдёт, и дышать станет легче.",
    "Близкие порадуют вас своими успехами.",
    "Вас ждёт тёплый вечер с разговорами до полуночи.",
    "Вы откроете для себя место, куда захочется вернуться.",
    "Ваше терпение будет вознаграждено сполна.",
    "Хорошая книга, песня или фильм подскажут верный путь.",
    "Вы получите приглашение, от которого не стоит отказываться.",
    "В этом году вы чаще будете говорить: «Как же мне повезло!»",
    "Маленький шаг приведёт к большой и доброй перемене.",
    "Ваши старания украсят жизнь не только вам.",
    "Найдётся то, что вы давно считали потерянным.",
    "Природа подарит вам силы и светлые мысли.",
    "Ваш совет очень поможет дорогому человеку.",
    "Сердце подскажет верный ответ, прислушайтесь к нему.",
    "Впереди добрые хлопоты, после которых будет праздник.",
    "Вы сделаете себе подарок, о котором не пожалеете.",
    "Мир вокруг станет чуть добрее, и начнётся это с вас.",
    "Следующий Новый год вы встретите с лёгким и радостным сердцем.",
  ];

  const $ = (id) => document.getElementById(id);
  const button = $("ask"), globe = $("globe"), card = $("fortune"), text = $("fortuneText");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);

  /* ---------- попытки (запоминаются в браузере) ---------- */
  let got = [];
  try {
    if (local && location.search.includes("reset")) localStorage.removeItem(KEY);
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) got = saved.filter((n) => PREDICTIONS[n]).slice(0, LIMIT);
  } catch { /* хранилище закрыто – считаем только до перезагрузки */ }

  const times = (n) => (n === 1 ? "раз" : "раза");

  function render() {
    const left = LIMIT - got.length;
    $("left").textContent = left ? `Можно спросить ${got.length ? "ещё " : ""}${left} ${times(left)}` : "Все три предсказания ваши";
    document.querySelectorAll(".flakes i").forEach((f, i) => f.classList.toggle("used", i >= left));
    button.disabled = !left;
    button.textContent = !left ? "Пусть всё сбудется!" : got.length ? "Встряхнуть ещё раз" : "Получить предсказание";
    $("list").replaceChildren(...got.map((n) => Object.assign(document.createElement("li"), { textContent: PREDICTIONS[n] })));
    $("history").hidden = got.length < 2;
  }

  function show(n) {
    text.textContent = PREDICTIONS[n];
    card.hidden = false;
  }

  button.addEventListener("click", () => {
    if (got.length >= LIMIT || button.dataset.busy) return;
    const free = PREDICTIONS.map((_, i) => i).filter((i) => !got.includes(i));
    const n = free[Math.floor(Math.random() * free.length)];
    button.dataset.busy = "1";
    card.hidden = true;
    got.push(n); // попытка засчитана сразу, перезагрузка её не вернёт
    try { localStorage.setItem(KEY, JSON.stringify(got)); } catch {}
    swirl();
    globe.classList.remove("shake");
    void globe.offsetWidth;
    globe.classList.add("shake");
    globe.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
    setTimeout(() => {
      show(n);
      render();
      $("announce").textContent = PREDICTIONS[n];
      delete button.dataset.busy;
    }, calm ? 0 : 1300);
  });

  render();
  if (got.length) show(got[got.length - 1]);

  /* ---------- снег: в шаре и на фоне ---------- */
  function snowfield(canvas, count, size) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: size[0] + Math.random() * (size[1] - size[0]),
      v: .00035 + Math.random() * .0009, p: Math.random() * 6.28, vx: 0, vy: 0,
    }));
    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.85)";
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x * w, f.y * h, f.r, 0, 6.29);
        ctx.fill();
      }
    }
    new ResizeObserver(resize).observe(canvas);
    return {
      step(t) {
        for (const f of flakes) {
          f.y += f.v + f.vy;
          f.x += Math.sin(t / 900 + f.p) * .0004 + f.vx;
          f.vx *= .97; f.vy *= .97;
          f.x = (f.x + 1) % 1; f.y = (f.y + 1) % 1;
        }
        draw();
      },
      burst() {
        for (const f of flakes) {
          f.vx = (Math.random() - .5) * .05;
          f.vy = -Math.random() * .045;
        }
      },
    };
  }

  const inside = snowfield($("snow"), 110, [1, 3.2]);
  const sky = snowfield($("sky"), 60, [.8, 2.2]);
  function swirl() { if (!calm) inside.burst(); }
  if (!calm) requestAnimationFrame(function frame(t) {
    inside.step(t); sky.step(t);
    requestAnimationFrame(frame);
  });

  /* ---------- гирлянда ---------- */
  const garland = $("garland");
  function hang() {
    const w = garland.clientWidth, top = parseFloat(getComputedStyle(garland).paddingTop) || 0;
    const spans = Math.max(2, Math.round(w / 220)), span = w / spans;
    const colors = ["#f2bd4a", "#ff6b6b", "#8fd3ff", "#7ee2a8"];
    let wire = `M0 ${top + 6}`, bulbs = "", k = 0;
    for (let s = 0; s < spans; s++) {
      wire += ` Q${span * (s + .5)} ${top + 50} ${span * (s + 1)} ${top + 6}`;
      for (const t of [.14, .38, .62, .86]) {
        const x = span * (s + t), y = top + 6 + 2 * t * (1 - t) * 44;
        const c = colors[k % colors.length];
        bulbs += `<g class="bulb" style="animation-delay:-${(k * .45) % 2.8}s"><rect x="${x - 3}" y="${y}" width="6" height="6" fill="#06152a"/><ellipse cx="${x}" cy="${y + 13}" rx="6" ry="8.5" fill="${c}" style="filter:drop-shadow(0 0 6px ${c})"/></g>`;
        k++;
      }
    }
    garland.innerHTML = `<path d="${wire}"/>${bulbs}`;
  }
  new ResizeObserver(hang).observe(garland);
})();
