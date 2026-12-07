export type Photo = { src: string; caption?: string; alt?: string };

// Add more by dropping image files into public/photos/ and adding entries here.
// The homepage "Life" teaser shows the first three — keep scenery (no face) first.
export const photos: Photo[] = [
  { src: '/photos/valley-of-fire.jpg', caption: 'Valley of Fire, near Las Vegas', alt: 'Red sandstone towers above swirling striped rock at Valley of Fire' },
  { src: '/photos/stanford.jpg', caption: 'Stanford', alt: 'Hoover Tower and the sandstone arcades of Stanford under a blue sky' },
  { src: '/photos/viansa.jpg', caption: 'Viansa Winery, Sonoma', alt: 'Vineyard rows above wetlands and a bay in Sonoma' },
  { src: '/photos/palo-alto-rain.jpg', caption: 'Palo Alto after the rain', alt: 'A towering sunlit cloud over a wet Palo Alto intersection' },
  { src: '/photos/mill-valley.jpg', caption: 'Redwoods in Mill Valley', alt: 'Tall redwood trunks and dappled light in a Mill Valley grove' },
  { src: '/photos/safari-west.jpg', caption: 'An eland at Safari West', alt: 'An eland standing in the shade of oak trees at Safari West' },
  { src: '/photos/curiodyssey.jpg', caption: 'CuriOdyssey, San Mateo', alt: 'A path under eucalyptus trees along the bay at CuriOdyssey' },
  { src: '/photos/bellagio.jpg', caption: 'Bellagio Conservatory, Las Vegas', alt: 'A giant decorated Christmas tree under the glass roof of the Bellagio Conservatory' },
  { src: '/photos/point-lobos.jpg', caption: 'Point Lobos, California', alt: 'A green cove seen through pines while hiking Point Lobos' },
  { src: '/photos/point-reyes.jpg', caption: 'Point Reyes Lighthouse', alt: 'The lighthouse at Point Reyes above the ocean' },
  { src: '/photos/chicago.jpg', caption: 'Chicago, above the fog', alt: 'Chicago skyline rising above night fog' },
  { src: '/photos/hiking.jpg', caption: 'Kings Canyon National Park', alt: 'Hiking in Kings Canyon, holding a giant pine cone' },
  { src: '/photos/fishing.jpg', caption: 'A carp I caught at South Lake, Wuhan (2022)', alt: 'Holding a carp by South Lake at night' },
  { src: '/photos/garden-5.jpg', caption: 'Plum tomatoes from my garden', alt: 'A cluster of ripe plum tomatoes on the vine' },
  { src: '/photos/garden-1.jpg', caption: 'Tomatoes from my garden', alt: 'Ripe red tomatoes on the vine' },
  { src: '/photos/garden-4.jpg', caption: 'Homegrown strawberries', alt: 'A ripe strawberry I grew' },
  { src: '/photos/garden-3.jpg', caption: 'Cucumbers on the vine', alt: 'A cucumber growing on the plant' },
  { src: '/photos/garden-2.jpg', caption: 'Tomatoes ripening', alt: 'Green tomatoes ripening in a pot' },
];
