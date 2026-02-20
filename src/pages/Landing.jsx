import Hero from '../components/landing/Hero';
import LogosBand from '../components/landing/LogosBand';
import StatsRow from '../components/landing/StatsRow';
import FeaturesGrid from '../components/landing/FeaturesGrid';
import HowItWorks from '../components/landing/HowItWorks';
import Testimonials from '../components/landing/Testimonials';
import BusinessModel from '../components/landing/BusinessModel';
import FAQ from '../components/landing/FAQ';
import CTABanner from '../components/landing/CTABanner';
import PageWrapper from '../components/layout/PageWrapper';

export default function Landing() {
    return (
        <PageWrapper>
            <Hero />
            <LogosBand />
            <StatsRow />
            <FeaturesGrid />
            <HowItWorks />
            <Testimonials />
            <BusinessModel />
            <FAQ />
            <CTABanner />
        </PageWrapper>
    );
}
