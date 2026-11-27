export type ProjectCategory = 'ml' | 'finance' | 'tools' | 'analytics';

export interface LocalizedProject {
  id: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  role: string;
  date: string;
  description: string;
  highlights: string[];
  milestones: { title: string; description: string }[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  liveDemoUrl?: string;
  image?: { src: string; alt: string };
  featured?: boolean;
}

export const projectsData: Record<'en' | 'es', LocalizedProject[]> = {
  en: [
    {
      id: 'financeai',
      category: 'ml',
      title: 'FinanceAI — Financial Health & NLP',
      subtitle: 'Transaction classification and native ONNX inference',
      role: 'Lead Data Scientist & Deployment Lead',
      date: 'August 2026',
      description: 'An end-to-end financial health platform built during the Oracle Next Education (ONE) Hackathon, combining transaction classification, a financial diagnostic model, and a multi-container deployment.',
      highlights: [
        'Classified 240,000+ financial records across 10 categories with a TF-IDF and linear-classifier pipeline.',
        'Exported the Scikit-learn pipeline to ONNX for in-process inference in Java 17 / Spring Boot.',
        'Used temporal splits to prevent data leakage and GridSearchCV to evaluate 36 candidates.',
        'Coordinated four services with Docker Compose and deployed to Oracle Cloud Infrastructure.'
      ],
      milestones: [
        { title: 'Transaction NLP', description: 'Built a TF-IDF and linear-classifier pipeline for 240,000+ records across 10 categories.' },
        { title: 'Model validation', description: 'Applied temporal train/test splits and GridSearchCV across 36 candidates with cross-validation.' },
        { title: 'Inference benchmark & model validation', description: 'Measured the deployment path and selected ONNX Runtime in Java to avoid the additional HTTP and Python-runtime overhead of a separate model service. The existing benchmark reports sub-millisecond ONNX inference.' }
      ],
      technologies: ['Python', 'Scikit-learn', 'TF-IDF', 'ONNX', 'Java 17', 'Spring Boot', 'Docker', 'OCI'],
      metrics: [
        { label: 'Evaluation', value: 'Weighted F1' },
        { label: 'Records', value: '240k+' },
        { label: 'ONNX latency', value: '< 0.8 ms' },
        { label: 'Services', value: '4' }
      ],
      githubUrl: 'https://github.com/reddjedet/G9-LATAM-Team-11-FinanceAI',
      featured: true
    },
    {
      id: 'mpfp',
      category: 'finance',
      title: 'MPFP — Financial Analytics Platform',
      subtitle: 'Portfolio management and quantitative analysis',
      role: 'Independent Project',
      date: '2026',
      description: 'A full-stack platform for portfolio tracking and quantitative financial analysis, spanning allocation, valuation, local-market instruments, and sovereign fixed income.',
      highlights: [
        'Created portfolio workflows for holdings, allocation, and rebalance analysis.',
        'Explored efficient-frontier analysis with Monte Carlo portfolios and SLSQP optimization.',
        'Organized valuation, CEDEAR/CCL, market-history, and fixed-income modules.'
      ],
      milestones: [
        { title: 'Portfolio workflows', description: 'Model portfolios, holdings, allocation modes, and rebalance analysis.' },
        { title: 'Markowitz laboratory', description: 'Monte Carlo portfolios and SLSQP optimization for efficient-frontier analysis.' },
        { title: 'Financial modules', description: 'Valuation, local-market instruments, market history, and fixed income.' }
      ],
      technologies: ['FastAPI', 'React', 'TypeScript', 'SQLite', 'NumPy', 'SciPy'],
      metrics: [],
      githubUrl: 'https://github.com/reddjedet/MPFP'
    },
    {
      id: 'mpfp2',
      category: 'tools',
      title: 'MPFP2 — Portfolio & Market Analytics',
      subtitle: 'Local-first market data and portfolio analysis',
      role: 'Independent Project',
      date: '2026',
      description: 'A local-first portfolio and stock analysis app using cached daily market data, with a FastAPI backend and React dashboard. It is an analytics tool, not a trading app.',
      highlights: [
        'Normalized and cached daily market data, with retry/throttle handling and stale-data warnings.',
        'Built portfolio analysis with benchmarks, drawdowns, and risk metrics.',
        'Explored factor analysis, covariance/PCA, and volatility models.'
      ],
      milestones: [
        { title: 'Market-data pipeline', description: 'Normalized market data, SQLite caching, retry handling, and explicit stale-data warnings.' },
        { title: 'Portfolio analytics', description: 'Historical analysis with periodic rebalancing, benchmark comparisons, drawdowns, and risk metrics.' },
        { title: 'Risk research', description: 'Factor analysis, covariance/PCA views, and EWMA/GARCH volatility tools presented as historical estimates.' }
      ],
      technologies: ['Python', 'FastAPI', 'React', 'SQLite WAL', 'Recharts'],
      metrics: []
    },
    {
      id: 'cedear-lab',
      category: 'tools',
      title: 'CEDEAR Lab — Investor Analysis Toolkit',
      subtitle: 'Local-market instruments and portfolio risk research',
      role: 'Independent Project',
      date: '2026',
      description: 'A local web app for exploring a CEDEAR catalog, comparing local prices with underlying assets, and studying portfolio risk and historical performance.',
      highlights: [
        'Built a searchable catalog based on BYMA data and estimated implied CCL where source data is available.',
        'Added returns, drawdowns, volatility, and benchmark comparisons.',
        'Implemented portfolio analysis and quantitative risk experiments.'
      ],
      milestones: [
        { title: 'Catalog and parity', description: 'Searchable BYMA-based catalog with theoretical prices and implied CCL estimates where data is available.' },
        { title: 'Asset and portfolio metrics', description: 'Returns, drawdowns, volatility, benchmark comparisons, and monthly-rebalanced analysis.' },
        { title: 'Quantitative risk tools', description: 'Covariance/PCA, factor analysis, and EWMA/GARCH volatility experiments.' }
      ],
      technologies: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'Quantitative analysis'],
      metrics: []
    },
    {
      id: 'predictive-eda-engine',
      category: 'analytics',
      title: 'Predictive Modeling & Tabular Analytics',
      subtitle: 'Exploration, preprocessing, and model evaluation',
      role: 'Independent Data Practitioner',
      date: '2026',
      description: 'A modular practice project covering exploratory analysis, preprocessing pipelines, and evaluation of classification and regression baselines.',
      highlights: [
        'Performed exploratory analysis and statistical visualization with Pandas, Matplotlib, and Seaborn.',
        'Built preprocessing pipelines with imputation, StandardScaler, and One-Hot Encoding.',
        'Compared baseline models using cross-validation, ROC-AUC, F1, confusion matrices, and RMSE.'
      ],
      milestones: [
        { title: 'Explore and inspect', description: 'Used exploratory analysis, statistical visualizations, and IQR-based outlier analysis.' },
        { title: 'Build preprocessing pipelines', description: 'Applied imputation, StandardScaler, and One-Hot Encoding.' },
        { title: 'Compare baseline models', description: 'Evaluated Logistic Regression and Decision Trees with cross-validation and task-appropriate metrics.' }
      ],
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'MySQL', 'Jupyter'],
      metrics: [
        { label: 'Validation', value: '5-Fold CV' },
        { label: 'Outliers', value: 'IQR' },
        { label: 'Metrics', value: 'ROC-AUC / F1' }
      ],
      githubUrl: 'https://github.com/reddjedet',
      featured: true
    }
  ],
  es: [
    {
      id: 'financeai',
      category: 'ml',
      title: 'FinanceAI — Salud Financiera y PLN',
      subtitle: 'Clasificación de transacciones e inferencia nativa con ONNX',
      role: 'Lead Data Scientist & Deployment Lead',
      date: 'Agosto de 2026',
      description: 'Plataforma integral de salud financiera desarrollada durante el hackathon de Oracle Next Education (ONE), que combina clasificación de transacciones, diagnóstico financiero y despliegue en varios contenedores.',
      highlights: [
        'Clasificación de más de 240.000 registros financieros en 10 categorías con TF-IDF y un clasificador lineal.',
        'Exportación del pipeline de Scikit-learn a ONNX para inferencia en proceso con Java 17 / Spring Boot.',
        'Uso de particiones temporales para prevenir fuga de datos y GridSearchCV para evaluar 36 candidatos.',
        'Coordinación de cuatro servicios con Docker Compose y despliegue en Oracle Cloud Infrastructure.'
      ],
      milestones: [
        { title: 'PLN para transacciones', description: 'Pipeline TF-IDF y clasificador lineal para más de 240.000 registros en 10 categorías.' },
        { title: 'Validación del modelo', description: 'Particiones temporales de entrenamiento/prueba y GridSearchCV con validación cruzada.' },
        { title: 'Benchmark de inferencia y validación', description: 'Se midió el camino de despliegue y se eligió ONNX Runtime en Java para evitar la sobrecarga adicional de HTTP y del runtime de Python de un servicio separado. El benchmark existente reporta inferencia ONNX submilisegundo.' }
      ],
      technologies: ['Python', 'Scikit-learn', 'TF-IDF', 'ONNX', 'Java 17', 'Spring Boot', 'Docker', 'OCI'],
      metrics: [
        { label: 'Evaluación', value: 'Weighted F1' },
        { label: 'Registros', value: '240k+' },
        { label: 'Latencia ONNX', value: '< 0,8 ms' },
        { label: 'Servicios', value: '4' }
      ],
      githubUrl: 'https://github.com/reddjedet/G9-LATAM-Team-11-FinanceAI',
      featured: true
    },
    {
      id: 'mpfp',
      category: 'finance',
      title: 'MPFP — Plataforma de Análisis Financiero',
      subtitle: 'Gestión de carteras y análisis cuantitativo',
      role: 'Proyecto independiente',
      date: '2026',
      description: 'Plataforma full-stack para seguimiento de carteras y análisis financiero cuantitativo, con módulos de asignación, valuación, instrumentos del mercado local y renta fija soberana.',
      highlights: [
        'Flujos de trabajo para carteras, tenencias, asignación y análisis de rebalanceo.',
        'Análisis de frontera eficiente con carteras Monte Carlo y optimización SLSQP.',
        'Módulos de valuación, CEDEAR/CCL, historial de mercado y renta fija.'
      ],
      milestones: [
        { title: 'Flujos de cartera', description: 'Carteras modelo, tenencias, modos de asignación y análisis de rebalanceo.' },
        { title: 'Laboratorio Markowitz', description: 'Carteras Monte Carlo y optimización SLSQP para analizar la frontera eficiente.' },
        { title: 'Módulos financieros', description: 'Valuación, instrumentos locales, historial de mercado y renta fija.' }
      ],
      technologies: ['FastAPI', 'React', 'TypeScript', 'SQLite', 'NumPy', 'SciPy'],
      metrics: [],
      githubUrl: 'https://github.com/reddjedet/MPFP'
    },
    {
      id: 'mpfp2',
      category: 'tools',
      title: 'MPFP2 — Análisis de Carteras y Mercados',
      subtitle: 'Datos de mercado locales y análisis de carteras',
      role: 'Proyecto independiente',
      date: '2026',
      description: 'Aplicación local-first de análisis de carteras y acciones que usa datos diarios almacenados en caché, con backend FastAPI y dashboard React. Es una herramienta de análisis, no de trading.',
      highlights: [
        'Normalización y caché de datos diarios con reintentos, control de frecuencia y avisos de datos desactualizados.',
        'Análisis de carteras con benchmarks, drawdowns y métricas de riesgo.',
        'Exploración de factores, covarianza/PCA y modelos de volatilidad.'
      ],
      milestones: [
        { title: 'Pipeline de datos de mercado', description: 'Datos normalizados, caché SQLite, reintentos y avisos explícitos de datos desactualizados.' },
        { title: 'Análisis de carteras', description: 'Análisis histórico con rebalanceo periódico, benchmarks, drawdowns y métricas de riesgo.' },
        { title: 'Investigación de riesgo', description: 'Análisis factorial, vistas de covarianza/PCA y herramientas EWMA/GARCH presentadas como estimaciones históricas.' }
      ],
      technologies: ['Python', 'FastAPI', 'React', 'SQLite WAL', 'Recharts'],
      metrics: []
    },
    {
      id: 'cedear-lab',
      category: 'tools',
      title: 'CEDEAR Lab — Herramienta de Análisis',
      subtitle: 'Instrumentos locales e investigación de riesgo de carteras',
      role: 'Proyecto independiente',
      date: '2026',
      description: 'Aplicación web local para explorar un catálogo de CEDEARs, comparar precios locales con activos subyacentes y estudiar el riesgo y desempeño histórico de carteras.',
      highlights: [
        'Catálogo consultable basado en datos de BYMA y estimación del CCL implícito cuando hay datos disponibles.',
        'Métricas de retornos, drawdowns, volatilidad y comparación con benchmarks.',
        'Análisis de carteras y experimentos cuantitativos de riesgo.'
      ],
      milestones: [
        { title: 'Catálogo y paridad', description: 'Catálogo consultable basado en BYMA con precios teóricos y estimaciones de CCL implícito cuando hay datos disponibles.' },
        { title: 'Métricas de activos y carteras', description: 'Retornos, drawdowns, volatilidad, benchmarks y análisis con rebalanceo mensual.' },
        { title: 'Herramientas cuantitativas de riesgo', description: 'Experimentos de covarianza/PCA, análisis factorial y volatilidad EWMA/GARCH.' }
      ],
      technologies: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'Análisis cuantitativo'],
      metrics: []
    },
    {
      id: 'predictive-eda-engine',
      category: 'analytics',
      title: 'Modelado Predictivo y Análisis Tabular',
      subtitle: 'Exploración, preprocesamiento y evaluación de modelos',
      role: 'Práctica independiente de ciencia de datos',
      date: '2026',
      description: 'Proyecto modular de práctica que cubre análisis exploratorio, pipelines de preprocesamiento y evaluación de modelos base de clasificación y regresión.',
      highlights: [
        'Análisis exploratorio y visualización estadística con Pandas, Matplotlib y Seaborn.',
        'Pipelines de preprocesamiento con imputación, StandardScaler y One-Hot Encoding.',
        'Comparación de modelos base con validación cruzada, ROC-AUC, F1, matrices de confusión y RMSE.'
      ],
      milestones: [
        { title: 'Exploración e inspección', description: 'Análisis exploratorio, visualizaciones estadísticas y detección de valores atípicos con IQR.' },
        { title: 'Pipelines de preprocesamiento', description: 'Imputación, StandardScaler y One-Hot Encoding.' },
        { title: 'Comparación de modelos base', description: 'Evaluación de Regresión Logística y Árboles de Decisión con validación cruzada y métricas adecuadas.' }
      ],
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'MySQL', 'Jupyter'],
      metrics: [
        { label: 'Validación', value: '5-Fold CV' },
        { label: 'Atípicos', value: 'IQR' },
        { label: 'Métricas', value: 'ROC-AUC / F1' }
      ],
      githubUrl: 'https://github.com/reddjedet',
      featured: true
    }
  ]
};
