import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://maskcontrols.com';
  const currentDate = new Date().toISOString();

  const routes = [
    '',
    '/about/',
    '/projects/',
    '/testimonials/',
    '/contact/',
    '/services/',
    '/automation/',
    '/electrical-control-panel-design/',
    '/plc-programming/',
    '/design-build-services/',
    '/systems-integration/',
    '/installation-commissioning/',
    '/remote-monitoring/',
    '/service-and-breakdown/',
    '/siemens-plc/',
    '/allen-bradley-plc/',
    '/schneider-electric-plc/',
    '/abb-plc/',
    '/omron-plc/',
    '/delta-automation-plc/',
    '/phoenix-contact-plc/',
    '/mitsubishi-plc/',
    '/unitronics-plc/',
    '/industries/',
    '/industries/food-fmcg-automation/',
    '/industries/dairy-milk-processing-automation/',
    '/industries/brewing-distilling-automation/',
    '/industries/industrial-bakery-automation/',
    '/industries/commercial-packaging-cartoning/',
    '/industries/robotic-palletising-automation/',
    '/industries/plastics-polymer-extrusion-lines/',
    '/industries/aerospace-defence/',
    '/industries/pharmaceutical-medical/',
    '/industries/specialty-chemicals-batch-reactions/',
    '/industries/paints-inks-industrial-coatings/',
    '/industries/cleanroom-hvac-pressure-cascades/',
    '/industries/marine-automation-systems/',
    '/industries/automotive-automation-for-tier-2-3-suppliers/',
    '/industries/automotive-press-line-automation/',
    '/industries/ev-battery-pack-assembly/',
    '/industries/logistics-warehousing-automation-solutions/',
    '/industries/asrs-automated-storage-retrieval/',
    '/industries/water-utilities-automation-solutions/',
    '/industries/bess-battery-storage-scada/',
    '/industries/municipal-clean-water-treatment/',
    '/industries/data-centre-chiller-plant-automation/',
    '/industries/data-centre-emergency-power-ats/',
    '/blog/',
    '/blog/top-plc-system-integrators-uk/',
    '/blog/industrial-automation-reduce-downtime-factory-output/',
    '/blog/legacy-plc-migration-benefits-uk-manufacturers/',
    '/blog/how-to-choose-control-panel-manufacturer-uk/',
    '/blog/control-panel-forms-of-separation-bs-en-61439-guide/',
    '/blog/vfd-emc-noise-mitigation-grounding-shielding-guide/',
    '/blog/control-panel-sccr-fault-level-calculation-guide/',
    '/blog/atex-dsear-hazardous-area-control-panel-design-guide/',
    '/blog/multi-vendor-plc-integration-profinet-ethernet-ip-guide/',
    '/blog/control-panel-thermal-management-cooling-guide/',
    '/blog/safety-plc-vs-safety-relay-iso-13849-guide/',
    '/blog/ip66-vs-ip69k-hygienic-control-panel-design-guide/',
    '/blog/industrial-control-panel-standards-bs-7671-en-60204-1-guide/',
    '/blog/legacy-plc-migration-strategy-guide/',
    '/blog/siemens-tia-portal-vs-allen-bradley-studio-5000-guide/',
    '/blog/why-uk-manufacturers-are-outsourcing-plc-work/',
    '/blog/industrial-automation-systems-plc-solutions/',
    '/privacy-policy/'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === '' ? 'weekly' : route.startsWith('/blog') ? 'monthly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/contact/' || route === '/services/' || route === '/projects/' ? 0.9 : 0.8
  }));
}
