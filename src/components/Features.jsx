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
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {items.map((feature) => (
            <div className="col" key={feature.id}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features