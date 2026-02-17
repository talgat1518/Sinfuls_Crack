const stages = [
  {
    title: "Создание тикета",
    text: "Пользователь или сотрудник WB фиксирует проблему в системе: что случилось, когда, с каким заказом или товаром.",
    points: [
      "Цель: зафиксировать обращение и присвоить ID.",
      "Важно: добавить максимум фактов сразу (номер заказа, SKU, скриншоты).",
      "Риск: неполный тикет приводит к потере времени на уточнения.",
    ],
  },
  {
    title: "Триаж и приоритезация",
    text: "Оператор определяет тип запроса, уровень критичности и назначает ответственную очередь.",
    points: [
      "Цель: понять, насколько срочно нужно реагировать.",
      "Учитываются: влияние на клиентов, финансы, массовость.",
      "Риск: неверный приоритет = срыв SLA.",
    ],
  },
  {
    title: "В работе",
    text: "Команда поддержки начинает расследование: воспроизводит проблему, анализирует логи и историю заказа.",
    points: [
      "Цель: найти первопричину, а не только симптом.",
      "Может потребоваться коммуникация между подразделениями.",
      "Риск: долгое ожидание ответа от смежных команд.",
    ],
  },
  {
    title: "Эскалация",
    text: "Если тикет выходит за рамки линии поддержки, он передаётся в профильную команду (тех, финансы, логистика).",
    points: [
      "Цель: подключить экспертов для сложных кейсов.",
      "Фиксируются причины и время эскалации.",
      "Риск: поздняя эскалация ухудшает метрики MTTR.",
    ],
  },
  {
    title: "Решение",
    text: "После анализа команда предлагает и внедряет решение: исправление данных, компенсация, технический фикс или инструкцию.",
    points: [
      "Цель: устранить причину обращения.",
      "Проверяется корректность и отсутствие побочных эффектов.",
      "Риск: частичное решение => тикет откроется повторно.",
    ],
  },
  {
    title: "Подтверждение",
    text: "Клиент или инициатор подтверждает, что проблема действительно решена и результат его устраивает.",
    points: [
      "Цель: убедиться, что решение сработало на практике.",
      "Часто задаётся контрольный вопрос через 24–48 часов.",
      "Риск: отсутствие обратной связи задерживает закрытие.",
    ],
  },
  {
    title: "Закрытие и аналитика",
    text: "Тикет переводится в закрытые, добавляются теги, причины и выводы для отчётности и улучшения процессов.",
    points: [
      "Цель: накопление знаний и предотвращение повторов.",
      "Используется для отчётов SLA, MTTR и повторных обращений.",
      "Риск: слабая аналитика мешает системным улучшениям.",
    ],
  },
];

function initTicketTabs() {
  const stageButtons = Array.from(document.querySelectorAll(".stage"));
  const stageTitle = document.getElementById("stage-title");
  const stageText = document.getElementById("stage-text");
  const stagePoints = document.getElementById("stage-points");
  const stageCard = document.getElementById("stage-card");

  if (!stageButtons.length || !stageTitle || !stageText || !stagePoints || !stageCard) {
    return;
  }

  const renderStage = (index) => {
    const safeIndex = Number.isInteger(index) && index >= 0 && index < stages.length ? index : 0;
    const stage = stages[safeIndex];

    stageTitle.textContent = stage.title;
    stageText.textContent = stage.text;
    stagePoints.innerHTML = stage.points.map((item) => `<li>${item}</li>`).join("");

    stageButtons.forEach((button) => {
      const isActive = Number(button.dataset.stage) === safeIndex;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });

    stageCard.setAttribute("aria-labelledby", `tab-${safeIndex}`);
  };

  stageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      renderStage(Number(button.dataset.stage));
    });

    button.addEventListener("keydown", (event) => {
      const current = Number(button.dataset.stage);
      let next = current;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = (current + 1) % stageButtons.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = (current - 1 + stageButtons.length) % stageButtons.length;
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = stageButtons.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      renderStage(next);
      stageButtons[next].focus();
    });
  });

  renderStage(0);
}

document.addEventListener("DOMContentLoaded", () => {
  initTicketTabs();
});
