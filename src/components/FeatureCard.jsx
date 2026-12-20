function FeatureCard({ icon, title, description }) {
  return (
    <article className="card h-100 shadow-sm border-0">
      <div className="card-body">
        <p className="feature-icon mb-3" aria-hidden="true">
          {icon}
        </p>
        <h3 className="card-title h5">{title}</h3>
        <p className="card-text text-body-secondary">{description}</p>
      </div>
    </article>
  )
}

export default FeatureCard