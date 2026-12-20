import SectionHeading from './SectionHeading.jsx'
import FeatureCard from './FeatureCard.jsx'

function Features() {
  return (
    <section id="features" aria-labelledby="features-title">
      <SectionHeading
        id="features-title"
        title="What you will learn"
        subtitle="Practical skills that employers and clients look for."
      />
      <div className="feature-list">
        <FeatureCard
          icon=""
          title="HTML and CSS foundations"
          description="Structure and style web pages that look good on every screen."
        />
        <FeatureCard
          icon=""
          title="JavaScript essentials"
          description="Add logic and interactivity with variables, functions and events."
        />
        <FeatureCard
          icon=""
          title="React components"
          description="Build reusable interface pieces with React and JSX."
        />
      </div>
    </section>
  )
}

export default Features