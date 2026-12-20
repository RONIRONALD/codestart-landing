import SectionHeading from './SectionHeading.jsx'
import FeatureCard from './FeatureCard.jsx'

function Features({ items }) {
  return (
    <section id="features" className="py-5" aria-labelledby="features-title">
      <div className="container">
        <SectionHeading
          id="features-title"
          title="What you will learn"
          subtitle="Practical skills that employers and clients look for."
        />
        <div className="d-grid gap-4">
          {items.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features