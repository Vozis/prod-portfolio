import type { IDesignItem } from '@/shared/types/design-item.types';

const booth = 'Virtual exhibition booth for an industry event.';
const banner = 'Banner for an international scientific conference.';

export const designEnglish: Record<
  number,
  Pick<IDesignItem, 'title' | 'description'>
> = {
  1: { title: 'Lims | Exhibition booth', description: booth },
  2: { title: 'SiberGeo | Exhibition booth', description: booth },
  3: { title: 'MinGeo Eurasia 2022 | Print', description: banner },
  4: { title: 'Aerogeophysics | Exhibition booth', description: booth },
  5: {
    title: 'MinGeo Siberia 2022 | Banner',
    description:
      'Conference banner for the international mining and geology forum.',
  },
  6: { title: 'SibGeoConsulting | Exhibition booth', description: booth },
  7: { title: 'MinGeo Eurasia 2022 | Banner', description: banner },
  8: { title: 'Dva Key | Exhibition booth', description: booth },
  9: {
    title: 'MiningWeb Expo | Booth',
    description: 'Exhibition booth design.',
  },
  10: {
    title: 'MiningWeb Expo | Print',
    description: 'Flyer and business card design with print preparation.',
  },
  11: {
    title: 'MSU scientific conference | Booth',
    description:
      'Booth for a scientific conference at Moscow State University Science Park.',
  },
  12: { title: 'Ural Mineralogical School | Banner', description: banner },
  13: { title: 'National scientific meeting | Banner', description: banner },
  14: {
    title: 'Applied science conference | Banner',
    description: 'Banner for a national scientific conference.',
  },
  15: { title: 'MinGeo Eurasia 2022 | Banner', description: banner },
  16: { title: 'Vibrotechnik | Exhibition booth', description: booth },
  17: {
    title: 'Dyclar | Banner',
    description: 'Webinar banner on water clarification.',
  },
  18: { title: 'Fifth International Symposium | Banner', description: banner },
  19: {
    title: 'Gold and Technology 2022 | Banner',
    description:
      'Banner for the annual MiningWorld Russia equipment exhibition.',
  },
  20: {
    title: 'TsNIGRI: Mineral exploration | Banner',
    description: 'Banner for an international applied science conference.',
  },
  21: {
    title: 'Russian Mineral Processing Seminar | Banner',
    description: 'Banner for an annual national applied science conference.',
  },
  22: {
    title: 'GeoEurasia 2022 | Banner',
    description:
      'Banner for an international geology and geophysics conference.',
  },
  23: {
    title: 'Second Applied Science Conference | Banner',
    description: 'Banner for an annual international geology conference.',
  },
  24: { title: 'IMPEX Industry | Exhibition booth', description: booth },
};
