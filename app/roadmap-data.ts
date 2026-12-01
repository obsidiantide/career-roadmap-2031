export type Resource = { title: string; url: string };
export type Milestone = { id: string; text: string; resource?: Resource };

export type Year = {
  year: number;
  title: string;
  focus: string;
  skills: Milestone[];
  projects: Milestone[];
  checkpoint: string;
};

export const GOAL = "Senior ML-инженер (бэкенд и MLOps) к концу 2031 года";

// Ресурсы подобраны из тем Learn Anything: Machine learning, Python, Statistics.
export const SOURCE_TOPICS = [
  { name: "Machine learning", url: "https://learn-anything.xyz/machine-learning" },
  { name: "Python", url: "https://learn-anything.xyz/python" },
  { name: "Statistics", url: "https://learn-anything.xyz/statistics" },
];

export const YEARS: Year[] = [
  {
    year: 2027,
    title: "Фундамент",
    focus: "Python, математика и классический ML. Преподавание продолжается.",
    skills: [
      {
        id: "2027-s1",
        text: "Python: синтаксис, типы, стандартная библиотека",
        resource: {
          title: "Learn Python in Y Minutes",
          url: "https://learnxinyminutes.com/docs/python",
        },
      },
      {
        id: "2027-s2",
        text: "Структура проекта, пакеты и окружения",
        resource: {
          title: "Structuring Your Python Project",
          url: "https://docs.python-guide.org/en/latest/writing/structure",
        },
      },
      {
        id: "2027-s3",
        text: "Линейная алгебра и математика для ML",
        resource: {
          title: "Mathematics For Machine Learning Book",
          url: "https://mml-book.github.io/",
        },
      },
      {
        id: "2027-s4",
        text: "Вероятности и статистика",
        resource: {
          title: "Think Stats, 2nd Edition",
          url: "https://github.com/AllenDowney/ThinkStats2",
        },
      },
      {
        id: "2027-s5",
        text: "Классический ML: scikit-learn, метрики, кросс-валидация",
        resource: {
          title: "Introduction to Machine Learning with Python",
          url: "https://github.com/amueller/introduction_to_ml_with_python",
        },
      },
    ],
    projects: [
      {
        id: "2027-p1",
        text: "Три ML-проекта на GitHub: регрессия, классификация, кластеризация",
        resource: {
          title: "Machine Learning Notebooks",
          url: "https://github.com/ageron/handson-ml2",
        },
      },
      {
        id: "2027-p2",
        text: "Алгоритмы с нуля: линейная регрессия, kNN, деревья решений",
        resource: {
          title: "Machine Learning From Scratch",
          url: "https://github.com/eriklindernoren/ML-From-Scratch",
        },
      },
    ],
    checkpoint: "Три проекта в портфолио и уверенный Python.",
  },
  {
    year: 2028,
    title: "Deep Learning и LLM-приложения",
    focus: "Нейросети, трансформеры и вывод моделей в виде сервиса.",
    skills: [
      {
        id: "2028-s1",
        text: "PyTorch: обучение нейросетей на практике",
        resource: {
          title: "Practical Deep Learning for Coders",
          url: "https://course.fast.ai/",
        },
      },
      {
        id: "2028-s2",
        text: "Теория глубокого обучения",
        resource: {
          title: "Understanding Deep Learning Book",
          url: "https://udlbook.github.io/udlbook",
        },
      },
      {
        id: "2028-s3",
        text: "Трансформеры и основы NLP",
        resource: {
          title: "The Illustrated Transformer",
          url: "https://jalammar.github.io/illustrated-transformer",
        },
      },
      {
        id: "2028-s4",
        text: "Чтение научных статей по ML",
        resource: {
          title: "Deep Learning Papers Reading Roadmap",
          url: "https://github.com/songrotek/Deep-Learning-Papers-Reading-Roadmap",
        },
      },
      {
        id: "2028-s5",
        text: "Docker: воспроизводимая сборка Python-сервисов",
        resource: {
          title: "Reproducible Docker builds for Python",
          url: "https://pythonspeed.com/articles/reproducible-docker-builds-python",
        },
      },
    ],
    projects: [
      { id: "2028-p1", text: "Обученная модель, задеплоенная как API (FastAPI + Docker)" },
      {
        id: "2028-p2",
        text: "Демо-приложение для модели",
        resource: {
          title: "Streamlit",
          url: "https://github.com/streamlit/streamlit",
        },
      },
      {
        id: "2028-p3",
        text: "Проект на реальных данных по идее из подборки",
        resource: {
          title: "Awesome Deep Learning Project Ideas",
          url: "https://github.com/NirantK/awesome-project-ideas",
        },
      },
      { id: "2028-p4", text: "RAG-приложение на собственных данных" },
    ],
    checkpoint: "Первые отклики на роли ML-инженера или внутренний переход.",
  },
  {
    year: 2029,
    title: "Первая роль ML-инженера",
    focus: "Продакшен: пайплайны, эксперименты, облако.",
    skills: [
      {
        id: "2029-s1",
        text: "Правила ML-инжиниринга",
        resource: {
          title: "Rules of Machine Learning",
          url: "https://martin.zinkevich.org/rules_of_ml/rules_of_ml.pdf",
        },
      },
      {
        id: "2029-s2",
        text: "ML-системы в продакшене",
        resource: {
          title: "Awesome production machine learning",
          url: "https://github.com/EthicalML/awesome-production-machine-learning",
        },
      },
      {
        id: "2029-s3",
        text: "ML-пайплайны и их оркестрация",
        resource: {
          title: "KubeFlow Pipelines",
          url: "https://github.com/kubeflow/pipelines",
        },
      },
      {
        id: "2029-s4",
        text: "Трекинг экспериментов и A/B-тесты",
        resource: {
          title: "TRAINS",
          url: "https://github.com/allegroai/trains",
        },
      },
      { id: "2029-s5", text: "Облако (AWS или GCP) и CI/CD для моделей" },
    ],
    projects: [
      { id: "2029-p1", text: "Модель в проде в реальной команде" },
      { id: "2029-p2", text: "Воспроизводимый пайплайн обучения с трекингом" },
    ],
    checkpoint: "Работаю ML-инженером и отвечаю за модель в продакшене.",
  },
  {
    year: 2030,
    title: "MLOps вглубь",
    focus: "Инфраструктура ML и дизайн систем. Рост до middle+/senior.",
    skills: [
      {
        id: "2030-s1",
        text: "Kubernetes и Kubeflow: обучение и инференс в кластере",
        resource: {
          title: "KubeFlow",
          url: "https://github.com/kubeflow/kubeflow",
        },
      },
      {
        id: "2030-s2",
        text: "Автоматизация пайплайнов из ноутбуков",
        resource: {
          title: "KALE (Kubeflow Automated pipeLines Engine)",
          url: "https://github.com/kubeflow-kale/kale",
        },
      },
      { id: "2030-s3", text: "Мониторинг моделей и дрейф данных" },
      {
        id: "2030-s4",
        text: "Дизайн ML-систем и оптимизация инференса",
        resource: {
          title: "Machine Learning Systems are Stuck in a Rut",
          url: "https://dl.acm.org/citation.cfm?id=3321441",
        },
      },
    ],
    projects: [
      { id: "2030-p1", text: "ML-платформа или фреймворк для команды" },
      { id: "2030-p2", text: "Доклад или статья про опыт работы с MLOps" },
    ],
    checkpoint: "Веду собственный ML-сервис от идеи до мониторинга.",
  },
  {
    year: 2031,
    title: "Senior ML Engineer",
    focus: "Архитектура ML-систем и менторство.",
    skills: [
      { id: "2031-s1", text: "Архитектура ML-систем уровня компании" },
      { id: "2031-s2", text: "Техническое лидерство и ревью" },
      { id: "2031-s3", text: "Менторство джунов" },
    ],
    projects: [
      { id: "2031-p1", text: "Ведущая роль в крупном ML-проекте" },
      {
        id: "2031-p2",
        text: "Курс «ML для бэкенд-разработчиков» (необязательно)",
        resource: {
          title: "Top-down, practical guide to learn AI",
          url: "https://github.com/emilwallner/How-to-learn-Deep-Learning",
        },
      },
    ],
    checkpoint: "Senior ML-инженер: цель пути достигнута.",
  },
];
