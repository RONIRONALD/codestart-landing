import SectionHeading from './SectionHeading.jsx'
import FeatureCard from './FeatureCard.jsx'

function Features({ items }) {
  return (
    <section id="features" aria-labelledby="features-title">
      <SectionHeading
        id="features-title"
        title="What you will learn"
        subtitle="Practical skills that employers and clients look for."
      />
      <div className="feature-list">
        {items.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Features