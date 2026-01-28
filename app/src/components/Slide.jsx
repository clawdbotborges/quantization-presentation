import './Slide.css'

function Slide({ data, slideNumber, totalSlides }) {
  const renderContent = () => {
    switch (data.type) {
      case 'title':
        return <TitleSlide data={data} />
      case 'problem':
        return <ProblemSlide data={data} />
      case 'content':
        return <ContentSlide data={data} />
      case 'concept':
        return <ConceptSlide data={data} />
      case 'features':
        return <FeaturesSlide data={data} />
      case 'models':
        return <ModelsSlide data={data} />
      case 'benchmark':
        return <BenchmarkSlide data={data} />
      case 'code':
        return <CodeSlide data={data} />
      case 'usecases':
        return <UseCasesSlide data={data} />
      case 'tips':
        return <TipsSlide data={data} />
      case 'resources':
        return <ResourcesSlide data={data} />
      case 'summary':
        return <SummarySlide data={data} />
      case 'end':
        return <EndSlide data={data} />
      default:
        return <ContentSlide data={data} />
    }
  }

  return (
    <div className={`slide slide-${data.type}`}>
      {renderContent()}
      <div className="slide-number">{slideNumber} / {totalSlides}</div>
    </div>
  )
}

function TitleSlide({ data }) {
  return (
    <div className="slide-content title-content">
      <div className="logo">⚡</div>
      <h1 className="main-title">{data.title}</h1>
      <p className="subtitle">{data.subtitle}</p>
    </div>
  )
}

function ProblemSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">😰 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <ul className="problem-list">
        {data.points.map((point, i) => (
          <li key={i} className="problem-item">
            <span className="problem-icon">❌</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ContentSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">{data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <ul className="content-list">
        {data.points?.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
      {data.highlight && (
        <div className="highlight-box">{data.highlight}</div>
      )}
    </div>
  )
}

function ConceptSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">🧠 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      
      {data.analogy && (
        <div className="analogy-box">
          <h3>{data.analogy.title}</h3>
          <div className="analogy-compare">
            <div className="analogy-bad">
              <span className="label">❌ Traditional</span>
              <p>{data.analogy.traditional}</p>
            </div>
            <div className="analogy-good">
              <span className="label">✅ vLLM</span>
              <p>{data.analogy.vllm}</p>
            </div>
          </div>
        </div>
      )}
      
      <ul className="content-list">
        {data.points?.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </div>
  )
}

function FeaturesSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">✨ {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <div className="features-grid">
        {data.features.map((feature, i) => (
          <div key={i} className="feature-card">
            <span className="feature-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ModelsSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">🤖 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <div className="models-grid">
        {data.models.map((model, i) => (
          <div key={i} className="model-card">
            <h3>{model.name}</h3>
            <span className="model-org">{model.org}</span>
          </div>
        ))}
      </div>
      {data.note && <p className="note">{data.note}</p>}
    </div>
  )
}

function BenchmarkSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">📊 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      
      <div className="benchmark-bars">
        {data.comparisons.map((item, i) => (
          <div key={i} className="benchmark-item">
            <span className="benchmark-label">{item.label}</span>
            <div className="benchmark-bar-container">
              <div 
                className={`benchmark-bar ${item.label === 'vLLM' ? 'bar-vllm' : 'bar-other'}`}
                style={{ width: `${item.value}%` }}
              >
                <span className="benchmark-time">{item.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <ul className="metrics-list">
        {data.metrics.map((metric, i) => (
          <li key={i}>🚀 {metric}</li>
        ))}
      </ul>
    </div>
  )
}

function CodeSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">💻 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      
      {data.code && (
        <pre className="code-block">
          <code>{data.code}</code>
        </pre>
      )}
      
      {data.steps?.map((step, i) => (
        <div key={i} className="code-step">
          <h3>{step.title}</h3>
          {step.code && (
            <pre className="code-block">
              <code>{step.code}</code>
            </pre>
          )}
          {step.note && <p className="code-note">{step.note}</p>}
          {step.items && (
            <ul className="requirements-list">
              {step.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}

function UseCasesSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">🎯 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <div className="usecases-grid">
        {data.cases.map((usecase, i) => (
          <div key={i} className="usecase-card">
            <span className="usecase-icon">{usecase.icon}</span>
            <h3>{usecase.title}</h3>
            <p>{usecase.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function TipsSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">💡 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <ul className="tips-list">
        {data.tips.map((tip, i) => (
          <li key={i}>
            <span className="tip-number">{i + 1}</span>
            {tip}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ResourcesSlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">📚 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <div className="resources-list">
        {data.links.map((link, i) => (
          <div key={i} className="resource-item">
            <span className="resource-icon">🔗</span>
            <div>
              <h3>{link.title}</h3>
              <span className="resource-url">{link.url}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SummarySlide({ data }) {
  return (
    <div className="slide-content">
      <h2 className="slide-title">📝 {data.title}</h2>
      <p className="slide-subtitle">{data.subtitle}</p>
      <ul className="summary-list">
        {data.points.map((point, i) => (
          <li key={i}>✅ {point}</li>
        ))}
      </ul>
      {data.cta && (
        <div className="cta-box">
          <code>{data.cta}</code>
        </div>
      )}
    </div>
  )
}

function EndSlide({ data }) {
  return (
    <div className="slide-content title-content">
      <div className="logo">🎉</div>
      <h1 className="main-title">{data.title}</h1>
      <p className="subtitle">{data.subtitle}</p>
      <p className="contact">{data.contact}</p>
    </div>
  )
}

export default Slide
