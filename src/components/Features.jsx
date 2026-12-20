import FeatureCard from './FeatureCard.jsx'

function Features() {
  return (
    <section id="features" aria-labelledby="features-title">
      <h2 id="features-title">What you will learn</h2>
      <div className="feature-list">
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
      </div>
    </section>
  )
}

export default Features