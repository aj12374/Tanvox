import { Button } from '../../../../components/common/Button/Button';
import { CtaSection } from '../../../../components/shared/CtaTitle/CtaTitle';
import './AboutCta.css';

export function AboutCta() {
  return (
    <CtaSection className="tanvox-about-about-cta-about-cta">
      <div className="tanvox-about-about-cta-about-cta-actions tanvox-about-about-cta-reveal">
        <Button to="/#contact" variant="primary" arrow>
          Start a project
        </Button>
        <Button to="/#services" variant="ghost">
          See our services
        </Button>
      </div>
    </CtaSection>
  );
}
